import { motion } from 'framer-motion';
import { CheckCircle2, CircleDashed, Loader2 } from 'lucide-react';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import PageHeader from '../../components/common/PageHeader';
import Section from '../../components/common/Section';

const ROADMAP = [
  { status: 'done', title: 'Core library', detail: 'Browse, search, preview, copy and download components.' },
  { status: 'done', title: 'Dark mode & favorites', detail: 'Personal preferences persisted on your device.' },
  { status: 'progress', title: 'Community contributions', detail: 'Submit your own components through pull requests.' },
  { status: 'progress', title: 'Cloud content delivery', detail: 'Serve the catalog from object storage with a CDN.' },
  { status: 'planned', title: 'Theme generator', detail: 'Generate a matching Power Apps theme from your brand colors.' },
  { status: 'planned', title: 'Component playground', detail: 'Tweak properties live before copying the YAML.' },
];

const CONTRIBUTORS = [
  { name: 'Harsh Pratap Singh', role: 'Creator & maintainer', initials: 'HS' },
  { name: 'PowerKit Community', role: 'Ideas, testing & feedback', initials: 'PC' },
];

const STATUS_META = {
  done: { icon: CheckCircle2, className: 'text-success', label: 'Shipped' },
  progress: { icon: Loader2, className: 'text-primary', label: 'In progress' },
  planned: { icon: CircleDashed, className: 'text-muted', label: 'Planned' },
};

/** About page: mission, roadmap timeline, contributors. */
export default function AboutPage() {
  return (
    <>
      <SEO
        title="About"
        description="PowerKit's mission: make Power Apps development faster with a shared library of production-ready components."
        path="/about"
      />

      <PageHeader
        eyebrow="About"
        title="Why PowerKit exists"
        description="Every Power Apps team rebuilds the same headers, forms and tables. PowerKit turns that duplicated effort into a shared, open library."
      />

      <Section title="Our mission" className="pb-0">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-muted">
            Low-code should mean low-effort UI, but makers still spend hours pixel-pushing basic
            layouts. PowerKit's mission is to give every maker a foundation of{' '}
            <strong className="text-text">beautiful, accessible, production-tested components</strong>{' '}
            they can drop into any app in seconds — free, forever, and owned by the community.
          </p>
        </div>
      </Section>

      <Section eyebrow="Roadmap" title="Where we're headed">
        <ol className="mx-auto max-w-2xl space-y-4">
          {ROADMAP.map((item, index) => {
            const meta = STATUS_META[item.status];
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft"
              >
                <meta.icon className={`mt-0.5 h-5 w-5 shrink-0 ${meta.className}`} aria-hidden="true" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-text">{item.title}</h3>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${meta.className}`}>
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </Section>

      <Section eyebrow="Contributors" title="Built by makers, for makers" className="bg-surface">
        <div className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
          {CONTRIBUTORS.map((contributor) => (
            <div
              key={contributor.name}
              className="flex items-center gap-4 rounded-2xl border border-border bg-background p-5 shadow-soft"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white">
                {contributor.initials}
              </span>
              <div>
                <p className="font-semibold text-text">{contributor.name}</p>
                <p className="text-sm text-muted">{contributor.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
