/**
 * Documentation page content, kept as data so the page component stays
 * purely presentational (and content edits never touch JSX).
 */
export const DOC_SECTIONS = [
  {
    id: 'introduction',
    title: 'Introduction',
    paragraphs: [
      'PowerKit is a free library of reusable Microsoft Power Apps components distributed as YAML — the same format Power Apps Studio produces when you copy controls. Every component includes a live preview, documented source code, and any assets it needs.',
      'Because components are plain YAML, there is nothing to install and no dependency to manage: you copy, you paste, you ship.',
    ],
  },
  {
    id: 'installation',
    title: 'Installation',
    paragraphs: [
      'There is no package manager step. To use a component: open its page, press "Copy YAML", then paste into your canvas app.',
    ],
    steps: [
      'Open your canvas app in Power Apps Studio.',
      'Select the screen (or container) where the component should live in the tree view.',
      'Paste with Ctrl+V. Studio recreates every control, property and formula.',
      'Rename or re-theme controls as needed — everything is fully editable after pasting.',
    ],
  },
  {
    id: 'importing-yaml',
    title: 'Importing YAML',
    paragraphs: [
      'Power Apps Studio supports pasting YAML directly into the app tree. The YAML in PowerKit follows the modern control schema (Control: <name>@<version>), so control versions resolve automatically.',
    ],
    code: `- lblGreeting:
    Control: Label@2.5.1
    Properties:
      Text: ="Hello from PowerKit"
      Color: =RGBA(3, 4, 94, 1)
      Size: =18`,
    paragraphsAfter: [
      'If a paste fails, check that you are pasting onto a screen (not into a formula bar) and that your Studio version supports pasting YAML — all versions since late 2023 do.',
    ],
  },
  {
    id: 'assets',
    title: 'Working with assets',
    paragraphs: [
      'Some components reference images or icons. These ship as an assets.zip on the component\'s Assets tab. Upload the extracted files through Media > Add media in Studio before pasting the YAML; image controls reference media by name, so names must match exactly.',
    ],
  },
  {
    id: 'requirements',
    title: 'Requirements',
    list: [
      'A Microsoft Power Apps license (any plan, including Developer Plan).',
      'Power Apps Studio — the modern web studio is recommended.',
      'Canvas apps or custom pages. Model-driven forms are not supported.',
      'Some components require modern controls to be enabled (Settings > Updates > Modern controls and themes).',
    ],
  },
  {
    id: 'best-practices',
    title: 'Best practices',
    list: [
      'Paste components into an empty container first, verify behavior, then integrate.',
      'Keep the control names from PowerKit — docs and examples reference them.',
      'Centralize colors into app variables (e.g. gblColorPrimary) after pasting, so re-theming stays one change.',
      'Re-check component pages after updates: the version badge and changelog note breaking changes.',
      'Favorite the components you use often — favorites are saved on your device.',
    ],
  },
];

export const DOC_FAQS = [
  {
    question: 'Can I modify components after pasting?',
    answer:
      'Yes — pasted controls are fully native. Rename, restyle and rewire them like anything you built by hand.',
  },
  {
    question: 'Do components update automatically in my app?',
    answer:
      'No. Pasted YAML is a copy. When a component gets a new version, review the changes on its page and re-paste if you want the update.',
  },
  {
    question: 'Why does my paste create empty controls?',
    answer:
      'Usually the YAML was modified in transit (smart quotes, lost indentation). Copy again with the Copy button rather than selecting text manually.',
  },
  {
    question: 'Can I contribute my own components?',
    answer:
      'Contributions are planned — see the About page roadmap. The content pipeline is folder-based, so adding a component is metadata + YAML + preview.',
  },
];
