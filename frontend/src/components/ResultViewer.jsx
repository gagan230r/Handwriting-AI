import React from "react";
import ReactJson from "react-json-view";

const ResultViewer = ({ result }) => {
  return (
    <div className="mt-6 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Extracted Data</h2>
      <ReactJson src={result} theme="monokai" collapsed={false} />
    </div>
  );
};

export default ResultViewer;
