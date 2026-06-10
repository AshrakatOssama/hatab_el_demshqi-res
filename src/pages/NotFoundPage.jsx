import { useTranslation } from 'react-i18next';
import { FiHome } from 'react-icons/fi';
import { ROUTES } from '../constants/navigation';
import Button from '../components/common/Button';
import Container from '../components/common/Container';
import Seo from '../components/common/Seo';

function NotFoundPage() {
  const { t } = useTranslation('pages');

  return (
    <>
      <Seo title={t('notFound.seo.title')} description={t('notFound.seo.description')} path="/404" />
      <section className="grid min-h-[60vh] place-items-center py-16">
        <Container className="text-center">
          <p className="text-8xl font-black text-saffron">404</p>
          <h1 className="mt-4 text-4xl font-black text-ink">{t('notFound.title')}</h1>
          <p className="mx-auto mt-4 max-w-xl leading-8 text-charcoal/75">{t('notFound.description')}</p>
          <Button to={ROUTES.home} className="mt-8">
            <FiHome aria-hidden="true" />
            {t('notFound.button')}
          </Button>
        </Container>
      </section>
    </>
  );
}

export default NotFoundPage;
