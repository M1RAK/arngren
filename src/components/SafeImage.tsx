"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { PhotoIcon } from "./Icons";

/**
 * next/image with a graceful fallback: if the source is missing, a known
 * placeholder, or fails to load, show a tidy tile instead of an empty box.
 * The parent must be `relative` (we use `fill`-style layouts everywhere).
 */
export default function SafeImage({
  fallbackLabel,
  ...props
}: ImageProps & { fallbackLabel?: string }) {
  const [failed, setFailed] = useState(false);
  const src = typeof props.src === "string" ? props.src : "";
  const placeholder = !src || src === "/product.png" || src === "/category.png";

  if (failed || placeholder) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand to-[#e8dac9] text-ink/35">
        <PhotoIcon className="h-8 w-8" />
        {fallbackLabel && <span className="line-clamp-2 px-3 text-center text-[11px] font-medium leading-tight">{fallbackLabel}</span>}
      </div>
    );
  }
  return <Image {...props} onError={() => setFailed(true)} />;
}
