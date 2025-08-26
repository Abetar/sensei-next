"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  srcWebm: string;
  srcMp4?: string;
  poster?: string;
  className?: string;
  alt?: string;
};

export default function LogoVideo({
  srcWebm,
  srcMp4,
  poster = "/logo.png",
  className = "",
  alt = "Sensei logo animado",
}: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) v.pause();
    return () => v.pause();
  }, []);

  if (error) {
    return (
      <Image
        src={poster}
        alt="Sensei logo"
        width={200}
        height={200}
        className={className}
        priority
      />
    );
  }

  return (
    <video
      ref={ref}
      className={`block w-auto ${className}`}
      autoPlay
      loop
      muted
      playsInline
      poster={poster}
      preload="metadata"
      onError={() => setError(true)}
      aria-label={alt}
    >
      <source src={srcWebm} type="video/webm" />
      {srcMp4 && <source src={srcMp4} type="video/mp4" />}
    </video>
  );
}
