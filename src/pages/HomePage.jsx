import { useTranslation } from 'react-i18next';
import { FiAward, FiCoffee, FiMapPin, FiUsers } from 'react-icons/fi';
import menuItems from '../data/menu.json';
import { ROUTES } from '../constants/navigation';
import { restaurantJsonLd } from '../utils/seo';
import Button from '../components/common/Button';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Seo from '../components/common/Seo';
import HeroSection from '../components/ui/HeroSection';
import MenuCard from '../components/ui/MenuCard';
import QRMenuCard from '../components/ui/QRMenuCard';
import TestimonialCard from '../components/ui/TestimonialCard';

function HomePage() {
  const { t } = useTranslation('pages');
  const featured = menuItems.filter((item) => item.featured).slice(0, 3);
  const whyItems = t('home.why.items', { returnObjects: true });
  const categories = [
    { key: 'grills', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80' },
    { key: 'family_meals', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80' },
    { key: 'pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=700&q=80' },
    { key: 'fatayer', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80' },
  ];
  const stats = [
    { icon: FiUsers, value: '50k+', label: t('home.stats.guests') },
    { icon: FiAward, value: '8', label: t('home.stats.awards') },
    { icon: FiCoffee, value: String(menuItems.length), label: t('home.stats.dishes') },
    { icon: FiMapPin, value: '1', label: t('home.stats.branches') },
  ];
  const testimonials = t('home.testimonials.items', { returnObjects: true });

  return (
    <>
      <Seo title={t('home.seo.title')} description={t('home.seo.description')} jsonLd={restaurantJsonLd} />
      <HeroSection />
      <section className="py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-md bg-white p-6 shadow-soft">
                <stat.icon className="h-7 w-7 text-saffron" aria-hidden="true" />
                <p className="mt-4 text-3xl font-black text-ink">{stat.value}</p>
                <p className="mt-1 font-semibold text-charcoal/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-mist py-16">
        <Container>
          <SectionHeader eyebrow={t('home.featured.eyebrow')} title={t('home.featured.title')} description={t('home.featured.description')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to={ROUTES.menu}>{t('home.featured.button')}</Button>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('home.why.eyebrow')} title={t('home.why.title')} description={t('home.why.description')} />
          <div className="grid gap-5 md:grid-cols-3">
            {whyItems.map((item) => (
              <article key={item.title} className="rounded-md bg-white p-6 shadow-soft">
                <h3 className="text-xl font-black text-ink">{item.title}</h3>
                <p className="mt-3 leading-7 text-charcoal/72">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-pearl py-16">
        <Container>
          <SectionHeader eyebrow={t('home.categories.eyebrow')} title={t('home.categories.title')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <a key={category.key} href={`/menu#category-${category.key}`} className="group overflow-hidden rounded-md bg-ink text-white shadow-soft">
                <img src={category.image} alt="" className="h-48 w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100" loading="lazy" />
                <div className="p-5">
                  <h3 className="text-xl font-black">{t(`home.categories.items.${category.key}`)}</h3>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('home.testimonials.eyebrow')} title={t('home.testimonials.title')} />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-ink py-16 text-white">
        <Container>
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="mx-auto max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-saffron">{t('home.cta.eyebrow')}</p>
              <h2 className="mt-4 text-4xl font-black">{t('home.cta.title')}</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/72">{t('home.cta.description')}</p>
              <Button to={ROUTES.contact} className="mt-8">{t('home.cta.button')}</Button>
            </div>
            <QRMenuCard />
          </div>
        </Container>
      </section>
    </>
  );
}

export default HomePage;
