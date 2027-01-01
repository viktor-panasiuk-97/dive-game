import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PriceTag } from '@/components/PriceTag';
import { type LevelId, LEVELS } from '@/constants/levels';
import { LevelResources } from './LevelResources';

type LevelCardProps = {
  levelId: LevelId;
  affordable: boolean;
  onEnter: () => void;
};

export function LevelCard({ levelId, affordable, onEnter }: LevelCardProps) {
  const { t } = useTranslation();
  const { price } = LEVELS[levelId];

  return (
    <Card style={styles.root}>
      <Text style={styles.name}>{t(`levels.${levelId}.name`)}</Text>
      <Text style={styles.description}>{t(`levels.${levelId}.description`)}</Text>
      <LevelResources levelId={levelId} />
      {price > 0 ? (
        <PriceTag
          text={t('levels.price', { value: price })}
          accessibilityLabel={t('levels.priceLabel', { value: price })}
          textStyle={styles.price}
        />
      ) : (
        <Text style={styles.price}>{t('levels.free')}</Text>
      )}
      <View style={styles.action}>
        <Button
          title={t('menu.dive')}
          onPress={onEnter}
          disabled={!affordable}
          changesCredits
          variant="filled"
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 318, // dp
    padding: 12, // dp
    alignItems: 'center',
    gap: 6, // dp
  },
  name: {
    fontSize: 20,
    textAlign: 'center',
    color: '#ffffff',
  },
  description: {
    minHeight: 68, // dp, four lines, so the cards line up
    fontSize: 13,
    textAlign: 'center',
    color: '#ffffff',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  action: {
    alignSelf: 'stretch',
    marginTop: 'auto',
  },
});
