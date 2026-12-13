const assert = require('assert');
const { renderExecutiveHtml } = require('../scripts/build-leadership-report');

const html = renderExecutiveHtml({
  application: 'erp', artifactTag: '1.0', productionStatus: 'OK',
  changeTicket: 'CHG1', sastSummary: 'PASS', qaPassRate: '100%',
  approvers: ['ops@x.com'], rollbackTag: '0.9'
});
assert.ok(html.includes('erp (1.0)'));
assert.ok(html.includes('CHG1'));
assert.throws(() => renderExecutiveHtml({}));
console.log('Leadership release email generator tests passed.');
