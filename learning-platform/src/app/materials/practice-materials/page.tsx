import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PracticeMaterialsPage() {
  return (
    <ProtectedCoursePage
      permission="basicPractice"
      eyebrow="BASIC MATERIALS · PRACTICE"
      title="실습 자료"
      description="수업 중 사용하는 예제와 단계별 실습을 제공합니다."
      items={[]}
    />
  );
}
