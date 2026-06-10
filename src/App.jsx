import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AppRoutes from './routes/AppRoutes.jsx';
import LoadingSpinner from './components/common/LoadingSpinner.jsx';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const direction = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = direction;
  }, [i18n.language]);

  return (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      <AppRoutes />
    </Suspense>
  );
}

export default App;
