"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

interface LogoWithFallbackProps {
  /** Clearbit (or any) logo URL */
  src: string;
  alt: string;
  /** Short text shown when logo fails to load */
  fallbackText: string;
  /** Hex/CSS colour for the fallback avatar background */
  fallbackBg: string;
  /** Classes applied to the <img> element when logo loads */
  imgClassName?: string;
  /** Classes applied to the fallback <div> */
  fallbackClassName?: string;
  /** Shared wrapper className */
  wrapperClassName?: string;
}

export default function LogoWithFallback({
  src,
  alt,
  fallbackText,
  fallbackBg,
  imgClassName = "w-full h-full object-contain p-1",
  fallbackClassName = "text-white text-xs font-bold",
  wrapperClassName = "w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center bg-white border border-slate-100 shadow-sm",
}: LogoWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={wrapperClassName}>
      {failed ? (
        <div
          className={`w-full h-full flex items-center justify-center ${fallbackClassName}`}
          style={{ background: fallbackBg }}
        >
          {fallbackText}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={imgClassName}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
