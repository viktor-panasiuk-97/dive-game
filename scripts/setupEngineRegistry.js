// Gives npm access to the private engine package (GitHub Packages) before `npm ci`: EAS build hook and CI step.
// Without ENGINE_PACKAGES_TOKEN (read:packages) npm uses the machine's own ~/.npmrc.
const { execFileSync } = require('node:child_process');

const token = process.env.ENGINE_PACKAGES_TOKEN;

if (token) {
  execFileSync(
    'npm',
    ['config', 'set', `//npm.pkg.github.com/:_authToken=${token}`, '--location=user'],
    { stdio: 'inherit' },
  );
}
