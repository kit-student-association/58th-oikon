import Link from 'next/link';
import { committees } from '@/constants/committees';

export default function photoPage() {
  return (
    <main className="routeScreen photoScreen">
      <div className="photoTitle">photo</div>
      <div className="photoList">
        {committees.map((committee) => (
          <a
            key={committee.id}
            className="photoItem"
          >
            {committee.name}
          </a>
        ))}
      </div>
    </main>
  );
}
