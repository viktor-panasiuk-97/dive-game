/** Module sources bundled in place of the native packages. */

// Every export is a callable that returns itself; it sits on the prototype so esbuild's ESM interop keeps it
const ANY = `
  const stub = new Proxy(function () {}, {
    get: (_, key) => {
      if (key === Symbol.toPrimitive) return () => 0;
      if (key === Symbol.iterator) return () => [][Symbol.iterator]();
      return key === 'then' || typeof key === 'symbol' ? undefined : stub;
    },
    apply: () => stub,
    construct: () => stub,
  });`;

export const ANY_STUB = `${ANY}
  module.exports = Object.create(stub, { __esModule: { value: true } });`;

const REANIMATED = `${ANY}
  const React = require('react');
  const { Image, ScrollView, Text, View } = require('react-native');
  const Animated = { Image, ScrollView, Text, View, createAnimatedComponent: (component) => component };
  const exports = {
    __esModule: true,
    // ES module packages get the whole module as the default export
    ...Animated,
    default: Animated,
    useSharedValue: (value) => React.useState(() => ({ value }))[0],
    useDerivedValue: (update) => ({ value: update() }),
    useAnimatedStyle: (update) => update(),
  };
  module.exports = Object.create(
    stub,
    Object.fromEntries(Object.entries(exports).map(([key, value]) => [key, { value, enumerable: true }])),
  );`;

const GESTURE_HANDLER = `${ANY}
  const { View } = require('react-native');
  module.exports = {
    __esModule: true,
    Gesture: stub,
    GestureDetector: ({ children }) => children,
    GestureHandlerRootView: View,
  };`;

// The case sets the route params and pathname before the screen mounts
const ROUTER = `
  const noop = () => {};
  const router = {
    canGoBack: () => false,
    back: noop,
    push: noop,
    replace: noop,
    dismiss: noop,
    dismissTo: noop,
  };
  module.exports = {
    __esModule: true,
    router,
    useRouter: () => router,
    useLocalSearchParams: () => globalThis.routeParams,
    usePathname: () => globalThis.routePathname,
    useIsFocused: () => true,
  };`;

export const PACKAGE_STUBS: Record<string, string> = {
  expo: `module.exports = {
    __esModule: true,
    requireOptionalNativeModule: () => null,
    requireNativeModule: () => ({}),
    NativeModulesProxy: {},
  };`,
  'expo-device': `module.exports = { __esModule: true, totalMemory: 8 * 1024 ** 3 };`,
  'expo-localization': `module.exports = { __esModule: true, getLocales: () => [{ languageCode: 'en' }] };`,
  'expo-router': ROUTER,
  'expo-sqlite/kv-store': `module.exports = {
    __esModule: true,
    default: { getItemSync: () => null, setItem: async () => {}, removeItem: async () => {} },
  };`,
  'expo-updates': `module.exports = {
    __esModule: true,
    isEnabled: false,
    channel: 'production',
    useUpdates: () => ({ isUpdatePending: false }),
  };`,
  'react-native-gesture-handler': GESTURE_HANDLER,
  'react-native-reanimated': REANIMATED,
};
