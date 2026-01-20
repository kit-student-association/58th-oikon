import { Committee, CommitteeId } from '@/types';

export const committees: Committee[] = [
  { id: 'yakuinkai', name: '役員会' },
  { id: 'koho', name: '広報委員会' },
  { id: 'album', name: 'アルバム編集委員会' },
  { id: 'health', name: '学生健康委員会' },
  { id: 'chiiki', name: '学生地域活動推進委員会' },
  { id: 'kotsu', name: '交通安全対策専門委員会' },
  { id: 'kodaisai', name: '工大祭実行委員会' },
];

export const committeeNames: Record<CommitteeId, string> = {
  yakuinkai: '役員会',
  koho: '広報委員会',
  album: 'アルバム編集委員会',
  health: '学生健康委員会',
  chiiki: '学生地域活動推進委員会',
  kotsu: '交通安全対策専門委員会',
  kodaisai: '工大祭実行委員会',
};
