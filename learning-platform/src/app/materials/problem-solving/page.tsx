import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function ProblemSolvingPage() {
  return (
    <ProtectedCoursePage
      permission="basicProblems"
      eyebrow="BASIC MATERIALS · PROBLEM SOLVING"
      title="문제 풀이"
      description="수업 진도에 맞는 확인 문제와 복습 자료를 제공합니다."
      items={[]}
    />
  );
}
