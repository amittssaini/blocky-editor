import React, { useRef, useState } from "react";
import { javascriptGenerator } from "blockly/javascript";
import BlockyEditor from "./BlockyEditor";
import Toolbar from "./Toolbar";
import ConsoleOutput from "./ConsoleOutput";

const BlockyPlayground = () => {
  const workspaceRef = useRef(null);
  const [output, setOutput] = useState([]);

  // when user click the run function 
  const handleRun = () => {
    if (!workspaceRef.current) return;
    const code = javascriptGenerator.workspaceToCode(workspaceRef.current);

    const logs = [];
    const originalConsoleLog = console.log;
    console.log = (...args) => logs.push(args.join(" "));

    try {
      // eslint-disable-next-line no-eval
      eval(code);
    } catch (err) {
      logs.push("Error: " + err.message);
    }

    console.log = originalConsoleLog;
    setOutput(logs);
  };

  const handleReset = () => {
    if (workspaceRef.current) workspaceRef.current.clear();
    setOutput([]);
  };

  const handleExport = () => {
    if (!workspaceRef.current) return;
    const code = javascriptGenerator.workspaceToCode(workspaceRef.current);
    alert("Exported Code:\n\n" + code);
  };

  return (
    <div className="flex flex-col h-screen p-6 gap-4">
      <Toolbar
        onRun={handleRun}
        onReset={handleReset}
        onExport={handleExport}
      />
      <div className="flex flex-1 gap-4">
        <div className="flex-[7] flex flex-col">
          <BlockyEditor workspaceRef={workspaceRef} />
        </div>
        <div className="flex-[3] flex flex-col">
          <ConsoleOutput output={output} />
        </div>
      </div>
    </div>
  );
};

export default BlockyPlayground;
