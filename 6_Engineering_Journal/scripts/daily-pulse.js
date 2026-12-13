const fs = require('fs');
const path = require('path');

const NOTES_DIR = path.join(__dirname, '..', 'notes');
fs.mkdirSync(NOTES_DIR, { recursive: true });

const TOPICS = [
  { category: 'Azure Landing Zone', note: 'Reviewed Hub-Spoke peering route propagation and Bastion NSG rules' },
  { category: 'Terraform Modules', note: 'Verified parent-child for_each contract outputs and state lock timeout guards' },
  { category: 'Azure DevOps YAML', note: 'Checked multi-stage template approvals and self-hosted agent workspace cleanup' },
  { category: 'Shift-Left DevSecOps', note: 'Audited TFLint azurerm rules, tfsec policies, Checkov, and Trivy scan thresholds' },
  { category: 'Key Vault & Identity', note: 'Reviewed Managed Identity RBAC least-privilege scope and secret rotation policy' },
  { category: 'Monolith CI/CD', note: 'Validated semantic artifact tagging, QA functional gates, and Blue/Green readiness probes' },
  { category: 'FinOps & Monitoring', note: 'Inspected Azure Monitor KQL ingestion filters, backup vaults, and Infracost PR budgets' },
  { category: 'Kubernetes & Containers', note: 'Verified AKS ACR pull role assignments, Pod security contexts, and Trivy image digests' }
];

function getIstNow() {
  const now = new Date();
  return new Date(now.getTime() + 5.5 * 3600 * 1000);
}

const ist = getIstNow();
const yyyy = ist.getUTCFullYear();
const mm = String(ist.getUTCMonth() + 1).padStart(2, '0');
const dd = String(ist.getUTCDate()).padStart(2, '0');
const hh = String(ist.getUTCHours()).padStart(2, '0');
const min = String(ist.getUTCMinutes()).padStart(2, '0');

const dateStr = `${yyyy}-${mm}-${dd}`;
const monthFile = path.join(NOTES_DIR, `${yyyy}-${mm}.md`);

if (!fs.existsSync(monthFile)) {
  fs.writeFileSync(monthFile, `# ${yyyy}-${mm} — Cloud & Azure DevOps Notes\n\n`, 'utf8');
}

const dayOfYear = Math.floor((Date.UTC(yyyy, ist.getUTCMonth(), ist.getUTCDate()) - Date.UTC(yyyy, 0, 1)) / 86400000);
const slot = Math.floor((ist.getUTCHours() * 60 + ist.getUTCMinutes()) / 180);
const pick = TOPICS[(dayOfYear + slot) % TOPICS.length];

const line = `- [${dateStr} ${hh}:${min} IST] (${pick.category}) ${pick.note}\n`;
fs.appendFileSync(monthFile, line, 'utf8');
console.log(`Appended to notes/${yyyy}-${mm}.md: ${line.trim()}`);
