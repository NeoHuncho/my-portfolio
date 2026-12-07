import { useEffect, useState } from 'react';
import { type IconType } from 'react-icons';
import {
  FiBox,
  FiCheckCircle,
  FiFileText,
  FiFilm,
  FiMic,
  FiScissors,
  FiSearch,
  FiUploadCloud,
} from 'react-icons/fi';
import { SiTiktok, SiYoutube } from 'react-icons/si';
import { useInView } from 'react-intersection-observer';
import SectionHeading from '@components/SectionHeading';
import SwipeRow from '@components/SwipeRow';
import TechBadge from '@components/TechBadge';
import { links, sectionIds } from '@config/links';
import { useLanguage } from '@hooks/useLanguage';
import { usePrefersReducedMotion } from '@hooks/usePrefersReducedMotion';
import { cx } from '@lib/cx';

/** One icon per pipeline step, in the order of `strings.shorts.pipeline`. */
const stepIcons: IconType[] = [
  FiSearch,
  FiFileText,
  FiMic,
  FiBox,
  FiScissors,
  FiFilm,
  FiCheckCircle,
  FiUploadCloud,
];
/** Most central first, as on the CV. */
const stack = ['Python', 'Claude Code', 'Codex', 'Gemini', 'HyperFrames', 'Blender', 'OpenCV'];
const STEP_MS = 1100;

const channels = [
  { name: 'TikTok', href: links.tiktok, Icon: SiTiktok },
  { name: 'YouTube', href: links.youtube, Icon: SiYoutube },
];

/** The eight steps, lit one after the other while the card is on screen: a video going through. */
function Pipeline() {
  const { strings } = useLanguage();
  const t = strings.shorts;
  const reducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({ rootMargin: '0px 0px -10% 0px' });
  const [active, setActive] = useState(0);
  const running = inView && !reducedMotion;

  useEffect(() => {
    if (!running) {
      return undefined;
    }
    const id = window.setInterval(
      () => setActive((current) => (current + 1) % t.pipeline.length),
      STEP_MS
    );
    return () => window.clearInterval(id);
  }, [running, t.pipeline.length]);

  return (
    <div
      ref={ref}
      className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl border border-line bg-surface/50 p-4 sm:p-6"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 60% at 85% 0%, color-mix(in srgb, var(--color-accent) 14%, transparent), transparent 70%)',
        }}
        aria-hidden
      />
      <p className="relative font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        {t.pipelineLabel}
      </p>
      <ol className="relative mt-4 grid grid-cols-4 gap-x-2 gap-y-4 sm:gap-x-3 lg:grid-cols-8 lg:gap-x-0">
        {t.pipeline.map((step, index) => {
          const Icon = stepIcons[index % stepIcons.length];
          const lit = running && index === active;
          const done = running && index < active;
          let tone = 'border-line-strong bg-surface-2 text-muted';
          if (lit) {
            tone = 'scale-110 border-accent bg-accent text-bg shadow-lg shadow-accent/30';
          } else if (done) {
            tone = 'border-accent/50 bg-surface-2 text-accent';
          }
          return (
            <li key={step} className="relative flex flex-col items-center gap-2 text-center">
              {/* The wire to the next step, on the one-row layout. */}
              {index < t.pipeline.length - 1 && (
                <span
                  aria-hidden
                  className={cx(
                    'absolute left-1/2 top-5 hidden h-px w-full transition-colors duration-500 lg:block',
                    done ? 'bg-accent/60' : 'bg-line-strong'
                  )}
                />
              )}
              <span
                className={cx(
                  'relative grid size-10 place-items-center rounded-xl border transition duration-500',
                  tone
                )}
              >
                <Icon aria-hidden className="size-4" />
              </span>
              <span
                className={cx(
                  'text-[12px] leading-tight transition-colors duration-500',
                  lit ? 'text-ink' : 'text-muted'
                )}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function ShortsStudioSection() {
  const { strings } = useLanguage();
  const t = strings.shorts;
  const [lead, ...rest] = t.stats;

  return (
    <section
      id={sectionIds.shorts}
      className="section-start content-auto border-t border-line pb-12 pt-12 sm:pb-16 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.summary}>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <span className="text-sm text-muted">{t.watch}</span>
            {channels.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition hover:border-ink"
              >
                <Icon aria-hidden className="size-3.5" />
                {name}
              </a>
            ))}
          </div>
        </SectionHeading>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:mt-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-4">
          <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-3 lg:grid-cols-1 lg:gap-4">
            <div className="rounded-2xl border border-accent/30 bg-accent-soft p-4 sm:p-5">
              <p className="text-4xl font-semibold tracking-tight text-accent sm:text-6xl">
                {lead.value}
              </p>
              <p className="mt-1 text-sm text-ink/80 sm:text-base">{lead.label}</p>
            </div>
            {rest.map((stat) => (
              <div
                key={stat.value}
                className="rounded-2xl border border-line bg-surface/50 p-4 sm:p-5"
              >
                <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
          <Pipeline />
        </div>

        <SwipeRow
          label={t.title}
          className="mt-3 sm:grid sm:grid-cols-2 sm:gap-3 lg:mt-4 lg:grid-cols-4 lg:gap-4"
          itemWidth="max-sm:w-[80%]"
          itemClassName="rounded-2xl border border-line bg-surface/40 p-4"
        >
          {t.built.map((item) => (
            <div key={item.title}>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{item.body}</p>
            </div>
          ))}
        </SwipeRow>

        <ul
          className="no-scrollbar mt-4 flex gap-1.5 max-sm:-mx-4 max-sm:overflow-x-auto max-sm:px-4 sm:flex-wrap"
          aria-label="Stack"
        >
          {stack.map((tech) => (
            <li key={tech} className="shrink-0">
              <TechBadge name={tech} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
