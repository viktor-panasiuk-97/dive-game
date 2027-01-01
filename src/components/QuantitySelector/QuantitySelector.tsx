import { useTranslation } from 'react-i18next';
import { StyleSheet, TextInput, View } from 'react-native';

import { ChevronButton } from '@/components/ChevronButton';

type QuantitySelectorProps = {
  /** 0 shows an empty field, while a new number is being typed. */
  value: number;
  max: number;
  accessibilityLabel: string;
  onChange: (value: number) => void;
};

export function QuantitySelector({
  value,
  max,
  accessibilityLabel,
  onChange,
}: QuantitySelectorProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <ChevronButton
        direction="left"
        accessibilityLabel={t('inventory.less')}
        disabled={value <= 1}
        onPress={() => onChange(value - 1)}
      />
      <TextInput
        accessibilityLabel={accessibilityLabel}
        value={value ? String(value) : ''}
        onChangeText={(text) => onChange(Math.min(Number(text.replace(/\D/g, '')), max))}
        keyboardType="number-pad"
        maxLength={String(max).length}
        selectTextOnFocus
        disableFullscreenUI
        style={styles.input}
      />
      <ChevronButton
        direction="right"
        accessibilityLabel={t('inventory.more')}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16, // dp
  },
  input: {
    width: 72, // dp
    paddingVertical: 4, // dp
    borderWidth: 1, // dp
    borderColor: '#1e6091',
    borderRadius: 6, // dp
    backgroundColor: '#ffffff',
    color: '#000000',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
