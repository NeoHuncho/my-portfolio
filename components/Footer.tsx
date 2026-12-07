import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { links } from '@config/links';
import { useLanguage } from '@hooks/useLanguage';

const outline =
  'inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition hover:border-ink';

/** One band: the invitation and the ways to reach me side by side, the small print under them. */
export default function Footer() {
  const { strings, locale } = useLanguage();

  return (
    <footer className="border-t border-line bg-surface/40 max-sm:border-line-strong">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
              {strings.footer.title}
            </h2>
            <p className="mt-1 text-sm text-muted">{strings.footer.body}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={links.email}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition hover:brightness-110"
            >
              <FiMail aria-hidden />
              {strings.footer.email}
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={outline}>
              <FiLinkedin aria-hidden />
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={outline}>
              <FiGithub aria-hidden />
              GitHub
            </a>
            <a
              href={links.cv[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className={outline}
            >
              {strings.nav.cv}
              <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-1 border-t border-line pt-4 font-mono text-[11px] text-faint sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} William Guinaudie</span>
          <span>{strings.footer.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
