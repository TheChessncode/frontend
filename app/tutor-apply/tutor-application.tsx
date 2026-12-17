"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  LoaderCircle,
} from "lucide-react";

type TutorRole = "chess" | "tech";

const fieldClass =
  "mt-2 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20";
const labelClass = "block text-sm font-semibold text-[var(--text-primary)]";

export default function TutorApplication() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<TutorRole | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    setIsSubmitting(true);
    setError("");
    const values = Object.fromEntries(formData.entries());
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/info@chessncode.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New ${role === "chess" ? "Chess" : "Technology"} Tutor Application: ${values.fullName}`,
            ...values,
            tutorRole: role === "chess" ? "Chess tutor" : "Technology tutor",
          }),
        },
      );

      const responseBody = await response.text();
      let result: { success?: string | boolean; message?: string } | null = null;
      try {
        result = responseBody ? JSON.parse(responseBody) : null;
      } catch {
        result = null;
      }

      if (!response.ok || result?.success === "false" || result?.success === false) {
        throw new Error(
          result?.message ||
            `The email service returned an error (${response.status}). Please try again or email info@chessncode.com.`,
        );
      }

      if (!result) {
        throw new Error(
          "The email service returned an unreadable response. Please try again or email info@chessncode.com.",
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "We couldn’t send your application. Check your connection and try again, or email info@chessncode.com.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted)
    return (
      <section className="rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-6 py-12 text-center sm:px-12">
        <CheckCircle2
          className="mx-auto h-14 w-14 text-emerald-500"
          aria-hidden="true"
        />
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
          Application received
        </p>
        <h1 className="mt-3 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          Thank you for raising your hand.
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--text-secondary)]">
          Your tutor application is on its way to the ChessNCode team. We’ll
          review your experience and get in touch using the contact details you
          shared.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3 font-semibold text-white"
        >
          Back to home <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    );

  return (
    <div className="space-y-8 pb-12">
      <header className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
          <GraduationCap className="h-7 w-7" />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
          Teach with ChessNCode
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Tutor Application
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[var(--text-secondary)] sm:text-lg">
          Help learners turn curiosity into confidence. Tell us what you teach
          and how you make learning stick.
        </p>
      </header>

      <div aria-label={`Step ${step} of 2`} className="flex items-center gap-3">
        {[1, 2].map((item) => (
          <div
            key={item}
            className={`h-1.5 flex-1 rounded-full ${step >= item ? "bg-[var(--brand-primary)]" : "bg-[var(--border-primary)]"}`}
          />
        ))}
        <span className="whitespace-nowrap text-xs font-semibold text-[var(--text-secondary)]">
          Step {step} of 2
        </span>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 shadow-xl sm:p-9"
      >
        <fieldset disabled={isSubmitting} className="min-w-0 border-0 p-0">
          <section aria-labelledby="profile-heading" hidden={step !== 1}>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
              01 · Your profile
            </p>
            <h2
              id="profile-heading"
              className="mt-2 text-2xl font-bold text-[var(--text-primary)]"
            >
              Start with the essentials
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Full name
                <input
                  name="fullName"
                  autoComplete="name"
                  required
                  className={fieldClass}
                  placeholder="Your name"
                />
              </label>
              <label className={labelClass}>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={fieldClass}
                  placeholder="you@example.com"
                />
              </label>
              <label className={labelClass}>
                Phone / WhatsApp
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  className={fieldClass}
                  placeholder="Include country code"
                />
              </label>
              <label className={labelClass}>
                Country and city
                <input
                  name="location"
                  autoComplete="address-level2"
                  required
                  className={fieldClass}
                  placeholder="e.g. New York, United States or Paris, France"
                />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                LinkedIn profile URL
                <input
                  name="linkedinUrl"
                  type="url"
                  required
                  // pattern="https://(www\.)?linkedin\.com/.*"
                  title="Enter your LinkedIn profile URL starting with https://www.linkedin.com/"
                  className={fieldClass}
                  placeholder="https://www.linkedin.com/in/your-name"
                />
                <span className="mt-1.5 block text-xs font-normal text-[var(--text-secondary)]">
                  Please paste a link to your personal LinkedIn profile.
                </span>
              </label>
              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>
                  Which tutor role are you applying for?
                </legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      {
                        value: "chess",
                        title: "Chess tutor",
                        detail:
                          "Teach the game, tactics and strategic thinking.",
                      },
                      {
                        value: "tech",
                        title: "Technology tutor",
                        detail: "Teach coding, data or other digital skills.",
                      },
                    ] as const
                  ).map((option) => (
                    <label
                      key={option.value}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${role === option.value ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/5 ring-2 ring-[var(--brand-primary)]/20" : "border-[var(--border-primary)] hover:border-[var(--brand-primary)]/50"}`}
                    >
                      <input
                        type="radio"
                        name="tutorRoleChoice"
                        value={option.value}
                        checked={role === option.value}
                        onChange={() => setRole(option.value)}
                        required
                        className="sr-only"
                      />
                      <span className="block font-bold text-[var(--text-primary)]">
                        {option.title}
                      </span>
                      <span className="mt-1 block text-sm text-[var(--text-secondary)]">
                        {option.detail}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const profileSection = formRef.current?.querySelector<HTMLElement>(
                    '[aria-labelledby="profile-heading"]',
                  );
                  const fields = profileSection?.querySelectorAll<
                    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
                  >("input, select, textarea");
                  const firstInvalidField = Array.from(fields ?? []).find(
                    (field) => !field.checkValidity(),
                  );

                  if (firstInvalidField) {
                    firstInvalidField.reportValidity();
                    return;
                  }

                  if (role) {
                    setError("");
                    setStep(2);
                  } else {
                    setError(
                      "Choose whether you’re applying as a chess or technology tutor.",
                    );
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3 font-semibold text-white"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
          <section aria-labelledby="experience-heading" hidden={step !== 2}>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
              02 · Your teaching practice
            </p>
            <h2
              id="experience-heading"
              className="mt-2 text-2xl font-bold text-[var(--text-primary)]"
            >
              {role === "chess"
                ? "Show us your chess perspective"
                : "Tell us what you can teach"}
            </h2>
            <div className="mt-7 grid gap-5">
              <div hidden={role !== "chess"}>
                <div className="grid gap-5">
                  <label className={labelClass}>
                    How long have you played chess, and what is your playing or
                    coaching experience?
                    <textarea
                      name="chessExperience"
                      required={role === "chess"}
                      rows={4}
                      className={fieldClass}
                      placeholder="Include clubs, tournaments, coaching, or online teaching."
                    />
                  </label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className={labelClass}>
                      Chess rating
                      <input
                        name="chessRating"
                        required={role === "chess"}
                        className={fieldClass}
                        placeholder="FIDE, national, or online rating"
                      />
                    </label>
                    <label className={labelClass}>
                      Learner levels you can teach
                      <select
                        name="learnerLevel"
                        required={role === "chess"}
                        className={fieldClass}
                      >
                        <option value="">Choose a level</option>
                        <option>Complete beginner</option>
                        <option>Beginner to intermediate</option>
                        <option>All levels</option>
                      </select>
                    </label>
                  </div>
                  <label className={labelClass}>
                    How would you help a beginner understand a difficult chess
                    idea?
                    <textarea
                      name="chessTeachingApproach"
                      required={role === "chess"}
                      rows={4}
                      className={fieldClass}
                      placeholder="Share a practical example of how you explain or teach."
                    />
                  </label>
                </div>
              </div>
              <div hidden={role !== "tech"}>
                <div className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className={labelClass}>
                      Technology area you would teach
                      <input
                        name="techArea"
                        required={role === "tech"}
                        className={fieldClass}
                        placeholder="e.g. Python, data analytics, web development"
                      />
                    </label>
                    <label className={labelClass}>
                      Years of experience
                      <input
                        name="techYearsExperience"
                        required={role === "tech"}
                        className={fieldClass}
                        placeholder="Teaching or professional experience"
                      />
                    </label>
                  </div>
                  <label className={labelClass}>
                    Tools, languages or topics you can teach
                    <textarea
                      name="techSkills"
                      required={role === "tech"}
                      rows={3}
                      className={fieldClass}
                      placeholder="List the skills you feel ready to teach."
                    />
                  </label>
                  <label className={labelClass}>
                    How would you make a technical concept approachable for a
                    beginner?
                    <textarea
                      name="techTeachingApproach"
                      required={role === "tech"}
                      rows={4}
                      className={fieldClass}
                      placeholder="Give an example of how you explain or teach."
                    />
                  </label>
                  <label className={labelClass}>
                    Link to a portfolio, GitHub, or sample work
                    <input
                      name="portfolioUrl"
                      type="url"
                      required={role === "tech"}
                      className={fieldClass}
                      placeholder="https://..."
                    />
                  </label>
                </div>
              </div>
              <label className={labelClass}>
                Weekly hours you can commit
                <select
                  name="weeklyAvailability"
                  required
                  className={fieldClass}
                >
                  <option value="">Choose availability</option>
                  <option>1–3 hours</option>
                  <option>4–6 hours</option>
                  <option>7–10 hours</option>
                  <option>More than 10 hours</option>
                </select>
              </label>
              <label className={labelClass}>
                Why would you like to tutor with ChessNCode?
                <textarea
                  name="motivation"
                  required
                  rows={4}
                  className={fieldClass}
                  placeholder="Tell us what draws you to this community."
                />
              </label>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                <input
                  name="accuracyConsent"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 accent-[var(--brand-primary)]"
                />
                I confirm that the information in this application is accurate
                and agree that ChessNCode may contact me about tutoring
                opportunities.
              </label>
            </div>
            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(1);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-primary)] px-5 py-3 font-semibold text-[var(--text-secondary)]"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" /> Sending
                    application…
                  </>
                ) : (
                  <>
                    Submit tutor application <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </section>
        </fieldset>
      </form>
      <p className="text-center text-sm text-[var(--text-secondary)]">
        Applying to learn with us instead?{" "}
        <Link
          href="/apply"
          className="font-semibold text-[var(--brand-primary)] hover:underline"
        >
          Explore the scholar application
        </Link>
        .
      </p>
    </div>
  );
}
