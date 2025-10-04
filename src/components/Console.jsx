import React from "react";

const ConsoleOutput = ({ output }) => {
  return (
    <div className="bg-white rounded-xl shadow p-3 h-[70vh] flex flex-col">
      <h3 className="font-semibold mb-2 text-gray-700">Console Output</h3>

      <div className="flex-1 bg-gray-50 border rounded-lg p-3 overflow-auto text-sm">
        {output.length === 0 ? (
          <div className="text-gray-400">No output yet...</div>
        ) : (
          <pre className="whitespace-pre-wrap">{output.join("\n")}</pre>
        )}
      </div>
    </div>
  );
};

export default ConsoleOutput;
