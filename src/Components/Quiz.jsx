import React, { useState, useEffect } from "react";
import Question from "./Question";
import Result from "./Result";
import { quizData } from "../data/QuizData";

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(15); // 15 seconds per question

  // Timer logic
  useEffect(() => {
    if (!isAnswered) {
      if (timer > 0) {
        const interval = setInterval(() => setTimer(timer - 1), 1000);
        return () => clearInterval(interval);
      } else {
        handleNext(); // time over
      }
    }
  }, [timer, isAnswered]);

  const handleAnswer = (option) => {
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    const next = currentQuestion + 1;
    if (next < quizData.length) {
      setCurrentQuestion(next);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimer(15);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
    setTimer(15);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-lg">
      {showResult ? (
        <Result score={score} total={quizData.length} data={quizData} restartQuiz={restartQuiz} />
      ) : (
        <Question
          data={{ ...quizData[currentQuestion], index: currentQuestion }}
          handleAnswer={handleAnswer}
          selectedOption={selectedOption}
          isAnswered={isAnswered}
          nextQuestion={handleNext}
          totalQuestions={quizData.length}
          timer={timer}
        />
      )}
    </div>
  );
}

export default Quiz;
