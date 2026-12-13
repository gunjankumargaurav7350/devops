#!/usr/bin/env node
const fs = require('fs');

function auditPats(tokens, warnDays = 14, nowIso = new Date().toISOString()) {
  const nowMs = new Date(nowIso).getTime();
  return tokens.map((t) => {
    const daysLeft = Math.ceil((new Date(t.validTo).getTime() - nowMs) / 86400000);
    const overScoped = (t.scope || '').includes('full') || (t.scope || '').includes('app_token');
    const state = daysLeft <= 0 ? 'EXPIRED' : daysLeft <= warnDays ? 'EXPIRING_SOON' : 'VALID';
    return {
      displayName: t.displayName,
      owner: t.owner,
      daysLeft,
      state,
      overScoped
    };
  });
}

if (require.main === module) {
  const file = process.argv[2] || 'tests/sample-pats.json';
  const nowArg = process.argv[3] || '2026-12-05T09:00:00Z';
  console.log(JSON.stringify(auditPats(JSON.parse(fs.readFileSync(file, 'utf8')), 14, nowArg), null, 2));
}

module.exports = { auditPats };
