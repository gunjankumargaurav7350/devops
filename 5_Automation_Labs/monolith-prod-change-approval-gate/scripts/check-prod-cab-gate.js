function validateProdCabApproval(req) {
  const errors = [];
  if (!req.qaFunctionalPassed) errors.push('QA functional test suite must pass 100%');
  if (!req.sastClean) errors.push('SAST/SCA checks must report zero critical vulnerabilities');
  if (req.inChangeFreezeWindow) errors.push('Production deployment blocked during active change freeze');
  const uniqueApprovers = new Set((req.approvers || []).map((a) => a.toLowerCase()));
  if (uniqueApprovers.size < 2) errors.push('At least 2 distinct CAB approvers required for Production');
  if (!req.rollbackTag) errors.push('Rollback fallback artifact tag must be pre-registered');
  return {
    authorized: errors.length === 0,
    artifactTag: req.artifactTag,
    rollbackTag: req.rollbackTag,
    approverCount: uniqueApprovers.size,
    errors
  };
}

module.exports = { validateProdCabApproval };

if (require.main === module) {
  const res = validateProdCabApproval({
    artifactTag: '1.4.2-c0ffee1.412',
    rollbackTag: '1.4.1-99aa112.405',
    qaFunctionalPassed: true,
    sastClean: true,
    inChangeFreezeWindow: false,
    approvers: ['sre.lead@enterprise.local', 'product.owner@enterprise.local']
  });
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.authorized ? 0 : 1);
}
