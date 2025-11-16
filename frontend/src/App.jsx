import React, { useState } from "react";
import UploadForm from "./components/UploadForm";
import ResultViewer from "./components/ResultViewer";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        🧠 AI Handwritten Form Reader (Java Backend)
      </h1>
      <div className="max-w-3xl mx-auto">
        <UploadForm setResult={setResult} />
        {result && <ResultViewer result={result} />}
      </div>
    </div>
  );
}

export default App;
