import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PythonSectionPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · PYTHON"
      title="종합 문제"
      description="앞에서 학습한 내용을 종합하여 문제를 해결합니다."
      hideIntro
      items={[]}
    />
  );
}
