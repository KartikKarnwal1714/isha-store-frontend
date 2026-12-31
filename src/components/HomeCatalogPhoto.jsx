import { useState } from "react";

// The index is reset when the candidate URLs change (the caller supplies a key).
// A broken catalogue image falls through to another stored image, not a stock photo.
export default function HomeCatalogPhoto({ candidates = [], alt, className, fallback, loading = "eager" }) {
  const [index, setIndex] = useState(0);
  const source = candidates[index];
  if (!source) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#e4e1da] p-5 text-center">
        <span className="text-xs sm:text-sm font-medium text-[#77766f]">{fallback || alt}</span>
      </div>
    );
  }
  return (
    <img
      src={source}
      loading={loading}
      decoding="async"
      alt={alt}
      className={className}
      onError={() => setIndex((previous) => previous + 1)}
    />
  );
}
