import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact — Start a project with ARdeco",
  description:
    "Tell us about your custom home, renovation, basement suite or deck. We'll come back within one business day.",
};

export default function ContactPage() {
  return (
    <>
      {/* HEADER */}
      <section className="bg-ardeco-950 pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="text-taupe-300 text-xs font-bold uppercase tracking-[0.25em] mb-5">
              Start a project
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display text-white text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-3xl">
              Tell us what you&apos;re thinking. <br />
              <span className="italic text-taupe-300">We&apos;ll handle the rest.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-ardeco-100/85 text-lg leading-relaxed max-w-xl">
              Drawings, a folder of inspiration, or just a feeling that the
              house isn&apos;t working — send it over. We come back within one
              business day with what we&apos;d do, what it costs, and what we&apos;d
              need from you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="bg-bone-50 py-20 lg:py-28">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5 space-y-7">
              <Reveal>
                <div className="bg-ardeco-950 text-white rounded-2xl p-7">
                  <div className="text-[11px] uppercase tracking-[0.25em] text-taupe-300 font-bold mb-4">
                    Direct line
                  </div>
                  <a
                    href="tel:7807074834"
                    className="display text-white text-3xl font-semibold hover:text-taupe-300 transition"
                  >
                    (780) 707-4834
                  </a>
                  <a
                    href="mailto:admin@ardecocanada.com"
                    className="block mt-3 text-ardeco-100/85 hover:text-white text-sm transition"
                  >
                    admin@ardecocanada.com
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="bg-white rounded-2xl p-7 ring-1 ring-stone-200">
                  <div className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-bold mb-4">
                    Service area
                  </div>
                  <p className="text-stone-700 text-[15px] leading-relaxed">
                    Edmonton, Sherwood Park, St. Albert, Spruce Grove, Beaumont,
                    Leduc, Stony Plain &amp; the surrounding counties.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="bg-white rounded-2xl p-7 ring-1 ring-stone-200">
                  <div className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-bold mb-4">
                    What happens next
                  </div>
                  <ol className="space-y-4 text-stone-700 text-[15px] leading-relaxed">
                    <li className="flex gap-4">
                      <span className="display text-taupe-500 text-xl font-semibold shrink-0">01.</span>
                      <span>We read what you sent and reply within one business day to schedule a call or site walk.</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="display text-taupe-500 text-xl font-semibold shrink-0">02.</span>
                      <span>We walk the project with you, take measurements and notes, and confirm the scope.</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="display text-taupe-500 text-xl font-semibold shrink-0">03.</span>
                      <span>We write back with what we&apos;d do, the design fee, a build cost range, and a realistic timeline.</span>
                    </li>
                  </ol>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
