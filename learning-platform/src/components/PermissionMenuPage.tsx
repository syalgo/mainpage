import Link from "next/link";
import { redirect } from "next/navigation";
import CoursePage from "@/components/CoursePage";
import { getSessionUser, type CoursePermission } from "@/lib/auth-server";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";

type PermissionMenuItem = {
  title: string;
  description: string;
  href: string;
  permission: CoursePermission;
};

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  items: PermissionMenuItem[];
  hideIntro?: boolean;
};

export default async function PermissionMenuPage({
  eyebrow,
  title,
  description = "",
  items,
  hideIntro = true,
}: Props) {
  if (!isFirebaseAdminConfigured()) {
    return (
      <section className="access-state">
        <span className="eyebrow">SETUP MODE</span>
        <h1>{title}</h1>
        <p>Firebase 환경변수를 연결하면 로그인 및 과정별 권한 확인이 활성화됩니다.</p>
        <Link className="secondary-button" href="/">메인으로</Link>
      </section>
    );
  }

  const user = await getSessionUser();
  if (!user) redirect("/login");

  if (!user.approved) {
    return (
      <section className="access-state">
        <span className="status pending">승인 대기</span>
        <h1>관리자 승인 대기 중입니다.</h1>
        <p>가입 승인 후 부여된 학습 항목만 이용할 수 있습니다.</p>
        <Link className="secondary-button" href="/account">내 계정 확인</Link>
      </section>
    );
  }

  const allowedItems = user.admin
    ? items
    : items.filter((item) => user.permissions[item.permission]);

  if (!allowedItems.length) {
    return (
      <section className="access-state">
        <span className="eyebrow">NO COURSE ACCESS</span>
        <h1>{title} 이용 권한이 없습니다.</h1>
        <p>관리자에게 필요한 학습 항목의 권한을 요청해 주세요.</p>
        <Link className="secondary-button" href="/account">내 권한 확인</Link>
      </section>
    );
  }

  return (
    <CoursePage
      eyebrow={eyebrow}
      title={title}
      description={description}
      hideIntro={hideIntro}
      items={allowedItems.map(({ title: itemTitle, description: itemDescription, href }) => ({
        title: itemTitle,
        description: itemDescription,
        href,
      }))}
    />
  );
}
