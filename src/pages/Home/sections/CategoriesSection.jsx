import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Section from '../../../components/common/Section';
import { CATEGORIES } from '../../../constants/categories';
import { setCategory } from '../../../features/filters/filtersSlice';
import { ROUTES } from '../../../constants/routes';

/** Category tiles — clicking one opens the catalog pre-filtered. */
export default function CategoriesSection() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const categories = CATEGORIES.filter((category) => category.id !== 'all');

  const openCategory = (id) => {
    dispatch(setCategory(id));
    navigate(ROUTES.COMPONENTS);
  };

  return (
    <Section
      className="bg-surface"
      eyebrow="Browse by category"
      title="Find the right building block"
      subtitle="From navigation shells to data tables — organized the way you build."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <motion.button
            key={category.id}
            type="button"
            onClick={() => openCategory(category.id)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6 text-left shadow-soft transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <category.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" aria-hidden="true" />
              </span>
              <span className="text-base font-semibold text-text">{category.label}</span>
            </span>
            <ArrowRight
              className="h-5 w-5 text-muted transition-all group-hover:translate-x-1 group-hover:text-primary"
              aria-hidden="true"
            />
          </motion.button>
        ))}
      </div>
    </Section>
  );
}
