import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiCheckCircle } from 'react-icons/fi';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Seo from '../components/common/Seo';

const gallery = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80',
];

function AboutPage() {
  const { t } = useTranslation('pages');
  const values = t('about.values.items', { returnObjects: true });

  return (
    <>
      <Seo title={t('about.seo.title')} description={t('about.seo.description')} path="/about" />
      <section className="py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeader eyebrow={t('about.story.eyebrow')} title={t('about.story.title')} description={t('about.story.description')} />
            </div>
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1100&q=80"
              alt={t('about.story.imageAlt')}
              className="aspect-[4/3] w-full rounded-md object-cover shadow-soft"
            />
          </div>
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-md bg-white p-7 shadow-soft">
              <h2 className="text-2xl font-black text-ink">{t('about.mission.title')}</h2>
              <p className="mt-4 leading-8 text-charcoal/75">{t('about.mission.description')}</p>
            </article>
            <article className="rounded-md bg-white p-7 shadow-soft">
              <h2 className="text-2xl font-black text-ink">{t('about.vision.title')}</h2>
              <p className="mt-4 leading-8 text-charcoal/75">{t('about.vision.description')}</p>
            </article>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('about.values.eyebrow')} title={t('about.values.title')} />
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <motion.article key={value.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-md bg-white p-6 shadow-soft">
                <FiCheckCircle className="h-7 w-7 text-saffron" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-black text-ink">{value.title}</h3>
                <p className="mt-3 leading-7 text-charcoal/72">{value.description}</p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-ink py-16 text-white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[360px_1fr]">
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80" alt={t('about.chef.imageAlt')} className="aspect-square w-full rounded-md object-cover" loading="lazy" />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-saffron">{t('about.chef.eyebrow')}</p>
              <h2 className="mt-4 text-4xl font-black">{t('about.chef.title')}</h2>
              <p className="mt-5 leading-8 text-white/75">{t('about.chef.description')}</p>
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('about.gallery.eyebrow')} title={t('about.gallery.title')} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((image, index) => (
              <img key={image} src={image} alt={t('about.gallery.alt', { index: index + 1 })} className="aspect-[4/5] w-full rounded-md object-cover shadow-soft" loading="lazy" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default AboutPage;
