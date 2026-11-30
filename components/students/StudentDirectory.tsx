import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, MapPin, Users } from "lucide-react";
import { getAllStudents } from "@/constants/studentsData";
import PublicPageContainer from "@/components/ui/PublicPageContainer";

// Replace these placeholders with student records once onboarding is complete.
const onboardingStudentCount = 3;

function OnboardingCards() {
  return (
    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="group" aria-label={`${onboardingStudentCount} students are being onboarded. Profiles will be available after acceptance.`}>
      {Array.from({ length: onboardingStudentCount }, (_, index) => (
        <div key={index} aria-hidden="true" className="rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-6 sm:p-7">
          <div className="motion-safe:animate-pulse">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 rounded-2xl bg-[var(--border-primary)]" />
              <div className="flex-1 space-y-3">
                <div className="h-2 w-16 rounded-full bg-[var(--border-primary)] opacity-60" />
                <div className="h-4 w-3/4 rounded-full bg-[var(--border-primary)]" />
                <div className="h-2 w-1/2 rounded-full bg-[var(--border-primary)] opacity-60" />
              </div>
            </div>
            <div className="mt-7 space-y-3">
              <div className="h-3 w-4/5 rounded-full bg-[var(--border-primary)]" />
              <div className="h-2 w-full rounded-full bg-[var(--border-primary)] opacity-60" />
              <div className="h-2 w-2/3 rounded-full bg-[var(--border-primary)] opacity-60" />
            </div>
            <div className="mt-7 border-t border-[var(--border-primary)] pt-5">
              <div className="h-8 w-full rounded-lg bg-[var(--border-primary)] opacity-50" />
            </div>
          </div>
        </div>
      ))}
    </div>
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
                <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl">{alumni ? "Our alumni. Their next moves." : "Meet our students."}</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">{alumni ? "From chessboard strategy to practical technology skills. Meet our graduates and explore the work they’ve built." : "Follow our scholars as they learn chess, build technical skills and take their next steps into technology."}</p>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] px-6 py-4">
                <span className="text-4xl font-bold text-[var(--brand-primary)]">{alumni || students.length ? students.length : onboardingStudentCount}</span>
                <span className="text-sm text-[var(--text-secondary)]">{alumni ? "Graduates" : students.length ? "Current students" : "Students onboarding"}<br />{alumni ? "Ready for what’s next" : students.length ? "Learning and building" : "Profiles coming soon"}</span>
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
          {!alumni && <OnboardingCards />}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-primary)] px-6 py-6 sm:flex-row sm:items-center">
            <div><h2 className="text-xl font-bold text-[var(--text-primary)]">Your next move starts here.</h2><p className="mt-1 text-[var(--text-secondary)]">Build your own path from chess to technology.</p></div>
            <Link href="/apply" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--brand-primary)] px-5 py-3 font-semibold text-white">Join ChessNCode<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </PublicPageContainer>
  );
}
