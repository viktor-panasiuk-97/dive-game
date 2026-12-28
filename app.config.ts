import type { ConfigContext, ExpoConfig } from 'expo/config';

type AppVariant = 'preview' | 'development';

const VARIANT_SUFFIXES: Record<AppVariant, { name: string; id: string }> = {
  preview: { name: 'Preview', id: 'preview' },
  development: { name: 'Dev', id: 'dev' },
};

const APP_VARIANT = process.env.APP_VARIANT as AppVariant | undefined;
const VARIANT_SUFFIX = APP_VARIANT ? VARIANT_SUFFIXES[APP_VARIANT] : undefined;

// eas build sets the channel from eas.json; local gradle builds need it here
const UPDATES_CHANNEL = APP_VARIANT ?? 'production';

// app.json always provides the required fields (name, slug)
export default ({ config }: ConfigContext) => {
  const withChannel = {
    ...config,
    updates: {
      ...config.updates,
      requestHeaders: { ...config.updates?.requestHeaders, 'expo-channel-name': UPDATES_CHANNEL },
    },
  };

  return (
    VARIANT_SUFFIX
      ? {
          ...withChannel,
          name: `${config.name} (${VARIANT_SUFFIX.name})`,
          android: {
            ...config.android,
            package: `${config.android?.package}.${VARIANT_SUFFIX.id}`,
          },
        }
      : withChannel
  ) as ExpoConfig;
};
