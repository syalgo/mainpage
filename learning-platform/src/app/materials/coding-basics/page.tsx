import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function CodingBasicsPage() {
  return (
    <ProtectedCoursePage
      permission="basicCoding"
      eyebrow="BASIC MATERIALS · CODING BASICS"
      title="코딩 기초"
      description="엔트리·스크래치·기초 프로그래밍 수업 자료를 구성합니다."
      items={[]}
    />
  );
}
