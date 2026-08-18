import React, { useState, useEffect } from 'react';
import { BASE_QUESTIONS } from '../data/baseQuestions';
import { determineActiveBranches } from '../engine/branchingLogic';
import { QuestionCard } from './QuestionCard';

export function AssessmentFlow({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [currentPhase, setCurrentPhase] = useState(1);
  const [questionsList, setQuestionsList] = useState(BASE_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [branchInfo, setBranchInfo] = useState({ activatedBranches: [], reasons: [] });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex]);

  const currentQuestion = questionsList[currentIndex];
  const currentAnswer = answers[currentQuestion?.id];

  const handleSelectOption = (option) => {
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: option
    };
    setAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (!currentAnswer) return;

    // Phase 1 tamamlandığında dinamik dallanma analizi
    if (currentPhase === 1 && currentIndex === BASE_QUESTIONS.length - 1) {
      const branchingResult = determineActiveBranches(answers);
      setBranchInfo(branchingResult);

      if (branchingResult.hasDifferentialPhase) {
        const combinedList = [...BASE_QUESTIONS, ...branchingResult.differentialQuestions];
        setQuestionsList(combinedList);
        setCurrentPhase(2);
        setCurrentIndex(currentIndex + 1);
        return;
      } else {
        onComplete(answers);
        return;
      }
    }

    if (currentIndex >= questionsList.length - 1) {
      onComplete(answers);
      return;
    }

    setCurrentIndex(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      if (prevIndex < BASE_QUESTIONS.length) {
        setCurrentPhase(1);
      }
      setCurrentIndex(prevIndex);
    }
  };

  return (
    <QuestionCard
      question={currentQuestion}
      currentAnswer={currentAnswer}
      onSelectOption={handleSelectOption}
      currentPhase={currentPhase}
      currentIndex={currentIndex}
      totalCount={questionsList.length}
      branchReason={branchInfo.reasons[0]}
      onNext={handleNext}
      onBack={handleBack}
    />
  );
}
