import { FiSearch } from 'react-icons/fi';

function EmptyState({ title, description }) {
  return (
    <div className="rounded-md border border-dashed border-ink/20 bg-white p-10 text-center">
      <FiSearch className="mx-auto h-10 w-10 text-saffron" aria-hidden="true" />
      <h3 className="mt-4 text-xl font-black text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-charcoal/70">{description}</p>
    </div>
  );
}

export default EmptyState;
