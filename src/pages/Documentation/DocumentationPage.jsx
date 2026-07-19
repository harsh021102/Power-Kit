import { motion } from 'framer-motion';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import PageHeader from '../../components/common/PageHeader';
import Accordion from '../../components/common/Accordion';
import CodeViewer from '../../components/code/CodeViewer';
import { DOC_SECTIONS, DOC_FAQS } from './docsContent';

/** Renders one docs section from its data description. */
function DocSection({ section }) {
  return (
    <motion.section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="scroll-mt-24"
    >
      <h2 id={`${section.id}-heading`} className="text-2xl font-bold tracking-tight text-text">
        {section.title}
      </h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed text-muted">
          {paragraph}
        </p>
      ))}
      {section.steps && (
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted marker:font-semibold marker:text-primary">
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {section.code && (
        <CodeViewer code={section.code} filename="example.yaml" className="mt-5" />
      )}
      {section.paragraphsAfter?.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed text-muted">
          {paragraph}
        </p>
      ))}
      {section.list && (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </motion.section>
  );
}

/** Documentation page: data-driven sections + sticky in-page nav. */
export default function DocumentationPage() {
  return (
    <>
      <SEO
        title="Documentation"
        description="Learn how to import PowerKit YAML components into Power Apps Studio, work with assets, and follow best practices."
        path="/docs"
      />

      <PageHeader
        eyebrow="Documentation"
        title="Using PowerKit components"
        description="Everything from your first paste to advanced theming — in one page."
      />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
          {/* In-page navigation */}
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                On this page
              </h2>
              <ul className="space-y-1 border-l border-border">
                {[...DOC_SECTIONS, { id: 'faqs', title: 'FAQs' }].map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-14">
            {DOC_SECTIONS.map((section) => (
              <DocSection key={section.id} section={section} />
            ))}

            <section id="faqs" aria-labelledby="faqs-heading" className="scroll-mt-24">
              <h2 id="faqs-heading" className="mb-5 text-2xl font-bold tracking-tight text-text">
                FAQs
              </h2>
              <Accordion items={DOC_FAQS} />
            </section>
          </div>
        </div>
      </Container>
    </>
  );
}
