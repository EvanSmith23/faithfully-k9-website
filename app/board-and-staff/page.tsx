import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StaffCarousel from "./StaffCarousel";
import { staff, type StaffMember } from "./staff";

export const metadata: Metadata = {
  title: "Board and Staff | Faithfully K9 Service Dogs",
  description:
    "Faithfully K9 board of directors and training staff—nonprofit service dog training in Colorado.",
};

const boardMembers = [
  { name: "Bryce Smith", role: "President" },
  { name: "Cathy Kowalski", role: "Vice President" },
  { name: "Marci Jasek", role: "Treasurer" },
  { name: "Kerri Stroupe", role: "Secretary" },
  { name: "Carla Mink", role: "Member" },
  { name: "Sarah Galassini", role: "Member" },
  { name: "Nancy Driver", role: "Member" },
  { name: "Diego Gonzalez", role: "Member" },
  { name: "Morgan Arrick", role: "Member" },
  { name: "Chelsea Autrey", role: "Member" },
  { name: "Amber McCool", role: "Member" },
] as const;

/** Staff trainers listed on the legacy board-and-staff page (order preserved). */
const boardPageStaffSpec: { name: string; title?: string }[] = [
  { name: "Cathy Kowalski", title: "Executive Director and Trainer" },
  { name: "Sarah Galassini" },
  { name: "Anne Burgess" },
  { name: "Chelsea Autrey" },
];

const boardPageStaff: StaffMember[] = boardPageStaffSpec.flatMap((spec) => {
  const member = staff.find((s) => s.name === spec.name);
  if (!member) return [];
  return [{ ...member, title: spec.title ?? member.title }];
});

export default function BoardAndStaffPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="section-heading mb-10">Board and Staff</h1>

        <section className="mb-14" aria-labelledby="staff-heading">
          <h2
            id="staff-heading"
            className="text-lg font-bold text-fk9-primary mb-8 tracking-wide uppercase"
          >
            Staff
          </h2>
          <StaffCarousel staff={boardPageStaff} />
        </section>

        <section className="border-t border-fk9-border pt-12" aria-labelledby="board-members-heading">
          <h2
            id="board-members-heading"
            className="text-lg font-bold text-fk9-primary mb-6 tracking-wide uppercase"
          >
            Board Members
          </h2>
          <ul className="space-y-2.5 text-gray-700">
            {boardMembers.map(({ name, role }) => (
              <li key={name}>
                <span className="font-semibold text-foreground">{name}</span>
                <span className="text-gray-500">, </span>
                {role}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
