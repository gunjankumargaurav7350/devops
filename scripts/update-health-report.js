const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function walkStats(dir, acc) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.git', '.terraform', 'node_modules', '__pycache__'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkStats(full, acc);
    } else if (entry.isFile()) {
      if (entry.name.endsWith('.tf')) acc.tfFiles++;
      else if (entry.name.endsWith('.yml') || entry.name.endsWith('.yaml')) acc.yamlFiles++;
      else if (entry.name.endsWith('.ps1')) acc.psFiles++;
      else if (entry.name.endsWith('.js')) acc.jsFiles++;
      else if (entry.name.endsWith('.svg')) acc.svgFiles++;
    }
  }
}

const blueprints = fs.existsSync(path.join(ROOT, '4_Enterprise_Blueprints'))
  ? fs.readdirSync(path.join(ROOT, '4_Enterprise_Blueprints'), { withFileTypes: true }).filter((d) => d.isDirectory()).length
  : 0;
const labs = fs.existsSync(path.join(ROOT, '5_Automation_Labs'))
  ? fs.readdirSync(path.join(ROOT, '5_Automation_Labs'), { withFileTypes: true }).filter((d) => d.isDirectory()).length
  : 0;

const stats = { tfFiles: 0, yamlFiles: 0, psFiles: 0, jsFiles: 0, svgFiles: 0 };
walkStats(ROOT, stats);

const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
const stamp = ist.toISOString().replace('T', ' ').slice(0, 16) + ' IST';

const md = `# Monorepo Inventory & Automated Health Status

Last automated verification: **${stamp}**

| Metric | Count |
| :--- | :---: |
| Consolidated Enterprise Blueprints (\`4_Enterprise_Blueprints/\`) | ${blueprints} |
| Consolidated Automation & Monolith Labs (\`5_Automation_Labs/\`) | ${labs} |
| Terraform Configurations (\`.tf\`) | ${stats.tfFiles} |
| CI/CD & Kubernetes Manifests (\`.yml\` / \`.yaml\`) | ${stats.yamlFiles} |
| PowerShell Automation Scripts (\`.ps1\`) | ${stats.psFiles} |
| Node.js Test & Gate Scripts (\`.js\`) | ${stats.jsFiles} |
| Architecture Diagrams (\`.svg\`) | ${stats.svgFiles} |
`;

const outPath = path.join(ROOT, 'docs', 'repo-health-status.md');
fs.writeFileSync(outPath, md, 'utf8');
console.log(`Updated ${outPath} at ${stamp} (blueprints=${blueprints}, labs=${labs}, tf=${stats.tfFiles})`);
