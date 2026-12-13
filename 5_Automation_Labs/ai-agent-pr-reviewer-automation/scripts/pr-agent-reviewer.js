#!/usr/bin/env node
const fs = require('fs');

const RISK_RULES = [
  { id: 'SEC-01', severity: 'HIGH', pattern: /0\.0\.0\.0\/0/, message: 'Wildcard ingress 0.0.0.0/0 detected; restrict to corporate CIDR.' },
  { id: 'SEC-02', severity: 'HIGH', pattern: /public_network_access_enabled\s*=\s*true/, message: 'Public network access enabled; prefer Private Endpoints.' },
  { id: 'SEC-03', severity: 'CRITICAL', pattern: /(password|client_secret)\s*=\s*"[^"$]{6,}"/i, message: 'Possible hardcoded credential in diff.' },
  { id: 'OPS-01', severity: 'MEDIUM', pattern: /latest\b/, message: 'Avoid floating :latest tags; pin an immutable version.' }
];

function analyzeDiff(diffText) {
  const findings = [];
  const lines = diffText.split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (!line.startsWith('+') || line.startsWith('+++')) return;
    for (const rule of RISK_RULES) {
      if (rule.pattern.test(line)) {
        findings.push({ lineNumber: idx + 1, id: rule.id, severity: rule.severity, message: rule.message, snippet: line.slice(1).trim() });
      }
    }
  });
  const blocked = findings.some((f) => f.severity === 'CRITICAL' || f.severity === 'HIGH');
  return { findingCount: findings.length, requiresHumanApproval: true, blocked, findings };
}

if (require.main === module) {
  const file = process.argv[2] || 'tests/sample.diff';
  const diff = fs.readFileSync(file, 'utf8');
  console.log(JSON.stringify(analyzeDiff(diff), null, 2));
}

module.exports = { analyzeDiff };
