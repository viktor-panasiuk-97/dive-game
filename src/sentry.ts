import * as Sentry from '@sentry/react-native';
import * as Updates from 'expo-updates';

const REPORTED_CHANNELS = ['production', 'preview'];

const IS_REPORTING_ENABLED =
  !__DEV__ && Updates.channel !== null && REPORTED_CHANNELS.includes(Updates.channel);

export const navigationIntegration = Sentry.reactNavigationIntegration();

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  enabled: IS_REPORTING_ENABLED,
  environment: Updates.channel ?? 'development',
  sendDefaultPii: false,
  integrations: [navigationIntegration],
});
