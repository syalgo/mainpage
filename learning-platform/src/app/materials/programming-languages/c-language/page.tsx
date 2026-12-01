import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function CLanguagePage() {
  return (
    <ProtectedCoursePage
      permission="basicProgramming"
      eyebrow="BASIC MATERIALS · PROGRAMMING · C"
      title="C언어"
      description=""
      hideIntro
      items={[]}
    />
  );
}
