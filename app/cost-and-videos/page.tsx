import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import VideoCarousel from "../components/VideoCarousel";

export const metadata: Metadata = {
  title: "Cost and Videos | Faithfully K9 Service Dogs",
  description:
    "Faithfully K9 service dog, therapy dog, and pet training rates. One-on-one sessions in your home or community. We accept checks, PayPal, Square, cards, Venmo, and cash.",
};

const veteranPricing = {
  title: "Veteran and 1st Responder",
  body:
    "Veterans and 1st Responders have given so much; it's our opportunity to give back by offering them service dog training at no charge.",
};

const sessionPricing = [
  { title: "Service Dog Civilian", price: "$85 per session" },
  { title: "Therapy Dog", price: "$85 per session" },
  { title: "Pet Dog Training", price: "$100 per session" },
] as const;

export default function CostAndVideosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 w-full">
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <h1 className="section-heading mb-6">Cost and Videos</h1>
          <h2 className="text-xl md:text-2xl font-bold text-foreground text-center mb-4">
            Sessions are one on one in the home or in the area in which the client lives
          </h2>
          <p className="text-center text-gray-700 font-semibold mb-10">
            We accept personal checks, PayPal, Square, Credit Cards, Venmo and Cash
          </p>

          <div className="p-6 md:p-8 rounded-xl border border-fk9-primary bg-fk9-section mb-8 text-center md:text-left">
            <h3 className="text-lg font-bold text-fk9-primary mb-3">{veteranPricing.title}</h3>
            <p className="text-gray-700 leading-relaxed max-w-3xl md:mx-0 mx-auto">
              {veteranPricing.body}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sessionPricing.map((row) => (
              <div
                key={row.title}
                className="p-6 rounded-xl border border-fk9-border bg-fk9-muted/50 hover:border-fk9-primary-light transition-colors flex flex-col"
              >
                <h3 className="text-lg font-bold text-fk9-primary mb-2">{row.title}</h3>
                <p className="text-2xl font-bold text-foreground mt-auto">{row.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-fk9-muted py-12 md:py-16 border-t border-fk9-border">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="section-heading mb-8">Videos</h2>
            <VideoCarousel />
            <p className="text-center text-sm text-gray-600 mt-6 font-medium">
              How to teach your puppy to walk beside you
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
