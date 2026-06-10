export const formatCurrency = (value, language = 'en') =>
  new Intl.NumberFormat(language === 'ar' ? 'ar-SA' : 'en-SA', {
    style: 'currency',
    currency: 'SAR',
    maximumFractionDigits: 0,
  }).format(Number(value));

export const formatMenuPrice = (value, language = 'en') => {
  const number = Number(value);
  if (!Number.isFinite(number)) return value;
  return formatCurrency(number, language);
};
