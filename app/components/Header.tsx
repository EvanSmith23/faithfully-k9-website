import Link from "next/link";
import Image from "next/image";

const navItems: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Cost and Videos", href: "/#cost-and-videos" },
  { label: "Veterans", href: "/#veterans" },
  { label: "Partners", href: "/#partners" },
  { label: "About Us", href: "/#about-us" },
  { label: "Services", href: "/#services" },
  { label: "Board and Staff", href: "/board-and-staff" },
  { label: "Our Team", href: "/#our-team" },
  { label: "Contact Us", href: "/#contact-us" },
  { label: "Donate", href: "/#donate" },
  { label: "Tribute", href: "/#tribute" },
];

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
          <Link href="/#donate" className="btn-primary text-sm py-2 px-4">
            Donate
          </Link>
        </div>
      </div>
      <nav className="bg-fk9-muted border-t border-fk9-border">
        <div className="max-w-6xl mx-auto px-4 py-2">
          <ul className="flex flex-wrap gap-1 md:gap-4 text-sm font-medium">
            {navItems.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="text-foreground hover:text-fk9-primary px-2 py-1 rounded transition-colors"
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
