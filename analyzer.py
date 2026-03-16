"""
Python Log Analyzer
Reads a log file and produces a summary report of ERROR, WARNING, and INFO entries.
"""

from collections import defaultdict


def read_log_file(filepath: str) -> list[str]:
    """Read all lines from the given log file."""
    with open(filepath, "r") as f:
        return f.readlines()


def parse_log_lines(lines: list[str]) -> dict:
    """
    Parse log lines and count occurrences of each log level.
    Also stores the actual messages per level.
    """
    counts = defaultdict(int)
    messages = defaultdict(list)
    levels = ("ERROR", "WARNING", "INFO")

    for line in lines:
        line = line.strip()
        if not line:
            continue
        for level in levels:
            if level in line:
                counts[level] += 1
                messages[level].append(line)
                break  # each line belongs to one level

    return {"counts": dict(counts), "messages": dict(messages)}


def display_report(results: dict, filepath: str) -> None:
    """Print a formatted summary report to the terminal."""
    counts = results["counts"]
    messages = results["messages"]
    total = sum(counts.values())

    print("=" * 50)
    print("         PYTHON LOG ANALYZER - REPORT")
    print("=" * 50)
    print(f"  File   : {filepath}")
    print(f"  Total  : {total} log entries\n")

    for level in ("ERROR", "WARNING", "INFO"):
        count = counts.get(level, 0)
        print(f"  {level:<10}: {count} occurrence(s)")

    print("\n" + "-" * 50)

    # Show error details if any
    if "ERROR" in messages:
        print("\n  ERROR Details:")
        for msg in messages["ERROR"]:
            print(f"    -> {msg}")

    print("=" * 50)


def analyze(filepath: str) -> None:
    """Main entry point: read, parse, and display the log report."""
    lines = read_log_file(filepath)
    results = parse_log_lines(lines)
    display_report(results, filepath)


if __name__ == "__main__":
    analyze("sample.log")
