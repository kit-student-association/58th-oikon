import Link from 'next/link';

export default function StartPage() {
  return (
    <main className="routeScreen startScreen">
      <div className="content">
        <div className="title">
          第58期学友会
          <br />
          追い出しコンパ
        </div>
        <Link href="/" className="clickStart">
          click start
        </Link>
      </div>
    </main>
  );
}
