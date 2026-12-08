/**
 * Picture-first blocks for the Architecture pages, written for readers who do not work in
 * engineering: a journey, a morning, a stack, a boundary, a set of gates. Monochrome, like
 * the app: black, white and greys, with icons carrying the meaning.
 */
import type { ComponentType, ReactNode, SVGProps } from 'react';
import { cx } from '@/utils/cx';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

function IconTile({ icon: I, dark = false, size = 'md' }: { icon: Icon; dark?: boolean; size?: 'md' | 'lg' }) {
  return (
    <span className={cx('flex shrink-0 items-center justify-center rounded-2xl', size === 'lg' ? 'size-16' : 'size-11', dark ? 'bg-white text-[#0b0b0b]' : 'bg-[#0b0b0b] text-white')}>
      <I className={size === 'lg' ? 'size-8' : 'size-5'} aria-hidden />
    </span>
  );
}

/* --------------------------------------------------------------- Journey --- */

export interface Station { icon: Icon; place: string; title: string; body: ReactNode; items?: string[] }

/** The label between two stops: a short rule, what travels in a pill, then a down arrow. */
function DownLink({ label }: { label?: ReactNode }) {
  return (
    <div className="flex flex-col items-center py-1" aria-hidden={!label}>
      <span className="h-5 w-px bg-[var(--color-border-primary)]" />
      {label && (
        <span className="rounded-full border border-secondary bg-primary px-3.5 py-1 text-[12.5px] font-medium leading-[1.35] text-tertiary">{label}</span>
      )}
      <span className="h-3 w-px bg-[var(--color-border-primary)]" />
      <span className="text-[22px] leading-none text-primary">↓</span>
    </div>
  );
}

/**
 * Three or four stops, top to bottom, with what travels between them written on the links.
 * Each stop is one wide card: icon, then what it is, then its key facts. The highlighted stop
 * is dark, to mark where the work happens.
 */
export function Journey({ stations, links, highlight }: { stations: Station[]; links: ReactNode[]; highlight?: number }) {
  return (
    <figure className="my-10 flex flex-col items-stretch">
      {stations.map((s, i) => {
        const dark = i === highlight;
        return (
          <div key={s.title} className="contents">
            {i > 0 && <DownLink label={links[i - 1]} />}
            <div className={cx('grid gap-5 rounded-3xl p-6 md:grid-cols-[auto_minmax(0,1.5fr)_minmax(0,1fr)] md:gap-7 md:p-7', dark ? 'bg-[#0b0b0b] text-white' : 'border border-secondary bg-primary')}>
              <IconTile icon={s.icon} dark={dark} size="lg" />
              <div className="flex flex-col gap-2">
                <span className={cx('text-[12px] font-semibold uppercase tracking-[0.12em]', dark ? 'text-[#a3a29c]' : 'text-quaternary')}>{s.place}</span>
                <span className={cx('text-[20px] font-semibold leading-[1.2]', dark ? 'text-white' : 'text-primary')}>{s.title}</span>
                <span className={cx('text-[15px] leading-[1.55]', dark ? 'text-[#d4d3cd]' : 'text-tertiary')}>{s.body}</span>
              </div>
              {s.items && (
                <ul className={cx('m-0 flex list-none flex-col justify-center gap-2 p-0 md:border-l md:pl-7', dark ? 'md:border-white/15' : 'md:border-secondary')}>
                  {s.items.map((t) => (
                    <li key={t} className={cx('flex items-start gap-2 text-[14px] leading-[1.45]', dark ? 'text-[#d4d3cd]' : 'text-secondary')}>
                      <span aria-hidden className={cx('mt-[7px] size-1.5 shrink-0 rounded-full', dark ? 'bg-white' : 'bg-[#0b0b0b]')} />{t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </figure>
  );
}

/* --------------------------------------------------------------- Morning --- */

export interface Beat { icon: Icon; title: string; body: ReactNode; time?: string }

/** A day's routine on one line: numbered beats along a rule, with a time where one is known. */
export function Routine({ beats, caption }: { beats: Beat[]; caption?: ReactNode }) {
  return (
    <figure className="my-8 rounded-3xl bg-secondary p-6 md:p-8">
      <ol className="relative m-0 grid list-none grid-cols-2 gap-6 p-0 md:[grid-template-columns:var(--cols)]" style={{ ['--cols' as string]: `repeat(${beats.length}, minmax(0, 1fr))` }}>
        <span aria-hidden className="absolute top-[22px] right-6 left-6 hidden h-px bg-[var(--color-border-primary)] md:block" />
        {beats.map((b) => (
          <li key={b.title} className="relative flex flex-col gap-2">
            <IconTile icon={b.icon} />
            {b.time && <span className="font-mono text-[12.5px] font-semibold text-primary">{b.time}</span>}
            <span className="text-[15.5px] font-semibold leading-[1.3] text-primary">{b.title}</span>
            <span className="text-[13.5px] leading-[1.5] text-tertiary">{b.body}</span>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-6 text-[13.5px] text-quaternary">{caption}</figcaption>}
    </figure>
  );
}

/* ----------------------------------------------------------------- Stack --- */

export interface Layer { icon: Icon; name: string; plain: string; tools: string[] }

/** The product as layers, top (what you see) to bottom (what runs it), each in plain words first. */
export function Stack({ layers }: { layers: Layer[] }) {
  return (
    <div className="my-8 flex flex-col gap-1.5">
      {layers.map((l, i) => (
        <div key={l.name} className="grid items-center gap-4 rounded-2xl px-5 py-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
          style={{ background: `color-mix(in srgb, #0b0b0b ${100 - i * 8}%, #ffffff)` }}>
          <div className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white"><l.icon className="size-5" aria-hidden /></span>
            <div className="flex flex-col">
              <span className="text-[16.5px] font-semibold text-white">{l.name}</span>
              <span className="text-[13.5px] leading-[1.45] text-white/75">{l.plain}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 md:justify-end">
            {l.tools.map((t) => <span key={t} className="rounded-full bg-white/12 px-2.5 py-1 font-mono text-[12px] text-white">{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- Boundary --- */

export interface Crossing { mark: '→' | '←' | '⇄' | '✕'; title: string; body: ReactNode }

/**
 * Two places, side by side, and what may cross the line between them. The left side is
 * private (dark), the right side public.
 */
export function Boundary({ inside, outside, crossings }: {
  inside: { icon: Icon; title: string; items: { icon: Icon; text: string }[] };
  outside: { icon: Icon; title: string; items: { icon: Icon; text: string }[] };
  crossings: Crossing[];
}) {
  const side = (s: typeof inside, dark: boolean) => (
    <div className={cx('flex flex-col gap-4 rounded-3xl p-6', dark ? 'bg-[#0b0b0b] text-white' : 'border border-secondary bg-primary')}>
      <div className="flex items-center gap-3"><IconTile icon={s.icon} dark={dark} /><span className={cx('text-[19px] font-semibold', dark ? 'text-white' : 'text-primary')}>{s.title}</span></div>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {s.items.map((it) => (
          <li key={it.text} className={cx('flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px]', dark ? 'bg-white/8 text-[#e9e8e3]' : 'bg-secondary text-secondary')}>
            <it.icon className="size-4 shrink-0" aria-hidden />{it.text}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <figure className="my-10 grid items-stretch gap-3 md:grid-cols-[1fr_minmax(220px,0.8fr)_1fr]">
      {side(inside, true)}
      <div className="flex flex-col justify-center gap-2.5 rounded-3xl border border-dashed border-[var(--color-border-primary)] p-5">
        <span className="text-center text-[12px] font-semibold uppercase tracking-[0.12em] text-quaternary">What crosses the line</span>
        {crossings.map((c) => (
          <div key={c.title} className={cx('flex gap-3 rounded-xl p-3', c.mark === '✕' ? 'bg-secondary' : 'bg-primary ring-1 ring-[var(--color-border-secondary)]')}>
            <span aria-hidden className="w-6 shrink-0 text-center font-mono text-[18px] leading-[1.2] text-primary">{c.mark}</span>
            <span className="flex flex-col gap-0.5"><span className="text-[14px] font-semibold text-primary">{c.title}</span><span className="text-[13px] leading-[1.45] text-tertiary">{c.body}</span></span>
          </div>
        ))}
      </div>
      {side(outside, false)}
    </figure>
  );
}

/* ----------------------------------------------------------------- Gates --- */

export interface Gate { icon: Icon; question: string; how: ReactNode }

/** Questions a change must pass, each a card with a check mark: the plain question first, the method second. */
export function Gates({ gates }: { gates: Gate[] }) {
  return (
    <div className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:[grid-template-columns:var(--cols)]" style={{ ['--cols' as string]: `repeat(${gates.length}, minmax(0, 1fr))` }}>
      {gates.map((g, i) => (
        <div key={g.question} className="relative flex flex-col gap-3 rounded-2xl border border-secondary bg-primary p-5">
          <div className="flex items-center justify-between">
            <IconTile icon={g.icon} />
            <span className="font-mono text-[12px] text-quaternary">Gate {i + 1}</span>
          </div>
          <span className="text-[16px] font-semibold leading-[1.3] text-primary">{g.question}</span>
          <span className="text-[13.5px] leading-[1.55] text-tertiary">{g.how}</span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-primary"><span aria-hidden>✓</span> Must pass to merge</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ Path --- */

/** Short labelled steps in one row, joined by arrows: for a path everyone can follow. */
export function Path({ steps }: { steps: { icon: Icon; label: string; note?: string; dark?: boolean }[] }) {
  return (
    <ol className="my-8 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4 md:[grid-template-columns:var(--cols)]" style={{ ['--cols' as string]: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((s, i) => (
        <li key={s.label} className={cx('relative flex flex-col items-start gap-2 rounded-2xl p-4', s.dark ? 'bg-[#0b0b0b] text-white' : 'border border-secondary bg-primary')}>
          <span className="flex w-full items-center justify-between">
            <s.icon className={cx('size-5', s.dark ? 'text-white' : 'text-primary')} aria-hidden />
            <span className={cx('font-mono text-[11px]', s.dark ? 'text-[#a3a29c]' : 'text-quaternary')}>{String(i + 1).padStart(2, '0')}</span>
          </span>
          <span className={cx('text-[14.5px] font-semibold leading-[1.25]', s.dark ? 'text-white' : 'text-primary')}>{s.label}</span>
          {s.note && <span className={cx('text-[12.5px] leading-[1.35]', s.dark ? 'text-[#a3a29c]' : 'text-quaternary')}>{s.note}</span>}
          {i < steps.length - 1 && <span aria-hidden className="absolute top-1/2 -right-[9px] z-10 hidden -translate-y-1/2 rounded-full bg-primary px-0.5 text-[13px] leading-none text-primary md:block">→</span>}
        </li>
      ))}
    </ol>
  );
}

/** One idea in a single sentence, big: the line a reader should leave the page with. */
export function InPlainWords({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 rounded-3xl bg-secondary px-7 py-6">
      <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-quaternary">In plain words</div>
      <div className="mt-2 text-[21px] leading-[1.45] text-primary">{children}</div>
    </div>
  );
}

/* ----------------------------------------------------------------- Cards --- */

/** Icon cards in a grid, no arrows: for things that sit side by side, not in sequence. */
export function IconCards({ cards }: { cards: { icon: Icon; eyebrow?: string; title: string; body: ReactNode; dark?: boolean }[] }) {
  return (
    <div className="my-8 grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))` }}>
      {cards.map((c) => (
        <div key={c.title} className={cx('flex flex-col gap-3 rounded-3xl p-6', c.dark ? 'bg-[#0b0b0b]' : 'border border-secondary bg-primary')}>
          <IconTile icon={c.icon} dark={c.dark} />
          {c.eyebrow && <span className={cx('text-[12px] font-semibold uppercase tracking-[0.12em]', c.dark ? 'text-[#a3a29c]' : 'text-quaternary')}>{c.eyebrow}</span>}
          <span className={cx('text-[18px] font-semibold leading-[1.25]', c.dark ? 'text-white' : 'text-primary')}>{c.title}</span>
          <span className={cx('text-[14.5px] leading-[1.55]', c.dark ? 'text-[#d4d3cd]' : 'text-tertiary')}>{c.body}</span>
        </div>
      ))}
    </div>
  );
}
