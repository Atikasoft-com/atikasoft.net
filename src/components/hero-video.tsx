"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const still = "(prefers-reduced-motion: reduce)";
const tall = "(max-width: 639px) and (max-aspect-ratio: 3/5)";

function subscribe(onChange: () => void) {
  const queries = [still, tall].map((q) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

/** Which cut to play: none for reduced motion or data saver, a small upright one on phones. */
function pickCut() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData || window.matchMedia(still).matches) return null;
  return window.matchMedia(tall).matches ? "-phone.mp4" : ".mp4";
}

/**
 * Looping video over a slide's still image. Its first frame is that image, so it
 * starts without a jump, and the image simply stays if the video cannot play.
 */
export function HeroVideo({ name, playing }: { name: string; playing: boolean }) {
  const cut = useSyncExternalStore(subscribe, pickCut, () => null);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;
    video.currentTime = 0;
    video.play().catch(() => {}); // autoplay refused, e.g. in low power mode
    return () => video.pause();
  }, [playing, cut]);

  if (!cut) return null;
  return (
    <video
      ref={ref}
      src={`/videos/hero/${name}${cut}`}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      tabIndex={-1}
      className="absolute inset-0 h-full w-full object-cover object-[84%_50%]"
    />
  );
}
