/**
 * Publish dist/ to the gh-pages branch.
 *
 * Used because GitHub Actions is unavailable on this account, so the artifact
 * has to be built locally and pushed as a branch instead. Pages then serves
 * gh-pages directly.
 *
 * dist/ is gitignored on main, so this cannot use `git subtree`. Instead it
 * creates a throwaway repo inside dist/, commits the build as a single commit,
 * and force-pushes it to gh-pages. That branch holds only build output and no
 * source, so replacing its history every deploy is the intended behaviour.
 *
 * Run with `npm run deploy` — that builds first, then invokes this.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const dist = resolve(root, 'dist');

const BRANCH = 'gh-pages';

const git = (args, cwd) => execFileSync('git', args, { cwd, stdio: 'pipe' }).toString().trim();

/* -- Preflight -------------------------------------------------------------
   Each of these has a specific failure it prevents, so they fail loudly
   rather than pushing something broken. */
const required = [
  ['index.html', 'the built page'],
  ['.nojekyll', 'stops Jekyll deleting the _astro directory on Pages'],
  ['_astro', 'holds the CSS, fonts and images'],
];

for (const [entry, why] of required) {
  if (!existsSync(join(dist, entry))) {
    console.error(`x dist/${entry} is missing — ${why}.`);
    console.error('  Run `npm run build` first.');
    process.exit(1);
  }
}

/* -- Privacy gate ----------------------------------------------------------
   The source documents carry a national ID number, date of birth and home
   address. They live outside this repo, but a stray copy landing in public/
   would be published by this script without anyone noticing. Checked here
   because this is the last point before the files become public. */
const FORBIDDEN = /\.(pdf|jpeg)$|foto_pribadi|sertifikat_|_Cv/i;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [relative(dist, full)];
  });

const offenders = walk(dist).filter((file) => FORBIDDEN.test(file));

if (offenders.length) {
  console.error('x Refusing to deploy — source documents found in dist/:');
  offenders.forEach((f) => console.error(`    ${f}`));
  process.exit(1);
}

/* -- Publish --------------------------------------------------------------- */
const remote = git(['remote', 'get-url', 'origin'], root);
const sha = git(['rev-parse', '--short', 'HEAD'], root);
const subject = git(['log', '-1', '--format=%s'], root);

await rm(join(dist, '.git'), { recursive: true, force: true });

git(['init', '-q'], dist);
git(['checkout', '-q', '-B', BRANCH], dist);
git(['add', '-A'], dist);
git(['commit', '-q', '-m', `Deploy ${sha} — ${subject}`], dist);
git(['push', '-q', '-f', remote, `${BRANCH}:${BRANCH}`], dist);

await rm(join(dist, '.git'), { recursive: true, force: true });

console.log(`Deployed ${sha} to ${BRANCH}.`);
console.log('https://qadri54.github.io/Portofolio');
