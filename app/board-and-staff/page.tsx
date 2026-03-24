import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StaffCarousel from "./StaffCarousel";

export const metadata: Metadata = {
  title: "Board and Staff | Faithfully K9 Service Dogs",
  description:
    "Meet the trainers and team behind Faithfully K9 Service Dogs – experienced professionals dedicated to service dog and therapy dog training in Colorado.",
};

const staff = [
  {
    name: "Cathy Kowalski",
    title: "Founder, Executive Director and Trainer",
    initials: "CK",
    image: "/staff/cathy.jpg",
    bio: [
      "Cathy has been training dogs for many years, and trained service dogs for Freedom Service Dogs of America for 6 years. She has trained dogs of different breeds and temperaments for individuals with disabilities including mobility issues, and PTSD for veterans and civilians.",
      "Cathy and Sarah created a program at Freedom Service Dogs of America through a grant from the State of Colorado to work with veterans helping them train the dog they received. This program was a 3 month twice a week commitment involving the client learning how to use their dog as they trained the dog to help them continue on their path in life.",
      "She trained her own dog Cash to be a therapy dog and visited several locations bringing a smile to many faces.",
      "She is devoted to making training fun using the clicker method and positive reinforcement with treats. Having graduated over 50 service and therapy dogs, she has acquired many skills dealing with dogs and clients and enjoys sharing her talents.",
      "She was recently on a segment of the Dog Bowl on Animal Planet showing her training a dog and highlighting a dog she trained, Rommy, the first Decker's Dog.",
    ],
  },
  {
    name: "Chelsea Autrey",
    title: "Trainer",
    initials: "CA",
    image: "/staff/chelsea.jpg",
    bio: [
      "Dogs have been a part of Chelsea's life since she was born. Even from a young age, she loved when Sammy, a toy poodle, would spin for a treat which she called “dancing.”",
      "Chelsea's professional dog training career began in 2013, when she started cleaning kennels at Freedom Service Dogs. Two years later, Chelsea focused as a Service Dog Trainer and Adoption Coordinator, where she played a role in the training of service dogs while finding homes for those who did not succeed in the program.",
      "Following that, she worked with local clients who needed help with puppy development, behavior training, pet sitting, and behavior modification.",
      "Chelsea joined Faithfully K9 Service Dogs in January of 2024.",
    ],
  },
  {
    name: "Sarah Galassini",
    title: "Trainer",
    initials: "SG",
    image: "/staff/sarah.png",
    bio: [
      "Sarah first started her love of training dogs through 4-H with her Border Collie, teaching him obedience, tricks and agility.",
      "She graduated from the University of Washington, studying animal behavior and human psychology.",
      "For five years she managed a doggie daycare and transformed it into a \"Canine Activity Program,\" where the dogs rotated through various activities during the day as a more structured and healthier form of daycare. During this time she also taught obedience and pre-agility classes in the evenings.",
      "For ten years Sarah trained service and therapy dogs at Freedom Service Dogs of America. She had the role of Dog Training Director and graduated over 50 teams.",
    ],
  },
  {
    name: "Anne Burgess",
    title: "Trainer",
    initials: "AB",
    image: "/staff/anne.jpg",
    bio: [
      "After teaching in public schools and coaching athletics for many years, Anne switched to work in the dog world in 2004. She worked in the Animal Behavior Department at Dumb Friends League for 4 years, learning positive reinforcement training, helping dogs and cats become more adoptable, teaching new adopters how to work with their dogs, passing on her knowledge to volunteers, and counseling people through the behavior helpline to help with common cat and dog problems so animals could stay in their home and not be relinquished to shelters.",
      "Then she ran the two downtown Denver City Bark Dog Daycare and Boarding Facilities for 7 years, bringing her behavior and dog body language expertise to make the boarding and daycare experience more enjoyable and less stressful for both dogs, employees, and pet parents.",
      "After that she was hired by Freedom Service Dogs where she worked with both Cathy and Sarah before they left to found Faithfully K9. From 2017–2021, she placed over 20 dog teams with veterans living with PTSD, children living with autism, people living with mobility issues, and professional therapy dog teams performing animal assisted therapy in private practice and at schools.",
    ],
  },
  {
    name: "Dominic Medina",
    title: "Trainer",
    initials: "DM",
    image: "/staff/dominic.jpeg",
    bio: [
      "Dominic has a BA in Philosophy, Politics, Economics and Law.",
      "He's trained dozens of service and therapy dogs, including service dogs for psychiatric, mobility, neurocognitive disabilities, and medical alert, as well as therapy dogs who work in schools, hospitals, behavioral wellness centers, private practice therapist offices, juvenile detention facilities, and private businesses.",
      "Dominic prides himself on making high-quality, kind, and effective training methods practical, accessible, and fun for humans and dogs alike and aims to provide services that enrich and improve lives even beyond improving dog behavior!",
    ],
  },
];

export default function BoardAndStaffPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 md:py-16">
        <h1 className="section-heading mb-4">Board and Staff</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Meet the experienced trainers and team behind Faithfully K9 Service Dogs, dedicated to
          empowering individuals with disabilities and veterans through service dog and therapy dog
          training.
        </p>
        <StaffCarousel staff={staff} />
      </main>
      <Footer />
    </div>
  );
}
