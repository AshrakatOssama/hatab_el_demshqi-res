import { useMemo, useState } from 'react';

export const useMenuFilters = (items) => {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const visibleItems = items.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category;
      const searchable = `${item.nameEn} ${item.nameAr} ${item.descriptionEn} ${item.descriptionAr}`;
      return matchesCategory && searchable.toLowerCase().includes(normalizedQuery);
    });

    return [...visibleItems].sort((a, b) => {
      if (sortBy === 'priceAsc') return Number(a.price) - Number(b.price);
      if (sortBy === 'priceDesc') return Number(b.price) - Number(a.price);
      if (sortBy === 'name') return a.nameEn.localeCompare(b.nameEn);
      if (sortBy === 'featured') return Number(b.featured) - Number(a.featured);
      return Number(b.popular) - Number(a.popular);
    });
  }, [category, items, query, sortBy]);

  return {
    categories,
    category,
    filteredItems,
    query,
    setCategory,
    setQuery,
    setSortBy,
    sortBy,
  };
};
