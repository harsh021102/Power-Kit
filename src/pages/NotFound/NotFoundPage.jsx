import { motion } from 'framer-motion';
import { Compass, Home } from 'lucide-react';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Button from '../../components/buttons/Button';
import { ROUTES } from '../../constants/routes';

/** 404 page. */
export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page not found" description="The page you're looking for doesn't exist." />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-brand-gradient bg-clip-text text-8xl font-extrabold tracking-tight text-transparent sm:text-9xl"
        >
          404
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <h1 className="mt-4 text-2xl font-bold text-text sm:text-3xl">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">
            The page you're looking for was moved, renamed, or never existed. Let's get you back on
            track.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to={ROUTES.HOME}>
              <Home className="h-4 w-4" aria-hidden="true" />
              Back home
            </Button>
            <Button to={ROUTES.COMPONENTS} variant="secondary">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Browse components
            </Button>
          </div>
        </motion.div>
      </Container>
    </>
  );
}
