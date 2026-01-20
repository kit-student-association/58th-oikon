'use client';

import { PhoneContainer, FogTransition } from '@/components';
import {
  StartScreen,
  HomeScreen,
  FlowScreen,
  MoveScreen,
  MoveDetailScreen,
  MessageScreen,
  CommitteeVideosScreen,
  PictureScreen,
  PictureDetailScreen,
  QuizScreen,
  QuizQuestionScreen,
  QuizEndScreen,
  QuizCompleteScreen,
} from '@/components/screens';

export default function Home() {
  return (
    <>
      <PhoneContainer>
        <StartScreen />
        <HomeScreen />
        <FlowScreen />
        <MoveScreen />
        <MoveDetailScreen />
        <MessageScreen />
        <CommitteeVideosScreen />
        <PictureScreen />
        <PictureDetailScreen />
        <QuizScreen />
        <QuizQuestionScreen />
        <QuizEndScreen />
        <QuizCompleteScreen />
      </PhoneContainer>
      <FogTransition />
    </>
  );
}
