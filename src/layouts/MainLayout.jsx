import { Outlet } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import { ToastProvider } from '../context/ToastContext';
import { useScrollToTop } from '../hooks/useScrollToTop';

function MainLayout() {
  useScrollToTop();

  return (
    <ToastProvider>
      <div className="min-h-screen bg-pearl text-ink">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </ToastProvider>
  );
}

export default MainLayout;
