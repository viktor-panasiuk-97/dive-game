import type { ParseKeys } from 'i18next';
// @ts-expect-error react-dom has no types installed
import { flushSync } from 'react-dom';
import { AppRegistry, type RootTag } from 'react-native';

import { ModalHost } from '@engine/ui/ModalHost';

import { IntroOverlay } from '@/components/IntroOverlay';
import { ScreenBackground } from '@/components/ScreenBackground';
import type { Language } from '@/constants/languages';
import { i18n } from '@/i18n';
import { useSettingsStore } from '@/store';
import type { CaseName } from './cases';
import { CASE_SETUPS } from './elements';
import { seedStores } from './seedStores';

const PENDING_TASKS = 10; // more than a press needs: render, effects and the renders they start

declare global {
  var showCase: (shot: { name: CaseName; language: Language }) => Promise<void>;
  var waitForReact: () => Promise<void>;
  var waitForImages: () => Promise<unknown>;
  var fitScrollViews: () => void;
  var getLabel: (key: ParseKeys) => string;
  var routeParams: Record<string, string>;
  var routePathname: string;
}

globalThis.showCase = async ({ name, language }) => {
  const { element, params = {}, pathname = '/', prepare } = CASE_SETUPS[name];
  globalThis.routeParams = params;
  globalThis.routePathname = pathname;
  seedStores();
  prepare?.();
  useSettingsStore.setState({ language });
  await i18n.changeLanguage(language);
  // Loaded before the mount: text is measured in layout effects
  await Promise.all(Array.from(document.fonts, (font) => font.load()));

  const CasePage = () => (
    <ModalHost>
      <ScreenBackground>{element}</ScreenBackground>
      <IntroOverlay />
    </ModalHost>
  );
  AppRegistry.registerComponent('case', () => CasePage);
  // Mounted before the fake clock moves on, so animations always start at the same time
  flushSync(() =>
    AppRegistry.runApplication('case', {
      initialProps: {},
      rootTag: document.getElementById('root') as unknown as RootTag, // a DOM node on web
    }),
  );
};

// React schedules renders with MessageChannel, which the fake clock doesn't control
globalThis.waitForReact = async () => {
  for (let task = 0; task < PENDING_TASKS; task++) {
    await new Promise((resolve) => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = resolve;
      port2.postMessage(null);
    });
  }
};

globalThis.waitForImages = async () => {
  await document.fonts.ready;
  await Promise.all(Array.from(document.images, (image) => image.decode()));
};

// Yoga keeps a scroll view within the space around it, a browser lets it grow to its content
globalThis.fitScrollViews = () => {
  for (const element of document.querySelectorAll<HTMLElement>('div')) {
    if (getComputedStyle(element).overflowY === 'auto') element.style.maxHeight = '100%';
  }
};

globalThis.getLabel = (key) => i18n.t(key) as string;
