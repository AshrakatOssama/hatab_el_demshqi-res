import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiAward, FiStar } from 'react-icons/fi';
import { formatMenuPrice } from '../../utils/currency';

function MenuCard({ item }) {
  const { i18n, t } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const name = language === 'ar' ? item.nameAr : item.nameEn;
  const description = language === 'ar' ? item.descriptionAr : item.descriptionEn;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="overflow-hidden rounded-md bg-white shadow-soft"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={name}
          className="h-full w-full bg-mist object-cover transition duration-500 hover:scale-105"
          loading="eager"
          decoding="async"
          onError={(event) => {
            event.currentTarget.src = '/images/menu/default.svg';
          }}
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-black text-ink">{name}</h3>
          <p className="shrink-0 font-black text-flame">{formatMenuPrice(item.price, language)}</p>
        </div>
        <p className="mt-3 min-h-20 leading-7 text-charcoal/72">{description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="rounded-md bg-mist px-3 py-1 text-xs font-bold uppercase text-wood">
            {t(`menu.categories.${item.category}`)}
          </span>
          {item.popular ? (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-copper">
              <FiStar aria-hidden="true" />
              {t('menu.popular')}
            </span>
          ) : item.featured ? (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-copper">
              <FiAward aria-hidden="true" />
              {t('menu.featured')}
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export default MenuCard;
