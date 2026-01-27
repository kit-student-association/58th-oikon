import type { Metadata } from 'next';
import { AppProvider } from '@/context/AppContext';
import { QuizProvider } from '@/context/QuizContext';
import HeaderNav from '@/components/HeaderNav';
import './globals.css';
export const metadata: Metadata = {
  title: '第58期 追い出しコンパ',
  description: '第58期学友会 追い出しコンパ',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body>
        <AppProvider>
          <QuizProvider>
            <HeaderNav />
            {children}
            <footer className="footer">
              <p className="footerText">Copyright © 第58期学友会. All Rights Reserved</p>
            </footer>
          </QuizProvider>
        </AppProvider>
      </body>
    </html>
  );
}
