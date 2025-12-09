#!/usr/bin/env python3
import os
import subprocess
import sys

RESULTS_DIR = "results"
HTML_FILE = f"{RESULTS_DIR}/report.html"

def run_k6_test():
    os.makedirs(RESULTS_DIR, exist_ok=True)

    print("Running k6 test...")
    rc = subprocess.call(["k6", "run", "tests/load_test.js"])
    if rc != 0:
        sys.exit(rc)

    if os.path.exists(HTML_FILE):
        print(f"Report generated: {HTML_FILE}")
    else:
        print("No report found. Check results folder.")

if __name__ == "__main__":
    run_k6_test()
