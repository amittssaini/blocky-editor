import * as Blockly from "blockly/core";
import "blockly/blocks";
import { javascriptGenerator, Order } from "blockly/javascript";

/* ----------------- Arithmetic (+) Block -----------------
 this block is visualization of operation like additions */

Blockly.Blocks["addition"] = {
  init: function () {
    this.appendValueInput("A").setCheck("Number");
    this.appendDummyInput().appendField("+");
    this.appendValueInput("B").setCheck("Number");
    this.setInputsInline(true);
    this.setOutput(true, "Number");
    this.setColour(230);
    this.setTooltip("Adds two numbers");
  },
};

//  Register generator correctly
/*  it just convert visulization of code into actual javascript code
    because in browser only javascript code is run  */
javascriptGenerator.forBlock["addition"] = function (block) {
  const a = javascriptGenerator.valueToCode(block, "A", Order.ATOMIC) || "0";
  const b = javascriptGenerator.valueToCode(block, "B", Order.ATOMIC) || "0";
  return [`(${a} + ${b})`, Order.NONE];
};

// ----------------- Subtraction Block -----------------
Blockly.Blocks["subtract"] = {
  init: function () {
    this.appendValueInput("A").setCheck("Number");
    this.appendDummyInput().appendField("-");
    this.appendValueInput("B").setCheck("Number");
    this.setInputsInline(true);
    this.setOutput(true, "Number");
    this.setColour(230);
    this.setTooltip("Subtracts two numbers");
  },
};

// Register javascript  generator 
javascriptGenerator.forBlock["subtract"] = function (block) {
  const a = javascriptGenerator.valueToCode(block, "A", Order.ATOMIC) || "0";
  const b = javascriptGenerator.valueToCode(block, "B", Order.ATOMIC) || "0";
  return [`(${a} - ${b})`, Order.NONE];
};


// -----------------  (*) Block -----------------
Blockly.Blocks["multiply"] = {
  init: function () {
    this.appendValueInput("A").setCheck("Number");
    this.appendDummyInput().appendField("*");
    this.appendValueInput("B").setCheck("Number");
    this.setInputsInline(true);
    this.setOutput(true, "Number");
    this.setColour(230);
    this.setTooltip("muliply two numbers");
  },
};

//  Register generator  (converstion of js code) 
javascriptGenerator.forBlock["multiply"] = function (block) {
  const a = javascriptGenerator.valueToCode(block, "A", Order.ATOMIC) || "0";
  const b = javascriptGenerator.valueToCode(block, "B", Order.ATOMIC) || "0";
  return [`(${a} * ${b})`, Order.NONE];
};

// ----------------- Arithmetic (÷) Block -----------------
Blockly.Blocks["divide"] = {
  init: function () {
    this.appendValueInput("A").setCheck("Number");
    this.appendDummyInput().appendField("÷");
    this.appendValueInput("B").setCheck("Number");
    this.setInputsInline(true);
    this.setOutput(true, "Number");
    this.setColour(230);
    this.setTooltip("Divides two numbers");
  },
};

// Register generator correctly
javascriptGenerator.forBlock["divide"] = function (block) {
  const a = javascriptGenerator.valueToCode(block, "A", Order.ATOMIC) || "0";
  const b = javascriptGenerator.valueToCode(block, "B", Order.ATOMIC) || "0";
  return [`(${a} / ${b})`, Order.NONE];
};

// ----------------- Print Block -----------------
Blockly.Blocks["print_output"] = {
  init: function () {
    this.appendValueInput("TEXT").appendField("print");
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setColour(160);
    this.setTooltip("Prints output to the console");
  },
};

//  Register generator correctly
javascriptGenerator.forBlock["print_output"] = function (block) {
  const msg =
    javascriptGenerator.valueToCode(block, "TEXT", Order.ATOMIC) || '""';
  return `console.log(${msg});\n`;
};

// ----------------- If-Else Block -----------------
Blockly.Blocks["if_else"] = {
  init: function () {
    this.appendValueInput("CONDITION").setCheck("Boolean").appendField("if");
    this.appendStatementInput("DO").appendField("do");
    this.appendStatementInput("ELSE").appendField("else");
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setColour(210);
    this.setTooltip("If-Else block");
  },
};

javascriptGenerator.forBlock["if_else"] = function (block) {
  const condition = javascriptGenerator.valueToCode(block, "CONDITION", Order.NONE) || "false";
  const doBranch = javascriptGenerator.statementToCode(block, "DO");
  const elseBranch = javascriptGenerator.statementToCode(block, "ELSE");
  return `if (${condition}) {\n${doBranch}} else {\n${elseBranch}}\n`;
};


// ----------------- Comparison Block -----------------
Blockly.Blocks["compare"] = {
  init: function () {
    this.appendValueInput("A").setCheck("Number");
    this.appendDummyInput().appendField(new Blockly.FieldDropdown([
      [">", "GT"],
      ["<", "LT"],
      ["=", "EQ"]
    ]), "OP");
    this.appendValueInput("B").setCheck("Number");
    this.setInputsInline(true);
    this.setOutput(true, "Boolean");
    this.setColour(210);
    this.setTooltip("Compare two numbers");
  },
};

javascriptGenerator.forBlock["compare"] = function (block) {
  const a = javascriptGenerator.valueToCode(block, "A", Order.NONE) || "0";
  const b = javascriptGenerator.valueToCode(block, "B", Order.NONE) || "0";
  const op = block.getFieldValue("OP");
  let jsOp = op === "GT" ? ">" : op === "LT" ? "<" : "==";
  return [`(${a} ${jsOp} ${b})`, Order.NONE];
};

