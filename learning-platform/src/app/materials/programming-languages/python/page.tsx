import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PythonPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · PYTHON"
      title="파이썬"
      description=""
      hideIntro
      items={[]}
    />
  );
}
