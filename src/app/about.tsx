import { useTranslation } from 'react-i18next';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { MenuPanel, NavButton } from '@/components';
import { PRIVACY_POLICY_URL, SUPPORT_EMAIL } from '@/constants/links';

export default function About() {
  const { t } = useTranslation();
  const openLink = (url: string) => Linking.openURL(url).catch(() => {});

  return (
    <View style={styles.root}>
      <MenuPanel>
        <Text style={styles.title}>{t('menu.about')}</Text>
        <Text style={styles.developer}>{t('about.developedBy')}</Text>
        <Text
          accessibilityRole="link"
          style={styles.link}
          onPress={() => openLink(`mailto:${SUPPORT_EMAIL}`)}
        >
          {t('about.support', { email: SUPPORT_EMAIL })}
        </Text>
        <Text
          accessibilityRole="link"
          style={styles.link}
          onPress={() => openLink(PRIVACY_POLICY_URL)}
        >
          {t('about.privacyPolicy')}
        </Text>
      </MenuPanel>
      <View style={styles.nav}>
        <NavButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
  title: {
    fontSize: 32,
    color: '#ffffff',
  },
  developer: {
    marginTop: 12, // dp
    fontSize: 16,
    color: '#ffffff',
  },
  link: {
    paddingVertical: 12, // dp
    fontSize: 16,
    color: '#ffffff',
    textDecorationLine: 'underline',
  },
});
