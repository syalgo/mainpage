import ProtectedCoursePage from "@/components/ProtectedCoursePage";

export default function SpreadsheetGeneralPage() {
  return (
    <ProtectedCoursePage
      permission="computer2"
      eyebrow="COMPUTER LITERACY 2 · SPREADSHEET GENERAL"
      title="2과목 스프레드시트 일반"
      description=""
      hideIntro
      items={[
        { title: "1장 입력 및 편집", description: "", href: "/computer-literacy-2/written/spreadsheet-general/input-editing" },
      ]}
    />
  );
}
