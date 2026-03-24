"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const homeSectionLinks: { label: string; href: string }[] = [
  { label: "Our Mission", href: "/#our-mission" },
  { label: "About Us", href: "/#about-us" },
  { label: "Services", href: "/#services" },
  { label: "Our Team", href: "/#our-team" },
  { label: "Contact Us", href: "/#contact-us" },
  { label: "Donate", href: "/#donate" },
  { label: "Tribute", href: "/#tribute" },
];

const topLevelNav: { label: string; href: string }[] = [
  { label: "Cost and Videos", href: "/cost-and-videos" },
  { label: "Veterans", href: "/veterans" },
  { label: "Partners", href: "/partners" },
  { label: "Board and Staff", href: "/board-and-staff" },
];

const applyLinks: { label: string; href: string }[] = [
  { label: "Service dog application", href: "/service-dog-application" },
  { label: "Therapy dog application", href: "/therapy-dog-application" },
  { label: "Pet dog application", href: "/pet-dog-application" },
];

function ApplyDropdown() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = () => setOpen(false);
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="apply-menu"
        id="apply-nav-trigger"
        onClick={() => setOpen((v) => !v)}
        className="btn-outline text-sm py-2 px-4 inline-flex items-center gap-1"
      >
        Apply
        <span className="text-xs opacity-70" aria-hidden>
          ▾
        </span>
      </button>
      {open ? (
        <ul
          id="apply-menu"
          role="menu"
          aria-labelledby="apply-nav-trigger"
          className="absolute right-0 top-full mt-1 min-w-[16rem] py-1.5 rounded-lg border border-fk9-border bg-fk9-surface shadow-lg z-[60]"
        >
          {applyLinks.map(({ label, href }) => (
            <li key={href} role="none">
              <Link
                role="menuitem"
                href={href}
                className="block px-4 py-2 text-sm text-foreground hover:bg-fk9-muted hover:text-fk9-primary transition-colors"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function HomeDropdown() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const close = () => setOpen(false);
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <li className="relative" ref={rootRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="home-sections-menu"
        id="home-nav-trigger"
        onClick={() => setOpen((v) => !v)}
        className="text-white hover:text-fk9-primary px-2 py-1 rounded transition-colors inline-flex items-center gap-1 font-medium"
      >
        Home
        <span className="text-xs opacity-70" aria-hidden>
          ▾
        </span>
      </button>
      {open ? (
        <ul
          id="home-sections-menu"
          role="menu"
          aria-labelledby="home-nav-trigger"
          className="absolute left-0 top-full mt-1 min-w-[12.5rem] py-1.5 rounded-lg border border-fk9-border bg-fk9-surface shadow-lg z-[60]"
        >
          {homeSectionLinks.map(({ label, href }) => (
            <li key={href + label} role="none">
              <Link
                role="menuitem"
                href={href}
                className="block px-4 py-2 text-sm text-foreground hover:bg-fk9-muted hover:text-fk9-primary transition-colors"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export default function Header() {
  return (
    <header className="bg-fk9-surface border-b border-fk9-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Faithfully K9 Service Dogs - Service Dog Training Colorado"
            width={109}
            height={112}
            className="h-12 w-auto object-contain"
            priority
          />
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">
              Faithfully K9 Service Dogs
            </h1>
            <p className="text-sm text-gray-500">Service Dog Training Colorado</p>
          </div>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-fk9-primary font-semibold">501(c)3 Nonprofit</span>
          <span className="text-gray-400">EIN 82-5255885</span>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/#donate" className="btn-primary text-sm py-2 px-4">
              Donate
            </Link>
            <ApplyDropdown />
          </div>
        </div>
      </div>
      <nav className="bg-black border-t border-neutral-800" aria-label="Main">
        <div className="max-w-6xl mx-auto px-4 py-2">
          <ul className="flex flex-wrap gap-1 md:gap-4 text-sm font-medium items-center">
            <HomeDropdown />
            {topLevelNav.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="text-white/90 hover:text-fk9-primary px-2 py-1 rounded transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
