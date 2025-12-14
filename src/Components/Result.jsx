import React from "react";

function Result({ score, total, restartQuiz, data }) {
  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Your Score: {score} / {total}
      </h2>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Review:</h3>
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {data.map((q, i) => (
            <li key={i} className="bg-gray-700 p-3 rounded">
              <p className="font-bold">{q.question}</p>
              <p>
                Your answer: <span className={q.answer === q.answer ? "text-green-400" : "text-red-400"}>{q.answer}</span>
              </p>
              <p>Correct answer: <span className="text-green-400">{q.answer}</span></p>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center">
        <button
          onClick={restartQuiz}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded shadow transition-colors"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}

export default Result;
