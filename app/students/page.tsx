import StudentDirectory from "@/components/students/StudentDirectory";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({ title: "Students - ChessNCode", description: "Meet our current ChessNCode students and follow their learning journeys.", url: "/students" });

export default function StudentsPage() {
  return <StudentDirectory />;
}
