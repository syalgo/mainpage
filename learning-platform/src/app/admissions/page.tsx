import PermissionMenuPage from "@/components/PermissionMenuPage";

export default function AdmissionsPage() {
  return (
    <PermissionMenuPage
      eyebrow="ADMISSIONS"
      title="입학전형"
      items={[
        {
          title: "디미고 입학전형 대비",
          description: "한국디지털미디어고등학교 입학전형 대비 자료입니다.",
          href: "/specialized",
          permission: "dimigo",
        },
        {
          title: "대덕소마고 입학전형 대비",
          description: "대덕소프트웨어마이스터고 입학전형 대비 자료입니다.",
          href: "/specialized/daedeok-software",
          permission: "daedeok",
        },
        {
          title: "수원하이텍고 입학전형 대비",
          description: "수원하이텍고 입학전형 대비 자료입니다.",
          href: "/specialized/suwon-hightech",
          permission: "suwon",
        },
      ]}
    />
  );
}
