import Header from "./components/Header";
import Footer from "./components/Footer";
import VideoCarousel from "./components/VideoCarousel";
import StaffCarousel from "./board-and-staff/StaffCarousel";
import { staff } from "./board-and-staff/staff";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Video carousel */}
        <section className="bg-fk9-muted py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <VideoCarousel />
          </div>
        </section>

        {/* Hero / Mission */}
        <section
          id="our-mission"
          className="bg-gradient-to-b from-fk9-muted to-background py-16 md:py-24 scroll-mt-28"
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="section-heading mb-6">Our Mission</h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Empower an individual with a disability to train a dog as their service dog,
              transforming both their lives. Faithfully K9 trains individuals with PTSD,
              mobility and hearing issues.
            </p>
            <p className="mt-4 text-fk9-primary font-semibold">Giving hope where there was no hope.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#donate" className="btn-primary">Donate with PayPal</a>
              <a href="tel:720-934-7378" className="btn-outline">Call 720-934-7378</a>
            </div>
          </div>
        </section>

        {/* Who is Faithfully K9 */}
        <section
          id="who-is-faithfully-k9"
          className="py-16 bg-fk9-surface scroll-mt-28"
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h3 className="text-xl font-bold text-fk9-primary mb-4">Thank You!</h3>
            <h4 className="text-lg font-semibold text-foreground mb-6">Who is Faithfully K9?</h4>
            <p className="text-gray-600 mb-6">
              Training is provided to civilians, veterans, and first responders to train their dogs.
            </p>
            <p className="text-gray-700 font-medium">
              Faithfully K9 does not charge Veterans or 1st Responders for training; we rely on
              donations, grants, and sponsors to offset these costs. Please donate today to help us
              continue our mission to give hope where there was no hope.
            </p>
          </div>
        </section>

        {/* About Us */}
        <section id="about-us" className="py-16 bg-fk9-section scroll-mt-28">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="section-heading mb-8">About Us</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Faithfully K9 Service Dogs was founded in 2018 to offer service dog training to
              individuals with a disability so they can train their dog to become their service dog.
              With wait lists at other organizations over 2 years, we help clients see the benefits
              of having a service dog right away—their dog is already with them and bonding.
            </p>
            <p className="text-gray-600 text-sm">
              Our service area: Superior/Flatirons Crossing to Aurora, Conifer to Castle Rock.
              Clients outside our area meet with us within that area.
            </p>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-16 bg-fk9-surface scroll-mt-28">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="section-heading mb-12">Our Services</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Service Dog Training",
                  desc: "Custom training to train you to train your dog to become your service dog with public access.",
                },
                {
                  title: "Therapy Dog Training",
                  desc: "Individualized training so your dog can provide therapy at schools, hospitals, hospice, and more.",
                },
                {
                  title: "Project HOPE",
                  desc: "Skilled Companion Dogs for First Responders to help mitigate anxiety, depression, and negative thoughts.",
                },
                {
                  title: "Pet Dog Training",
                  desc: "Personally tailored dog training in your home.",
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="p-6 rounded-xl border border-fk9-border bg-fk9-muted/50 hover:border-fk9-primary-light transition-colors"
                >
                  <h3 className="text-lg font-bold text-fk9-primary mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section id="our-team" className="py-16 bg-fk9-section scroll-mt-28">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="section-heading mb-4">Our Team</h2>
            <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
              Meet the experienced trainers and team behind Faithfully K9 Service Dogs, dedicated to
              empowering individuals with disabilities and veterans through service dog and therapy
              dog training.
            </p>
            <StaffCarousel staff={staff} />
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-fk9-teal text-foreground">
          <div className="max-w-4xl mx-auto px-4 flex flex-wrap justify-center gap-12 md:gap-16">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold">60</div>
<div className="text-foreground/80 text-sm uppercase tracking-wide mt-1">
              Years Combined Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold">242</div>
              <div className="text-foreground/80 text-sm uppercase tracking-wide mt-1">
                Dog/Handler Teams
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact-us" className="py-16 bg-fk9-section scroll-mt-28">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="section-heading mb-8">Contact Us</h2>
            <p className="text-2xl font-bold text-foreground mb-2">
              <a href="tel:720-934-7378" className="hover:text-fk9-primary transition-colors">
                720-934-7378
              </a>
            </p>
            <p className="text-gray-600 mb-4">
              Our Mailing Address (not a storefront)
              <br />
              25587 Conifer Rd., Suite 105 #129, Conifer, CO 80433
            </p>
            <p className="text-gray-600">
              <a
                href="mailto:faithfullyk9@yahoo.com"
                className="text-fk9-primary font-medium hover:underline"
              >
                faithfullyk9@yahoo.com
              </a>
            </p>
            <p className="mt-8 text-lg text-foreground font-medium">
              Don&apos;t hesitate to ask any questions. Please reach out for more information.
            </p>
          </div>
        </section>

        {/* Donate CTA */}
        <section id="donate" className="py-16 bg-fk9-surface border-t border-fk9-border scroll-mt-28">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-xl font-bold text-fk9-primary mb-4">Donate</h2>
            <p className="text-gray-600 mb-6">
              Checks can be sent to: Faithfully K9 Service Dogs, 25587 Conifer Rd. Suite 105 #129,
              Conifer CO 80433.
            </p>
            <a href="https://www.paypal.com" className="btn-primary" target="_blank" rel="noopener noreferrer">
              Donate with PayPal
            </a>
          </div>
        </section>

        <section id="tribute" className="py-16 bg-fk9-section border-t border-fk9-border scroll-mt-28">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="section-heading mb-4">Tribute</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Make a gift in honor or memory of someone special and support Faithfully K9&apos;s mission
              to give hope where there was no hope.
            </p>
            <a href="#donate" className="btn-outline text-sm">
              Give a tribute gift
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
