import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function ProgrammingLanguagesPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING"
      title="프로그래밍 언어"
      description=""
      hideIntro
      items={[
        {
          title: "파이썬",
          description: "",
          href: "/materials/programming-languages/python",
        },
        {
          title: "C언어",
          description: "",
          href: "/materials/programming-languages/c-language",
        },
      ]}
    />
  );
}
