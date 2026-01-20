'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ScreenId, CommitteeId } from '@/types';

interface AppContextType {
  currentScreen: ScreenId;
  previousScreen: ScreenId;
  selectedCommittee: CommitteeId | null;
  currentQuestion: number;
  quizCompleted: boolean;
  isTransitioning: boolean;
  videoSource: 'move-detail' | 'message' | null;
  goToScreen: (screenId: ScreenId) => void;
  goToCommitteeVideo: (committeeId: CommitteeId, fromScreen: 'move-detail' | 'message') => void;
  goToCommitteePicture: (committeeId: CommitteeId) => void;
  startQuiz: () => void;
  nextQuestion: () => void;
  submitQuiz: () => void;
  returnHome: () => void;
  backFromVideo: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const TOTAL_QUESTIONS = 10;

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('start');
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('start');
  const [selectedCommittee, setSelectedCommittee] = useState<CommitteeId | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [videoSource, setVideoSource] = useState<'move-detail' | 'message' | null>(null);

  const goToScreen = useCallback((screenId: ScreenId) => {
    if (quizCompleted && screenId === 'quiz') {
      return;
    }

    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScreen(screenId);
    }, 500);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  }, [quizCompleted]);

  const goToCommitteeVideo = useCallback((committeeId: CommitteeId, fromScreen: 'move-detail' | 'message') => {
    setPreviousScreen(fromScreen);
    setSelectedCommittee(committeeId);
    setVideoSource(fromScreen);
    goToScreen('committee-videos');
  }, [goToScreen]);

  const goToCommitteePicture = useCallback((committeeId: CommitteeId) => {
    setSelectedCommittee(committeeId);
    goToScreen('picture-detail');
  }, [goToScreen]);

  const backFromVideo = useCallback(() => {
    if (videoSource) {
      goToScreen(videoSource);
    }
  }, [goToScreen, videoSource]);

  const startQuiz = useCallback(() => {
    if (quizCompleted) return;
    setCurrentQuestion(1);
    goToScreen('quiz-question');
  }, [quizCompleted, goToScreen]);

  const nextQuestion = useCallback(() => {
    if (currentQuestion < TOTAL_QUESTIONS) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      goToScreen('quiz-end');
    }
  }, [currentQuestion, goToScreen]);

  const submitQuiz = useCallback(() => {
    goToScreen('quiz-complete');
  }, [goToScreen]);

  const returnHome = useCallback(() => {
    setQuizCompleted(true);
    goToScreen('home');
  }, [goToScreen]);

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        previousScreen,
        selectedCommittee,
        currentQuestion,
        quizCompleted,
        isTransitioning,
        videoSource,
        goToScreen,
        goToCommitteeVideo,
        goToCommitteePicture,
        startQuiz,
        nextQuestion,
        submitQuiz,
        returnHome,
        backFromVideo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
