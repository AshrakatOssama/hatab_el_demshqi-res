import { useTranslation } from 'react-i18next';
import { FiGlobe } from 'react-icons/fi';

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const nextLanguage = i18n.language === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      className="focus-ring inline-flex items-center gap-2 rounded-md border border-ink/10 bg-white px-3 py-2 text-sm font-bold text-ink transition hover:border-saffron hover:text-saffron"
      aria-label="Switch language"
      onClick={() => i18n.changeLanguage(nextLanguage)}
    >
      <FiGlobe className="h-4 w-4" aria-hidden="true" />
      <span>{nextLanguage.toUpperCase()}</span>
    </button>
  );
}

export default LanguageSwitcher;
