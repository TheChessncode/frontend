import StudentDirectory from "@/components/students/StudentDirectory";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({ title: "Alumni - ChessNCode", description: "Meet ChessNCode graduates, explore their projects and discover their journeys into technology.", url: "/alumni" });

export default function AlumniPage() {
  return <StudentDirectory alumni />;
}
