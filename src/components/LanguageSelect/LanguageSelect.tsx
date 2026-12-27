import { useTranslation } from 'react-i18next';

import { Select } from '@/components/Select';
import { LANGUAGE_NAMES, LANGUAGES, type Language } from '@/constants/languages';
import { useSettingsStore } from '@/store';

const LANGUAGE_OPTIONS = LANGUAGES.map((value) => ({ value, label: LANGUAGE_NAMES[value] }));

export function LanguageSelect() {
  const { t, i18n } = useTranslation();
  const setLanguage = useSettingsStore((state) => state.setLanguage);

  return (
    <Select
      label={t('settings.language')}
      options={LANGUAGE_OPTIONS}
      value={i18n.resolvedLanguage as Language}
      onChange={setLanguage}
    />
  );
}
