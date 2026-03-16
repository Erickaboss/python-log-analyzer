# JavaScript Code Analyzer

A Node.js command-line tool that analyzes a JavaScript file and reports key metrics: total lines, number of functions, and number of loops.

Built with zero dependencies using only Node.js built-ins — great for a developer portfolio.

---

## How It Works

The analyzer reads a `.js` file line by line using the `fs` module, then applies regex patterns to detect:

- `function` keyword → counts function declarations
- `for` / `while` keywords → counts loop statements

Results are printed as a clean terminal report.

---

## Project Structure

```
javascript-code-analyzer/
├── analyzer.js    # Main analyzer program
├── example.js     # Sample JavaScript file to analyze
└── README.md
```

---

## Installation

No dependencies required. Just make sure Node.js is installed.

```bash
node --version  # should be v14 or higher
```

Clone or download the project, then run:

```bash
node analyzer.js
```

To analyze a different file, update the `analyze()` call at the bottom of `analyzer.js`:

```js
analyze("your-file.js");
```

---

## Example Output

```
==================================================
     JAVASCRIPT CODE ANALYZER - REPORT
==================================================
  File       : example.js
  Total Lines: 43
  Functions  : 4
  Loops      : 4
==================================================
```

---

## Requirements

- Node.js v14+
- No external packages
