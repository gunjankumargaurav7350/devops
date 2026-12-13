#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function computeMetrics(runs) {
  const total = runs.length;
  const succeeded = runs.filter((r) => r.conclusion === 'success').length;
  const failed = runs.filter((r) => r.conclusion === 'failure').length;
  const avgMinutes = total > 0
    ? Number((runs.reduce((s, r) => s + r.durationMinutes, 0) / total).toFixed(1))
    : 0;
  const successRate = total > 0 ? Number(((succeeded / total) * 100).toFixed(1)) : 0;
  return { total, succeeded, failed, successRatePct: successRate, avgDurationMinutes: avgMinutes };
}

function renderHtml(metrics, runs) {
  const rows = runs.map((r) => `<tr><td>${r.pipeline}</td><td>${r.branch}</td><td>${r.conclusion}</td><td>${r.durationMinutes}m</td></tr>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>CI/CD Pipeline Dashboard</title></head><body><h1>CI/CD Pipeline Dashboard</h1><p>Runs: ${metrics.total} | Success Rate: ${metrics.successRatePct}% | Avg Duration: ${metrics.avgDurationMinutes}m</p><table border="1" cellpadding="6"><tr><th>Pipeline</th><th>Branch</th><th>Result</th><th>Duration</th></tr>${rows}</table></body></html>`;
}

if (require.main === module) {
  const input = process.argv[2] || 'tests/sample-runs.json';
  const outDir = process.argv[3] || 'dist';
  const runs = JSON.parse(fs.readFileSync(input, 'utf8'));
  const metrics = computeMetrics(runs);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), renderHtml(metrics, runs), 'utf8');
  console.log(JSON.stringify(metrics, null, 2));
}

module.exports = { computeMetrics, renderHtml };
