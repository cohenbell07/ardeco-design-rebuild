"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const PROJECT_TYPES = [
  "Custom home",
  "Whole-home renovation",
  "Kitchen / bathroom",
  "Legal basement suite",
  "Deck / outdoor",
  "Just exploring",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `New project enquiry — ${fd.get("name") || "Unnamed"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${fd.get("name") || ""}`,
        `Phone: ${fd.get("phone") || ""}`,
        `Email: ${fd.get("email") || ""}`,
        `Neighbourhood: ${fd.get("address") || ""}`,
        `Project type: ${fd.get("project") || ""}`,
        ``,
        `What you're thinking about:`,
        `${fd.get("message") || ""}`,
      ].join("\n")
    );
    window.location.href = `mailto:admin@ardecocanada.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div className="bg-white rounded-2xl p-7 lg:p-10 ring-1 ring-stone-200 shadow-xl shadow-stone-200/40">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Your name" name="name" required autoComplete="name" />
              <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
            </div>
            <Field label="Email" name="email" type="email" required autoComplete="email" />
            <Field label="Neighbourhood or address" name="address" autoComplete="street-address" />

            <div>
              <label
                htmlFor="project"
                className="block text-xs uppercase tracking-[0.15em] text-stone-500 mb-2 font-semibold"
              >
                What kind of project?
              </label>
              <select
                id="project"
                name="project"
                required
                defaultValue=""
                className="w-full bg-white border border-stone-300 hover:border-stone-400 focus:border-ardeco-700 focus:outline-none focus:ring-4 focus:ring-ardeco-700/15 text-stone-900 rounded-md px-4 py-3 text-sm transition"
              >
                <option value="" disabled>
                  Select a project type…
                </option>
                {PROJECT_TYPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs uppercase tracking-[0.15em] text-stone-500 mb-2 font-semibold"
              >
                What you&apos;re thinking about <span className="text-stone-400 normal-case tracking-normal">(optional — feel free to attach inspiration in the email)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full bg-white border border-stone-300 hover:border-stone-400 focus:border-ardeco-700 focus:outline-none focus:ring-4 focus:ring-ardeco-700/15 text-stone-900 placeholder:text-stone-400 rounded-md px-4 py-3 text-sm transition"
                placeholder="A rough scope, a budget range, a timeline, anything you've already tried — whatever's useful for us to know going in."
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ardeco-800 hover:bg-ardeco-900 text-white text-sm font-semibold uppercase tracking-wider px-7 py-4 rounded-full transition shadow-lg shadow-ardeco-800/20"
            >
              Start the conversation
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>

            <p className="text-xs text-stone-500 leading-relaxed">
              We&apos;ll respond within one business day. Your information stays with us.
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-10"
          >
            <div className="display text-taupe-500 text-5xl mb-3">✓</div>
            <h3 className="display text-stone-900 text-3xl mb-2">Sent.</h3>
            <p className="text-stone-600 max-w-sm mx-auto">
              Your email client should have opened with your message ready to send.
              If not, call us at <a href="tel:7807074834" className="text-ardeco-800 underline">(780) 707-4834</a>.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs uppercase tracking-[0.15em] text-stone-500 mb-2 font-semibold"
      >
        {label} {required && <span className="text-taupe-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full bg-white border border-stone-300 hover:border-stone-400 focus:border-ardeco-700 focus:outline-none focus:ring-4 focus:ring-ardeco-700/15 text-stone-900 placeholder:text-stone-400 rounded-md px-4 py-3 text-sm transition"
      />
    </div>
  );
}
