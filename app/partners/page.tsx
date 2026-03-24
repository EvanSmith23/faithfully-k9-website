import type { Metadata } from "next";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";

const partnerLogos = [
  {
    src: "/partners/petco-foundation-badge.png",
    alt: "Petco Foundation site badge — Helping Heroes",
    width: 766,
    height: 384,
  },
  {
    src: "/partners/kong-logo.webp",
    alt: "KONG logo",
    width: 730,
    height: 230,
  },
  {
    src: "/partners/dpo-oneil-logo.png",
    alt: "DPO O'Neil logo",
    width: 1032,
    height: 288,
  },
  {
    src: "/partners/partner-badge.png",
    alt: "Supporting partner logo",
    width: 315,
    height: 315,
  },
] as const;

export const metadata: Metadata = {
  title: "Partners | Faithfully K9 Service Dogs",
  description:
    "Faithfully K9 thanks our generous supporters—foundations, businesses, and community partners who help us provide service dog training in Colorado.",
};

const partners = [
  "Petco Foundation",
  "Semper Fi Fund",
  "Conifer Newcomers and Neighbors",
  "KONG",
  "Benevity Community Impact Fund",
  "Fidelity Charitable",
  "Castle Rock High Noon Rotary",
  "Colorado Gives",
  "Community First",
  "AmazonSmile",
  "Kroger",
  "Network For Good",
  "Elizabeth Stampede",
  "Companions for Heroes",
  "American Legion",
  "Elks Club",
  "Shutterstock",
  "Blackbaud Giving Fund",
  "Vanguard Charitable",
  "Human Trafficking Taskforce",
  "Mountain Connection",
  "Pay Pal Giving Fund",
  "Key Bank",
  "Mountain Pet Grooming",
  "Southwest Veterinary Hospital",
  "Mountain Music Exchange",
  "Busters Natural Pet Supply",
  "Chow Down",
  "The Wild Game",
  "Latham Foundation",
  "Beau Jo's",
] as const;

export default function PartnersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-fk9-primary text-center mb-6">
          Faithfully K9 is grateful to our wonderful supporters
        </h1>
        <p className="text-center text-gray-700 leading-relaxed mb-10 max-w-2xl mx-auto">
          Thank you to the organizations below for their generous contributions or in-kind donations.
        </p>

        <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-8 items-center justify-items-center mb-12 py-6 sm:py-8 px-2 sm:px-4 md:px-8 rounded-xl border border-fk9-border bg-fk9-surface shadow-sm">
          {partnerLogos.map((logo) => (
            <div
              key={logo.src}
              className="flex items-center justify-center w-full min-h-[3rem] sm:min-h-[4.5rem] md:min-h-[5.5rem]"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="max-h-9 sm:max-h-14 md:max-h-[5.5rem] w-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <ul className="flex flex-wrap justify-center gap-2 md:gap-3">
          {partners.map((name) => (
            <li key={name}>
              <span className="inline-block rounded-lg border border-fk9-border bg-fk9-surface px-3 py-2 text-sm text-gray-700 shadow-sm">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
