import QRCode from 'react-qr-code';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../../constants/brand';

function QRMenuCard() {
  const { t } = useTranslation();
  const menuUrl = `${window.location.origin}${BRAND.menuPath}`;

  return (
    <div className="rounded-md bg-white p-6 text-center shadow-soft">
      <div className="mx-auto grid h-44 w-44 place-items-center rounded-md bg-white p-4 ring-1 ring-ink/10">
        <QRCode value={menuUrl} size={144} aria-label={t('home.qr.title')} />
      </div>
      <h3 className="mt-5 text-xl font-black text-ink">{t('home.qr.title')}</h3>
      <p className="mt-2 text-sm leading-6 text-charcoal/70">{t('home.qr.description')}</p>
    </div>
  );
}

export default QRMenuCard;
