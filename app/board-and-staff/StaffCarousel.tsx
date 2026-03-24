"use client";

import {
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import type { StaffMember } from "./staff";

export type { StaffMember };

const PAGE_SIZE_DESKTOP = 3;
const MOBILE_MAX_PX = 639;

function subscribeMobileNarrow(onChange: () => void) {
  const mq = window.matchMedia(`(max-width: ${MOBILE_MAX_PX}px)`);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getMobileNarrowSnapshot() {
  return window.matchMedia(`(max-width: ${MOBILE_MAX_PX}px)`).matches;
}

/** SSR / first paint: match desktop (3-up) to avoid layout shift with default page math */
function getServerMobileNarrowSnapshot() {
  return false;
}

function useIsMobileNarrow() {
  return useSyncExternalStore(
    subscribeMobileNarrow,
    getMobileNarrowSnapshot,
    getServerMobileNarrowSnapshot
  );
}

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
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex flex-col items-center bg-fk9-section pt-8 pb-6 px-4 shrink-0">
          {image ? (
            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-fk9-muted ring-2 ring-fk9-border">
              <Image
                src={image}
                alt={`${name}, ${title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 128px, 144px"
              />
            </div>
          ) : (
            <div
              className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-fk9-primary text-white flex items-center justify-center text-3xl md:text-4xl font-bold"
              aria-hidden
            >
              {initials}
            </div>
          )}
        </div>
        <div className="p-4 md:p-5 flex-1 flex flex-col min-h-0">
          <h2 className="text-lg font-bold text-fk9-primary mb-1 text-center">{name}</h2>
          <p className="text-xs md:text-sm font-semibold text-foreground/80 mb-3 text-center">
            {title}
          </p>
          <div className="space-y-2.5 text-gray-700 text-xs md:text-sm leading-relaxed overflow-y-auto max-h-[min(55vh,26rem)] sm:max-h-[220px] md:max-h-[280px] pr-1">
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
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const mqMobileNarrow = useIsMobileNarrow();
  const isMobileNarrow = mounted && mqMobileNarrow;
  const pageSize = isMobileNarrow ? 1 : PAGE_SIZE_DESKTOP;
  const pageCount = Math.max(1, Math.ceil(staff.length / pageSize));

  const [pageIndex, setPageIndex] = useState(0);
  const prevNarrowRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (prevNarrowRef.current === null) {
      prevNarrowRef.current = isMobileNarrow;
      return;
    }
    if (prevNarrowRef.current === isMobileNarrow) return;
    prevNarrowRef.current = isMobileNarrow;
    setPageIndex((p) =>
      isMobileNarrow ? p * PAGE_SIZE_DESKTOP : Math.floor(p / PAGE_SIZE_DESKTOP)
    );
  }, [isMobileNarrow]);

  useEffect(() => {
    setPageIndex((p) => Math.min(p, Math.max(0, pageCount - 1)));
  }, [pageCount]);

  const goToPage = useCallback(
    (p: number) => setPageIndex(Math.max(0, Math.min(p, pageCount - 1))),
    [pageCount]
  );
  const prev = useCallback(() => goToPage(pageIndex - 1), [pageIndex, goToPage]);
  const next = useCallback(() => goToPage(pageIndex + 1), [pageIndex, goToPage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const visible = useMemo(
    () => staff.slice(pageIndex * pageSize, pageIndex * pageSize + pageSize),
    [staff, pageIndex, pageSize]
  );

  const startN = pageIndex * pageSize + 1;
  const endN = Math.min((pageIndex + 1) * pageSize, staff.length);

  return (
    <div className="relative">
      <div className="flex items-stretch gap-2 sm:gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={pageIndex === 0}
          aria-label={isMobileNarrow ? "Previous staff member" : "Previous group of staff"}
          className="self-center shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-fk9-primary text-fk9-primary flex items-center justify-center transition-colors hover:bg-fk9-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {visible.map((member) => (
            <StaffCard key={member.name} {...member} />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={pageIndex >= pageCount - 1}
          aria-label={isMobileNarrow ? "Next staff member" : "Next group of staff"}
          className="self-center shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-fk9-primary text-fk9-primary flex items-center justify-center transition-colors hover:bg-fk9-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Staff pages">
        {Array.from({ length: pageCount }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === pageIndex}
            aria-label={`Staff page ${i + 1} of ${pageCount}`}
            onClick={() => goToPage(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === pageIndex
                ? "w-8 bg-fk9-primary"
                : "w-2.5 bg-fk9-border hover:bg-fk9-primary-light"
            }`}
          />
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 mt-3">
        {pageSize === 1 ? (
          <>
            {startN} of {staff.length}
          </>
        ) : (
          <>
            Showing {startN}–{endN} of {staff.length}
          </>
        )}
      </p>
    </div>
  );
}
