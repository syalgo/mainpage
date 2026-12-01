import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PythonSectionPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · PYTHON"
      title="리스트와 문자열"
      description="list · 문자열 다루기"
      hideIntro
      items={[]}
    />
  );
}
