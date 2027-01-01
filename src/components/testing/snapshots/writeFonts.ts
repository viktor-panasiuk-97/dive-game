import fs from 'fs';
import path from 'path';

const SUBSETS = ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext'];
const WEIGHTS = [400, 700, 900];

/** Copies the test fonts next to the page; returns the CSS that replaces every font with them. */
export function writeFonts(outDir: string) {
  const filesDir = path.join(
    path.dirname(require.resolve('@fontsource/roboto/package.json')),
    'files',
  );
  const faces: string[] = [];

  for (const subset of SUBSETS) {
    for (const weight of WEIGHTS) {
      const file = `roboto-${subset}-${weight}-normal.woff2`;
      fs.copyFileSync(path.join(filesDir, file), path.join(outDir, file));
      faces.push(`@font-face{font-family:'${subset}';font-weight:${weight};src:url(${file})}`);
    }
  }

  const families = SUBSETS.map((subset) => `'${subset}'`).join(',');
  return `${faces.join('')}*{font-family:${families}!important}`;
}
