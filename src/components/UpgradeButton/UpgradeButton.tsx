import { useTranslation } from 'react-i18next';

import { ChevronButton } from '@/components/ChevronButton';

type UpgradeButtonProps = {
  onPress: () => void;
};

export function UpgradeButton({ onPress }: UpgradeButtonProps) {
  const { t } = useTranslation();

  return (
    <ChevronButton direction="up" accessibilityLabel={t('inventory.improve')} onPress={onPress} />
  );
}
