import { useTranslation } from 'react-i18next';
import { FiMap, FiNavigation, FiPhone } from 'react-icons/fi';
import Button from '../common/Button';

function BranchCard({ branch }) {
  const { i18n, t } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';

  return (
    <article className="grid overflow-hidden rounded-md bg-white shadow-soft lg:grid-cols-[0.9fr_1.25fr]">
      <div className="flex flex-col justify-center p-6 lg:p-8">
        <h2 className="text-2xl font-black text-ink">{branch.name[language]}</h2>
        <p className="mt-3 leading-7 text-charcoal/75">{branch.address[language]}</p>
        <p className="mt-2 font-bold text-olive">{branch.openingHours[language]}</p>
        <div className="mt-5 grid gap-3">
          <Button href={`tel:${branch.phone}`} className="w-full" aria-label={`${t('branches.call')} ${branch.name[language]}`}>
            <FiPhone aria-hidden="true" />
            {t('branches.call')}
          </Button>
          <Button href={branch.mapUrl} target="_blank" rel="noreferrer" variant="outline" className="w-full">
            <FiNavigation aria-hidden="true" />
            {t('branches.directions')}
          </Button>
          <Button href={branch.mapUrl} target="_blank" rel="noreferrer" variant="secondary" className="w-full">
            <FiMap aria-hidden="true" />
            {t('branches.openMaps')}
          </Button>
        </div>
      </div>
      <iframe
        src={branch.mapEmbedUrl}
        title={`${branch.name[language]} map`}
        className="h-80 w-full border-0 lg:h-full lg:min-h-[460px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </article>
  );
}

export default BranchCard;
