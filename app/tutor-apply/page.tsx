import type { Metadata } from "next";
import TutorApplication from "./tutor-application";
import PublicPageContainer from "@/components/ui/PublicPageContainer";

export const metadata: Metadata = {
  title: "Tutor Application | ChessNCode",
  description: "Apply to teach chess or technology with ChessNCode.",
};

export default function TutorApplyPage() {
  return (
    <PublicPageContainer>
      <main className="min-h-[calc(100vh-80px)] bg-[var(--bg-primary)] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl"><TutorApplication /></div>
      </main>
    </PublicPageContainer>
  );
}
