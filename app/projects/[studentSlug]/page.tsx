import { permanentRedirect } from "next/navigation";

export default async function LegacyProfile({ params }: { params: Promise<{ studentSlug: string }> }) {
  const { studentSlug } = await params;
  permanentRedirect(`/students/${encodeURIComponent(studentSlug)}`);
}
