import { useTranslation } from 'react-i18next';
import branches from '../data/branches.json';
import BranchCard from '../components/ui/BranchCard';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Seo from '../components/common/Seo';

function BranchesPage() {
  const { t } = useTranslation('pages');

  return (
    <>
      <Seo title={t('branches.seo.title')} description={t('branches.seo.description')} path="/branches" />
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('branches.eyebrow')} title={t('branches.title')} description={t('branches.description')} />
          <div className="grid gap-6">
            {branches.map((branch) => (
              <BranchCard key={branch.phone} branch={branch} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default BranchesPage;
