// scripts/feature-check.mjs
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const STATUSES = ['Planned', 'Checks-Defined', 'In-Progress', 'Implemented', 'Verified'];
const ALLOWED = ['npm run ', 'npm test', 'npx vitest', 'npx playwright', 'npx tsc', 'npx prisma'];
const clean = (s = '') => s.replace(/`/g, '').trim();

function load() {
  if (!existsSync('FEATURES.md')) {
    console.error('FEATURES.md not found');
    process.exit(1);
  }
  return readFileSync('FEATURES.md', 'utf8')
    .split('\n')
    .filter((l) => l.trim().startsWith('| F-'))
    .map((l) => {
      const c = l.split('|').slice(1, -1).map(clean);
      return {
        id: c[0],
        name: c[1],
        phase: c[2],
        status: c[3],
        files: (c[4] || '').split(',').map((s) => s.trim()).filter(Boolean),
        check: c[5] || '',
        evidence: c[6] || '',
      };
    });
}

function problems(r) {
  const p = [];
  const idx = STATUSES.indexOf(r.status);
  if (idx < 0) p.push('invalid status: ' + r.status);
  if (idx >= 1 && !r.check) p.push('no check command defined');
  if (r.check && r.check !== 'manual' && !ALLOWED.some((a) => r.check.startsWith(a))) {
    p.push('check command not allowed: ' + r.check);
  }
  if (idx >= 3) {
    const missing = r.files.filter((f) => !existsSync(f));
    if (missing.length) p.push('missing files: ' + missing.join(', '));
  }
  if (r.status === 'Verified' && (!r.evidence || r.evidence === '-')) p.push('Verified without evidence');
  return p;
}

const [flag, id] = process.argv.slice(2);
const rows = load();
const find = () => {
  const r = rows.find((x) => x.id === id);
  if (!r) {
    console.error('Unknown feature: ' + id);
    process.exit(1);
  }
  return r;
};

if (flag === '--gate') {
  const r = find();
  const p = problems(r);
  const ok = ['Checks-Defined', 'In-Progress'].includes(r.status) && p.length === 0;
  if (!ok) {
    console.error(
      'GATE FAILED for ' +
        r.id +
        ' (status ' +
        r.status +
        '). ' +
        (p.join('; ') || 'Define checks and set status to Checks-Defined first.')
    );
    process.exit(1);
  }
  console.log('GATE OK: ' + r.id + ' ' + r.name + ' may be implemented now.');
} else if (flag === '--verify') {
  const r = find();
  if (r.check === 'manual') {
    console.log('MANUAL: complete the checklist for ' + r.id + ' in docs/10-test-plan.md and record evidence.');
    process.exit(0);
  }
  const p = problems({ ...r, status: 'Checks-Defined' });
  if (p.length) {
    console.error(p.join('; '));
    process.exit(1);
  }
  const res = spawnSync(r.check, { shell: true, stdio: 'inherit' });
  console.log(res.status === 0 ? 'VERIFY PASSED: ' + r.id : 'VERIFY FAILED: ' + r.id);
  process.exit(res.status ?? 1);
} else if (flag === '--next') {
  const n = rows.find((r) => r.status !== 'Verified');
  console.log(n ? 'Next: ' + n.id + ' ' + n.name + ' [' + n.status + ']' : 'All features verified.');
} else {
  let bad = 0;
  const count = {};
  for (const r of rows) {
    count[r.status] = (count[r.status] || 0) + 1;
    const p = problems(r);
    if (p.length) {
      bad++;
      console.error(r.id + ': ' + p.join('; '));
    }
  }
  console.log('Features: ' + rows.length + ' | ' + JSON.stringify(count));
  process.exit(bad ? 1 : 0);
}
