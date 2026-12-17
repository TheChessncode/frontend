import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin, Users, ArrowUpRight } from "lucide-react";
import { getAllStudents } from "@/constants/studentsData";
import PublicPageContainer from "@/components/ui/PublicPageContainer";

const gammaScholars = [
  { track: "Data science & machine learning", country: "Kenya", mark: "DS" },
  { track: "Data analytics", country: "Nigeria", mark: "DA" },
  { track: "Data science & machine learning", country: "Nigeria", mark: "DS" },
  { track: "Data analytics", country: "Kenya", mark: "DA" },
];

function GammaScholarCards() {
  return (
    <section aria-labelledby="gamma-scholars-heading" className="mt-10">
      <div className="mb-5 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-primary)]">Gamma Cohort · Probation</p>
        <h2 id="gamma-scholars-heading" className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">Four scholars. Two countries. New paths into tech.</h2>
        <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">Our Gamma scholars are currently in their probation period. We’ll share their full profiles and individual stories once they pass probation</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {gammaScholars.map((scholar, index) => (
          <article key={`${scholar.track}-${scholar.country}`} className="relative overflow-hidden rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-6 sm:p-7">
            <div aria-hidden="true" className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-[var(--brand-primary)] opacity-[0.08] blur-2xl" />
            <div className="relative flex items-start gap-4">
              <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-sm font-black tracking-wider text-white">{scholar.mark}</div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">Gamma scholar {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl font-bold capitalize text-[var(--text-primary)]">{scholar.track}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]"><MapPin className="h-4 w-4" aria-hidden="true" />{scholar.country}</p>
              </div>
            </div>
            <div className="relative mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-primary)] pt-4">
              <span className="rounded-full border border-[var(--border-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">On probation</span>
              <span className="text-right text-xs font-medium text-[var(--text-secondary)]">Full profile after probation</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function StudentDirectory({ alumni = false }: { alumni?: boolean }) {
  const students = getAllStudents().filter((student) => Boolean(student.graduation) === alumni);
  return (
    <PublicPageContainer>
      <div className="min-h-screen bg-[var(--bg-primary)] pb-20">
        <section className="border-b border-[var(--border-primary)] bg-[var(--bg-secondary)] px-4 pb-10 pt-16 sm:px-6 lg:pt-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" /> ChessNCode community
            </div>
            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl">{alumni ? "Our alumni. Their next moves." : "Meet the Gamma Cohort."}</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">{alumni ? "From chessboard strategy to practical technology skills. Meet our graduates and explore the work they’ve built." : "Meet four scholars beginning their journeys in data science, machine learning and analytics across Kenya and Nigeria."}</p>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] px-6 py-4">
                <span className="text-4xl font-bold text-[var(--brand-primary)]">{alumni ? students.length : 4}</span>
                <span className="text-sm text-[var(--text-secondary)]">{alumni ? "Graduates" : "Gamma scholars"}<br />{alumni ? "Ready for what’s next" : "On probation"}</span>
              </div>
            </div>
            <nav aria-label="Community directories" className="mt-10 flex gap-2">
              {[{ href: "/students", label: "Students", active: !alumni }, { href: "/alumni", label: "Alumni", active: alumni }].map((tab) => (
                <Link key={tab.href} href={tab.href} aria-current={tab.active ? "page" : undefined} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-primary)] ${tab.active ? "bg-[var(--brand-primary)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]"}`}>{tab.label}</Link>
              ))}
            </nav>
          </div>
        </section>
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          {students.length ? <div className="grid gap-6 md:grid-cols-2">
            {students.map((student) => (
              <article key={student.slug} className="overflow-hidden rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]">
                <div className="flex items-center gap-5 p-6 sm:p-8">
                  <Image src={student.image} alt={student.name} width={112} height={112} className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28" />
                  <div className="min-w-0">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--brand-primary)]">{student.graduation ? `Class of ${student.graduation.date?.match(/\d{4}/)?.[0] || "ChessNCode"}` : "ChessNCode scholar"}</p>
                    <h2 className="text-3xl font-bold text-[var(--text-primary)]">{student.name}</h2>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{student.location}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                  <p className="text-lg font-semibold text-[var(--text-primary)]">{student.currentGoal}</p>
                  <blockquote className="mt-3 leading-relaxed text-[var(--text-secondary)]">“{student.quote}”</blockquote>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="rounded-lg border border-[var(--border-primary)] px-3 py-2">{student.graduation ? `Graduated · ${student.graduation.date || "Curriculum complete"}` : `Joined · ${student.joined}`}</span>
                    {!!student.projects?.length && <span className="rounded-lg border border-[var(--border-primary)] px-3 py-2">{student.projects.length} projects</span>}
                  </div>
                  <Link href={`/students/${student.slug}`} className="mt-6 flex items-center justify-between rounded-xl bg-[var(--bg-primary)] px-4 py-3.5 font-semibold text-[var(--brand-primary)] transition-colors hover:bg-[var(--brand-primary)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-primary)]">Explore {student.name}’s {alumni ? "profile" : "journey"}<ArrowUpRight className="h-5 w-5" aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div> : !alumni ? null : <div className="mx-auto max-w-2xl rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-6 py-12 text-center">
            <Users className="mx-auto mb-5 h-10 w-10 text-[var(--brand-primary)]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">{alumni ? "Our alumni story is just beginning" : "A new chapter is ahead"}</h2>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-[var(--text-secondary)]">{alumni ? "Graduate profiles will appear here as scholars complete their programmes." : "Our first scholars have graduated. Explore their stories in Alumni, or apply to begin your own journey."}</p>
            <Link href={alumni ? "/students" : "/alumni"} className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--brand-primary)]">{alumni ? "Meet our students" : "Meet our alumni"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>}
          {!alumni && <GammaScholarCards />}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-primary)] px-6 py-6 sm:flex-row sm:items-center">
            <div><h2 className="text-xl font-bold text-[var(--text-primary)]">Your next move starts here.</h2><p className="mt-1 text-[var(--text-secondary)]">Build your own path from chess to technology.</p></div>
            <Link href="/apply" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--brand-primary)] px-5 py-3 font-semibold text-white">Join ChessNCode<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </PublicPageContainer>
  );
}
