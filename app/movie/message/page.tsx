import Link from 'next/link';

export default function MovieMessagePage() {
  return (
    <main className="routeScreen videosScreen">
      <Link href="/movie" className="backButton">
        ←
      </Link>
      <div className="detailTitle">message</div>
      <div className="videoGrid">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <button key={num} className="videoItem" type="button">
            動画 {num}
          </button>
        ))}
      </div>
    </main>
  );
}
