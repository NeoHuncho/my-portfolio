import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCpu,
  FiGithub,
  FiMaximize2,
  FiStar,
  FiX,
} from 'react-icons/fi';
import SectionHeading from '@components/SectionHeading';
import SwipeRow from '@components/SwipeRow';
import TechBadge from '@components/TechBadge';
import { sectionIds } from '@config/links';
import { type Callout, type FeaturedProject, projectRow } from '@config/sideProjects';
import { useLanguage } from '@hooks/useLanguage';
import { useMediaQuery } from '@hooks/useMediaQuery';
import { cx } from '@lib/cx';
import GameFrame from './GameFrame';
import { useEarlyLoad } from './useEarlyLoad';

const PomiDemo = dynamic(() => import('./pomi/PomiDemo'), {
  ssr: false,
  loading: () => <div className="h-[568px] w-full animate-pulse rounded-2xl bg-surface-2" />,
});

/**
 * A static build of GameHub, produced by `pnpm build:games`, open on its library: on a desktop
 * and on a phone. Frames opened with the same match number stay on the same screen, and share a
 * Rota match live.
 */
const library = (match: number) => `/games/play.html?match=${match}`;
const screens = {
  desktop: { width: 1100, height: 690 },
  phone: { width: 390, height: 844 },
};

/**
 * Side by side, the phone column is as wide as it takes for both frames to be
 * the same height: the desktop's title bar and the phone's bezel (in GameFrame)
 * are fixed, the screens keep their ratios, and the gap is the grid's.
 */
const DESKTOP_BAR = 27;
const PHONE_BEZEL = 20;
const DEMO_GAP = 24;
const phoneColumn = (() => {
  const desktop = screens.desktop.height / screens.desktop.width;
  const phone = screens.phone.height / screens.phone.width;
  const fixed = DESKTOP_BAR - PHONE_BEZEL + PHONE_BEZEL * phone;
  return `calc(((100% - ${DEMO_GAP}px) * ${desktop.toFixed(5)} + ${fixed.toFixed(3)}px) / ${(desktop + phone).toFixed(5)})`;
})();

/** `split` lays the pitch and the details side by side, when the demo sits below instead. */
function ProjectInfo({ project, split = false }: { project: FeaturedProject; split?: boolean }) {
  const { locale } = useLanguage();
  return (
    <div
      className={cx(
        'min-w-0',
        split
          ? 'grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 lg:grid-cols-2'
          : 'flex h-full flex-col'
      )}
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3">
          {project.id === 'pomi' ? (
            <Image
              src="/assets/side-projects/pomi-logo.webp"
              alt=""
              width={40}
              height={40}
              className="rounded-xl"
            />
          ) : (
            // GameHub's own mark, as its library bar shows it: a serif g on walnut.
            <span
              className="grid size-10 place-items-center rounded-xl bg-[#6b4a2f] font-[Georgia,serif] text-[26px] font-bold leading-none text-[#fff4dd] shadow-[inset_0_-3px_0_#4a3220]"
              aria-hidden
            >
              g
            </span>
          )}
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
        </div>
        <p className="mt-3 text-base text-ink sm:text-lg">{project.tagline[locale]}</p>
        <p className="mt-1.5 text-pretty text-sm text-muted sm:text-base">
          {project.description[locale]}
        </p>
        {split && <SourceLink href={project.github} />}
      </div>

      <div className={cx('flex min-w-0 flex-col', split ? 'lg:self-end' : 'flex-1')}>
        {/* Platforms, then the stack: wrapped from `sm` up, one scrolling line on phones. */}
        <div
          className={cx(
            'no-scrollbar flex items-center gap-1.5 max-sm:-mx-4 max-sm:overflow-x-auto max-sm:px-4 sm:flex-wrap',
            !split && 'mt-4'
          )}
        >
          {project.platforms.map((platform) => (
            <span
              key={platform}
              className="shrink-0 rounded-md bg-surface-3 px-2 py-1 text-[11px] leading-none text-ink"
            >
              {platform}
            </span>
          ))}
          <span aria-hidden className="mx-1 h-4 w-px shrink-0 bg-line-strong sm:hidden" />
          {project.stack.map((tech) => (
            <span key={tech} className="shrink-0 sm:hidden">
              <TechBadge name={tech} />
            </span>
          ))}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-1.5 max-sm:hidden">
          {project.stack.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>

        {!split && <Callouts callouts={project.callouts} />}

        {!split && <SourceLink href={project.github} />}
      </div>

      {split && (
        <div className="lg:col-span-2">
          <Callouts callouts={project.callouts} columns />
        </div>
      )}
    </div>
  );
}

/** How AI fits into the project, in the same accent box as the experience entries. Phones swipe between boxes. */
function Callouts({ callouts, columns = false }: { callouts?: Callout[]; columns?: boolean }) {
  const { strings, locale } = useLanguage();
  if (!callouts?.length) {
    return null;
  }
  return (
    <div className={cx('mt-4', columns && 'sm:mt-1')}>
      <SwipeRow
        label={strings.experience.ai}
        className={cx('sm:grid sm:gap-3', columns && 'sm:grid-cols-2')}
        itemClassName="rounded-xl border border-accent/30 bg-accent-soft p-4"
        itemWidth={callouts.length > 1 ? 'max-sm:w-[85%]' : 'max-sm:w-full'}
      >
        {callouts.map((callout) => (
          <div key={callout.title.en}>
            <p className="flex items-center gap-2 text-sm font-medium text-ink">
              <FiCpu aria-hidden className="shrink-0 text-accent" />
              {callout.title[locale]}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink/80">{callout.body[locale]}</p>
          </div>
        ))}
      </SwipeRow>
    </div>
  );
}

function SourceLink({ href }: { href: string }) {
  const { strings } = useLanguage();
  return (
    <div className="mt-auto pt-5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition hover:bg-white"
      >
        <FiGithub aria-hidden />
        {strings.sideProjects.source}
      </a>
    </div>
  );
}

function Glow({ color }: { color: string }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(80% 60% at 80% 0%, color-mix(in srgb, ${color} 16%, transparent), transparent 70%)`,
      }}
      aria-hidden
    />
  );
}

function PomiBlock({ project }: { project: FeaturedProject }) {
  const { locale } = useLanguage();
  return (
    <article className="relative grid grid-cols-[minmax(0,1fr)] gap-6 overflow-hidden rounded-3xl border border-line bg-surface/50 p-4 sm:gap-8 sm:p-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
      <Glow color={project.accent} />
      <div className="relative self-stretch">
        <ProjectInfo project={project} />
      </div>
      <div className="relative min-w-0">
        <PomiDemo locale={locale} />
      </div>
    </article>
  );
}

function GameHubBlock({ project }: { project: FeaturedProject }) {
  const { strings } = useLanguage();
  const t = strings.sideProjects;
  const { ref, load } = useEarlyLoad();
  // Picked once per visit, on the client; both frames open the same match.
  const [match, setMatch] = useState<number | null>(null);
  useEffect(() => {
    if (load) {
      setMatch((current) => current ?? (crypto.getRandomValues(new Uint32Array(1))[0] || 1));
    }
  }, [load]);
  const src = match === null ? null : library(match);
  // Phones get the phone only: a desktop scaled to their width is too small to play.
  const roomy = useMediaQuery('(min-width: 640px)');
  return (
    <article className="relative overflow-hidden rounded-3xl border border-line bg-surface/50 p-4 sm:p-7">
      <Glow color={project.accent} />
      <div className="relative">
        <ProjectInfo project={project} split />
      </div>
      <div ref={ref} className="relative mt-5 border-t border-line pt-5 sm:mt-6 sm:pt-6">
        <div
          className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-[minmax(0,1fr)_var(--phone-column)]"
          style={{ '--phone-column': phoneColumn } as CSSProperties}
        >
          {roomy && (
            <GameFrame device="desktop" src={src} {...screens.desktop} title={t.desktopFrame} />
          )}
          <div className="mx-auto w-full max-w-[260px] sm:max-w-[220px] lg:max-w-none">
            <GameFrame device="phone" src={src} {...screens.phone} title={t.phoneFrame} />
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * A featured project's full view, over the page: a modal dialog in the top layer, so no
 * section's containment holds it. Escape, the close button or a click round it puts it away.
 */
function ProjectModal({ project, onClose }: { project: FeaturedProject; onClose: () => void }) {
  const { strings } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    // A click on the dialog itself, not the panel, is a click on the backdrop round it.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialog}
      aria-label={project.name}
      data-scroll-lock
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="m-auto max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/75 max-sm:mb-0 sm:w-[min(72rem,calc(100vw_-_3rem))]"
    >
      <div className="animate-fade-up scrollbar-thin relative max-h-[92svh] overflow-y-auto rounded-t-3xl bg-bg shadow-2xl sm:rounded-3xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={strings.sideProjects.close}
          className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-line-strong bg-bg/90 text-muted transition hover:text-ink sm:right-4 sm:top-4"
        >
          <FiX aria-hidden />
        </button>
        {project.id === 'pomi' ? (
          <PomiBlock project={project} />
        ) : (
          <GameHubBlock project={project} />
        )}
      </div>
    </dialog>
  );
}

const cardClass =
  'group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 text-left transition hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2/60';

/** The picture at the top of a card. */
function Cover({
  src,
  accent,
  logo,
  dim,
}: {
  src: string;
  accent?: string;
  logo?: boolean;
  dim?: boolean;
}) {
  return (
    <span
      className="relative block aspect-[16/10] overflow-hidden bg-surface-2"
      style={
        accent
          ? {
              background: `radial-gradient(90% 90% at 50% 100%, color-mix(in srgb, ${accent} 30%, transparent), var(--color-surface-2))`,
            }
          : undefined
      }
    >
      {logo ? (
        <Image
          src={src}
          alt=""
          width={64}
          height={64}
          className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-2xl shadow-xl transition group-hover:scale-105"
        />
      ) : (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 220px, 260px"
          className={cx(
            'object-cover transition duration-500 group-hover:scale-[1.03]',
            dim && 'opacity-60 grayscale'
          )}
        />
      )}
    </span>
  );
}

export default function SideProjectsSection() {
  const { strings, locale } = useLanguage();
  const t = strings.sideProjects;
  const [open, setOpen] = useState<FeaturedProject | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const row = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  // The arrows show only when the row runs past the screen, and fade at either end.
  useEffect(() => {
    const list = row.current;
    if (!list) {
      return undefined;
    }
    const measure = () =>
      setEdges({
        start: list.scrollLeft <= 4,
        end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 4,
      });
    measure();
    list.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      list.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);
  const scrollBy = (direction: 1 | -1) =>
    row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.8, behavior: 'smooth' });
  const scrolls = !(edges.start && edges.end);

  return (
    <section
      id={sectionIds.sideProjects}
      className="section-start content-auto border-t border-line pb-12 pt-12 sm:pb-16 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title}>
          {scrolls && (
            <div className="flex gap-2 max-sm:hidden">
              {([-1, 1] as const).map((direction) => (
                <button
                  key={direction}
                  type="button"
                  onClick={() => scrollBy(direction)}
                  disabled={direction === -1 ? edges.start : edges.end}
                  aria-label={
                    direction === -1 ? strings.experience.previous : strings.experience.next
                  }
                  className="grid size-9 place-items-center rounded-full border border-line-strong text-muted transition hover:border-ink hover:text-ink disabled:opacity-30 disabled:hover:border-line-strong"
                >
                  {direction === -1 ? (
                    <FiChevronLeft aria-hidden />
                  ) : (
                    <FiChevronRight aria-hidden />
                  )}
                </button>
              ))}
            </div>
          )}
        </SectionHeading>

        <ul
          ref={row}
          className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:mt-8 sm:scroll-px-6 sm:px-6"
        >
          {projectRow.map((entry) => {
            const { project } = entry;
            const key = entry.kind === 'featured' ? entry.project.id : entry.project.name;
            return (
              <li
                key={key}
                className="w-[62%] shrink-0 snap-start sm:w-[220px] lg:w-[calc((100%_-_3.75rem)_/_6)]"
              >
                {entry.kind === 'featured' ? (
                  <button
                    type="button"
                    data-project-open={entry.project.id}
                    onClick={() => setOpen(entry.project)}
                    aria-haspopup="dialog"
                    className={cardClass}
                  >
                    <Cover
                      src={entry.project.cover}
                      accent={entry.project.accent}
                      logo={entry.project.id === 'pomi'}
                    />
                    <span className="flex flex-1 flex-col p-3">
                      <span className="flex items-center justify-between gap-2">
                        <h3 className="font-medium">{project.name}</h3>
                        <FiMaximize2
                          aria-hidden
                          className="size-3.5 shrink-0 text-faint transition group-hover:text-accent"
                        />
                      </span>
                      <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">
                        {entry.project.tagline[locale]}
                      </span>
                      <span className="sr-only">{t.open}</span>
                    </span>
                  </button>
                ) : (
                  <a
                    href={entry.project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    <Cover src={entry.project.image} dim={entry.project.archived} />
                    <span className="flex flex-1 flex-col p-3">
                      <span className="flex items-center justify-between gap-2">
                        <h3 className="font-medium leading-snug">{project.name}</h3>
                        <FiArrowUpRight
                          aria-hidden
                          className="size-3.5 shrink-0 text-faint transition group-hover:text-accent"
                        />
                      </span>
                      <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">
                        {entry.project.description[locale]}
                      </span>
                      <span className="mt-auto flex items-center gap-2 pt-2 font-mono text-[10px] text-faint">
                        {entry.project.period}
                        {entry.project.stars && (
                          <span className="inline-flex items-center gap-1 text-[#e3b341]">
                            <FiStar aria-hidden className="size-3 fill-current" />
                            {t.stars(entry.project.stars)}
                          </span>
                        )}
                        {entry.project.archived && <span>· {t.archived}</span>}
                      </span>
                    </span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  );
}
