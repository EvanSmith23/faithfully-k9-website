import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Therapy Dog Application | Faithfully K9 Service Dogs",
  description:
    "Apply for therapy dog training with Faithfully K9—requirements, program expectations, fees, and how to submit your therapy dog application in Colorado.",
};

const therapyChecklist = [
  "Does your dog enjoy being around people? A therapy dog must be relaxed around children, toddlers, people wearing hats, flowing clothes, people in wheelchairs, with canes etc.",
  "Does your dog love people too much? A therapy dog must be able to be calm in all situations.",
  "Does your dog get very excited when children are running or screaming in play? A therapy dog must be calm and comfortable in their surroundings.",
  "Does your dog bark at people or at other dogs on leash? Therapy dogs must be quiet and not react to people who are inappropriate or dogs who are growling or barking at them.",
  "Is your dog afraid of sudden loud noises? Therapy dogs can have a quick reaction but must be able to readjust quickly.",
  "Is your dog comfortable in public? Does your dog tuck their tail, lick their lips or have sweaty paws when in public? These are signs of stress.",
];

function MinReqWithDog() {
  return (
    <div className="rounded-xl border border-fk9-border bg-fk9-muted/40 px-4 py-3 my-6 text-sm text-gray-800">
      <h3 className="font-bold text-fk9-primary mb-2 uppercase tracking-wide text-xs">
        Minimum requirements
      </h3>
      <p>Dog must be comfortable with people and dogs.</p>
    </div>
  );
}

function MinReqGallery() {
  return (
    <div className="rounded-xl border border-fk9-border bg-fk9-muted/40 px-4 py-3 my-6 text-sm text-gray-800">
      <h3 className="font-bold text-fk9-primary mb-2 uppercase tracking-wide text-xs">
        Minimum requirements
      </h3>
      <p>Dogs must be comfortable with people and other dogs.</p>
    </div>
  );
}

const galleryImages = [
  { src: "/therapy-dog-application/heather-louis.jpg", alt: "Heather and Louis", w: 364, h: 514 },
  { src: "/therapy-dog-application/katie-dunkin.jpg", alt: "Katie Dunkin with dog", w: 414, h: 514 },
  { src: "/therapy-dog-application/dogs-hospital.jpeg", alt: "Therapy dogs in front of hospital", w: 476, h: 634 },
  { src: "/therapy-dog-application/ashley-winston.jpg", alt: "Ashley Winston with dog", w: 482, h: 470 },
  { src: "/therapy-dog-application/team.jpeg", alt: "Therapy dog team", w: 444, h: 592 },
  { src: "/therapy-dog-application/laura-daphne.jpg", alt: "Laura and Daphne", w: 372, h: 504 },
] as const;

export default function TherapyDogApplicationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="section-heading mb-10">Therapy dog application</h1>

        <section className="mb-14" aria-labelledby="with-dog-heading">
          <h2 id="with-dog-heading" className="text-xl font-bold text-foreground mb-4">
            For those with a dog
          </h2>
          <MinReqWithDog />

          <figure className="my-8 rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm max-w-md mx-auto">
            <Image
              src="/therapy-dog-application/dog-in-gown.jpeg"
              alt="Therapy dog in training"
              width={428}
              height={324}
              className="w-full h-auto"
              sizes="(max-width: 640px) 100vw, 428px"
            />
          </figure>

          <p className="font-semibold text-foreground my-6">
            Weekend training is not available and evening hours are available on a limited basis.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
            {galleryImages.map(({ src, alt, w, h }) => (
              <figure
                key={src}
                className="rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm"
              >
                <Image
                  src={src}
                  alt={alt}
                  width={w}
                  height={h}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </figure>
            ))}
            <figure className="rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm sm:col-span-2 max-w-md mx-auto w-full">
              <Image
                src="/therapy-dog-application/head-to-head.gif"
                alt="Therapy dogs head to head"
                width={480}
                height={640}
                unoptimized
                className="w-full h-auto"
              />
            </figure>
          </div>

          <MinReqGallery />
        </section>

        <section className="border-t border-fk9-border pt-12" aria-labelledby="without-dog-heading">
          <h2 id="without-dog-heading" className="text-xl font-bold text-foreground mb-6">
            For those without a dog
          </h2>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Dog training strengthens the bond between you and your best friend. Clicker training
              allows you to mark your dog&apos;s behavior, giving them a better understanding of what it
              is that you want. Creating a positive atmosphere for learning gives your dog the
              opportunity to excel. Pawsitive training—connections from the heart!
            </p>
            <p>
              To be successful in our program, you must be willing to work with your dog a minimum of
              30 minutes every day. We train you to train your dog using clicker training with treats.
              We only use positive reinforcement; we do not use e-collars, choke collars, pinch
              collars, etc. Training with your trainer is once a week for an hour. Training includes
              completion of the manual training, video training, required location evaluations, passing
              the AKC Good Citizens Test, and passing our therapy dog test. Training for therapy dogs is
              usually completed within 3 months, although if any behavior issues arise, it may take
              longer.
            </p>
          </div>

          <h3 className="text-lg font-bold text-fk9-primary mt-10 mb-4">
            Here is a checklist to help you decide if your dog would excel and be happy as a therapy
            dog.
          </h3>
          <ul className="space-y-3 text-gray-700 list-disc pl-5 leading-relaxed">
            {therapyChecklist.map((item) => (
              <li key={item.slice(0, 48)}>{item}</li>
            ))}
          </ul>

          <p className="mt-8 text-gray-700 leading-relaxed">
            If you do not already have a dog that might be a good fit for therapy, we can assist you in
            evaluating a dog. Training is $85.00 per session. This is half of the cost. As a struggling
            non-profit, we appreciate any donations made above our session fees. Sponsors and donors
            offset costs for all training.
          </p>
          <p className="mt-6 text-gray-700 leading-relaxed">
            All clients must go through a background check by SecureSearch which will be set up after an
            application is received.
          </p>

          <div className="mt-12 pt-8 border-t border-fk9-border">
            <h3 className="text-lg font-bold text-fk9-primary mb-2">Application</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Please download and fill out the PDF and e-mail it to:{" "}
              <a
                href="mailto:faithfullyk9@yahoo.com"
                className="text-fk9-primary font-semibold hover:underline"
              >
                faithfullyk9@yahoo.com
              </a>
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              In the subject of the e-mail, put:{" "}
              <span className="font-medium text-foreground">
                [First Name] [Last Name] Application
              </span>
            </p>
            <p className="text-gray-700 leading-relaxed mb-2">
              Example:{" "}
              <span className="font-medium text-foreground">
                John Doe Therapy Dog Application
              </span>
            </p>
            <p className="mt-6 text-sm text-gray-600">
              If you need the application PDF, request it by e-mail—we will send the current form.
            </p>
            <p className="mt-6 text-center text-gray-600 text-sm">
              <Link href="/#contact-us" className="text-fk9-primary font-medium hover:underline">
                Contact us
              </Link>{" "}
              with questions.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
