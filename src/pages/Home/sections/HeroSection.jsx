import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Copy, Layers, Sparkles } from 'lucide-react';
import Container from '../../../components/common/Container';
import Button from '../../../components/buttons/Button';
import { ROUTES } from '../../../constants/routes';

const STATS = [
  { icon: Layers, label: 'Ready-made components' },
  { icon: Copy, label: 'Copy-paste YAML' },
  { icon: Sparkles, label: 'Free & open source' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: 'easeOut' },
});

/** Landing hero with animated headline and decorative gradient blobs. */
export default function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl dark:bg-accent/10" />
        <div className="absolute -left-40 top-40 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-brand-100/40 blur-3xl dark:bg-primary/10" />
      </div>

      <Container className="relative py-20 text-center sm:py-32">
        <motion.div {...fadeUp(0)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            The component library for Power Apps makers
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="mx-auto mt-8 max-w-4xl text-balance text-4xl font-extrabold tracking-tight text-text sm:text-6xl lg:text-7xl"
        >
          Build Power Apps{' '}
          <span className="bg-brand-gradient bg-clip-text text-transparent">beautifully fast</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Copy production-ready YAML components straight into Power Apps Studio. Browse, preview,
          copy, ship — no rebuilding the same header for the hundredth time.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button to={ROUTES.COMPONENTS} size="lg">
            Browse components
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button to={ROUTES.DOCS} variant="secondary" size="lg">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
            Read the docs
          </Button>
        </motion.div>

        <motion.ul
          {...fadeUp(0.45)}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
        >
          {STATS.map((stat) => (
            <li key={stat.label} className="flex items-center gap-2 text-sm font-medium text-muted">
              <stat.icon className="h-4 w-4 text-primary" aria-hidden="true" />
              {stat.label}
            </li>
          ))}
        </motion.ul>
      </Container>
    </div>
  );
}
