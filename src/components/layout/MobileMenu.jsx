import { NavLink } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '../../constants/navigation';
import Button from '../common/Button';
import LanguageSwitcher from './LanguageSwitcher';

function MobileMenu({ items, labels, isOpen, onClose }) {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-ink/70 lg:hidden" role="dialog" aria-modal="true">
      <div className="ms-auto flex h-full w-full max-w-sm flex-col bg-pearl p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-ink">الحطاب الدمشقي</span>
          <button type="button" className="focus-ring rounded-md p-2 text-ink" onClick={onClose} aria-label="Close menu">
            <FiX className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile navigation">
          {items.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `focus-ring rounded-md px-4 py-3 text-base font-bold transition ${
                  isActive ? 'bg-ink text-white' : 'text-ink hover:bg-white'
                }`
              }
            >
              {labels[item.key]}
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 grid gap-3">
          <LanguageSwitcher />
          <Button to={ROUTES.contact} onClick={onClose}>
            {t('actions.orderNow')}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;
