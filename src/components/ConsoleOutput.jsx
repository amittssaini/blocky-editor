import React from "react";

const ConsoleOutput = ({ output }) => {
  return (
    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl shadow-lg p-4 h-[65vh] w-full md:w-[90%] mx-auto flex flex-col">
      <h3 className="font-bold text-gray-800 mb-3 text-lg border-b pb-1">
        Console Output
      </h3>
      <div className="flex-1 bg-gray-50 border border-gray-300 rounded-lg p-3 overflow-auto text-sm font-mono text-gray-700">
        {output.length === 0 ? (
          <div className="text-gray-400 italic">No output yet...</div>
        ) : (
          <pre className="whitespace-pre-wrap">{output.join("\n")}</pre>
        )}
      </div>
    </div>
  );
};

export default ConsoleOutput;
