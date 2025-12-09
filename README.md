K6 Load Tester

A simple and automated K6 load testing project for APIs or web applications. This project allows you to run configurable load tests, validate response performance, and generate HTML reports automatically.

Features

Configurable load test parameters via config.json

Supports multiple virtual users (VUs) and test durations

Checks for HTTP response status and latency

Automatic HTML and JSON report generation

Simple Python script to run tests with one command

Prerequisites

Node.js and npm installed
K6 installed globally
Python 3

Project Structure
k6-load-tester/
├── config/
│   └── config.json         # Test configuration (base_url, VUs, duration, endpoint)
├── scripts/
│   └── run_test.py         # Python script to automate K6 test execution
├── tests/
│   └── load_test.js        # K6 JavaScript load test
├── results/                # Generated HTML and JSON reports
└── README.md

Configuration

The load test is controlled via config/config.json:

{
  "base_url": "https://test.k6.io",
  "vus": 10,
  "duration": "30s",
  "endpoint": "/"
}


base_url – Target API or website

vus – Number of virtual users

duration – Test duration (e.g., "30s", "1m")

endpoint – API endpoint to test

You can adjust these values to suit your load testing requirements.

Running Tests
Using Python Automation Script
python3 scripts/run_test.py


This script will:
Create the results/ folder if it doesn’t exist
Run the K6 load test (tests/load_test.js)
Generate results/report.html and results/summary.json

Note: The handleSummary function in the JS script automatically generates the HTML and JSON report in the results/ folder.

Viewing Reports

After the test completes, open: results/report.html in your browser to analyze:

Response status codes

Latency distribution

Request/response trends

Performance bottlenecks
