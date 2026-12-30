import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ContinueDiveModal,
  Credits,
  IncomeModal,
  IntroTarget,
  MenuPanel,
  NavButton,
} from '@/components';
import { useDiveStart } from '@/hooks/useDiveStart';
import { useDiveIncomeStore } from '@/store';

export default function Play() {
  const { t } = useTranslation();
  const dive = useDiveStart();
  const income = useDiveIncomeStore((state) => state.income);
  const setIncome = useDiveIncomeStore((state) => state.setIncome);

  return (
    <View style={styles.root}>
      <MenuPanel>
        <IntroTarget step="dive">
          <Button title={t('menu.dive')} onPress={dive.start} />
        </IntroTarget>
        <IntroTarget step="shop">
          <Button title={t('menu.shop')} onPress={() => router.push('/shop')} />
        </IntroTarget>
        <IntroTarget step="inventory">
          <Button title={t('menu.inventory')} onPress={() => router.push('/inventory')} />
        </IntroTarget>
      </MenuPanel>
      <View style={styles.credits}>
        <Credits />
      </View>
      <View style={styles.nav}>
        <NavButton />
      </View>
      {income !== null && <IncomeModal income={income} onClose={() => setIncome(null)} />}
      {dive.asks && (
        <ContinueDiveModal
          cargoValue={dive.cargoValue}
          onContinue={dive.resume}
          onDiscard={dive.chooseLevel}
          onCancel={dive.cancel}
        />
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
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
