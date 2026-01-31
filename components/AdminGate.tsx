'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { auth } from '@/lib/firebase';

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const { user, loading, approved, error, signIn, signOut, refreshApproval } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [providerError, setProviderError] = useState<string | null>(null);
  const isDevelop = process.env.NEXT_PUBLIC_STATE === 'develop';
  const router = useRouter();
  const pathname = usePathname();
  const [clientReady, setClientReady] = useState(false);
  const [hasCachedApproval, setHasCachedApproval] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const isLoginRoute = pathname === '/admin/login';

  useEffect(() => {
    setClientReady(true);
    const raw = sessionStorage.getItem('adminApproved');
    if (raw) {
      try {
        const data = JSON.parse(raw) as { approved: boolean; checkedAt: number };
        setHasCachedApproval(data.approved && Date.now() - data.checkedAt < 5 * 60 * 1000);
      } catch {
        setHasCachedApproval(false);
      }
    }
    setHasLoadedOnce(sessionStorage.getItem('adminLoadedOnce') === 'true');
  }, []);

  useEffect(() => {
    if (loading) return;
    if (!user && !isLoginRoute) {
      router.replace('/admin/login');
      return;
    }
    if (user && approved && isLoginRoute) {
      router.replace('/admin');
    }
  }, [loading, user, approved, isLoginRoute, router]);

  const handleSignIn = async (event: React.FormEvent) => {
    event.preventDefault();
    await signIn(email, password);
  };

  const handleCreateUser = async () => {
    setProviderError(null);
    try {
      if (!auth) {
        setProviderError('Firebase Auth が未設定です。');
        return;
      }
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const token = await credential.user.getIdToken();
      const approveRes = await fetch('/api/admin/dev-approve', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!approveRes.ok) {
        throw new Error('dev approve failed');
      }
    } catch (err) {
      console.error(err);
      setProviderError('ユーザー作成に失敗しました。');
    }
  };

  if (!clientReady) {
    return (
      <main className="adminAuthPage">
        <div className="adminAuthCard">
          <p>読み込み中...</p>
        </div>
      </main>
    );
  }

  if (loading && !hasCachedApproval && !hasLoadedOnce) {
    return (
      <main className="adminAuthPage">
        <div className="adminAuthCard">
          <p>読み込み中...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    if (!isLoginRoute) {
      return (
        <main className="adminAuthPage">
          <div className="adminAuthCard">
            <p>読み込み中...</p>
          </div>
        </main>
      );
    }
    return (
      <main className="adminAuthPage">
        <div className="adminAuthCard">
          <h1 className="adminAuthTitle">管理者ログイン</h1>
          <form className="adminAuthForm" onSubmit={handleSignIn}>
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
            <label className="adminAuthLabel">
              パスワード
              <input
                className="adminAuthInput"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <button className="adminAuthButton" type="submit">
              ログイン
            </button>
            {error && <p className="adminAuthError">{error}</p>}
          </form>
          {isDevelop && (
            <>
              <div className="adminAuthDivider">開発用ユーザー作成</div>
              <div className="adminAuthActions">
                <button className="adminAuthButton secondary" onClick={handleCreateUser}>
                  この情報でユーザー作成
                </button>
              </div>
              {providerError && <p className="adminAuthError">{providerError}</p>}
            </>
          )}
          <p className="adminAuthStatus">管理者に招待されたメールアドレスのみログインできます。</p>
        </div>
      </main>
    );
  }

  if (!approved) {
    return (
      <main className="adminAuthPage">
        <div className="adminAuthCard">
          <h1 className="adminAuthTitle">承認待ち</h1>
          <p className="adminAuthStatus">
            {user.email} はまだ管理者として招待されていません。
          </p>
          {error && <p className="adminAuthError">{error}</p>}
          <div className="adminAuthActions">
            <button className="adminAuthButton" onClick={() => refreshApproval()}>
              承認状況を更新
            </button>
            <button className="adminAuthButton secondary" onClick={() => signOut()}>
              ログアウト
            </button>
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
