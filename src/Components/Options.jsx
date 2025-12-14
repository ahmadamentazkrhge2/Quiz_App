import React from "react";

const Options = ({ options, handleAnswer }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => handleAnswer(option)}
          className="bg-indigo-600 hover:bg-indigo-700 transition-colors text-white font-medium py-2 px-4 rounded shadow cursor-pointer"
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Options;
