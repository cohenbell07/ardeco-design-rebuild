import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ardeco-950 text-ardeco-100/80 border-t border-ardeco-900">
      <div className="container-x pt-14 pb-10 lg:pt-20 lg:pb-14 grid gap-10 lg:gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 max-w-md">
          <Link href="/" aria-label="ARdeco Design and Developments — Home" className="inline-flex items-baseline gap-2 mb-6">
            <span className="display text-white text-3xl font-semibold tracking-tight">ARdeco</span>
            <span className="text-taupe-300 text-[11px] uppercase tracking-[0.22em] font-medium">Design &amp; Developments</span>
          </Link>
          <p className="text-ardeco-100/75 text-[15px] leading-relaxed mb-7 max-w-sm">
            Edmonton&apos;s design-build studio for custom homes, full renovations,
            legal basement suites and decks. One team from concept to handover.
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="tel:7807074834"
              className="inline-flex items-center gap-2.5 text-white font-semibold hover:text-taupe-300 transition"
            >
              <span className="w-9 h-9 rounded-full bg-white/8 text-taupe-300 flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </span>
              (780) 707-4834
            </a>
            <a
              href="mailto:admin@ardecocanada.com"
              className="inline-flex items-center gap-2.5 text-ardeco-100/85 hover:text-white transition"
            >
              <span className="w-9 h-9 rounded-full bg-white/8 text-taupe-300 flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </span>
              admin@ardecocanada.com
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-1 self-start bg-taupe-500 hover:bg-taupe-600 text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-full transition"
            >
              Start a project
              <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-3 lg:col-start-7">
          <h4 className="text-[11px] uppercase tracking-[0.25em] text-ardeco-100/55 mb-5 font-bold">What we do</h4>
          <ul className="space-y-3 text-[15px] text-ardeco-100/85">
            <li><Link href="/services#custom-homes" className="hover:text-white transition">Custom homes</Link></li>
            <li><Link href="/services#renovations" className="hover:text-white transition">Renovations</Link></li>
            <li><Link href="/services#basement-suites" className="hover:text-white transition">Legal basement suites</Link></li>
            <li><Link href="/services#decks" className="hover:text-white transition">Decks</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-[11px] uppercase tracking-[0.25em] text-ardeco-100/55 mb-5 font-bold">Studio</h4>
          <ul className="space-y-3 text-[15px] text-ardeco-100/85">
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/reviews" className="hover:text-white transition">Reviews</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            <li><a href="https://instagram.com/ardecodesigndevelopments" target="_blank" rel="noopener" className="hover:text-white transition">Instagram</a></li>
            <li><a href="https://www.tiktok.com/@ardecodesigndevelopments" target="_blank" rel="noopener" className="hover:text-white transition">TikTok</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ardeco-900">
        <div className="container-x py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-xs text-ardeco-100/55">
          <div>© {new Date().getFullYear()} ARdeco Design and Developments Corp. · Edmonton, Alberta</div>
          <div className="flex items-center gap-5 flex-wrap">
            <span>Design-build studio</span>
            <span>5.0★ Google rated</span>
            <span className="hidden sm:inline">Edmonton &amp; surrounding area</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
