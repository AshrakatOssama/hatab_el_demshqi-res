import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import logoUrl from '../../assets/images/alhattab-dimashqi-logo.png';
import { ROUTES } from '../../constants/navigation';
import Button from '../common/Button';
import Container from '../common/Container';

function HeroSection() {
  const { i18n, t } = useTranslation();
  const heroTitle = t('home.hero.title');
  const titleLines = i18n.language === 'en' ? ['Al-Hattab', 'Al-Dimashqi'] : [heroTitle];

  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-ink text-white">
      <img
        src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1800&q=85"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/65 to-ink" />
      <Container className="relative flex min-h-[calc(100vh-5rem)] items-center py-16">
        <div className="max-w-3xl">
          <motion.img
            src={logoUrl}
            alt=""
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-7 w-80 max-w-full object-contain drop-shadow-2xl sm:w-96"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-bold uppercase tracking-[0.22em] text-saffron"
          >
            {t('home.hero.eyebrow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-5 text-5xl font-black leading-tight sm:text-6xl lg:text-7xl"
          >
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-9 text-white/82"
          >
            {t('home.hero.description')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button to={ROUTES.menu}>
              {t('actions.viewMenu')}
              <FiArrowRight aria-hidden="true" />
            </Button>
            <Button to={ROUTES.contact} variant="ghost">
              <FiCalendar aria-hidden="true" />
              {t('actions.orderNow')}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
