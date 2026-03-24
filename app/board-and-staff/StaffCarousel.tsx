"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";

export type StaffMember = {
  name: string;
  title: string;
  initials: string;
  bio: string[];
  image?: string;
};

function StaffCard({
  name,
  title,
  initials,
  bio,
  image,
}: {
  name: string;
  title: string;
  initials: string;
  bio: string[];
  image?: string;
}) {
  return (
    <article className="bg-fk9-surface rounded-2xl border border-fk9-border overflow-hidden shadow-sm hover:border-fk9-primary-light transition-colors h-full flex flex-col">
      <div className="flex flex-col sm:flex-row flex-1 min-h-0">
        <div className="sm:w-48 shrink-0 flex items-center justify-center bg-fk9-section p-8">
          {image ? (
            <div className="relative w-28 h-28 rounded-full overflow-hidden bg-fk9-section flex-shrink-0">
              <Image
                src={image}
                alt={`${name}, ${title}`}
                fill
                className="object-cover"
                sizes="112px"
              />
            </div>
          ) : (
            <div
              className="w-28 h-28 rounded-full bg-fk9-primary text-white flex items-center justify-center text-3xl font-bold"
              aria-hidden
            >
              {initials}
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          <h2 className="text-xl font-bold text-fk9-primary mb-1">{name}</h2>
          <p className="text-sm font-semibold text-foreground/80 mb-4">{title}</p>
          <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
            {bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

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

export default function StaffCarousel({ staff }: { staff: StaffMember[] }) {
  const [index, setIndex] = useState(0);
  const total = staff.length;

  const goTo = useCallback(
    (i: number) => setIndex((Math.max(0, Math.min(i, total - 1)))),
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

  const member = staff[index];

  return (
    <div className="relative">
      <div className="flex items-stretch gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous staff member"
          className="shrink-0 w-12 h-12 rounded-full border-2 border-fk9-primary text-fk9-primary flex items-center justify-center transition-colors hover:bg-fk9-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex-1 min-h-[320px] flex flex-col">
          <StaffCard {...member} />
        </div>

        <button
          type="button"
          onClick={next}
          disabled={index >= total - 1}
          aria-label="Next staff member"
          className="shrink-0 w-12 h-12 rounded-full border-2 border-fk9-primary text-fk9-primary flex items-center justify-center transition-colors hover:bg-fk9-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Staff members">
        {staff.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to ${staff[i].name}`}
            onClick={() => goTo(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-8 bg-fk9-primary"
                : "w-2.5 bg-fk9-border hover:bg-fk9-primary-light"
            }`}
          />
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 mt-3">
        {index + 1} of {total}
      </p>
    </div>
  );
}
