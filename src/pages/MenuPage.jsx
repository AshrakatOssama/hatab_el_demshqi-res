import { useTranslation } from 'react-i18next';
import { FiSearch } from 'react-icons/fi';
import menuItems from '../data/menu.json';
import { useMenuFilters } from '../hooks/useMenuFilters';
import Container from '../components/common/Container';
import EmptyState from '../components/common/EmptyState';
import SectionHeader from '../components/common/SectionHeader';
import Seo from '../components/common/Seo';
import CategoryTabs from '../components/ui/CategoryTabs';
import MenuCard from '../components/ui/MenuCard';

function MenuPage() {
  const { t } = useTranslation(['pages', 'common']);
  const { categories, category, filteredItems, query, setCategory, setQuery, setSortBy, sortBy } = useMenuFilters(menuItems);
  const popularItems = menuItems.filter((item) => item.popular).slice(0, 4);
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 4);
  const recommendedItems = menuItems.filter((item) => item.recommended).slice(0, 4);
  const categoryGroups = categories.filter((item) => item !== 'all');
  const getCategoryLabel = (item) => t(`common:menu.categories.${item}`);

  return (
    <>
      <Seo title={t('pages:menu.seo.title')} description={t('pages:menu.seo.description')} path="/menu" />
      <section className="py-16">
        <Container>
          <SectionHeader eyebrow={t('pages:menu.eyebrow')} title={t('pages:menu.title')} description={t('pages:menu.description')} />
          <div className="mb-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-md bg-ink p-5 text-white shadow-soft">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-saffron">{t('pages:menu.popular')}</p>
              <h2 className="mt-2 text-2xl font-black">{popularItems[0]?.nameAr}</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">{popularItems[0]?.descriptionAr}</p>
            </div>
            <div className="rounded-md bg-white p-5 shadow-soft">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-flame">{t('pages:menu.featured')}</p>
              <h2 className="mt-2 text-2xl font-black text-ink">{featuredItems[0]?.nameAr}</h2>
              <p className="mt-3 text-sm leading-6 text-charcoal/70">{featuredItems[0]?.descriptionAr}</p>
            </div>
            <div className="rounded-md bg-wood p-5 text-white shadow-soft">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-saffron">{t('pages:menu.recommended')}</p>
              <h2 className="mt-2 text-2xl font-black">{recommendedItems[0]?.nameAr}</h2>
              <p className="mt-3 text-sm leading-6 text-white/75">{recommendedItems[0]?.descriptionAr}</p>
            </div>
          </div>
          <div className="mb-6">
            <CategoryTabs categories={categories} activeCategory={category} getLabel={getCategoryLabel} onChange={setCategory} />
          </div>
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2" aria-label={t('pages:menu.quickNav')}>
            {categoryGroups.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className="focus-ring shrink-0 rounded-md bg-mist px-3 py-2 text-sm font-bold text-wood hover:bg-saffron hover:text-ink">
                {getCategoryLabel(item)}
              </button>
            ))}
          </div>
          <div className="mb-8 grid gap-4 rounded-md bg-white p-4 shadow-soft lg:grid-cols-[1fr_auto]">
            <label className="relative">
              <span className="sr-only">{t('pages:menu.search')}</span>
              <FiSearch className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="focus-ring w-full rounded-md border border-ink/15 py-3 pe-4 ps-12"
                placeholder={t('pages:menu.search')}
              />
            </label>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="focus-ring rounded-md border border-ink/15 px-4 py-3 font-bold">
              <option value="popular">{t('pages:menu.sort.popular')}</option>
              <option value="featured">{t('pages:menu.sort.featured')}</option>
              <option value="name">{t('pages:menu.sort.name')}</option>
              <option value="priceAsc">{t('pages:menu.sort.priceAsc')}</option>
              <option value="priceDesc">{t('pages:menu.sort.priceDesc')}</option>
            </select>
          </div>
          {filteredItems.length > 0 ? (
            <div id={`category-${category}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <EmptyState title={t('pages:menu.empty.title')} description={t('pages:menu.empty.description')} />
          )}
        </Container>
      </section>
    </>
  );
}

export default MenuPage;
