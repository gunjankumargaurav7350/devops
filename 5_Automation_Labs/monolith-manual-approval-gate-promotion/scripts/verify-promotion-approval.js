function evaluatePromotionGate(ctx) {
  const reasons = [];
  if (!ctx.devHealthPassed) reasons.push('Dev smoke check has not passed');
  if (!ctx.sastPassed) reasons.push('SAST security gate has not passed');
  if (!/^CHG\d{6,}$/.test(String(ctx.changeTicket || ''))) reasons.push('Missing valid CHG ticket number');
  if (!ctx.approverEmail || !ctx.approverEmail.includes('@')) reasons.push('Valid approver email missing');
  if (ctx.approverEmail === ctx.triggeredByEmail) reasons.push('Segregation of duties violation: requester cannot self-approve');
  return {
    approved: reasons.length === 0,
    artifactTag: ctx.artifactTag,
    approverEmail: ctx.approverEmail,
    changeTicket: ctx.changeTicket,
    reasons
  };
}

module.exports = { evaluatePromotionGate };

if (require.main === module) {
  const res = evaluatePromotionGate({
    artifactTag: '1.4.2-c0ffee1.412',
    devHealthPassed: true,
    sastPassed: true,
    changeTicket: 'CHG0048192',
    triggeredByEmail: 'dev.engineer@enterprise.local',
    approverEmail: 'release.lead@enterprise.local'
  });
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.approved ? 0 : 1);
}
