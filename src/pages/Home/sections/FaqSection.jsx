import Section from '../../../components/common/Section';
import Accordion from '../../../components/common/Accordion';

const FAQ_ITEMS = [
  {
    question: 'What exactly is a PowerKit component?',
    answer:
      'A packaged, reusable piece of Power Apps UI defined in YAML — the same format Power Apps Studio uses when you copy and paste controls. Each component ships with metadata, a preview, documentation and any required assets.',
  },
  {
    question: 'How do I add a component to my app?',
    answer:
      'Open the component, press "Copy YAML", then paste directly into the tree view of Power Apps Studio (Ctrl+V). Studio recreates the full control hierarchy with all properties intact.',
  },
  {
    question: 'Do components work with canvas apps and custom pages?',
    answer:
      'Yes. The YAML format is supported in modern canvas apps and custom pages inside model-driven apps. Some classic controls may require the "classic controls" setting to be enabled.',
  },
  {
    question: 'Are the components free to use?',
    answer:
      'Completely free, including for commercial projects. Attribution is appreciated but never required.',
  },
  {
    question: 'What are the asset bundles for?',
    answer:
      'Some components reference images or icons. The assets.zip contains those files — upload them to your app\'s media library before pasting the YAML so image references resolve.',
  },
];

/** Landing page FAQ backed by the shared Accordion. */
export default function FaqSection() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions"
      subtitle="Everything you need to know before dropping PowerKit components into your apps."
    >
      <div className="mx-auto max-w-3xl">
        <Accordion items={FAQ_ITEMS} />
      </div>
    </Section>
  );
}
