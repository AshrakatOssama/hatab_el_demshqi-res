import { motion } from 'framer-motion';

function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'start' ? 'items-start text-start' : 'items-center text-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55 }}
      className={`mx-auto mb-10 flex max-w-3xl flex-col ${alignment}`}
    >
      {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-charcoal/75">{description}</p> : null}
    </motion.div>
  );
}

export default SectionHeader;
