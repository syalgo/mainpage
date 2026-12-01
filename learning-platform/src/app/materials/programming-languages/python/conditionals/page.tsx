import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PythonSectionPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · PYTHON"
      title="조건문"
      description="if · elif · else"
      hideIntro
      items={[]}
    />
  );
}
