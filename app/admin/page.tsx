'use client';

import { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAdminAuth } from '@/context/AdminAuthContext';

export default function AdminPage() {
  const { signOut, getIdToken } = useAdminAuth();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteStatus, setInviteStatus] = useState<string | null>(null);
  const [inviteLoading, setInviteLoading] = useState(false);

  const handleInvite = async (event: React.FormEvent) => {
    event.preventDefault();
    setInviteLoading(true);
    setInviteStatus(null);
    try {
      const token = await getIdToken();
      if (!token) {
        setInviteStatus('ログイン情報が確認できませんでした。');
        return;
      }

      const res = await fetch('/api/admin/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: inviteEmail }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || '招待に失敗しました。');
      }

      if (!auth) {
        throw new Error('Firebase Auth が未設定です。');
      }

      await sendPasswordResetEmail(auth, inviteEmail);
      setInviteStatus('招待メールを送信しました。');
      setInviteEmail('');
    } catch (error) {
      console.error(error);
      setInviteStatus('招待に失敗しました。');
    } finally {
      setInviteLoading(false);
    }
  };

  return (
    <main className="routeScreen">
      <section className="adminPanel">
        <header className="adminHeader">
          <div>
            <h1 className="adminTitle">管理者用</h1>
            <p className="adminBody">管理者向けのページです。</p>
          </div>
          <div className="adminHeaderActions">
            <button className="adminAuthButton" onClick={() => setInviteOpen(true)}>
              管理者を招待する
            </button>
            <button className="adminAuthButton secondary" onClick={() => signOut()}>
              ログアウト
            </button>
          </div>
        </header>
        <div className="adminLinkGrid">
          <a className="adminLinkCard" href="/admin/quiz">
            <h2 className="adminLinkTitle">クイズ管理</h2>
            <p className="adminLinkBody">開始・停止や回答一覧を確認できます。</p>
          </a>
          <a className="adminLinkCard" href="/admin/slide">
            <h2 className="adminLinkTitle">スライド表示</h2>
            <p className="adminLinkBody">会場向けの表示を確認できます。</p>
          </a>
          <a className="adminLinkCard" href="/admin/users">
            <h2 className="adminLinkTitle">管理者一覧</h2>
            <p className="adminLinkBody">承認済み管理者の一覧と削除を行います。</p>
          </a>
        </div>
      </section>
      {inviteOpen && (
        <div className="adminModalOverlay" role="dialog" aria-modal="true">
          <div className="adminModal">
            <div className="adminModalHeader">
              <h2 className="adminModalTitle">管理者招待</h2>
              <button className="adminModalClose" onClick={() => setInviteOpen(false)}>
                ×
              </button>
            </div>
            <p className="adminBody">招待したいメールアドレスを入力してください。</p>
            <form className="adminAuthForm" onSubmit={handleInvite}>
              <label className="adminAuthLabel">
                メールアドレス
                <input
                  className="adminAuthInput"
                  type="email"
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                  required
                />
              </label>
              <button className="adminAuthButton" type="submit" disabled={inviteLoading}>
                招待メールを送る
              </button>
              {inviteStatus && <p className="adminAuthStatus">{inviteStatus}</p>}
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
