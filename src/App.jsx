import React from "react";
import Quiz from "./Components/Quiz";
function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-white mb-8">Quiz App</h1>
 <Quiz />
    </div>
  );
}

export default App;
