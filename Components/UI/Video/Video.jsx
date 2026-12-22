"use client";

import { useState } from "react";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import dynamic from "next/dynamic";
import Image from "next/image";
import styles from "./Video.module.scss";

const ReactPlayer = dynamic(() => import("react-player").then((mod) => mod.default), {
  ssr: false,
  loading: () => null,
});

export default function Video({
  videoID,
  url,
  placeholderImage,
  className = "",
  showCompressedImage,
  priority = false,
  preload = false,
  sizes = "(max-width: 1200px) 100vw, 80vw",
  playLabel,
}) {
  const imageURL = showCompressedImage
    ? placeholderImage?.sizes?.large || placeholderImage?.url
    : placeholderImage?.url;
  const [playing, setPlaying] = useState(false);
  const source = url || `https://www.youtube.com/watch?v=${videoID}`;

  return (
    <div className={`${styles.video} ${playLabel ? styles.feature : ""} ${className}`}>
      {playing ? (
        <ReactPlayer
          src={source}
          width="100%"
          height="100%"
          className={styles.player}
          controls
          playing
        />
      ) : (
        <button
          type="button"
          className={styles.poster}
          aria-label={playLabel || "Play video"}
          onClick={() => setPlaying(true)}
        >
          {imageURL && (
            <Image
              src={imageURL}
              alt={placeholderImage.alt || ""}
              fill
              sizes={sizes}
              preload={preload || priority}
            />
          )}
          <span className={styles.play}>
            <span className={styles.playIcon}><PlayArrowRoundedIcon /></span>
            {playLabel && <span>{playLabel}</span>}
          </span>
        </button>
      )}
    </div>
  );
}
