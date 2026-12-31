import { router, useIsFocused } from 'expo-router';
import * as Updates from 'expo-updates';
import { useTranslation } from 'react-i18next';
import { BackHandler, Image, StyleSheet, View } from 'react-native';

import logo from '@assets/images/ui/logo.webp';
import { Button, Credits, IntroModal, IntroTarget, MenuPanel, OtaUpdateModal } from '@/components';
import { useIntroTour } from '@/hooks/useIntroTour';
import { useOtaUpdate } from '@/hooks/useOtaUpdate';

const SHOWS_INTRO_RESET = __DEV__ || Updates.channel === 'preview'; // a testing aid

export default function Home() {
  const { t } = useTranslation();
  const focused = useIsFocused();
  const otaUpdate = useOtaUpdate();
  const intro = useIntroTour();

  const items: { step: 'play' | 'settings' | 'guide' | 'about' | 'exit'; onPress: () => void }[] = [
    { step: 'play', onPress: () => router.push('/play') },
    { step: 'settings', onPress: () => router.push('/settings') },
    { step: 'guide', onPress: () => router.push('/guide') },
    { step: 'about', onPress: () => router.push('/about') },
    { step: 'exit', onPress: () => BackHandler.exitApp() },
  ];

  return (
    <View style={styles.root}>
      <MenuPanel>
        <Image
          source={logo}
          style={styles.logo}
          fadeDuration={0}
          accessible
          accessibilityLabel={t('title')}
        />
        {items.map(({ step, onPress }) => (
          <IntroTarget key={step} step={step}>
            <Button title={t(`menu.${step}`)} onPress={onPress} />
          </IntroTarget>
        ))}
      </MenuPanel>
      <View style={styles.credits}>
        <Credits />
      </View>
      {SHOWS_INTRO_RESET && (
        <View style={styles.reset}>
          <Button title={t('menu.resetIntro')} onPress={intro.reset} size="compact" />
        </View>
      )}
      {focused && intro.asks && (
        <IntroModal title={t('intro.title')} onAccept={intro.start} onDecline={intro.decline} />
      )}
      {focused && intro.offersDive && (
        <IntroModal
          title={t('intro.diveTitle')}
          onAccept={intro.acceptDive}
          onDecline={intro.declineDive}
        />
      )}
      {focused && !intro.asks && !intro.offersDive && intro.step === null && otaUpdate.ready && (
        <OtaUpdateModal onRestart={otaUpdate.restart} onDismiss={otaUpdate.dismiss} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  credits: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
  },
  reset: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
  logo: {
    width: 200, // dp
    height: 53, // dp
  },
});
