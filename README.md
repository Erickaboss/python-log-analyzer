# Python Log Analyzer

A beginner-to-intermediate Python project that reads a log file, parses it, and displays a clean summary report in the terminal.

Built to demonstrate core Python skills: file I/O, string parsing, and basic data analysis — great for a GitHub portfolio.

---

## Features

- Reads any `.log` file line by line
- Detects and counts `ERROR`, `WARNING`, and `INFO` entries
- Displays a formatted terminal report
- Lists all ERROR messages in detail
- Clean, modular code using functions

---

## Project Structure

```
python-log-analyzer/
├── analyzer.py    # Main program
├── sample.log     # Example log file
└── README.md
```

---

## How to Run

1. Make sure Python 3.10+ is installed.
2. Clone or download this repository.
3. Run the analyzer:

```bash
python analyzer.py
```

To analyze a different log file, edit the `analyze()` call at the bottom of `analyzer.py`:

```python
analyze("your_file.log")
```

---

## Example Output

```
==================================================
         PYTHON LOG ANALYZER - REPORT
==================================================
  File   : sample.log
  Total  : 20 log entries

  ERROR     : 4 occurrence(s)
  WARNING   : 4 occurrence(s)
  INFO      : 12 occurrence(s)

--------------------------------------------------

  ERROR Details:
    -> 2024-01-15 08:04:33 ERROR Failed to connect to database: timeout
    -> 2024-01-15 08:07:15 ERROR Null pointer exception in module 'payments'
    -> 2024-01-15 08:10:30 ERROR Unable to write to log file: permission denied
    -> 2024-01-15 08:15:05 ERROR Service 'email-worker' crashed unexpectedly
==================================================
```

---

## Requirements

- Python 3.10+
- No external dependencies
