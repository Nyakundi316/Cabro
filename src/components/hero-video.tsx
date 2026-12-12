"use client";

import { useSyncExternalStore } from "react";

// Phones and anyone who has asked for less motion keep the still: no download, no autoplay
const playable = "(min-width: 48rem) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(playable);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type HeroVideoProps = { poster: string; webm: string; mp4: string };

export function HeroVideo({ poster, webm, mp4 }: HeroVideoProps) {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(playable).matches,
    () => false,
  );

  if (!enabled) return null;

  return (
    <video
      ref={(video) => {
        if (!video) return;
        video.muted = true;
        video.play().catch(() => {});
      }}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      aria-hidden="true"
      className="absolute inset-0 -z-20 size-full animate-fade-in object-cover object-[50%_55%]"
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
