import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Service Dog Application | Faithfully K9 Service Dogs",
  description:
    "Apply for service dog training with Faithfully K9—requirements for clients with or without a dog, program expectations, fees, and how to submit your application.",
};

const checklistItems = [
  "Does your dog enjoy being around people? A service dog must be relaxed around children, toddlers, people wearing hats, flowing clothes, people in wheelchairs, with canes etc.",
  "Does your dog love people too much? A service dog must not solicit attention from people.",
  "Does your dog get very excited when children are running or screaming in play? A service dog must be calm and ignore their surroundings.",
  "Does your dog bark at people or at other dogs on leash? Service dogs must be quiet and not react to people who are inappropriate or dogs who are growling or barking at them.",
  "Is your dog afraid of sudden loud noises? Service dogs can have a quick reaction but must be able to readjust quickly.",
  "Is your dog comfortable in public? Does your dog tuck their tail, lick their lips or have sweaty paws when in public? These are signs of stress.",
  "Does your dog pay attention to you? Service dogs have to be more interested in their person than on their surroundings.",
  "Does your dog have a strong prey drive? Service dogs should ignore squirrels, rabbits and other animals.",
];

function MinimumRequirements() {
  return (
    <div className="rounded-xl border border-fk9-border bg-fk9-muted/40 px-4 py-3 my-6 text-sm text-gray-800">
      <h3 className="font-bold text-fk9-primary mb-2 uppercase tracking-wide text-xs">
        Minimum requirements
      </h3>
      <ul className="space-y-1 list-disc list-inside">
        <li>Must have recommendation from a medical professional</li>
        <li>Must show DD214 or proof of Active Duty (Veterans or Active Duty)</li>
      </ul>
    </div>
  );
}

export default function ServiceDogApplicationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="section-heading mb-10">Service dog application</h1>

        {/* With a dog */}
        <section className="mb-14" aria-labelledby="with-dog-heading">
          <h2 id="with-dog-heading" className="text-xl font-bold text-foreground mb-4">
            For those with a dog
          </h2>
          <MinimumRequirements />

          <figure className="my-8 rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm max-w-sm mx-auto sm:max-w-none">
            <Image
              src="/service-dog-application/with-dog.png"
              alt="Client with their dog"
              width={328}
              height={424}
              className="w-full h-auto"
              sizes="(max-width: 640px) 100vw, 400px"
            />
          </figure>

          <p className="font-semibold text-foreground my-6">
            Weekend training is not available and evening hours are available on a limited basis.
          </p>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Faithfully K9&apos;s mission is to empower individuals with disabilities to train a dog
              as their service dog, transforming both their lives.
            </p>
            <p>
              Dog training strengthens the bond between you and your best friend. Clicker training
              allows you to mark your dog&apos;s behavior, giving them a better understanding of what it
              is that you want. Creating a positive atmosphere for learning gives your dog the
              opportunity to excel. Pawsitive training—connections from the heart!
            </p>
            <p>
              Faithfully K9 trains dog teams for individuals with PTSD and mobility issues. We are very
              experienced in working with dog teams who are seeking to experience more independence and
              to enrich both the lives of the human and their dog partner.
            </p>
            <p>
              References are required from a medical professional indicating that a service dog would
              help to mitigate a prospective client&apos;s disability.
            </p>
            <p>
              If you believe your dog could become your service dog, there are a few things you should
              consider. It takes a certain temperament for a dog to be comfortable in public.
            </p>
            <p>
              Training is $85.00 per one-hour session, which is approximately half of our cost. As a
              struggling non-profit, we appreciate any donations made above our session fees. Our
              veteran, active duty, and 1st responder clients have given so much to our country;
              therefore we do not charge them for training. Sponsors and donors offset costs for
              veteran and 1st responder training. Sponsorships for service dog teams are $10,000—this
              covers the total cost of training a service dog. Additionally, a one-time $17.00 fee will
              be charged for a background check, regardless of status.
            </p>
            <p>
              To be successful in our program, you must be willing to work with your dog a minimum of
              30 minutes every day. We train you to train your dog using clicker training with treats.
              We only use positive reinforcement; we do not use e-collars, choke collars, pinch collars,
              etc. Training with your trainer is once a week for an hour. The majority of training is
              done in public with a minimum of 30 hours in public—15 of those hours must be with your
              trainer. Completion of our program requires 100 hours of training including those 30
              minutes you work with your dog every day, completion of the manual training, video
              training, required location evaluations, passing the AKC Good Citizens Test, and passing
              our public assessment. There are many locations that are required for training, ensuring
              that your dog is exposed to as many environments, noises, and people as possible. Service
              dog teams must be in the program for a minimum of 6 months. Seven to twelve months for
              adult dogs is a good estimate, and over a year for puppies; however, sometimes it takes
              longer if any issues arise.
            </p>
          </div>

          <h3 className="text-lg font-bold text-fk9-primary mt-10 mb-4">
            Here is a checklist to help you decide if your dog would excel and be happy as a service
            dog.
          </h3>
          <ul className="space-y-3 text-gray-700 list-disc pl-5 leading-relaxed">
            {checklistItems.map((item) => (
              <li key={item.slice(0, 40)}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-gray-700 font-medium">
            Dogs who are aggressive towards people and/or dogs are not a good candidate and will not
            be accepted into our program.
          </p>

          <div className="mt-12 pt-10 border-t border-fk9-border">
            <h3 className="text-lg font-bold text-fk9-primary mb-2">Application</h3>
            <h4 className="text-base font-semibold text-foreground mb-4">Medical form</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Please download and fill out the application PDF and e-mail it to:{" "}
              <a
                href="mailto:faithfullyk9@yahoo.com"
                className="text-fk9-primary font-semibold hover:underline"
              >
                faithfullyk9@yahoo.com
              </a>
              .
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              In the subject of the e-mail, put:{" "}
              <span className="font-medium text-foreground">
                [First Name] [Last Name] Application
              </span>
              <br />
              <span className="text-sm text-gray-600">Example: John Doe Application</span>
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              (If you are a Veteran or Active Duty please specify.) Veterans are asked to e-mail a copy
              of their DD214.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The medical form needs to be sent to your medical professional to fill out and mail to
              us; the address is at the top of the medical PDF form.
            </p>
            <p className="mt-4 text-sm text-gray-600">
              If you need the application or medical form files, request them by e-mail—we will send
              the current PDFs.
            </p>
          </div>

          <figure className="mt-10 rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm">
            <Image
              src="/service-dog-application/jess-sig-heads-together.jpg"
              alt="Dog team training moment"
              width={600}
              height={450}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </figure>
        </section>

        {/* Without a dog */}
        <section className="border-t border-fk9-border pt-12" aria-labelledby="without-dog-heading">
          <h2 id="without-dog-heading" className="text-xl font-bold text-foreground mb-4">
            For those without a dog
          </h2>
          <MinimumRequirements />

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              We can help you evaluate a dog that you feel would be a good fit for a service dog. We
              encourage you to look at{" "}
              <a
                href="https://www.petfinder.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fk9-primary font-medium hover:underline"
              >
                Petfinder
              </a>{" "}
              for rescues. If you find a rescue you would like to work with, it&apos;s a good idea to
              register with them so that you are ready to go if you find a dog that you are interested
              in. The same goes for a breeder—many breeders have waiting lists and you want to get on
              it! If you are considering a breeder, make sure that they are socializing their puppies
              from birth.
            </p>
            <p>
              Training is $85.00 per session. This is half of the cost. Our veterans and active duty
              clients have given so much to our country; therefore we do not charge them for training.
              Sponsors and donors offset costs for veteran and 1st responder training. Sponsorships for
              a service dog team are $10,000—this covers the total cost of training a service dog. If
              you are a veteran, active duty, or 1st responder, services are at no cost. Additionally,
              a one-time $17.00 fee will be charged for a background check for criminal history,
              regardless of status.
            </p>
            <p>
              A virtual meet will be scheduled to find out more about the dog you are looking for; this
              session will be $35.00. In-person evaluations of dogs will be $85.00; virtual evaluations
              will be $35.00.
            </p>
          </div>

          <figure className="my-10 rounded-xl overflow-hidden border border-fk9-border bg-fk9-surface shadow-sm">
            <Image
              src="/service-dog-application/without-dog.jpg"
              alt="Evaluating a potential service dog"
              width={692}
              height={632}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 692px"
            />
          </figure>

          <h3 className="text-lg font-bold text-fk9-primary mb-4">Application</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Use the same application and medical form process described above. E-mail completed
            materials to{" "}
            <a
              href="mailto:faithfullyk9@yahoo.com"
              className="text-fk9-primary font-semibold hover:underline"
            >
              faithfullyk9@yahoo.com
            </a>{" "}
            with the subject line format{" "}
            <span className="font-medium text-foreground">[First Name] [Last Name] Application</span>.
          </p>
          <Link href="/#contact-us" className="btn-outline text-sm inline-flex">
            Contact us with questions
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
