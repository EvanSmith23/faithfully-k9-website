import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Faithfully K9"
            width={109}
            height={112}
            className="h-8 w-auto object-contain"
          />
          <span className="font-semibold">Faithfully K9 Service Dogs</span>
        </Link>
        <div className="flex gap-6 text-sm">
          <a
            href="https://www.facebook.com/faithfullyk9servicedogs"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fk9-primary-light transition-colors"
          >
            Facebook
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fk9-primary-light transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
