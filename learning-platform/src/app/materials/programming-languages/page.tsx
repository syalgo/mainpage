import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function ProgrammingLanguagesPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING"
      title="프로그래밍 언어"
      description="Python·C/C++ 등 언어별 학습 자료를 정리합니다."
      items={[]}
    />
  );
}
