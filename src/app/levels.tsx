import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Credits, LevelList, NavButton } from '@/components';

export default function Levels() {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{t('levels.title')}</Text>
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        <LevelList />
      </ScrollView>
      <View style={styles.credits}>
        <Credits />
      </View>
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
    gap: 16, // dp
    paddingTop: 16, // dp
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
  },
  body: {
    alignSelf: 'stretch',
  },
  content: {
    paddingBottom: 16, // dp
  },
  credits: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
