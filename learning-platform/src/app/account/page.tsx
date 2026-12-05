import { redirect } from "next/navigation";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth-server";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";

export default async function AccountPage() {
  if (!isFirebaseAdminConfigured()) {
    return <section className="access-state"><span className="eyebrow">SETUP MODE</span><h1>Firebase 연결 대기</h1><p>인증 코드 준비는 완료되었습니다. 환경변수를 연결하면 계정 상태가 표시됩니다.</p></section>;
  }

  const user = await getSessionUser();
  if (!user) redirect("/login");

  const available = (value: boolean) => user.admin || value ? "이용 가능" : "권한 없음";

  return (
    <section className="account-page">
      <span className="eyebrow">MY ACCOUNT</span>
      <h1>{user.name}님의 계정</h1>
      <p className="muted">{user.email}</p>
      <div className="account-status-card">
        <div><span>가입 상태</span><strong>{user.approved ? "승인 완료" : "관리자 승인 대기"}</strong></div>
        <div><span>기본 교재 · 코딩 기초</span><strong>{available(user.permissions.basicCoding)}</strong></div>
        <div><span>기본 교재 · 프로그래밍 언어</span><strong>{available(user.permissions.basicProgramming)}</strong></div>
        <div><span>기본 교재 · 실습 자료</span><strong>{available(user.permissions.basicPractice)}</strong></div>
        <div><span>기본 교재 · 문제 풀이</span><strong>{available(user.permissions.basicProblems)}</strong></div>
        <div><span>자격증 · 컴퓨터활용능력 2급</span><strong>{available(user.permissions.computer2)}</strong></div>
        <div><span>자격증 · AP Computer Science A</span><strong>{available(user.permissions.apCSA)}</strong></div>
        <div><span>입학전형 · 디미고</span><strong>{available(user.permissions.dimigo)}</strong></div>
        <div><span>입학전형 · 대덕소마고</span><strong>{available(user.permissions.daedeok)}</strong></div>
        <div><span>입학전형 · 수원하이텍고</span><strong>{available(user.permissions.suwon)}</strong></div>
        <div><span>정보올림피아드 대비</span><strong>{available(user.permissions.koi)}</strong></div>
        <div><span>화성시 영재교육원 대비</span><strong>{available(user.permissions.hwaseong)}</strong></div>
      </div>
      <div className="hero-actions">
        <Link className="secondary-button" href="/">메인으로</Link>
        {user.admin && <Link className="primary-button" href="/admin">관리자 페이지</Link>}
      </div>
    </section>
  );
}
