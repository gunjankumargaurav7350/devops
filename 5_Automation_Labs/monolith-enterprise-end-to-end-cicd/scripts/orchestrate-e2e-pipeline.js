const STAGES = [
  '1. Git Based Branching Strategy',
  '2. SAST Tools (SonarQube, Checkmarx, Blackduck)',
  '3. Push to Azure Artifacts with Tag',
  '4. Deploy to Dev Environment',
  '5. Manual Approval Stage & Release Promotion',
  '6. Deploy to QA Stage',
  '7. Functional Test Case Integration',
  '8. Manual Approval to Production Stage',
  '9. Deploy to Production',
  '10. Email Notification to Leadership'
];

function verifyPipelineCompleteness(configuredStages) {
  const set = new Set(configuredStages || []);
  const missing = STAGES.filter((s) => !set.has(s));
  return { complete: missing.length === 0, totalStages: STAGES.length, missing };
}

module.exports = { STAGES, verifyPipelineCompleteness };

if (require.main === module) {
  console.log(JSON.stringify(verifyPipelineCompleteness(STAGES), null, 2));
}
