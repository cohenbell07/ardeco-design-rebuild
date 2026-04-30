import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "What we do — Custom homes, renovations, basement suites & decks",
  description:
    "ARdeco Design and Developments takes Edmonton custom homes, full renovations, legal basement suites and decks from concept to handover.",
};

const SERVICES = [
  {
    id: "custom-homes",
    eyebrow: "01",
    title: "Custom homes",
    body: "Architect-led design and full build management for new homes across Edmonton and the surrounding counties. We take projects from a blank lot to keys: site plan, drawings, permits, every trade, every finish, photographed when it's done.",
    bullets: [
      "Concept design and 3D visualisation",
      "Permit and inspection management",
      "All trades managed by one PM",
      "Final walkthroughs and warranty",
    ],
    image: "/photos/VS_00892.jpg",
  },
  {
    id: "renovations",
    eyebrow: "02",
    title: "Renovations",
    body: "Whole-home, kitchen and bathroom transformations in existing Edmonton homes. We handle structural work, layout changes and finish-grade rebuilds — finished to the same standard as our new builds.",
    bullets: [
      "Whole-home renovations",
      "Kitchen and bathroom rebuilds",
      "Structural and layout changes",
      "Material and finish sourcing",
    ],
    image: "/photos/V2_00479.jpg",
  },
  {
    id: "basement-suites",
    eyebrow: "03",
    title: "Legal basement suites",
    body: "Permit-correct legal basement suites built to Edmonton bylaws. Secondary egress, fire separation, sound separation, separate metering — and finishes that read as a small modern apartment, not a basement.",
    bullets: [
      "Code-correct legal suites",
      "Egress, fire and sound separation",
      "Permit and inspection handling",
      "Rentable, photographable finishes",
    ],
    image: "/photos/V2_09767-2.jpg",
  },
  {
    id: "decks",
    eyebrow: "04",
    title: "Decks & exteriors",
    body: "Composite and cedar decks, fences and exterior carpentry tied into the rest of the build. We bring the same finish-grade thinking to outdoor work — proper structure, clean fastening, materials that hold up.",
    bullets: [
      "Composite and cedar decks",
      "Fences and gates",
      "Pergolas and shade structures",
      "Exterior trim and detail work",
    ],
    image: "/photos/V2_01707.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-ardeco-950 pt-28 pb-20 lg:pt-36 lg:pb-28 relative overflow-hidden">
        <div className="container-x relative">
          <Reveal>
            <div className="text-taupe-300 text-xs font-bold uppercase tracking-[0.25em] mb-5">
              What we do
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display text-white text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-3xl">
              Four projects,{" "}
              <span className="italic text-taupe-300">done all the way through.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-ardeco-100/85 text-lg leading-relaxed max-w-xl">
              Most of our work falls into one of four projects. We don&apos;t take
              what we can&apos;t finish to the standard the photos imply.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICES — alternating */}
      <section className="bg-bone-50">
        {SERVICES.map((s, i) => (
          <div
            key={s.id}
            id={s.id}
            className={`scroll-mt-28 py-20 lg:py-28 ${i % 2 === 1 ? "bg-bone-100 border-y border-bone-300" : ""}`}
          >
            <div className="container-x">
              <div className={`grid lg:grid-cols-12 gap-10 lg:gap-14 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                  <Reveal>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-stone-200">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                </div>
                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                  <Reveal delay={0.1}>
                    <div className="display text-taupe-500 text-2xl font-semibold mb-3">{s.eyebrow}</div>
                    <h2 className="display text-stone-900 text-4xl md:text-5xl font-semibold leading-[1.1] mb-5">{s.title}</h2>
                    <p className="text-stone-700 text-[17px] leading-relaxed mb-7 max-w-xl">{s.body}</p>
                    <ul className="space-y-3 mb-9">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-stone-700 text-[15px]">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-taupe-500 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-ardeco-800 font-bold uppercase tracking-wider text-sm hover:text-taupe-500 transition"
                    >
                      Talk about a {s.title.toLowerCase()} project →
                    </Link>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* FINAL CTA */}
      <section className="bg-ardeco-950 py-20 lg:py-24">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="display text-white text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-6 max-w-2xl mx-auto">
              Not sure which one your project is?{" "}
              <span className="italic text-taupe-300">Start the conversation.</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-taupe-500 hover:bg-taupe-600 text-white text-base font-semibold px-7 py-4 rounded-full transition"
            >
              Tell us about it
              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
