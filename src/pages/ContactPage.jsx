import { useTranslation } from 'react-i18next';
import { FiMail, FiMap, FiMapPin, FiNavigation, FiPhone } from 'react-icons/fi';
import { BRAND } from '../constants/brand';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Seo from '../components/common/Seo';
import ContactForm from '../components/ui/ContactForm';

function ContactPage() {
  const { t } = useTranslation('pages');

  return (
    <>
      <Seo title={t('contact.seo.title')} description={t('contact.seo.description')} path="/contact" />
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('contact.eyebrow')} title={t('contact.title')} description={t('contact.description')} />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <aside className="rounded-md bg-ink p-7 text-white shadow-soft">
              <h2 className="text-2xl font-black">{t('contact.infoTitle')}</h2>
              <div className="mt-6 space-y-5 text-white/75">
                <a className="focus-ring flex rounded-md gap-3 hover:text-white" href={BRAND.mapUrl} target="_blank" rel="noreferrer"><FiMapPin className="mt-1 shrink-0 text-saffron" aria-hidden="true" /> {BRAND.address}</a>
                <a className="focus-ring flex rounded-md gap-3 hover:text-white" href={`tel:${BRAND.phone}`}><FiPhone className="mt-1 shrink-0 text-saffron" aria-hidden="true" /> {BRAND.phone}</a>
                <a className="focus-ring flex rounded-md gap-3 hover:text-white" href={`mailto:${BRAND.email}`}><FiMail className="mt-1 shrink-0 text-saffron" aria-hidden="true" /> {BRAND.email}</a>
              </div>
              <div className="mt-7 grid gap-3">
                <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-saffron px-5 py-3 text-sm font-black text-ink hover:bg-ember" href={BRAND.mapUrl} target="_blank" rel="noreferrer">
                  <FiNavigation aria-hidden="true" />
                  {t('contact.directions')}
                </a>
                <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-black text-white hover:bg-white/10" href={BRAND.mapUrl} target="_blank" rel="noreferrer">
                  <FiMap aria-hidden="true" />
                  {t('contact.openMaps')}
                </a>
              </div>
            </aside>
            <div className="grid gap-6">
              <iframe
                src={BRAND.mapEmbedUrl}
                title={t('contact.mapTitle')}
                className="h-72 w-full rounded-md border-0 shadow-soft"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default ContactPage;
