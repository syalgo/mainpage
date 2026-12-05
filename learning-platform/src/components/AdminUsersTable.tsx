"use client";

import { useState } from "react";
import type { PlatformUser } from "@/lib/auth-server";

type EditableField =
  | "approved"
  | "basicCoding"
  | "basicProgramming"
  | "basicPractice"
  | "basicProblems"
  | "computer2"
  | "apCSA"
  | "dimigo"
  | "daedeok"
  | "suwon"
  | "hwaseong"
  | "koi";

export default function AdminUsersTable({ initialUsers }: { initialUsers: PlatformUser[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [savingUid, setSavingUid] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function updateUser(uid: string, field: EditableField, value: boolean) {
    setSavingUid(uid);
    setError("");

    const response = await fetch(`/api/admin/users/${uid}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });

    if (!response.ok) {
      const result = (await response.json()) as { error?: string };
      setError(result.error || "권한 변경에 실패했습니다.");
      setSavingUid(null);
      return;
    }

    setUsers((current) =>
      current.map((user) => {
        if (user.uid !== uid) return user;
        if (field === "approved") return { ...user, approved: value };
        return { ...user, permissions: { ...user.permissions, [field]: value } };
      }),
    );
    setSavingUid(null);
  }

  const checkbox = (user: PlatformUser, field: Exclude<EditableField, "approved">, label: string) => (
    <input
      aria-label={`${user.name} ${label}`}
      type="checkbox"
      checked={user.permissions[field]}
      disabled={user.admin || savingUid === user.uid}
      onChange={(event) => updateUser(user.uid, field, event.target.checked)}
    />
  );

  return (
    <>
      {error && <p className="form-error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th rowSpan={2}>이름</th>
              <th rowSpan={2}>이메일</th>
              <th rowSpan={2}>승인</th>
              <th colSpan={4}>기본 교재</th>
              <th colSpan={2}>자격증</th>
              <th colSpan={3}>입학전형</th>
              <th rowSpan={2}>정보올림피아드 대비</th>
              <th rowSpan={2}>화성시 영재교육원 대비</th>
              <th rowSpan={2}>구분</th>
            </tr>
            <tr>
              <th>코딩 기초</th>
              <th>프로그래밍 언어</th>
              <th>실습 자료</th>
              <th>문제 풀이</th>
              <th>컴활 2급</th>
              <th>AP CSA</th>
              <th>디미고</th>
              <th>대덕소마고</th>
              <th>수원하이텍고</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.uid}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <input
                    aria-label={`${user.name} 승인`}
                    type="checkbox"
                    checked={user.approved}
                    disabled={user.admin || savingUid === user.uid}
                    onChange={(event) => updateUser(user.uid, "approved", event.target.checked)}
                  />
                </td>
                <td>{checkbox(user, "basicCoding", "코딩 기초")}</td>
                <td>{checkbox(user, "basicProgramming", "프로그래밍 언어")}</td>
                <td>{checkbox(user, "basicPractice", "실습 자료")}</td>
                <td>{checkbox(user, "basicProblems", "문제 풀이")}</td>
                <td>{checkbox(user, "computer2", "컴퓨터활용능력 2급")}</td>
                <td>{checkbox(user, "apCSA", "AP Computer Science A")}</td>
                <td>{checkbox(user, "dimigo", "디미고 입학전형 대비")}</td>
                <td>{checkbox(user, "daedeok", "대덕소마고 입학전형 대비")}</td>
                <td>{checkbox(user, "suwon", "수원하이텍고 입학전형 대비")}</td>
                <td>{checkbox(user, "koi", "정보올림피아드 대비")}</td>
                <td>{checkbox(user, "hwaseong", "화성시 영재교육원 대비")}</td>
                <td>
                  {user.admin ? (
                    <span className="status approved">관리자</span>
                  ) : user.approved ? (
                    <span className="status approved">승인</span>
                  ) : (
                    <span className="status pending">대기</span>
                  )}
                </td>
              </tr>
            ))}
            {!users.length && <tr><td colSpan={15}>가입 신청자가 아직 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
