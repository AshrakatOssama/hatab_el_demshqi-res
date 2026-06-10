import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiMenu } from 'react-icons/fi';
import { NAV_ITEMS, ROUTES } from '../../constants/navigation';
import { BRAND } from '../../constants/brand';
import logoUrl from '../../assets/images/alhattab-dimashqi-logo.png';
import Button from '../common/Button';
import Container from '../common/Container';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';

function Navbar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const labels = t('nav', { returnObjects: true });

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-pearl/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <NavLink to={ROUTES.home} className="focus-ring inline-flex items-center gap-3 rounded-md text-xl font-black text-ink">
          <img src={logoUrl} alt="" className="h-14 w-16 object-contain" />
          <span className="leading-tight">
            <span className="block text-lg">{BRAND.name}</span>
            <span className="block text-xs uppercase tracking-[0.16em] text-copper">{BRAND.nameEn}</span>
          </span>
        </NavLink>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              className={({ isActive }) =>
                `focus-ring rounded-md px-4 py-2 text-sm font-bold transition ${
                  isActive ? 'bg-ink text-white' : 'text-charcoal hover:bg-white hover:text-ink'
                }`
              }
            >
              {labels[item.key]}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Button to={ROUTES.contact} className="py-2.5">
            {t('actions.orderNow')}
          </Button>
        </div>
        <button
          type="button"
          className="focus-ring rounded-md p-2 text-ink lg:hidden"
          aria-label="Open menu"
          onClick={() => setIsOpen(true)}
        >
          <FiMenu className="h-7 w-7" aria-hidden="true" />
        </button>
      </Container>
      <MobileMenu items={NAV_ITEMS} labels={labels} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  );
}

export default Navbar;
