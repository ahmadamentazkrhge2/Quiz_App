import React from "react";
import { motion } from "framer-motion";

const Question = ({ data, handleAnswer, selectedOption, isAnswered, nextQuestion, totalQuestions, timer }) => {
  const progress = ((data.index + 1) / totalQuestions) * 100;

  return (
    <div className="text-white">
      <div className="flex justify-between items-center mb-4">
        <span className="font-bold text-lg">Time: {timer}s</span>
        <span className="font-bold text-lg">
          Question {data.index + 1} / {totalQuestions}
        </span>
      </div>

      <h2 className="text-2xl font-bold mb-6">{data.question}</h2>

      <div className="grid grid-cols-1 gap-4">
        {data.options.map((option, index) => {
          let bgColor = "bg-indigo-600 hover:bg-indigo-700";
          if (isAnswered) {
            if (option === data.answer) bgColor = "bg-green-600";
            else if (option === selectedOption) bgColor = "bg-red-600";
            else bgColor = "bg-gray-700";
          }

          return (
            <motion.button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${bgColor} text-white font-medium py-2 px-4 rounded shadow transition-colors`}
            >
              {option}
            </motion.button>
          );
        })}
      </div>

      {isAnswered && (
        <button
          onClick={nextQuestion}
          className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 px-4 rounded shadow transition-colors"
        >
          Next
        </button>
      )}

      {/* Progress Bar */}
      <div className="mt-6 h-2 bg-gray-600 rounded">
        <motion.div
          className="h-2 bg-blue-500 rounded"
          style={{ width: `${progress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        ></motion.div>
      </div>
    </div>
  );
};

export default Question;
