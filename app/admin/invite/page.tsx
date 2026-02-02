'use client';

import { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAdminAuth } from '@/context/AdminAuthContext';

export default function AdminInvitePage() {
  const { getIdToken } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInvite = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const token = await getIdToken();
      if (!token) {
        setStatus('ログイン情報が確認できませんでした。');
        return;
      }

      const res = await fetch('/api/admin/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || '招待に失敗しました。');
      }

      if (!auth) {
        throw new Error('Firebase Auth が未設定です。');
      }

      await sendPasswordResetEmail(auth, email);
      setStatus('招待メールを送信しました。');
      setEmail('');
    } catch (error) {
      console.error(error);
      setStatus('招待に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="routeScreen">
      <section className="adminPanel">
        <div className="adminCard">
          <h1 className="adminTitle">管理者招待</h1>
          <p className="adminBody">招待したいメールアドレスを入力してください。</p>
          <form className="adminAuthForm" onSubmit={handleInvite}>
            <label className="adminAuthLabel">
              メールアドレス
              <input
                className="adminAuthInput"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <button className="adminAuthButton" type="submit" disabled={loading}>
              招待メールを送る
            </button>
            {status && <p className="adminAuthStatus">{status}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
