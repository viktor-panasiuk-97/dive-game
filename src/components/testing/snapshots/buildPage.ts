import fs from 'fs';
import path from 'path';

import { build, type Plugin } from 'esbuild';

import { ANY_STUB, PACKAGE_STUBS } from './stubs';
import { writeFonts } from './writeFonts';

const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const STUBS_NAMESPACE = 'native-stub';
const NATIVE_PACKAGES =
  /^(@sentry\/react-native|@shopify\/react-native-skia|expo|expo-[\w-]+|react-native-(audio-api|gesture-handler|reanimated|worklets))(\/.*)?$/;
const WEB_READY_PACKAGE = 'expo-linear-gradient';
const SOUND_PLAYER_FILE = /react-game-engine[\\/]dist[\\/]audio[\\/]soundPlayer\.js$/;

const nativeStubs: Plugin = {
  name: 'native-stubs',
  setup({ onResolve, onLoad }) {
    onResolve({ filter: NATIVE_PACKAGES }, ({ path: name }) =>
      name === WEB_READY_PACKAGE ? null : { path: name, namespace: STUBS_NAMESPACE },
    );
    onLoad({ filter: SOUND_PLAYER_FILE }, () => ({ contents: ANY_STUB, loader: 'js' }));
    onLoad({ filter: /.*/, namespace: STUBS_NAMESPACE }, (args) => ({
      contents: PACKAGE_STUBS[args.path] ?? ANY_STUB,
      loader: 'js',
      resolveDir: ROOT,
    }));
  },
};

/** Never called: esbuild loads the page by path, so this import is how `jest --watch` finds the screens. */
export const importPage = () => import('./page');

/** Bundles the real screens for the browser (`react-native-web`, native packages stubbed); returns the HTML file. */
export async function buildPage(outDir: string) {
  await build({
    absWorkingDir: ROOT,
    entryPoints: [path.join(__dirname, 'page.tsx')],
    outfile: path.join(outDir, 'page.js'),
    bundle: true,
    platform: 'browser',
    jsx: 'automatic',
    alias: { 'react-native': 'react-native-web' },
    resolveExtensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.jsx', '.js', '.json'],
    loader: { '.js': 'jsx', '.webp': 'file', '.png': 'file', '.jpg': 'file', '.mp3': 'file' },
    define: {
      __DEV__: 'false',
      'process.env.NODE_ENV': '"production"',
      'process.env': '{}',
      global: 'globalThis',
    },
    plugins: [nativeStubs],
    logLevel: 'silent', // errors are thrown
  });

  const html = path.join(outDir, 'index.html');
  fs.writeFileSync(
    html,
    `<!doctype html><meta charset="utf-8"><style>html,body,#root{height:100%;margin:0;overflow:hidden}#root{display:flex}${writeFonts(outDir)}</style><div id="root"></div><script src="page.js"></script>`,
  );
  return html;
}
