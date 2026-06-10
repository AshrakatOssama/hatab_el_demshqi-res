import { useTranslation } from 'react-i18next';
import { FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { BRAND } from '../../constants/brand';
import { NAV_ITEMS } from '../../constants/navigation';
import Container from '../common/Container';

function Footer() {
  const { t } = useTranslation();
  const labels = t('nav', { returnObjects: true });

  return (
    <footer className="bg-ink py-12 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-black">{BRAND.name}</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.18em] text-saffron">{BRAND.nameEn}</p>
            <p className="mt-4 max-w-md leading-7 text-white/70">{t('footer.description')}</p>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.18em] text-saffron">{t('footer.links')}</h2>
            <div className="mt-4 grid gap-2">
              {NAV_ITEMS.map((item) => (
                <a key={item.key} href={item.path} className="focus-ring rounded-md text-white/75 hover:text-white">
                  {labels[item.key]}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.18em] text-saffron">{t('footer.contact')}</h2>
            <div className="mt-4 space-y-3 text-white/75">
              <a className="focus-ring flex rounded-md items-center gap-2 hover:text-white" href={BRAND.mapUrl} target="_blank" rel="noreferrer"><FiMapPin aria-hidden="true" /> {BRAND.address}</a>
              <a className="focus-ring flex rounded-md items-center gap-2 hover:text-white" href={`tel:${BRAND.phone}`}><FiPhone aria-hidden="true" /> {BRAND.phone}</a>
              <a className="focus-ring flex rounded-md items-center gap-2 hover:text-white" href={`mailto:${BRAND.email}`}><FiMail aria-hidden="true" /> {BRAND.email}</a>
              <p className="flex items-center gap-2"><FiInstagram aria-hidden="true" /> @alhattab.aldimashqi</p>
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-sm text-white/55">
          {t('footer.rights', { year: new Date().getFullYear() })}
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
