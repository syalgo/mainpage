import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function PythonPage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · PYTHON"
      title="파이썬"
      description=""
      hideIntro
      items={[
        { title: "입출력과 변수", description: "print · input · int", href: "/materials/programming-languages/python/input-output-variables" },
        { title: "조건문", description: "if · elif · else", href: "/materials/programming-languages/python/conditionals" },
        { title: "반복문 while", description: "while", href: "/materials/programming-languages/python/while-loop" },
        { title: "반복문 for", description: "for · range", href: "/materials/programming-languages/python/for-loop" },
        { title: "리스트와 문자열", description: "list · 문자열 다루기", href: "/materials/programming-languages/python/list-string" },
        { title: "함수", description: "def", href: "/materials/programming-languages/python/functions" },
        { title: "종합 문제", description: "", href: "/materials/programming-languages/python/practice" },
      ]}
    />
  );
}
