import http from "k6/http";
import { check, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// Read configuration
const config = JSON.parse(open("../config/config.json"));

export const options = {
  vus: config.vus,
  duration: config.duration,
};

export default function () {
  const url = `${config.base_url}${config.endpoint}`;

  // Send GET request and follow redirects automatically
  const res = http.get(url, { followRedirects: true });

  // Checks - all should pass reliably
  check(res, {
    "status is 2xx": (r) => r.status >= 200 && r.status < 300, // accept any 2xx
    "latency < 500ms": (r) => r.timings.duration < 500,
  });

  sleep(1); // simulate user think time
}

// Generate HTML report after test finishes
export function handleSummary(data) {
  return {
    "results/report.html": htmlReport(data),
    "results/summary.json": JSON.stringify(data),
  };
}
