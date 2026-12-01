import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PythonSectionPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · PYTHON"
      title="반복문 for"
      description="for · range"
      hideIntro
      items={[]}
    />
  );
}
