"use client";

import { useState, useCallback, useEffect } from "react";

const VIDEO_IDS = ["Zv-68cu_qcU", "qkhWIru5dmY", "G5YeYp7jf5k"];

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

export default function VideoCarousel() {
  const [index, setIndex] = useState(0);
  const total = VIDEO_IDS.length;

  const goTo = useCallback(
    (i: number) => setIndex(Math.max(0, Math.min(i, total - 1))),
    [total]
  );
  const prev = useCallback(() => goTo(index - 1), [index, goTo]);
  const next = useCallback(() => goTo(index + 1), [index, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, prev, next]);

  const videoId = VIDEO_IDS[index];
  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0`;

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="flex items-center gap-2 md:gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous video"
          className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-fk9-primary text-fk9-primary flex items-center justify-center transition-colors hover:bg-fk9-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <div className="flex-1 min-w-0 rounded-xl overflow-hidden border border-fk9-border bg-black shadow-lg aspect-video">
          <iframe
            src={embedUrl}
            title={`Faithfully K9 video ${index + 1}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          />
        </div>

        <button
          type="button"
          onClick={next}
          disabled={index >= total - 1}
          aria-label="Next video"
          className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-fk9-primary text-fk9-primary flex items-center justify-center transition-colors hover:bg-fk9-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4" role="tablist" aria-label="Videos">
        {VIDEO_IDS.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to video ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-8 bg-fk9-primary"
                : "w-2.5 bg-fk9-border hover:bg-fk9-primary-light"
            }`}
          />
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 mt-2">
        Video {index + 1} of {total}
      </p>
    </div>
  );
}
