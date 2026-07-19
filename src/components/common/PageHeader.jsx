import { motion } from 'framer-motion';
import Container from './Container';

/** Standard page hero used by Docs / About / Components pages. */
export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              {eyebrow}
            </p>
          )}
          <h1 className="text-balance text-3xl font-bold tracking-tight text-text sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
          )}
          {children}
        </motion.div>
      </Container>
    </div>
  );
}
