export const siteName = "Move Masters";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.movemasters.nz";

const phoneLabel = process.env.NEXT_PUBLIC_PHONE?.trim().replace(/^tel:/i, "").trim() ?? "";
const dialNumber = phoneLabel.replace(/[\s().-]/g, "")
  .replace(/^00/, "+")
  .replace(/^0/, "+64")
  .replace(/^\+640/, "+64");

export const sitePhone = /^\+?\d{7,15}$/.test(dialNumber)
  ? { label: phoneLabel, url: `tel:${dialNumber}` }
  : null;

export const googlePlaceId = "ChIJl2xXHW4OWmAREYeAGvv3uQQ";
export const googleBusinessProfileUrl = `https://www.google.com/maps/search/?${new URLSearchParams({
  api: "1",
  query: "Move Masters Hamilton",
  query_place_id: googlePlaceId,
})}`;

export const siteEmail = "movemasterswk@gmail.com";
export const siteAddress = process.env.NEXT_PUBLIC_ADDRESS?.trim() || null;
