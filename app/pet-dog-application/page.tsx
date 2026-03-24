import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Pet Dog Application | Faithfully K9 Service Dogs",
  description:
    "Apply for pet dog training with Faithfully K9—submit your contact and dog information through our secure form.",
};

const SALESFORCE_WEB_TO_LEAD =
  "https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DVa000005MT0V";
const ORG_ID = "00DVa000005MT0V";

function defaultRetUrl() {
  return (
    process.env.NEXT_PUBLIC_SALESFORCE_RET_URL?.trim() ||
    "https://faithfully-k9-website.vercel.app/"
  );
}

const fieldClass =
  "w-full border border-fk9-border rounded-lg px-3 py-2 text-sm text-foreground bg-fk9-surface focus:outline-none focus:ring-2 focus:ring-fk9-primary focus:ring-offset-1";
const labelClass = "block text-sm font-medium text-foreground mb-1";

export default function PetDogApplicationPage() {
  const retURL = defaultRetUrl();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="section-heading mb-4">Pet dog application</h1>
        <p className="text-center text-gray-600 text-sm mb-10 max-w-md mx-auto">
          Tell us about you and your dog. Fields marked with standard labels map to our intake
          system. After you submit, you&apos;ll be returned to the Faithfully K9 site.
        </p>

        <form
          action={SALESFORCE_WEB_TO_LEAD}
          method="POST"
          className="space-y-5 rounded-xl border border-fk9-border bg-fk9-surface p-6 md:p-8 shadow-sm"
        >
          <input type="hidden" name="oid" value={ORG_ID} />
          <input type="hidden" name="retURL" value={retURL} />

          <div>
            <label htmlFor="first_name" className={labelClass}>
              First name
            </label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              maxLength={40}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="last_name" className={labelClass}>
              Last name
            </label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              maxLength={80}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="00NVa000003zxfl" className={labelClass}>
              Preferred nickname
            </label>
            <textarea id="00NVa000003zxfl" name="00NVa000003zxfl" wrap="soft" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="street" className={labelClass}>
              Street
            </label>
            <textarea id="street" name="street" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="city" className={labelClass}>
              City
            </label>
            <input id="city" name="city" type="text" maxLength={40} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="state" className={labelClass}>
              State / Province
            </label>
            <input id="state" name="state" type="text" maxLength={20} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="zip" className={labelClass}>
              Zip
            </label>
            <input id="zip" name="zip" type="text" maxLength={20} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>
            <input id="phone" name="phone" type="tel" maxLength={40} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="mobile" className={labelClass}>
              Mobile
            </label>
            <input id="mobile" name="mobile" type="tel" maxLength={40} className={fieldClass} />
          </div>

          <div className="flex items-center gap-2">
            <input id="00NVa000003zxhN" name="00NVa000003zxhN" type="checkbox" value="1" className="rounded border-fk9-border" />
            <label htmlFor="00NVa000003zxhN" className="text-sm text-gray-700">
              Do you text?
            </label>
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input id="email" name="email" type="text" maxLength={80} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zxiz" className={labelClass}>
              Emergency contact full name
            </label>
            <textarea id="00NVa000003zxiz" name="00NVa000003zxiz" wrap="soft" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zxkb" className={labelClass}>
              Relationship to applicant
            </label>
            <textarea id="00NVa000003zxkb" name="00NVa000003zxkb" wrap="soft" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zxmD" className={labelClass}>
              Emergency contact phone
            </label>
            <input
              id="00NVa000003zxmD"
              name="00NVa000003zxmD"
              type="tel"
              maxLength={40}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="00NVa000003zxnp" className={labelClass}>
              Emergency contact secondary phone
            </label>
            <input
              id="00NVa000003zxnp"
              name="00NVa000003zxnp"
              type="tel"
              maxLength={40}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="00NVa000003zxUT" className={labelClass}>
              Dog name
            </label>
            <textarea id="00NVa000003zxUT" name="00NVa000003zxUT" wrap="soft" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zwF5" className={labelClass}>
              Dog breed
            </label>
            <textarea id="00NVa000003zwF5" name="00NVa000003zwF5" wrap="soft" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zvXp" className={labelClass}>
              Dog age
            </label>
            <input id="00NVa000003zvXp" name="00NVa000003zvXp" type="text" className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zwTa" className={labelClass}>
              Dog color
            </label>
            <textarea id="00NVa000003zwTa" name="00NVa000003zwTa" wrap="soft" rows={2} className={fieldClass} />
          </div>

          <div>
            <label htmlFor="00NVa000003zpv8" className={labelClass}>
              Dog sex
            </label>
            <select id="00NVa000003zpv8" name="00NVa000003zpv8" title="Dog Sex" className={fieldClass}>
              <option value="">— None —</option>
              <option value="Male">Male</option>
              <option value="Femaile">Femaile</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="00NVa000003zszV"
              name="00NVa000003zszV"
              type="checkbox"
              value="1"
              className="rounded border-fk9-border"
            />
            <label htmlFor="00NVa000003zszV" className="text-sm text-gray-700">
              Is your dog a rescue?
            </label>
          </div>

          <div className="pt-4">
            <button type="submit" name="submit" className="btn-primary w-full sm:w-auto">
              Submit application
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
}
