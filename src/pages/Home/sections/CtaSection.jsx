import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../../../components/common/Container';
import Button from '../../../components/buttons/Button';
import { ROUTES } from '../../../constants/routes';

/** Closing call-to-action banner. */
export default function CtaSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-4xl bg-brand-gradient px-8 py-16 text-center shadow-lifted sm:px-16 sm:py-20"
        >
          {/* Decorative highlights */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          </div>

          <h2 className="relative text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Stop rebuilding. Start shipping.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Join makers who ship Power Apps faster with ready-made, copy-paste components.
          </p>
          <div className="relative mt-8">
            <Button
              to={ROUTES.COMPONENTS}
              size="lg"
              className="bg-white !text-brand-900 hover:bg-brand-50"
            >
              Explore the library
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
