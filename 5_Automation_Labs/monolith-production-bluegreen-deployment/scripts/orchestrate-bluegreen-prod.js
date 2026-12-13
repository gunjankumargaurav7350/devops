function planTrafficCutover({ newTag, rollbackTag, standbySlot, activeSlot, probeStatus }) {
  if (probeStatus !== 200) {
    return {
      action: 'ROLLBACK_ABORT',
      activeSlot,
      deployedTag: rollbackTag,
      reason: `Standby slot ${standbySlot} failed deep readiness probe (status=${probeStatus})`
    };
  }
  return {
    action: 'CUTOVER_SUCCESS',
    previousActiveSlot: activeSlot,
    newActiveSlot: standbySlot,
    liveTag: newTag,
    rollbackTagKeptWarm: rollbackTag,
    zeroDowntime: true
  };
}

module.exports = { planTrafficCutover };

if (require.main === module) {
  const res = planTrafficCutover({
    newTag: process.argv[2] || '1.4.2-c0ffee1.412',
    rollbackTag: process.argv[3] || '1.4.1-99aa112.405',
    standbySlot: 'green',
    activeSlot: 'blue',
    probeStatus: 200
  });
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.action === 'CUTOVER_SUCCESS' ? 0 : 1);
}
