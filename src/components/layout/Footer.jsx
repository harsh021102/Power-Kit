import { Link } from 'react-router-dom';
import { Github } from 'lucide-react';
import Container from '../common/Container';
import Logo from './Logo';
import { FOOTER_COLUMNS } from '../../constants/navigation';
import { APP_NAME, APP_TAGLINE, GITHUB_URL } from '../../constants/config';

/** Global footer with brand blurb and link columns. */
export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">{APP_TAGLINE}.</p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${APP_NAME} on GitHub`}
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-text">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {APP_NAME}. Not affiliated with Microsoft. Power Apps is a
          trademark of Microsoft Corporation.
        </div>
      </Container>
    </footer>
  );
}
