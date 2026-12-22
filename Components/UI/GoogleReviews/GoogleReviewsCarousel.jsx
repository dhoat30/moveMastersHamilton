"use client";

import { useCallback, useEffect, useState } from "react";
import Container from "@mui/material/Container";
import useEmblaCarousel from "embla-carousel-react";
import GoogleReviewCard, { GoogleMark, Stars } from "./GoogleReviewCard/GoogleReviewCard";
import { googleBusinessProfileUrl } from "@/utils/siteInfo.mjs";
import styles from "./GoogleReviewsCarousel.module.scss";

const MAX_REVIEWS = 20;

function ArrowIcon({ direction }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={direction === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GoogleReviewsCarousel({ data }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: "auto",
    containScroll: "trimSnaps",
  });
  const [snaps, setSnaps] = useState([]);
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback((api) => {
    setSnaps(api.scrollSnapList());
    setSelected(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    sync(emblaApi);
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const allReviews = Array.isArray(data) ? data : [];
  const reviews = allReviews
    .filter((item) => item.rating === 5 && typeof item.snippet === "string")
    .slice(0, MAX_REVIEWS);

  if (reviews.length === 0) return null;

  const ratedReviews = allReviews.filter((item) => typeof item.rating === "number");
  const average = ratedReviews.reduce((sum, item) => sum + item.rating, 0) / ratedReviews.length;
  const averageLabel = average.toFixed(1);

  return (
    <section className={styles.section} id="reviews" aria-labelledby="reviews-title">
      <Container maxWidth="lg">
        <div className={styles.header}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Customer reviews</p>
            <h2 id="reviews-title" className={styles.title}>
              Trusted by movers across Hamilton
            </h2>
            <p className={styles.description}>
              Real feedback from households and businesses we&apos;ve helped move.
            </p>
          </div>

          <div className={styles.summary}>
            <GoogleMark className={styles.summaryGoogle} />
            <div className={styles.summaryBody}>
              <div className={styles.summaryScore}>
                <span className={styles.score}>{averageLabel}</span>
                <Stars rating={average} />
              </div>
              <a
                className={styles.summaryLink}
                href={googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ratedReviews.length} Google reviews
                <span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className={styles.carousel}
          role="region"
          aria-roledescription="carousel"
          aria-label="Google reviews"
        >
          <div className={styles.viewport} ref={emblaRef}>
            <div className={styles.track}>
              {reviews.map((item, index) => (
                <div
                  key={item.review_id || item.link}
                  className={styles.slide}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${reviews.length}`}
                >
                  <GoogleReviewCard
                    name={item.user.name}
                    description={item.snippet}
                    customerPic={item.user.thumbnail}
                    rating={item.rating}
                    date={item.iso_date}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.controls}>
            {snaps.length > 0 && (
              <p className={styles.counter} aria-hidden="true">
                <span>{selected + 1}</span> / {snaps.length}
              </p>
            )}
            <div className={styles.dots}>
              {snaps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`${styles.dot} ${index === selected ? styles.dotActive : ""}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Show review page ${index + 1}`}
                  aria-current={index === selected ? "true" : undefined}
                />
              ))}
            </div>
            <div className={styles.arrows}>
              <button
                type="button"
                className={styles.arrow}
                onClick={() => emblaApi?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Previous reviews"
              >
                <ArrowIcon direction="prev" />
              </button>
              <button
                type="button"
                className={styles.arrow}
                onClick={() => emblaApi?.scrollNext()}
                disabled={!canNext}
                aria-label="Next reviews"
              >
                <ArrowIcon direction="next" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
