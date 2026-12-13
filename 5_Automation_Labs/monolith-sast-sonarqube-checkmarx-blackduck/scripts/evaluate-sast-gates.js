const fs = require('fs');
const path = require('path');

function evaluateSastBundle(report) {
  const failures = [];
  if (report.sonarqube.qualityGate !== 'PASSED' || report.sonarqube.blockerIssues > 0) {
    failures.push(`SonarQube gate failed (status=${report.sonarqube.qualityGate}, blockers=${report.sonarqube.blockerIssues})`);
  }
  if (report.checkmarx.critical > 0 || report.checkmarx.high > 0) {
    failures.push(`Checkmarx SAST found C:${report.checkmarx.critical} H:${report.checkmarx.high}`);
  }
  if (report.blackduck.criticalCves > 0 || report.blackduck.prohibitedLicenses.length > 0) {
    failures.push(`Black Duck SCA violations (CVEs=${report.blackduck.criticalCves}, licenses=${report.blackduck.prohibitedLicenses.join(',')})`);
  }
  return {
    passed: failures.length === 0,
    application: report.application,
    commitSha: report.commitSha,
    failures
  };
}

module.exports = { evaluateSastBundle };

if (require.main === module) {
  const filePath = process.argv[2] || path.join(__dirname, '..', 'tests', 'sample-sast.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const result = evaluateSastBundle(data);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.passed ? 0 : 1);
}
