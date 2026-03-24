import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import VideoCarousel from "../components/VideoCarousel";

export const metadata: Metadata = {
  title: "Veterans | Faithfully K9 Service Dogs",
  description:
    "Service dog and skilled companion training for Veterans at no charge when your disability is related to your service. Details on eligibility and GI Bill–based discounts.",
};

export default function VeteransPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="section-heading mb-8">Veterans</h1>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            One of the goals of Faithfully K9 Service Dogs has been to provide service dog training
            for Veterans to train their dog as their service dog at no charge. Approximately 60% of
            our clients are Veterans. Every day we get calls requesting our services. Any Veteran
            whose disability is related to their service time is provided with service dog or skilled
            companion training at no charge.
          </p>
          <p>
            In the event that their military service is less than 36 months, we will use the GI Bill
            to determine the discount based on time served in the military.
          </p>
          <p className="text-center">
            <span className="font-medium text-foreground">
              Please see the{" "}
              <Link href="/#services" className="text-fk9-primary font-semibold hover:underline">
                Services
              </Link>{" "}
              section
            </span>{" "}
            for further information on service dog training.
          </p>
        </div>

        <figure className="mt-10 max-w-3xl mx-auto">
          <div className="rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm">
            <Image
              src="/veterans/logo-with-stripes.png"
              alt="Faithfully K9 logo with American flag stripes"
              width={959}
              height={540}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
          <figcaption className="mt-3 text-center text-sm font-medium text-foreground">
            (For at least 36 months of military service)
          </figcaption>
        </figure>

        <aside
          className="mt-10 p-6 md:p-8 rounded-xl border border-fk9-border bg-fk9-muted/50"
          aria-labelledby="veteran-policy-heading"
        >
          <h2
            id="veteran-policy-heading"
            className="text-lg font-bold text-fk9-primary mb-4 text-center"
          >
            Veteran discounts &amp; service time
          </h2>
          <ul className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed list-none">
            <li>Veterans must have served more than 90 days to receive a discount.</li>
            <li>
              Those with less than 36 months of service will be charged based on time served and how
              the GI Bill addresses their service.
            </li>
            <li className="text-gray-600">
              (Example 50% for at least 6 months but less than 12 months of service)
            </li>
          </ul>
        </aside>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <figure className="rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm">
            <Image
              src="/veterans/img-e9028-edited.jpg"
              alt="Veteran with dog during Faithfully K9 training"
              width={570}
              height={760}
              className="w-full h-auto"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </figure>
          <figure className="rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm">
            <Image
              src="/veterans/bdc3bf5f-edited.jpg"
              alt="Veteran and service dog"
              width={584}
              height={778}
              className="w-full h-auto"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </figure>
          <figure className="rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm">
            <Image
              src="/veterans/512cf302-edited.jpg"
              alt="Veteran with dog outdoors"
              width={584}
              height={778}
              className="w-full h-auto"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </figure>
        </div>

        <section className="mt-16 pt-12 border-t border-fk9-border">
          <h2 className="section-heading mb-8">Videos</h2>
          <VideoCarousel />
        </section>
      </main>
      <Footer />
    </div>
  );
}
