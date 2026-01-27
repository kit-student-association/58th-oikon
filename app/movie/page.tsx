import Link from 'next/link';

export default function MoviePage() {
  return (
    <main className="routeScreen moveScreen">
      <div className="moveTitle">movie</div>
      <div className="moveGrid">
        <Link className="moveButton" href="/movie/obog">
          OB.OG
        </Link>
        <Link className="moveButton" href="/movie/message">
          message
        </Link>
      </div>
    </main>
  );
}
