import { motion } from 'framer-motion';

function CategoryTabs({ categories, activeCategory, getLabel, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Menu categories">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`focus-ring relative shrink-0 rounded-md px-4 py-3 text-sm font-black transition ${
              isActive ? 'bg-ink text-white' : 'bg-white text-charcoal ring-1 ring-ink/10 hover:text-flame'
            }`}
            onClick={() => onChange(category)}
          >
            {isActive ? (
              <motion.span layoutId="active-category" className="absolute inset-0 rounded-md bg-ink" transition={{ duration: 0.22 }} />
            ) : null}
            <span className="relative">{getLabel(category)}</span>
          </button>
        );
      })}
    </div>
  );
}

export default CategoryTabs;
