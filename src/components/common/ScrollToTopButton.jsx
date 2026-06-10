import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="focus-ring fixed bottom-5 end-5 z-40 rounded-md bg-ink p-3 text-white shadow-soft transition hover:bg-saffron"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <FiArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

export default ScrollToTopButton;
