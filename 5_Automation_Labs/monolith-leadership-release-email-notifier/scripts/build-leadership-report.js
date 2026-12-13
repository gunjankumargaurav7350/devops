const fs = require('fs');
const path = require('path');

function renderExecutiveHtml(release) {
  if (!release || !release.artifactTag || !release.productionStatus) {
    throw new Error('Release payload missing required fields');
  }
  return [
    '<!DOCTYPE html><html><body style="font-family:Segoe UI,Arial,sans-serif;color:#0f172a;">',
    `<h2>Monolith Release Summary — ${release.application} (${release.artifactTag})</h2>`,
    '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">',
    `<tr><td><b>Status</b></td><td>${release.productionStatus}</td></tr>`,
    `<tr><td><b>Change Ticket</b></td><td>${release.changeTicket}</td></tr>`,
    `<tr><td><b>SAST (Sonar/Checkmarx/BlackDuck)</b></td><td>${release.sastSummary}</td></tr>`,
    `<tr><td><b>QA Functional Pass Rate</b></td><td>${release.qaPassRate}</td></tr>`,
    `<tr><td><b>CAB Approvers</b></td><td>${(release.approvers || []).join(', ')}</td></tr>`,
    `<tr><td><b>Rollback Tag</b></td><td>${release.rollbackTag}</td></tr>`,
    '</table></body></html>'
  ].join('\n');
}

module.exports = { renderExecutiveHtml };

if (require.main === module) {
  const p = process.argv[2] || path.join(__dirname, '..', 'tests', 'sample-release.json');
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  console.log(renderExecutiveHtml(data));
}
