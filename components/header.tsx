"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const NAV = [
  { label: "Custom Homes", href: "/services#custom-homes" },
  { label: "Renovations", href: "/services#renovations" },
  { label: "Basement Suites", href: "/services#basement-suites" },
  { label: "Decks", href: "/services#decks" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-ardeco-800 text-ardeco-100 text-xs">
        <div className="container-x py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <span className="whitespace-nowrap">
              <span className="text-taupe-300">★★★★★</span>{" "}
              <span className="text-white font-semibold">5.0</span>{" "}
              <span className="hidden sm:inline">Google rated · 45 reviews</span>
            </span>
            <span className="hidden md:inline text-ardeco-100/80">
              Edmonton design-build studio
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="tel:7807074834"
              className="text-white font-semibold hover:text-taupe-300 transition"
            >
              (780) 707-4834
            </a>
          </div>
        </div>
      </div>

      {/* Main nav — bone surface so navy wordmark reads */}
      <header className="sticky top-0 z-30 bg-bone-50/95 backdrop-blur supports-[backdrop-filter]:bg-bone-50/85 shadow-[0_1px_0_0_rgba(0,44,82,0.08),0_4px_24px_-12px_rgba(0,44,82,0.18)]">
        <div className="container-x h-20 sm:h-24 flex items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="ARdeco Design and Developments — Edmonton · Home"
            className="flex items-baseline gap-2 shrink-0"
          >
            <span className="display text-ardeco-800 text-2xl sm:text-3xl font-semibold tracking-tight">
              ARdeco
            </span>
            <span className="hidden sm:inline text-stone-500 text-[11px] uppercase tracking-[0.22em] font-medium">
              Design &amp; Developments
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-ardeco-800 transition relative group"
              >
                {item.label}
                <span className="absolute left-0 right-0 -bottom-1.5 h-px bg-taupe-500 scale-x-0 group-hover:scale-x-100 origin-left transition" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 bg-ardeco-800 hover:bg-ardeco-900 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-lg shadow-ardeco-800/20 transition"
            >
              Start a project
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-md text-stone-800 hover:bg-stone-100"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                {open ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-stone-200 bg-bone-50"
            >
              <div className="container-x py-4 flex flex-col">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="py-3 text-base font-medium text-stone-800 hover:text-ardeco-800"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex items-center justify-center gap-2 bg-ardeco-800 hover:bg-ardeco-900 text-white text-sm font-semibold px-5 py-3.5 rounded-full"
                >
                  Start a project
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
