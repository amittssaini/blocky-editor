import React, { useEffect, useRef } from "react";
import * as Blockly from "blockly";
import "../blocks"; // import the blocks

const BlockyEditor = ({ workspaceRef }) => {
  const blocklyDiv = useRef(null); // updating the DOM directly 

  useEffect(() => {
    const toolboxXml = `
      <xml xmlns="https://developers.google.com/blockly/xml">
        <!-- Math Numbers -->
        <category name="Variable" colour="#9CCBFF">
          <block type="math_number"></block>
        </category>

        <!-- Arithmetic Operations -->
        <category name="Arithmetic Operations" colour="#9c3232">
          <block type="addition"></block>
          <block type="subtract"></block>
          <block type="multiply"></block>
          <block type="divide"></block>
        </category>

        <!-- Console -->
        <category name="Print" colour="#91E0AC">
          <block type="print_output"></block>
        </category>

        <!-- Logic -->
        <category name="Logic" colour="#FF8C1A">
          <block type="compare"></block>
          <block type="if_else"></block>
        </category>
      </xml>
    `;

    // IN THE WORKSPACE ADDING SOME FEATURE TRASH ZOOM 

    const workspace = Blockly.inject(blocklyDiv.current, {
      toolbox: Blockly.utils.xml.textToDom(toolboxXml),
      trashcan: true,
      zoom: { controls: true, wheel: true },
      grid: { spacing: 20, length: 3, colour: "#ccc", snap: true },
    });

    workspaceRef.current = workspace;

    // Resize workspace to fill container
    const onResize = () => {
      if (!blocklyDiv.current) return;
      const parent = blocklyDiv.current.parentElement;
      blocklyDiv.current.style.height = parent.clientHeight - 50 + "px"; // 50px for header
      blocklyDiv.current.style.width = "100%";
      Blockly.svgResize(workspace);
    };

    window.addEventListener("resize", onResize);
    setTimeout(onResize, 100);

    return () => {
      window.removeEventListener("resize", onResize);
      workspace.dispose();
    };
  }, [workspaceRef]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-2xl p-4 flex flex-col h-full">
      <h3 className="font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-md px-3 py-2 mb-3 shadow-md text-lg">
        Blockly Workspace
      </h3>
      <div
        ref={blocklyDiv}
        className="flex-1 border-2 border-gray-300 rounded-xl"
      />
    </div>
  );
};

export default BlockyEditor;
