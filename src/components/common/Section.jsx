import { motion } from 'framer-motion';
import Container from './Container';
import { cn } from '../../utils/cn';

/**
 * Landing/marketing section with an optional eyebrow + title + subtitle
 * header and a scroll-into-view reveal animation.
 */
export default function Section({ id, eyebrow, title, subtitle, className, children }) {
  return (
    <section id={id} className={cn('py-16 sm:py-24', className)}>
      <Container>
        {(eyebrow || title || subtitle) && (
          <motion.div
            className="mx-auto mb-12 max-w-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </Container>
    </section>
  );
}
