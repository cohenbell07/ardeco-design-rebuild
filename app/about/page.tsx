import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About — A small Edmonton design-build studio",
  description:
    "ARdeco Design and Developments is a small Edmonton design-build team handling custom homes, renovations and legal basement suites — concept to handover.",
};

export default function AboutPage() {
  return (
    <>
      {/* HEADER */}
      <section className="bg-ardeco-950 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="text-taupe-300 text-xs font-bold uppercase tracking-[0.25em] mb-5">
              About the studio
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display text-white text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-3xl">
              A small Edmonton {" "}
              <span className="italic text-taupe-300">design-build studio.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-ardeco-100/85 text-lg leading-relaxed max-w-xl">
              One team handling design, build and finish under one roof —
              custom homes, renovations, legal basement suites and decks across
              Edmonton and the surrounding counties.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-bone-50 py-20 lg:py-28">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-stone-200">
                  <Image
                    src="/photos/V1_03713-Enhanced-NR.jpg"
                    alt="ARdeco custom home interior — open-plan living, dining and kitchen"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">Why we work this way</div>
                <h2 className="display text-stone-900 text-4xl md:text-5xl leading-[1.1] mb-6">
                  Designed to be photographed.
                </h2>
                <div className="space-y-5 text-stone-700 text-[17px] leading-[1.7] max-w-xl">
                  <p>
                    The work has to land like a magazine spread. That&apos;s the
                    bar — every layout decision, every material choice, every
                    detail at the door jamb. If it doesn&apos;t look right in
                    the final photo, it didn&apos;t work.
                  </p>
                  <p>
                    Keeping the team small is part of how we make that possible.
                    The same hands run the design, the build and the finish, so
                    nothing gets lost in the handoff. You get one project
                    manager, one schedule, one number to call — and a finished
                    project that looks like the references you walked in with.
                  </p>
                  <p>
                    Five stars across forty-five Google reviews. Edmonton owners,
                    real projects.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-bone-100 py-20 lg:py-28 border-y border-bone-300">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-14">
            <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
              How we work
            </div>
            <h2 className="display text-stone-900 text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Three things we don&apos;t {" "}
              <span className="italic text-ardeco-800">compromise on.</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            {[
              {
                title: "One team, all the way through",
                body: "Design, build and finish stay with the same crew. We don't trade you to a junior PM after sign-off, and we don't sub the finish to whoever's free.",
              },
              {
                title: "Slow at the front, fast at the back",
                body: "We spend the time up front to lock the drawings, the finishes and the schedule — so the build itself runs without surprises. The expensive mistakes happen on paper, not on site.",
              },
              {
                title: "Photographed at the end",
                body: "Every project gets shot by the same studio that does our portfolio. It keeps the bar high — and gives you the photos you'd actually want of your own house.",
              },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="border-t-2 border-taupe-500 pt-6">
                  <h3 className="display text-2xl text-stone-900 font-semibold mb-3">{p.title}</h3>
                  <p className="text-stone-600 text-[15px] leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bone-50 py-20 lg:py-24">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="display text-stone-900 text-3xl md:text-4xl lg:text-5xl leading-tight mb-7 max-w-2xl mx-auto">
              Got a project in mind?
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-ardeco-800 hover:bg-ardeco-900 text-white text-base font-semibold px-7 py-4 rounded-full transition"
            >
              Start the conversation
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
