// analyzer.js - JavaScript Code Analyzer
// Analyzes a JS file and reports: total lines, functions, and loops.

const fs = require("fs");

/**
 * Read the target file and return its lines.
 * @param {string} filepath
 * @returns {string[]}
 */
function readFile(filepath) {
  const content = fs.readFileSync(filepath, "utf-8");
  return content.split("\n");
}

/**
 * Count total lines, functions, and loops in the given lines.
 * @param {string[]} lines
 * @returns {{ totalLines: number, functions: number, loops: number }}
 */
function analyzeLines(lines) {
  let functions = 0;
  let loops = 0;

  const functionPattern = /\bfunction\b/;
  const loopPattern = /\b(for|while)\b/;

  for (const line of lines) {
    if (functionPattern.test(line)) functions++;
    if (loopPattern.test(line)) loops++;
  }

  return {
    totalLines: lines.length,
    functions,
    loops,
  };
}

/**
 * Print a formatted report to the terminal.
 * @param {object} results
 * @param {string} filepath
 */
function displayReport(results, filepath) {
  console.log("=".repeat(50));
  console.log("     JAVASCRIPT CODE ANALYZER - REPORT");
  console.log("=".repeat(50));
  console.log(`  File       : ${filepath}`);
  console.log(`  Total Lines: ${results.totalLines}`);
  console.log(`  Functions  : ${results.functions}`);
  console.log(`  Loops      : ${results.loops}`);
  console.log("=".repeat(50));
}

/**
 * Main entry point.
 * @param {string} filepath
 */
function analyze(filepath) {
  if (!fs.existsSync(filepath)) {
    console.error(`Error: File "${filepath}" not found.`);
    process.exit(1);
  }

  const lines = readFile(filepath);
  const results = analyzeLines(lines);
  displayReport(results, filepath);
}

// Run the analyzer on example.js
analyze("example.js");
