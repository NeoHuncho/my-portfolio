import {
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import Image, { getImageProps } from 'next/image';
import { TbRotate360 } from 'react-icons/tb';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@hooks/useLanguage';
import { useMediaQuery } from '@hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@hooks/usePrefersReducedMotion';
import { cx } from '@lib/cx';
import trioStill from '@public/assets/showcase/stage-trio.webp';
import { SHIFTS, stillOf, type TrioTurn } from './exhibitIds';
import { probeGraphics } from '../quality';
import TrioIcon from '../TrioIcon';

const loadShowcase = () => import('./Showcase');
const StageShow = dynamic(() => loadShowcase().then((module) => module.StageShow), {
  ssr: false,
});

/** How long each piece stays in front before the turntable moves on, until it is touched. */
const STEP_MS = 7000;
/** A drag of a pixel turns the turntable this far, in radians: a third of a turn is about 230px. */
const TURN_PER_PX = 0.009;
/** Taps this close to either side bring the piece on that side to the front. */
const SIDE_TAP = 0.28;
/** A swipe's speed as it lets go is the finger's over about this many milliseconds before. */
const FLICK_WINDOW_MS = 100;
/**
 * Behind the turntable, a glow for the time of day: warm for my day shift,
 * my agents' violet, deep blue for their night.
 */
/** The turntable's still at every width, for its preload. */
const {
  props: { srcSet: trioSrcSet },
} = getImageProps({ src: trioStill, alt: '', fill: true, sizes: '100vw' });

const TINTS = [
  'radial-gradient(55% 65% at 50% 62%, rgb(255 168 76 / 0.16), transparent 72%)',
  'radial-gradient(55% 65% at 50% 62%, rgb(150 112 255 / 0.18), transparent 72%)',
  'radial-gradient(55% 65% at 50% 62%, rgb(72 112 255 / 0.2), transparent 72%)',
];

/** Starts fetching the 3D right away, but mounts it once the browser is idle. */
function useIdleMount(enabled: boolean): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled) {
      return undefined;
    }
    loadShowcase().catch(() => undefined);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(id);
  }, [enabled]);
  return ready;
}

/**
 * The hero on phones, straight after the intro, made of the desk's objects.
 * How I work stands on one turntable, my day shift, my agents and their
 * night shift together, with a step under it for each, from day to night:
 * swipe to turn it, or tap a piece on either side to bring it round. Then the buttons
 * (`children`).
 * Still renders stand in until the 3D is ready, and for good where there is
 * no WebGL or motion is reduced.
 */
export default function PhoneHero({ children }: { children?: ReactNode }) {
  const { strings } = useLanguage();
  const { trio } = strings.hero;
  const reducedMotion = usePrefersReducedMotion();
  const phoneSized = useMediaQuery('(max-width: 639px)');
  const { ref: viewRef, inView } = useInView({ rootMargin: '80px' });
  // Each canvas draws only while its own part is in view.
  // Starting a little before they scroll in, so they are already moving when they do.
  const { ref: stageViewRef, inView: stageInView } = useInView({ rootMargin: '160px 0px' });

  const [step, setStep] = useState(0);
  // The turntable moves on by itself until it is picked, dragged or tapped.
  const [auto, setAuto] = useState(true);
  const [turned, setTurned] = useState(false);
  // Not known until the page runs: the 3D's still shows until then, as it nearly always will.
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [stageReady, setStageReady] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    setWebgl(probeGraphics().webgl);
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const live = phoneSized && webgl === true && !reducedMotion;
  // Each canvas starts over when the 3D comes back (motion allowed again, say): so do its
  // readiness, and any swipe that was under way when it went.
  const [wasLive, setWasLive] = useState(live);
  if (live !== wasLive) {
    setWasLive(live);
    if (!live) {
      setStageReady(false);
    }
  }
  // No 3D for good: the still of the piece the caption is about, instead of all three.
  const flat = webgl === false || reducedMotion;
  const mount = useIdleMount(live);
  const onStageReady = useCallback(() => setStageReady(true), []);

  const turn = useRef<TrioTurn>({ drag: 0, held: false, flick: 0 });
  const drag = useRef<{
    x: number;
    y: number;
    id: number;
    moved: boolean;
    /** Where the finger has been lately, and when: how fast it goes as it lets go. */
    trail: Array<{ x: number; t: number }>;
  } | null>(null);

  const touched = () => {
    setAuto(false);
    setTurned(true);
  };
  const pickStep = (next: number) => {
    setAuto(false);
    setStep((next + SHIFTS.length) % SHIFTS.length);
  };
  const onStep = useCallback((next: number) => setStep(next), []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      moved: false,
      trail: [{ x: event.clientX, t: event.timeStamp }],
    };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const { current } = drag;
    if (current?.id !== event.pointerId) {
      return;
    }
    const moveX = event.clientX - current.x;
    if (!current.moved) {
      // Up and down scrolls the page; only a sideways move takes hold of the turntable.
      const moveY = event.clientY - current.y;
      if (Math.abs(moveY) > 10 && Math.abs(moveY) > Math.abs(moveX)) {
        drag.current = null;
        return;
      }
      if (Math.abs(moveX) < 6) {
        return;
      }
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      turn.current.held = true;
      // Any flick from the swipe before, not yet taken up, belongs to that one: this starts afresh.
      turn.current.flick = 0;
      touched();
    }
    turn.current.drag += moveX * TURN_PER_PX;
    current.x = event.clientX;
    current.trail.push({ x: event.clientX, t: event.timeStamp });
    if (current.trail.length > 12) {
      current.trail.shift();
    }
  };
  useEffect(() => {
    if (!live) {
      drag.current = null;
      turn.current.held = false;
      turn.current.drag = 0;
      turn.current.flick = 0;
    }
  }, [live]);
  // A cancelled touch (the page took it for a scroll) only lets go, with no flick: it is never a tap.
  const onPointerCancel = () => {
    drag.current = null;
    turn.current.held = false;
  };
  // Capture lost without a pointer up (the canvas went, say): let go all the same. Only the
  // stage's own: a touch starts captured by whatever is under the finger, and that capture,
  // handed over to the stage as the swipe takes hold, is lost there and bubbles up here too.
  const onLostPointerCapture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onPointerCancel();
    }
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const { current } = drag;
    drag.current = null;
    if (current?.moved) {
      // Measured over the last few moves, not the last one alone, which can be a twitch; a finger
      // that stopped before it let go has nothing left in the window, and no flick.
      const recent = [...current.trail, { x: event.clientX, t: event.timeStamp }].filter(
        (point) => event.timeStamp - point.t <= FLICK_WINDOW_MS
      );
      const first = recent[0];
      const took = event.timeStamp - first.t;
      turn.current.flick =
        recent.length > 1
          ? ((event.clientX - first.x) / Math.max(took, 16)) * 1000 * TURN_PER_PX
          : 0;
    }
    turn.current.held = false;
    if (!current || current.moved) {
      return;
    }
    // A tap on either side brings the piece there to the front.
    const box = event.currentTarget.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width;
    if (across < SIDE_TAP) {
      touched();
      pickStep(step - 1);
    } else if (across > 1 - SIDE_TAP) {
      touched();
      pickStep(step + 1);
    }
  };

  const shown = live && stageReady;
  const active = inView && pageVisible;
  const stageActive = stageInView && pageVisible;
  const id = SHIFTS[step];

  return (
    <div ref={viewRef} className="sm:hidden">
      {/* The turntable's still, early and first, but only where it shows. */}
      <Head>
        <link
          key="phone-stage-still"
          rel="preload"
          as="image"
          media="(max-width: 639px)"
          imageSrcSet={trioSrcSet}
          imageSizes="100vw"
          fetchPriority="high"
        />
      </Head>
      <div
        ref={stageViewRef}
        role="img"
        aria-label={`${trio.label}: ${SHIFTS.map((shift) => trio.steps[shift]).join(', ')}. ${trio.turnHint}`}
        onPointerDown={live ? onPointerDown : undefined}
        onPointerMove={live ? onPointerMove : undefined}
        onPointerUp={live ? onPointerUp : undefined}
        onPointerCancel={live ? onPointerCancel : undefined}
        onLostPointerCapture={live ? onLostPointerCapture : undefined}
        className="relative -mx-4 mt-1 h-[min(64vw,256px)] touch-pan-y select-none"
      >
        {TINTS.map((tint, i) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            aria-hidden
            style={{ backgroundImage: tint }}
            className={cx(
              'absolute inset-0 transition-opacity duration-700',
              i === step ? 'opacity-100' : 'opacity-0'
            )}
          />
        ))}
        {/*
          All three, as the 3D frames them, from the first paint, blurred until the picture is in;
          the 3D fades in over it once drawn. Without 3D, the piece the caption is about.
        */}
        {flat ? (
          <Image
            key={id}
            src={stillOf(id, 'stage')}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <Image
            src={trioStill}
            alt=""
            fill
            // Preloaded on phones only (below): wider screens, where it is hidden, never fetch it.
            sizes="100vw"
            placeholder="blur"
            className={cx(
              'object-cover transition-opacity duration-300',
              // Gone only once the 3D has faded in over it, so nothing shows through.
              shown && 'opacity-0 delay-500'
            )}
          />
        )}
        {live && mount && (
          <StageShow
            step={step}
            onStep={onStep}
            turn={turn}
            active={stageActive}
            onReady={onStageReady}
          />
        )}
        {live && (
          <span
            aria-hidden
            className={cx(
              'absolute bottom-2 right-4 grid size-8 place-items-center rounded-full border border-line-strong bg-bg/50 text-muted transition-opacity duration-500',
              turned || !shown ? 'opacity-0' : 'opacity-100'
            )}
          >
            <TbRotate360 className="size-4 motion-safe:animate-wobble" />
          </span>
        )}
      </div>

      {/* From day to night: a step for each piece, joined by a line. */}
      <div role="tablist" aria-label={trio.label} className="relative mt-2 grid grid-cols-3">
        <span
          aria-hidden
          className="absolute inset-x-[16.67%] top-4 h-px bg-gradient-to-r from-accent/50 via-[#9670ff]/50 to-[#4870ff]/50"
        />
        {SHIFTS.map((shift, i) => {
          const selected = step === i;
          return (
            <button
              key={shift}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="trio-caption"
              onClick={() => pickStep(i)}
              className="relative flex flex-col items-center gap-1.5 px-1 transition active:scale-95"
            >
              <span
                className={cx(
                  'grid size-8 place-items-center rounded-full border bg-bg transition-colors duration-300',
                  selected ? 'border-accent text-accent' : 'border-line-strong text-muted'
                )}
              >
                <TrioIcon id={shift} />
              </span>
              <span
                className={cx(
                  'text-balance text-center text-[12px] font-medium leading-tight transition-colors duration-300',
                  selected ? 'text-ink' : 'text-muted'
                )}
              >
                {trio.steps[shift]}
              </span>
              {/* How long until the next piece comes round; always there, so it never shifts the row. */}
              <span aria-hidden className="h-0.5 w-10 overflow-hidden rounded-full">
                {selected && auto && !reducedMotion && (
                  <span
                    key={shift}
                    onAnimationEnd={() => setStep((current) => (current + 1) % SHIFTS.length)}
                    style={{
                      animationDuration: `${STEP_MS}ms`,
                      animationPlayState: active ? 'running' : 'paused',
                    }}
                    className="block h-full origin-left animate-shift bg-accent"
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Every story sits in the same cell, so changing it never moves what is below. */}
      <div id="trio-caption" role="tabpanel" aria-live="polite" className="mt-4 grid">
        {SHIFTS.map((shift) => (
          <div
            key={shift}
            aria-hidden={shift !== id}
            className={cx(
              '[grid-area:1/1] transition-opacity duration-300',
              shift === id ? 'opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <h2 className="text-lg font-semibold tracking-tight">{trio.headline[shift]}</h2>
            <p className="mt-1 text-[15px] leading-snug text-muted">{trio.caption[shift]}</p>
          </div>
        ))}
      </div>

      {children}
    </div>
  );
}
