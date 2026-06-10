import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

function TestimonialCard({ quote, name, role }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45 }}
      className="rounded-md bg-white p-6 shadow-soft"
    >
      <div className="flex gap-1 text-saffron" aria-label="5 star rating">
        {Array.from({ length: 5 }).map((_, index) => (
          <FiStar key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
        ))}
      </div>
      <p className="mt-5 leading-8 text-charcoal/80">{quote}</p>
      <div className="mt-6">
        <h3 className="font-black text-ink">{name}</h3>
        <p className="text-sm text-charcoal/60">{role}</p>
      </div>
    </motion.article>
  );
}

export default TestimonialCard;
