import PermissionMenuPage from "@/components/PermissionMenuPage";

export default function CertificationsPage() {
  return (
    <PermissionMenuPage
      eyebrow="CERTIFICATIONS"
      title="자격증"
      items={[
        {
          title: "컴퓨터활용능력 2급",
          description: "필기와 실기 학습 자료를 제공합니다.",
          href: "/computer-literacy-2",
          permission: "computer2",
        },
        { title: "AP Computer Science A", description: "2027 AP 시험 대비 · Java · 4개 Unit", href: "/ap-csa", permission: "apCSA" },
      ]}
    />
  );
}
