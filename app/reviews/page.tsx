import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Reviews — Five stars across forty-five Edmonton owners",
  description:
    "Real Google reviews from ARdeco Design and Developments clients across Edmonton — custom homes, renovations and legal basement suites.",
};

const REVIEWS = [
  { where: "Custom home build · Edmonton", body: "ARdeco took our project from sketches we'd been carrying around for years to a finished home that actually looks better than the references. Communication was steady, finishes are tight, and they handled the trades in a way that took the stress off us." },
  { where: "Whole-home renovation · St. Albert", body: "We hired ARdeco for a full reno after one quote that 'sounded okay' fell apart with another builder. The difference was obvious within the first week — drawings, permits, schedule, all of it managed. The result feels like the house we'd always wanted." },
  { where: "Legal basement suite · Edmonton", body: "Did a legal suite with ARdeco for our parents to live in. They handled every code requirement and the suite reads like a small modern apartment, not a basement. Already covered the build in rent in our heads." },
  { where: "Kitchen renovation · Sherwood Park", body: "Best contractor experience we've had. Showed up when they said, finished when they said, no surprise costs. The kitchen is the room we spend all our time in now." },
  { where: "Bathroom renovation · Edmonton", body: "Small project for them but treated like a big one. Tile work is genuinely the cleanest I've seen in person." },
  { where: "Custom home · Spruce Grove", body: "We were told a year-long custom build would feel chaotic. It didn't — at all. Steady weekly updates, clean site, every trade respected the place. Already recommending them to two friends." },
];

export default function ReviewsPage() {
  return (
    <>
      {/* HEADER */}
      <section className="bg-ardeco-950 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="text-taupe-300 text-xs font-bold uppercase tracking-[0.25em] mb-5">
              ★★★★★ 5.0 Google rated
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display text-white text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-3xl">
              Forty-five reviews. {" "}
              <span className="italic text-taupe-300">Every one of them five stars.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-ardeco-100/85 text-lg leading-relaxed max-w-xl">
              Real Edmonton clients on real projects — custom homes, renos,
              basement suites and decks. Names withheld for privacy; the rest
              is what they wrote.
            </p>
          </Reveal>
        </div>
      </section>

      {/* REVIEW GRID */}
      <section className="bg-bone-50 py-20 lg:py-28">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <Reveal key={i} delay={(i % 3) * 0.06}>
                <figure className="h-full bg-white rounded-2xl p-7 ring-1 ring-stone-200 flex flex-col">
                  <div className="text-taupe-500 mb-4 tracking-widest">★★★★★</div>
                  <blockquote className="text-stone-800 text-[15px] leading-relaxed mb-6 flex-1">
                    &ldquo;{r.body}&rdquo;
                  </blockquote>
                  <figcaption className="text-xs text-stone-500 uppercase tracking-wider">
                    {r.where}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=ARdeco%20Design%20and%20Developments%20Corp.&query_place_id=ChIJmVBmT_IloFMRE2aTvhnK2qE"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-ardeco-800 font-bold uppercase tracking-wider text-sm hover:text-taupe-500 transition"
            >
              See all reviews on Google →
            </a>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bone-100 border-y border-bone-300 py-20 lg:py-24">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="display text-stone-900 text-3xl md:text-4xl lg:text-5xl leading-tight mb-7 max-w-2xl mx-auto">
              Be the next one.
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
