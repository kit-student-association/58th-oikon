export type ScreenId =
  | 'start'
  | 'home'
  | 'flow'
  | 'move'
  | 'move-detail'
  | 'message'
  | 'committee-videos'
  | 'photo'
  | 'photo-detail'
  | 'quiz'
  | 'quiz-nickname'
  | 'quiz-question'
  | 'quiz-end'
  | 'quiz-complete';

export type CommitteeId =
  | 'yakuinkai'
  | 'koho'
  | 'album'
  | 'health'
  | 'chiiki'
  | 'kotsu'
  | 'kodaisai';

export interface Committee {
  id: CommitteeId;
  name: string;
}
