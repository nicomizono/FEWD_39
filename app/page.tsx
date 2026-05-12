"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  PenLine,
  Plug,
  X,
} from "lucide-react";

const comparison = [
  {
    moment: "QC runs out of control",
    control:
      "Tech writes the value down, opens the app, types the value and a corrective action, routes for sign-off. Four to six minutes per event.",
    observation:
      "Analyzer transmits via HL7. System drafts the corrective action with reagent lot history attached. Tech taps to confirm. About 15 seconds.",
  },
  {
    moment: "Fridge goes out of range",
    control:
      "Someone notices on rounds, or doesn’t, writes the reading on a paper log, transcribes it later.",
    observation:
      "IoT sensor logs continuously. An alert fires the moment the threshold is breached.",
  },
  {
    moment: "A new test needs an SOP",
    control:
      "Copy-paste the IFU into Word, manually add the 14 CLIA elements, print, file in a binder.",
    observation:
      "Upload the IFU. System drafts the 14-element SOP. Director reviews and e-signs.",
  },
  {
    moment: "Competency assessment is due",
    control: "Excel matrix tracked manually. Frequently missed.",
    observation:
      "Tracked per person, per method. Surfaced before the due date.",
  },
  {
    moment: "Inspection day",
    control: "A 40-hour panic week assembling the binder.",
    observation:
      "One click. Every artifact timestamped, linked, signed. Always ready.",
  },
];

const deficiencies = [
  "Reagent storage",
  "Competency assessment",
  "Procedure manuals",
  "Expired reagents",
  "Calibration verification",
];

const steps = [
  {
    icon: Plug,
    label: "Connect",
    body: "An HL7 sidecar reads the LIS feed. IoT temperature sensors ship pre-paired. Analyzer integrations for the common POL instruments: Sysmex, Beckman, Piccolo, Abaxis, Alinity, Roche cobas.",
  },
  {
    icon: Activity,
    label: "Observe",
    body: "The system watches QC, fridge and freezer temperatures, reagent lots, PT events, competency due dates, and SOP currency in real time.",
  },
  {
    icon: PenLine,
    label: "Sign",
    body: "Review pre-drafted artifacts on your phone. About 20 minutes a month. Inspection mode is always ready.",
  },
];

const forcingFunctions = [
  {
    title: "CMS-3326-F",
    date: "December 2024",
    body: "Director onsite presence and continuing education requirements expanded.",
  },
  {
    title: "Virtual direct observation legalized",
    date: "June 2025",
    body: "Competency assessment by video is now permitted under federal rules.",
  },
  {
    title: "CMS paperless transition",
    date: "March 2026",
    body: "Paper logs are out. Digital records are the floor.",
  },
  {
    title: "Workforce shortage",
    date: "Ongoing",
    body: "There is no one left to do the typing. The binder model is breaking.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />
      <Hero />
      <Problem />
      <Comparison />
      <TimeMath />
      <HowItWorks />
      <WhyNow />
      <DesignPartner />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block h-5 w-5 rounded bg-accent-700"
          />
          <span className="text-base font-semibold tracking-tight">LabQC</span>
        </a>
        <nav
          aria-label="Primary"
          className="hidden gap-6 text-sm text-slate-600 sm:flex"
        >
          <a href="#compare" className="hover:text-slate-900">
            Compare
          </a>
          <a href="#how" className="hover:text-slate-900">
            How it works
          </a>
          <a href="#partner" className="hover:text-slate-900">
            Design partners
          </a>
        </nav>
        <a
          href="#partner"
          className="hidden rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700 sm:inline-block"
        >
          Become a partner
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div className="max-w-3xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-700" />
          Now recruiting design partners
        </div>
        <h1 className="text-balance text-4xl font-semibold tracking-tightish text-slate-900 sm:text-5xl md:text-6xl">
          The compliance binder, captured by the lab itself.
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-slate-600 sm:text-xl">
          LabQC connects to your analyzers, LIS, and fridge sensors. Compliance
          evidence is captured as the work happens, not typed in after the fact.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <a
            href="#partner"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-700 px-5 py-3 text-sm font-medium text-white hover:bg-accent-800"
          >
            Become a design partner
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#compare"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            See how it compares to MediaLab
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <h2 className="max-w-3xl text-balance text-3xl font-semibold tracking-tightish sm:text-4xl">
          You didn’t go to school to be a compliance officer.
        </h2>
        <div className="mt-10 grid gap-10 text-slate-700 sm:grid-cols-2">
          <div className="space-y-5">
            <p className="text-lg">
              In a small CLIA or COLA lab, the director spends 10 to 20 hours a
              week on documentation. QC logs, temperature logs, competency
              matrices, SOP revisions, PT review. Most of it is typed in after
              the work is already done.
            </p>
            <p className="text-lg">
              The binder lives in your head. You wonder, at home, whether
              someone logged the fridge. The week before a COLA inspection
              turns into a 40-hour scramble.
            </p>
          </div>
          <div className="space-y-5">
            <p className="text-lg">
              The top five CLIA deficiencies aren’t writing problems. They are
              observation problems:
            </p>
            <ul className="space-y-2">
              {deficiencies.map((d) => (
                <li key={d} className="flex items-start gap-3 text-slate-800">
                  <span
                    aria-hidden
                    className="mt-2.5 h-px w-4 flex-shrink-0 bg-accent-700"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="text-slate-600">
              Did the reagent cross 8°C overnight? Was the new tech actually
              observed running the assay? Was the lot really within calibration?
              Documentation software can’t answer those. It only records what
              someone remembered to type.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section id="compare" className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-700">
            The category shift
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tightish sm:text-4xl">
            Document control was the old model. Observation is the new one.
          </h2>
          <p className="mt-5 text-pretty text-lg text-slate-600">
            MediaLab, Veritas, and mylabcompliance.io are structured workbooks.
            A human types evidence after the work is done. LabQC watches the
            work itself and produces the evidence as a byproduct.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-slate-200">
          <div className="hidden grid-cols-12 border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500 sm:grid">
            <div className="col-span-3 px-5 py-3">Moment</div>
            <div className="col-span-4 border-l border-slate-200 px-5 py-3">
              <span className="text-slate-600">Document control</span>
              <span className="ml-2 normal-case tracking-normal text-slate-400">
                MediaLab, Veritas, mylabcompliance.io
              </span>
            </div>
            <div className="col-span-5 border-l border-slate-200 bg-accent-50 px-5 py-3 text-accent-900">
              LabQC observation
            </div>
          </div>

          {comparison.map((row, i) => (
            <div
              key={row.moment}
              className={`grid grid-cols-1 sm:grid-cols-12 ${
                i < comparison.length - 1 ? "border-b border-slate-200" : ""
              }`}
            >
              <div className="bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-900 sm:col-span-3 sm:bg-transparent sm:py-6 sm:text-base">
                {row.moment}
              </div>
              <div className="border-t border-slate-200 px-5 py-5 text-sm text-slate-600 sm:col-span-4 sm:border-l sm:border-t-0 sm:py-6">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400 sm:hidden">
                  <X className="h-3.5 w-3.5" aria-hidden />
                  Document control
                </div>
                {row.control}
              </div>
              <div className="border-t border-slate-200 bg-accent-50/50 px-5 py-5 text-sm text-slate-800 sm:col-span-5 sm:border-l sm:border-t-0 sm:py-6">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-accent-700 sm:hidden">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  LabQC
                </div>
                {row.observation}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimeMath() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid items-start gap-12 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-700">
              The math
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tightish sm:text-4xl">
              Up to 16 hours back per week.
            </h2>
            <p className="mt-5 text-pretty text-lg text-slate-600">
              The average small-lab director spends 10 to 20 hours a week on
              compliance documentation. With LabQC that drops to 1 to 3 hours of
              review and sign-off.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              16 hours per week × 52 weeks comes out to roughly 830 hours a
              year. At a director loaded cost of $60 to $100 per hour, that is
              $50,000 to $83,000 of recovered director time.
            </p>
          </div>
          <div className="sm:col-span-7">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
              <Stat label="Director hours today" value="10–20" suffix="per week" />
              <Stat label="With LabQC" value="1–3" suffix="per week" highlight />
              <Stat label="Time recovered" value="~830" suffix="hours / year" />
              <Stat
                label="Director time recovered"
                value="$50–83k"
                suffix="per year"
                highlight
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  suffix,
  highlight = false,
}: {
  label: string;
  value: string;
  suffix: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-1 p-6 ${
        highlight ? "bg-accent-50" : "bg-white"
      }`}
    >
      <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
      <p
        className={`text-3xl font-semibold tracking-tightish sm:text-4xl ${
          highlight ? "text-accent-800" : "text-slate-900"
        }`}
      >
        {value}
      </p>
      <p className="text-sm text-slate-500">{suffix}</p>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-700">
            How it works
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tightish sm:text-4xl">
            Three steps. None of them are typing.
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li
                key={step.label}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tightish">
                  {step.label}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function WhyNow() {
  return (
    <section className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid items-start gap-12 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-700">
              Why now
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tightish sm:text-4xl">
              The binder model is breaking.
            </h2>
            <p className="mt-5 text-pretty text-lg text-slate-600">
              Four forces are converging on small labs.
            </p>
          </div>
          <div className="sm:col-span-7">
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {forcingFunctions.map((f) => (
                <li
                  key={f.title}
                  className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-5">
                    <p className="text-sm font-semibold text-slate-900">
                      {f.title}
                    </p>
                    <p className="text-xs text-slate-500">{f.date}</p>
                  </div>
                  <p className="text-sm text-slate-600 sm:col-span-7">
                    {f.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function DesignPartner() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    lab: "",
    role: "",
    email: "",
    note: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("[LabQC design partner application]", form);
    const subject = encodeURIComponent("Design partner application");
    const body = encodeURIComponent(
      `Lab: ${form.lab}\nRole: ${form.role}\nEmail: ${form.email}\n\n${form.note}`
    );
    if (typeof window !== "undefined") {
      window.location.href = `mailto:partners@labqc.example?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
  }

  return (
    <section id="partner" className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid items-start gap-12 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-700">
              Design partners
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tightish sm:text-4xl">
              Five labs. Six months. Direct line to the founders.
            </h2>
            <p className="mt-5 text-pretty text-lg text-slate-600">
              We are taking on five design partners for a six-month engagement.
              Your workflow shapes what we build.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              <li className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-700"
                  aria-hidden
                />
                <span>Discounted pricing for the engagement</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-700"
                  aria-hidden
                />
                <span>Weekly access to Nico and Vini</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-700"
                  aria-hidden
                />
                <span>Direct input on the product roadmap</span>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-5">
                <Field id="lab" label="Lab name">
                  <input
                    id="lab"
                    name="lab"
                    type="text"
                    required
                    value={form.lab}
                    onChange={(e) =>
                      setForm({ ...form, lab: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-accent-700 focus:ring-2 focus:ring-accent-700/20"
                  />
                </Field>
                <Field id="role" label="Your role">
                  <input
                    id="role"
                    name="role"
                    type="text"
                    required
                    placeholder="Lab director, owner, technical consultant"
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-accent-700 focus:ring-2 focus:ring-accent-700/20"
                  />
                </Field>
                <Field id="email" label="Email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-accent-700 focus:ring-2 focus:ring-accent-700/20"
                  />
                </Field>
                <Field id="note" label="Anything we should know" optional>
                  <textarea
                    id="note"
                    name="note"
                    rows={3}
                    value={form.note}
                    onChange={(e) =>
                      setForm({ ...form, note: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-accent-700 focus:ring-2 focus:ring-accent-700/20"
                  />
                </Field>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-accent-700 px-5 py-3 text-sm font-medium text-white hover:bg-accent-800"
                >
                  Apply
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
                {submitted && (
                  <p className="text-sm text-slate-600">
                    Your email client should open. If not, send your details to{" "}
                    <a
                      href="mailto:partners@labqc.example"
                      className="text-accent-700 underline-offset-2 hover:underline"
                    >
                      partners@labqc.example
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700"
      >
        {label}
        {optional && (
          <span className="text-xs font-normal text-slate-400">Optional</span>
        )}
      </label>
      {children}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-slate-700">
            <span aria-hidden className="h-4 w-4 rounded bg-accent-700" />
            <span className="font-semibold tracking-tight">LabQC</span>
          </div>
          <div>
            Founded by Nico Mizono and Vini.{" "}
            <a
              href="mailto:hello@labqc.example"
              className="text-slate-700 underline-offset-2 hover:underline"
            >
              hello@labqc.example
            </a>
          </div>
          <div className="text-xs text-slate-500">
            HIPAA-ready. SOC 2 in progress.
          </div>
        </div>
      </div>
    </footer>
  );
}
