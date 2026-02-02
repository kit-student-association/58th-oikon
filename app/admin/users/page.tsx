'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAdminAuth } from '@/context/AdminAuthContext';

type AdminRow = {
  uid: string;
  email: string | null;
  approvedAt: string | null;
};

export default function AdminUsersPage() {
  const { getIdToken, user } = useAdminAuth();
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sortedAdmins = useMemo(
    () => admins.slice().sort((a, b) => (a.email || '').localeCompare(b.email || '')),
    [admins]
  );

  const fetchAdmins = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await getIdToken();
      if (!token) {
        setError('ログイン情報が確認できませんでした。');
        return;
      }

      const res = await fetch('/api/admin/list', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || '取得に失敗しました。');
      }

      const data = (await res.json()) as { admins: AdminRow[] };
      setAdmins(data.admins || []);
    } catch (err) {
      console.error(err);
      setError('管理者一覧の取得に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  const handleRevoke = async (uid: string, email: string | null) => {
    if (!confirm(`${email || uid} を管理者から外しますか？`)) return;
    try {
      const token = await getIdToken();
      if (!token) {
        setError('ログイン情報が確認できませんでした。');
        return;
      }

      const res = await fetch('/api/admin/revoke', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ uid }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || '削除に失敗しました。');
      }

      setAdmins((prev) => prev.filter((admin) => admin.uid !== uid));
    } catch (err) {
      console.error(err);
      setError('削除に失敗しました。');
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <main className="routeScreen">
      <section className="adminPanel">
        <header className="adminHeader">
          <div>
            <h1 className="adminTitle">管理者一覧</h1>
            <p className="adminBody">現在承認されている管理者の一覧です。</p>
          </div>
          <div className="adminHeaderActions">
            <button className="adminAuthButton secondary" onClick={fetchAdmins}>
              更新
            </button>
            <a className="adminAuthButton" href="/admin">
              管理画面へ戻る
            </a>
          </div>
        </header>

        <div className="adminCard">
          {loading ? (
            <p>読み込み中...</p>
          ) : error ? (
            <p className="adminAuthError">{error}</p>
          ) : sortedAdmins.length === 0 ? (
            <p className="noResponses">管理者がいません。</p>
          ) : (
            <div className="responseTableWrapper">
              <table className="responseTable">
                <thead>
                  <tr>
                    <th>メール</th>
                    <th>承認日時</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedAdmins.map((admin) => (
                    <tr key={admin.uid}>
                      <td>{admin.email || admin.uid}</td>
                      <td>{admin.approvedAt || '-'}</td>
                      <td>
                        <button
                          className="adminQuizButton reset"
                          onClick={() => handleRevoke(admin.uid, admin.email)}
                          disabled={admin.uid === user?.uid}
                        >
                          {admin.uid === user?.uid ? '自分は削除不可' : '承認取り消し'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
