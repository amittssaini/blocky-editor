import React from "react";
import { FaPlay, FaRedo, FaFileExport } from "react-icons/fa";

const Toolbar = ({ onRun, onReset, onExport }) => {
  return (
    <div className="flex justify-center mb-6">
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={onRun}
          className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg shadow-lg hover:scale-105 transform transition duration-200"
        >
          <FaPlay /> Run Code
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg shadow-lg hover:scale-105 transform transition duration-200"
        >
          <FaRedo /> Reset
        </button>

        <button
          onClick={onExport}
          className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-gray-600 to-gray-800 text-white rounded-lg shadow-lg hover:scale-105 transform transition duration-200"
        >
          <FaFileExport /> Export Code
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
