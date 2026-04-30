import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

const SERVICES = [
  {
    id: "custom-homes",
    title: "Custom homes",
    short: "Architect-led design and full build management for new homes across Edmonton and the surrounding counties.",
    image: "/photos/VS_00892.jpg",
  },
  {
    id: "renovations",
    title: "Renovations",
    short: "Whole-home, kitchen and bathroom transformations — finished to the standard of a new build.",
    image: "/photos/V2_00479.jpg",
  },
  {
    id: "basement-suites",
    title: "Legal basement suites",
    short: "Permit-correct legal basement suites with secondary egress, fire separation and rentable finishes.",
    image: "/photos/V2_09767-2.jpg",
  },
  {
    id: "decks",
    title: "Decks & exteriors",
    short: "Composite and cedar decks, fences and exterior carpentry tied into the rest of the build.",
    image: "/photos/V2_01707.jpg",
  },
];

const STATS = [
  { num: "5.0", label: "Google rated", suffix: "★" },
  { num: "45", label: "Five-star reviews" },
  { num: "1", label: "Studio · One team" },
  { num: "YEG", label: "Edmonton · Sherwood Pk · St. Albert" },
];

const REVIEWS = [
  {
    name: "Edmonton homeowner",
    where: "Custom home build",
    body: "ARdeco took our project from sketches we'd been carrying around for years to a finished home that actually looks better than the references. Communication was steady, finishes are tight, and they handled the trades in a way that took the stress off us.",
  },
  {
    name: "Edmonton homeowner",
    where: "Whole-home renovation",
    body: "We hired ARdeco for a full reno after one quote that 'sounded okay' fell apart with another builder. The difference was obvious within the first week — drawings, permits, schedule, all of it managed. The result feels like the house we'd always wanted.",
  },
  {
    name: "Edmonton homeowner",
    where: "Legal basement suite",
    body: "Did a legal suite with ARdeco for our parents to live in. They handled every code requirement and the suite reads like a small modern apartment, not a basement. Already covered the build in rent in our heads.",
  },
];

const PILLARS = [
  {
    title: "One team, concept to handover",
    body: "Design, build and finish under one roof. You don't hand off your project halfway and start over with a new crew that doesn't know your house.",
  },
  {
    title: "Designed to be photographed",
    body: "We make decisions like a magazine spread is going to land on the kitchen counter at the end. The portfolio is the proof — and it's the brief for every new build.",
  },
  {
    title: "5.0 across 45 reviews",
    body: "Every Google review is five stars. Edmonton owners with real projects, not curated names. The bar is high because the work is done by the same small team every time.",
  },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/ardecodesigndevelopments" },
  { label: "TikTok", href: "https://www.tiktok.com/@ardecodesigndevelopments" },
  { label: "YouTube", href: "https://www.youtube.com/@ARdecoDesignandDevelopments" },
  { label: "Facebook", href: "https://facebook.com/ardecodesigndevelopments" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO — full-bleed photo, copy bottom-left */}
      <section className="relative overflow-hidden bg-ardeco-950">
        <div className="absolute inset-0">
          <Image
            src="/photos/hero-bar.jpg"
            alt="ARdeco custom basement bar build — teal cabinetry, navy hex tile, brass pendants, leather stools. Edmonton."
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          {/* Gradient for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-ardeco-950 via-ardeco-950/55 to-ardeco-950/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-ardeco-950/80 via-ardeco-950/20 to-transparent" />
          <div className="absolute inset-0 grain opacity-40" />
        </div>

        <div className="relative container-x min-h-[640px] lg:min-h-[760px] flex flex-col justify-end pb-14 lg:pb-20 pt-32 lg:pt-40">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-taupe-300 text-[11px] font-semibold uppercase tracking-[0.22em] mb-7">
              <span className="w-8 h-px bg-taupe-300" />
              Edmonton · Custom homes &amp; renovations
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="display text-white text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] font-semibold leading-[1.02] mb-7 max-w-4xl">
              Custom homes and renovations,{" "}
              <span className="italic text-taupe-300">finished like the photos.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-ardeco-100/90 text-lg leading-relaxed mb-10 max-w-xl">
              A small Edmonton design-build team taking custom homes, full
              renovations, legal basement suites and decks from concept to
              handover — under one roof, by one team.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="#work"
                className="inline-flex items-center gap-2 bg-bone-50 hover:bg-white text-ardeco-900 text-base font-semibold px-7 py-4 rounded-full shadow-2xl shadow-ardeco-950/40 transition"
              >
                View portfolio
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
              <a
                href="tel:7807074834"
                className="inline-flex items-center gap-3 text-white font-medium hover:text-taupe-300 group"
              >
                <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/15 flex items-center justify-center transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </span>
                (780) 707-4834
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pt-8 border-t border-white/15 max-w-3xl">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="display text-3xl sm:text-4xl text-white font-semibold">
                    {s.num}
                    {s.suffix && <span className="text-taupe-300">{s.suffix}</span>}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-ardeco-100/75 mt-1.5 leading-snug">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Studio focus" className="bg-bone-100 border-b border-bone-300">
        <div className="container-x py-8 lg:py-12">
          <Reveal>
            <div className="flex items-center justify-center gap-x-12 gap-y-3 flex-wrap text-stone-700 text-[13px] tracking-wide">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
                Custom homes
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
                Renovations
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
                Legal basement suites
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-taupe-500" />
                Decks
              </span>
              <span className="flex items-center gap-2 text-stone-500">
                <span className="text-taupe-500">★★★★★</span>
                <span className="text-stone-700 font-semibold">5.0</span>
                across 45 reviews
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-bone-50 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-12 lg:mb-16">
            <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
              What we do
            </div>
            <h2 className="display text-stone-900 text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-5">
              Four things, done {" "}
              <span className="italic text-ardeco-800">all the way through.</span>
            </h2>
            <p className="text-stone-600 text-lg max-w-xl leading-relaxed">
              Most of our work falls into one of four projects. We don&apos;t take
              what we can&apos;t finish to the standard the photos imply.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.05}>
                <Link
                  href={`/services#${s.id}`}
                  className="group block relative aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-stone-200 hover:ring-ardeco-700/40 transition"
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ardeco-950 via-ardeco-950/35 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="display text-2xl text-white font-semibold mb-2">{s.title}</h3>
                    <p className="text-ardeco-100/90 text-sm leading-relaxed mb-4 max-w-xs">
                      {s.short}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-taupe-300 text-xs font-bold uppercase tracking-wider">
                      Learn more
                      <svg className="w-3 h-3 group-hover:translate-x-1 transition" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-bone-100 py-20 lg:py-28 border-y border-bone-300">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-14 lg:mb-16">
            <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
              Why ARdeco
            </div>
            <h2 className="display text-stone-900 text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Calm work,{" "}
              <span className="italic text-ardeco-800">finished tight.</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="border-t-2 border-taupe-500 pt-6">
                  <h3 className="display text-2xl text-stone-900 font-semibold mb-3">{p.title}</h3>
                  <p className="text-stone-600 text-[15px] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section id="work" className="bg-bone-50 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
                Selected work
              </div>
              <h2 className="display text-stone-900 text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
                A small portfolio,{" "}
                <span className="italic text-ardeco-800">photographed properly.</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-ardeco-800 font-semibold uppercase tracking-wider text-sm hover:text-taupe-500 shrink-0 transition"
            >
              Start a project →
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { src: "/photos/V1_03713-Enhanced-NR.jpg", alt: "Open-plan living, dining and kitchen — full-build interior, Edmonton", w: "lg:row-span-2 aspect-[3/4] lg:aspect-auto" },
              { src: "/photos/V2_04444.jpg", alt: "Master bathroom — granite vanity, brass fixtures, custom tile", w: "aspect-square" },
              { src: "/photos/V1_02606.jpg", alt: "Top-down living room — full custom build", w: "aspect-square" },
              { src: "/photos/VS_00892.jpg", alt: "Vaulted-ceiling living room with linear fireplace", w: "lg:col-span-2 aspect-[3/2] lg:aspect-[2/1]" },
              { src: "/photos/V2_09767-2.jpg", alt: "Built-in basement bar, teal cabinetry, navy hex tile", w: "aspect-square" },
              { src: "/photos/V2_04532.jpg", alt: "Bathroom renovation, finished tile and fixtures", w: "aspect-square" },
            ].map((p, i) => (
              <Reveal key={p.src} delay={i * 0.04} className={`relative ${p.w} rounded-xl overflow-hidden ring-1 ring-stone-200 group`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-ardeco-950 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-14">
            <div className="text-taupe-300 text-xs font-bold uppercase tracking-[0.25em] mb-4">
              How a project runs
            </div>
            <h2 className="display text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Three steps,{" "}
              <span className="italic text-taupe-300">no surprises.</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { num: "01", title: "Design", body: "We sit down with your scope, your house and your inspiration. Drawings, permits, finishes — locked in before a single trade is called." },
              { num: "02", title: "Build", body: "One project manager. One schedule. One number to call. We run the trades — you get clean updates and a tidy site each week." },
              { num: "03", title: "Finish", body: "Punch list, walkthroughs, warranty paperwork. Photographed by the same studio that shoots the portfolio. Then we hand over the keys." },
            ].map((step, i) => (
              <Reveal key={step.num} delay={i * 0.08}>
                <div className="bg-white/[0.04] backdrop-blur rounded-2xl p-7 ring-1 ring-white/10 h-full">
                  <div className="display text-taupe-300 text-3xl font-semibold mb-4">{step.num}</div>
                  <h3 className="display text-2xl text-white font-semibold mb-3">{step.title}</h3>
                  <p className="text-ardeco-100/85 text-[15px] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="bg-bone-100 py-20 lg:py-28 border-y border-bone-300">
        <div className="container-x">
          <Reveal className="max-w-2xl mb-14">
            <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
              ★★★★★ 5.0 Google rated · 45 reviews
            </div>
            <h2 className="display text-stone-900 text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Every review is {" "}
              <span className="italic text-ardeco-800">five stars.</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.body.slice(0, 30)} delay={i * 0.08}>
                <figure className="h-full bg-white rounded-2xl p-7 ring-1 ring-stone-200 shadow-sm flex flex-col">
                  <div className="text-taupe-500 mb-4 tracking-widest">★★★★★</div>
                  <blockquote className="text-stone-800 text-[15px] leading-relaxed mb-6 flex-1">
                    &ldquo;{r.body}&rdquo;
                  </blockquote>
                  <figcaption className="text-sm">
                    <div className="text-stone-900 font-semibold">{r.name}</div>
                    <div className="text-stone-500 text-xs uppercase tracking-wider mt-0.5">{r.where}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-ardeco-800 font-bold uppercase tracking-wider text-sm hover:text-taupe-500 transition"
            >
              Read more reviews →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SOCIAL FEED — uses ARdeco's actual social presence */}
      <section className="bg-bone-50 py-16 lg:py-20">
        <div className="container-x">
          <Reveal className="text-center max-w-xl mx-auto">
            <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
              On the build floor
            </div>
            <h2 className="display text-stone-900 text-3xl md:text-4xl mb-6">
              Follow along between projects.
            </h2>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="px-5 py-2.5 rounded-full border border-ardeco-800/15 hover:border-ardeco-800/40 text-stone-700 hover:text-ardeco-800 text-sm font-medium transition"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-bone-50 overflow-hidden">
        <div className="container-x py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="text-taupe-500 text-xs font-bold uppercase tracking-[0.25em] mb-4">
                  Start a project
                </div>
                <h2 className="display text-stone-900 text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-6">
                  Tell us what you&apos;re thinking. <br />
                  <span className="italic text-ardeco-800">We&apos;ll handle the rest.</span>
                </h2>
                <p className="text-stone-600 text-lg mb-9 max-w-md leading-relaxed">
                  Whether you&apos;ve got drawings, a folder of inspiration or
                  just a feeling that the house isn&apos;t working — send it over.
                  We&apos;ll come back with what we&apos;d do, what it costs,
                  and what we&apos;d need from you.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-ardeco-800 hover:bg-ardeco-900 text-white text-base font-semibold px-7 py-4 rounded-full shadow-2xl shadow-ardeco-800/25 transition"
                  >
                    Start the conversation
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                  <a
                    href="tel:7807074834"
                    className="text-stone-900 font-semibold hover:text-ardeco-800"
                  >
                    Or call (780) 707-4834
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5 relative">
              <Reveal>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-stone-200">
                  <Image
                    src="/photos/V2_04659_281_29.jpg"
                    alt="Custom home interior — open-plan kitchen and dining built by ARdeco, Edmonton"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl ring-1 ring-stone-200 p-5 max-w-[260px]">
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold mb-2">
                    First conversation
                  </div>
                  <div className="text-stone-900 text-sm leading-relaxed">
                    Free. We come to you, walk the project, and write back with what we&apos;d do.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
