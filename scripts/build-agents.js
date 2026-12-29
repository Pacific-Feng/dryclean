// Regenerates AGENTS.md (for agents without skill support) from plugins/dryclean/skills/dryclean/SKILL.md.
// Run after every change of SKILL.md: node scripts/build-agents.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const skill = fs.readFileSync(path.join(root, 'plugins/dryclean/skills/dryclean/SKILL.md'), 'utf8').replace(/\r\n/g, '\n');
const intro = '# dryclean\n\nUse these rules when asked to clean up, simplify, de-duplicate, consolidate, de-bloat or speed up code that already exists (a repo, package or folder, not just the current diff). Source: https://github.com/Pacific-Feng/dryclean\n\n';
const text = skill.replace(/^---[\s\S]*?---\n\n/, '').replace('# dryclean\n\n', intro);
if (!text.startsWith(intro)) throw new Error('SKILL.md no longer starts with frontmatter and "# dryclean"; update this script');
fs.writeFileSync(path.join(root, 'AGENTS.md'), text);
console.log('AGENTS.md: ' + text.split('\n').length + ' lines');
