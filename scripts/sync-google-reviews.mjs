import fs from "node:fs/promises";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { googlePlaceId, siteName } from "../utils/siteInfo.mjs";

const OUT_JSON = path.join(process.cwd(), "data", "google-reviews.json");
const AVATAR_DIR = path.join(process.cwd(), "public", "reviews", "avatars");

function loadApiKey() {
  for (const file of [".env.local", ".env"]) {
    try {
      process.loadEnvFile(file);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }

  const apiKey = process.env.SERPAPI_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SERPAPI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Set SERPAPI_API_KEY in .env.local or .env to sync reviews.");
  }
  return apiKey;
}

function sha1(value) {
  return createHash("sha1").update(value).digest("hex");
}

function reviewKey(review) {
  const name = review.user?.name || "";
  const text = review.snippet || review.text || "";
  const rating = review.rating ?? "";
  const date = review.iso_date || review.date || review.time || "";
  return review.review_id || sha1(`${name}|${rating}|${date}|${text}`.slice(0, 2000));
}

async function writeAtomically(filePath, content) {
  const tempPath = `${filePath}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(tempPath, content);
    await fs.rename(tempPath, filePath);
  } finally {
    await fs.rm(tempPath, { force: true });
  }
}

async function fetchAllReviews(apiKey, maxPages) {
  const reviewsById = new Map();
  const seenTokens = new Set();
  let pageToken;

  for (let page = 1; page <= maxPages; page++) {
    const params = new URLSearchParams({
      engine: "google_maps_reviews",
      place_id: googlePlaceId,
      api_key: apiKey,
      hl: "en",
      no_cache: "true",
      sort_by: "newestFirst",
      num: "60",
    });
    if (pageToken) params.set("next_page_token", pageToken);

    const response = await fetch(`https://serpapi.com/search.json?${params}`, {
      signal: AbortSignal.timeout(30_000),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.error) {
      const detail = typeof data?.error === "string"
        ? data.error.replaceAll(apiKey, "[redacted]")
        : response.statusText;
      throw new Error(`SerpApi page ${page} failed (HTTP ${response.status}). ${detail}`);
    }

    const reviews = data?.reviews ?? data?.place_reviews ?? data?.reviews_results ??
      data?.user_reviews ?? data?.local_reviews;
    if (!Array.isArray(reviews)) {
      throw new Error(`SerpApi page ${page} did not contain a review list.`);
    }

    if (page === 1 && data.place_info?.title) {
      console.log(`Google Maps listing: ${data.place_info.title}`);
    }
    for (const review of reviews) {
      reviewsById.set(reviewKey(review), review);
    }
    console.log(`Page ${page}: ${reviews.length} reviews, ${reviewsById.size} unique.`);

    pageToken = data.serpapi_pagination?.next_page_token;
    if (!pageToken) break;
    if (seenTokens.has(pageToken)) {
      throw new Error("SerpApi returned the same pagination token twice.");
    }
    seenTokens.add(pageToken);
    if (page < maxPages) await delay(600);
  }

  if (pageToken) {
    console.log(`Reached MAX_REVIEW_PAGES=${maxPages} with more reviews available.`);
  }
  return [...reviewsById.values()];
}

async function downloadAvatar(url, filePath) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
      return false;
    }
    await writeAtomically(filePath, Buffer.from(await response.arrayBuffer()));
    return true;
  } catch {
    return false;
  }
}

async function attachLocalAvatars(reviews) {
  await fs.mkdir(AVATAR_DIR, { recursive: true });

  for (const review of reviews) {
    const remote = review.user?.thumbnail || review.user?.image;
    if (!remote) continue;

    const name = (review.user.name || "user").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const fileName = `${name.slice(0, 40)}-${sha1(remote).slice(0, 12)}.jpg`;
    const filePath = path.join(AVATAR_DIR, fileName);
    const cached = await fs.access(filePath).then(() => true, () => false);
    const available = cached || await downloadAvatar(remote, filePath);

    review.user.thumbnail_remote = remote;
    review.user.thumbnail = available ? `/reviews/avatars/${fileName}` : remote;
  }
}

async function main() {
  const apiKey = loadApiKey();
  const maxPages = Number(process.env.MAX_REVIEW_PAGES || 60);
  if (!Number.isSafeInteger(maxPages) || maxPages < 1) {
    throw new Error("MAX_REVIEW_PAGES must be a positive integer.");
  }

  console.log(`Syncing Google reviews for ${siteName}.`);
  const reviews = await fetchAllReviews(apiKey, maxPages);
  if (reviews.length === 0) {
    throw new Error("SerpApi returned no reviews. The previous export is available.");
  }

  if (process.env.DOWNLOAD_AVATARS !== "false") {
    console.log("Saving reviewer avatars.");
    await attachLocalAvatars(reviews);
  }

  await fs.mkdir(path.dirname(OUT_JSON), { recursive: true });
  const payload = {
    updatedAt: new Date().toISOString(),
    placeId: googlePlaceId,
    total: reviews.length,
    reviews,
  };
  await writeAtomically(OUT_JSON, JSON.stringify(payload, null, 2) + "\n");
  console.log(`Saved ${reviews.length} reviews to ${OUT_JSON}.`);
}

main().catch((error) => {
  console.error(`Review sync failed. ${error.message}`);
  process.exitCode = 1;
});
