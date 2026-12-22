"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "../GoogleReviewsCarousel.module.scss";

const dateFormatter = new Intl.DateTimeFormat("en-NZ", {
  month: "short",
  year: "numeric",
  timeZone: "Pacific/Auckland",
});

export function Stars({ rating = 5, className = "" }) {
  return (
    <span
      className={`${styles.stars} ${className}`}
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={index < Math.round(rating) ? styles.starFilled : styles.starEmpty}
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

export function GoogleMark({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.9 6.6-9.6 6.6-16.1z" />
      <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.6-3.9-12.3-9.1H4.4v5.7C8 41.1 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.7 28.2c-.4-1.3-.7-2.7-.7-4.2s.3-2.9.7-4.2v-5.7H4.4C2.9 17.1 2 20.4 2 24s.9 6.9 2.4 9.9l7.3-5.7z" />
      <path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.4 2 8 6.9 4.4 14.1l7.3 5.7c1.7-5.2 6.6-9.1 12.3-9.1z" />
    </svg>
  );
}

export default function GoogleReviewCard({ name, description, customerPic, rating = 5, date, characterLimit = 220 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = description.length > characterLimit;
  const text = isExpanded || !isLong
    ? description
    : `${description.slice(0, characterLimit).trimEnd()}…`;
  const parsedDate = date ? new Date(date) : null;
  const formattedDate = parsedDate && !Number.isNaN(parsedDate.getTime())
    ? dateFormatter.format(parsedDate)
    : null;

  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <Stars rating={rating} />
        <GoogleMark className={styles.cardGoogle} />
      </div>

      <blockquote className={styles.quote}>
        <p>{text}</p>
      </blockquote>
      {isLong && (
        <button
          type="button"
          className={styles.readMore}
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
        >
          {isExpanded ? "Show less" : "Read more"}
        </button>
      )}

      <footer className={styles.author}>
        {customerPic ? (
          <Image
            src={customerPic}
            alt=""
            width={44}
            height={44}
            sizes="44px"
            className={styles.avatar}
          />
        ) : (
          <span className={styles.avatarFallback} aria-hidden="true">
            {name.charAt(0)}
          </span>
        )}
        <span className={styles.authorText}>
          <span className={styles.authorName}>{name}</span>
          {formattedDate && (
            <time className={styles.authorMeta} dateTime={date}>
              {formattedDate} · Google review
            </time>
          )}
        </span>
      </footer>
    </article>
  );
}
