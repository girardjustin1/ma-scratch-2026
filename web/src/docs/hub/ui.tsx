/**
 * Building blocks for the hub pages (Start here, Case study, Architecture). Each MDX page is
 * words arranged with these blocks, so pages hold no layout of their own.
 *
 * The hub follows the app's own rule: black, white and greys only. The one place color
 * appears is inside the pictures of the map.
 */
import type { ReactNode } from 'react';
import { cx } from '@/utils/cx';

/** A link to another page or story in this Storybook. Opens in the same tab. */
export const sb = (id: string) => `./?path=/${id.endsWith('--docs') ? 'docs' : 'story'}/${id}`;
const inside = (href: string) => href.startsWith('./?path=') || href.startsWith('#');
const linkProps = (href: string) => (inside(href) ? { href, target: '_top' } : { href, target: '_blank', rel: 'noreferrer' });

/* -------------------------------------------------------------------- Page --- */

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="sb-unstyled mx-auto max-w-[1040px] pb-16 font-body text-[16px] leading-[1.6] text-tertiary antialiased [&_b]:font-semibold [&_b]:text-primary [&_code]:rounded [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.86em] [&_code]:text-primary [&_p]:m-0">
      {children}
    </div>
  );
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <div className={cx('text-[12px] font-semibold uppercase tracking-[0.12em]', onDark ? 'text-[#a3a29c]' : 'text-quaternary')}>{children}</div>;
}

export function Chip({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <span className={cx('inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium ring-1 ring-inset', onDark ? 'text-white ring-white/25' : 'text-secondary ring-[var(--color-border-secondary)]')}>
      {children}
    </span>
  );
}

export function Cta({ href, children, kind = 'link' }: { href: string; children: ReactNode; kind?: 'link' | 'primary' | 'onDark' }) {
  const look = {
    link: 'font-semibold text-primary underline decoration-[var(--color-border-primary)] underline-offset-4 hover:decoration-current',
    primary: 'inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-[15px] font-semibold text-[#0b0b0b] hover:bg-[#e9e8e3]',
    onDark: 'inline-flex items-center rounded-lg px-4 py-2.5 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/30 hover:bg-white/10',
  }[kind];
  return (
    <a {...linkProps(href)} className={cx('no-underline', look)}>
      {children}
      {kind !== 'link' && <span aria-hidden className="ml-2">{inside(href) ? '→' : '↗'}</span>}
    </a>
  );
}

export function CtaRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-3">{children}</div>;
}

/* -------------------------------------------------------------- Headings --- */

/** The Overview's opening: a dark tile with the pitch on the left and a laptop on the right. */
export function Hero({ eyebrow, title, lead, chips, picture, pictureAlt, actions, caption }: {
  eyebrow: string; title: string; lead: ReactNode; chips?: string[]; picture: string; pictureAlt: string; actions?: ReactNode; caption?: ReactNode;
}) {
  return (
    <section className="mt-6 overflow-hidden rounded-3xl bg-[#0b0b0b] text-white">
      <div className="grid items-center gap-6 px-8 pt-10 md:grid-cols-[1fr_1.15fr] md:px-12 md:pt-12">
        <div className="flex flex-col gap-5 pb-8 md:pb-12">
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h1 className="m-0 text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] text-white md:text-[52px]">{title}</h1>
          <div className="text-[17px] leading-[1.6] text-[#d4d3cd] [&_b]:text-white">{lead}</div>
          {chips && <div className="flex flex-wrap gap-2">{chips.map((c) => <Chip key={c} onDark>{c}</Chip>)}</div>}
          {actions}
        </div>
        <img src={picture} alt={pictureAlt} className="block w-full self-end drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] md:-mr-6 md:w-[108%]" />
      </div>
      {caption && <div className="border-t border-white/10 px-8 py-4 text-[14px] text-[#a3a29c] md:px-12">{caption}</div>}
    </section>
  );
}

/** Every other page opens with this. */
export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <header className="mt-6 mb-10 flex flex-col gap-3 border-b border-secondary pb-8">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="m-0 text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary">{title}</h1>
      {lead && <p className="max-w-[760px] text-[18px] leading-[1.6] text-tertiary">{lead}</p>}
    </header>
  );
}

export function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <div className="mt-14 mb-4 flex flex-col gap-2">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="m-0 text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-primary">{children}</h2>
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="flex max-w-[760px] flex-col gap-4 text-[16.5px]">{children}</div>;
}

/** A large pull line, for the one sentence a page is about. */
export function Lead({ children }: { children: ReactNode }) {
  return <div className="my-10 max-w-[820px] border-l-[3px] border-[#0b0b0b] pl-6 text-[22px] leading-[1.45] text-secondary dark:border-white">{children}</div>;
}

/* ----------------------------------------------------------------- Numbers --- */

export interface Stat { value: ReactNode; label: string; note?: ReactNode }

export function StatRow({ stats, caption }: { stats: Stat[]; caption?: ReactNode }) {
  return (
    <figure className="my-8">
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))` }}>
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-[#0b0b0b] px-5 py-5 text-white">
            <div className="font-mono text-[40px] font-semibold leading-none tracking-[-0.02em]">{s.value}</div>
            <div className="mt-3 text-[15px] font-semibold">{s.label}</div>
            {s.note && <div className="mt-1 text-[13.5px] leading-[1.45] text-[#a3a29c]">{s.note}</div>}
          </div>
        ))}
      </div>
      {caption && <figcaption className="mt-2.5 text-[13.5px] text-quaternary">{caption}</figcaption>}
    </figure>
  );
}

/* ---------------------------------------------------------------- Pictures --- */

export interface Shot { src: string; alt: string; label?: ReactNode; note?: ReactNode; href?: string }

/**
 * MacBook Pro renders of the app (see desktop/README.md), standing on one dark tile, each
 * with a label underneath. Two or three to a row; one alone runs the full width.
 */
export function LaptopRow({ shots, caption }: { shots: Shot[]; caption?: ReactNode }) {
  return (
    <figure className="my-8">
      <div className="rounded-3xl bg-[radial-gradient(120%_90%_at_50%_0%,#2a2a28_0%,#0b0b0b_65%)] px-6 pt-8 pb-6 md:px-10 md:pt-10">
        <div className="grid items-start gap-6 md:gap-8" style={{ gridTemplateColumns: `repeat(${shots.length}, minmax(0, 1fr))` }}>
          {shots.map((s) => {
            const body = (
              <>
                <img src={s.src} alt={s.alt} loading="lazy" className="block h-auto w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]" />
                {s.label && <div className="mt-3 text-[14.5px] font-semibold text-white">{s.label}</div>}
                {s.note && <div className="mt-0.5 text-[13px] leading-[1.45] text-[#a3a29c]">{s.note}</div>}
              </>
            );
            return s.href ? (
              <a key={s.src} {...linkProps(s.href)} className="block no-underline transition-transform duration-150 hover:-translate-y-1">{body}</a>
            ) : (
              <div key={s.src}>{body}</div>
            );
          })}
        </div>
      </div>
      {caption && <figcaption className="mt-2.5 text-[13.5px] text-quaternary">{caption}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ Lists --- */

export interface Def { term: ReactNode; meta?: ReactNode; detail: ReactNode; href?: string; linkText?: string }

/** Term on the left, explanation on the right, in one bordered list. */
export function DefList({ items }: { items: Def[] }) {
  return (
    <dl className="my-6 overflow-hidden rounded-2xl border border-secondary bg-primary">
      {items.map((d, i) => (
        <div key={i} className={cx('grid gap-x-8 gap-y-1 px-6 py-4 md:grid-cols-[220px_1fr]', i > 0 && 'border-t border-secondary')}>
          <dt className="m-0 flex flex-col gap-1">
            <span className="text-[15.5px] font-semibold text-primary">{d.term}</span>
            {d.meta && <span className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-quaternary">{d.meta}</span>}
          </dt>
          <dd className="m-0 text-[15.5px] leading-[1.6]">
            {d.detail}
            {d.href && <> <Cta href={d.href}>{d.linkText ?? 'See it'}</Cta></>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export interface Step { label: string; title: string; body: ReactNode; href?: string; linkText?: string }

/** Numbered cards, in reading order. */
export function StepStrip({ steps }: { steps: Step[] }) {
  return (
    <div className="my-6 grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(240px, 1fr))` }}>
      {steps.map((s, i) => (
        <div key={s.title} className="flex flex-col gap-3 rounded-2xl border border-secondary bg-primary p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-[#0b0b0b] font-mono text-[13px] font-semibold text-white dark:bg-white dark:text-[#0b0b0b]">{i + 1}</span>
            <Eyebrow>{s.label}</Eyebrow>
          </div>
          <div className="text-[18px] font-semibold leading-[1.3] text-primary">{s.title}</div>
          <div className="text-[15px] leading-[1.6]">{s.body}</div>
          {s.href && <div className="mt-auto pt-1"><Cta href={s.href}>{s.linkText ?? 'Read more'}</Cta></div>}
        </div>
      ))}
    </div>
  );
}

export interface Card { eyebrow: string; title: string; body: ReactNode; href: string; linkText: string; meta?: string }

export function ExploreCards({ cards }: { cards: Card[] }) {
  return (
    <div className="my-6 grid gap-3 md:grid-cols-3">
      {cards.map((c) => (
        <a key={c.title} {...linkProps(c.href)} className="group flex flex-col gap-2 rounded-2xl border border-secondary bg-primary p-6 no-underline transition-colors hover:border-primary">
          <div className="flex items-center justify-between"><Eyebrow>{c.eyebrow}</Eyebrow>{c.meta && <span className="text-[12.5px] text-quaternary">{c.meta}</span>}</div>
          <div className="text-[17px] font-semibold leading-[1.3] text-primary">{c.title}</div>
          <div className="text-[14.5px] leading-[1.55] text-tertiary">{c.body}</div>
          <div className="mt-auto pt-2 text-[14.5px] font-semibold text-primary">{c.linkText} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span></div>
        </a>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- Processes --- */

export interface PipeStep { name: string; what: ReactNode; where?: string }

/** A left-to-right flow of steps, for how data moves. */
export function Pipeline({ steps, caption }: { steps: PipeStep[]; caption?: ReactNode }) {
  return (
    <figure className="my-8">
      <ol className="m-0 grid list-none gap-2 p-0" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(170px, 1fr))` }}>
        {steps.map((s, i) => (
          <li key={s.name} className="relative flex flex-col gap-2 rounded-2xl border border-secondary bg-primary p-5">
            <span className="font-mono text-[12px] text-quaternary">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-[16px] font-semibold text-primary">{s.name}</span>
            <span className="text-[14px] leading-[1.55]">{s.what}</span>
            {s.where && <code className="mt-auto self-start">{s.where}</code>}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-2.5 text-[13.5px] text-quaternary">{caption}</figcaption>}
    </figure>
  );
}

export interface Event { date: string; title: string; body: ReactNode; tag?: string }

/** Dated events, newest last. */
export function Timeline({ events }: { events: Event[] }) {
  return (
    <ol className="my-6 list-none border-l border-secondary p-0 pl-0">
      {events.map((e) => (
        <li key={e.date + e.title} className="relative grid gap-x-6 gap-y-1 py-3.5 pl-7 md:grid-cols-[120px_1fr]">
          <span className="absolute top-[22px] left-[-5px] size-[9px] rounded-full bg-[#0b0b0b] ring-4 ring-[var(--color-bg-primary)] dark:bg-white" />
          <span className="font-mono text-[13px] leading-[1.9] text-quaternary">{e.date}</span>
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 text-[16px] font-semibold text-primary">{e.title}{e.tag && <Chip>{e.tag}</Chip>}</div>
            <div className="text-[15px] leading-[1.6]">{e.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * One design or product decision: what was decided, the reason, and what it changed.
 * `draft` marks a reason the repository does not record, written for the owner to confirm.
 */
export function Decision({ date, title, decided, why, changed, draft = false }: {
  date: string; title: string; decided: ReactNode; why: ReactNode; changed?: ReactNode; draft?: boolean;
}) {
  return (
    <article className="my-4 rounded-2xl border border-secondary bg-primary p-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[13px] text-quaternary">{date}</span>
        {draft && <Chip>Draft · to confirm</Chip>}
      </div>
      <h3 className="m-0 mt-2 text-[19px] font-semibold leading-[1.3] text-primary">{title}</h3>
      <dl className="m-0 mt-4 grid gap-x-6 gap-y-3 md:grid-cols-[110px_1fr]">
        <dt className="m-0 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-quaternary">Decided</dt>
        <dd className="m-0 text-[15.5px] leading-[1.6]">{decided}</dd>
        <dt className="m-0 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-quaternary">Why</dt>
        <dd className="m-0 text-[15.5px] leading-[1.6]">{why}</dd>
        {changed && <>
          <dt className="m-0 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-quaternary">Changed</dt>
          <dd className="m-0 text-[15.5px] leading-[1.6]">{changed}</dd>
        </>}
      </dl>
    </article>
  );
}

/** Two columns: what the product does, and what it refuses to do. */
export function DoDont({ doTitle = 'Does', dontTitle = 'Never', dos, donts }: { doTitle?: string; dontTitle?: string; dos: ReactNode[]; donts: ReactNode[] }) {
  const col = (title: string, items: ReactNode[], mark: string) => (
    <div className="rounded-2xl border border-secondary bg-primary p-6">
      <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-quaternary">{title}</div>
      <ul className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
        {items.map((t, i) => <li key={i} className="flex gap-3 text-[15.5px] leading-[1.55]"><span aria-hidden className="font-mono text-primary">{mark}</span><span>{t}</span></li>)}
      </ul>
    </div>
  );
  return <div className="my-6 grid gap-3 md:grid-cols-2">{col(doTitle, dos, '✓')}{col(dontTitle, donts, '✕')}</div>;
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="my-10 rounded-2xl bg-secondary px-6 py-5">
      <div className="text-[15px] font-semibold text-primary">{title}</div>
      <div className="mt-1.5 text-[15px] leading-[1.6]">{children}</div>
    </aside>
  );
}

/** The link to the next page, at the foot of a page. */
export function NextUp({ href, title, body }: { href: string; title: string; body?: ReactNode }) {
  return (
    <a {...linkProps(href)} className="group mt-14 flex items-center justify-between gap-6 rounded-2xl border border-secondary bg-primary px-6 py-5 no-underline hover:border-primary">
      <div className="flex flex-col gap-1">
        <Eyebrow>Next</Eyebrow>
        <div className="text-[18px] font-semibold text-primary">{title}</div>
        {body && <div className="text-[14.5px] text-tertiary">{body}</div>}
      </div>
      <span aria-hidden className="text-[22px] text-primary transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}

/* ---------------------------------------------------------------- Feature --- */

/**
 * The live app, featured: a laptop on one side, why to open it and what to try on the other,
 * and one button out to the public demo on GitHub Pages.
 */
export function Feature({ eyebrow, title, body, tries, href, cta, picture, pictureAlt, note }: {
  eyebrow: string; title: string; body: ReactNode; tries?: ReactNode[]; href: string; cta: string; picture: string; pictureAlt: string; note?: ReactNode;
}) {
  return (
    <section className="my-12 overflow-hidden rounded-3xl bg-[#0b0b0b] text-white">
      <div className="grid items-center gap-8 px-8 py-10 md:grid-cols-[1.2fr_1fr] md:px-12 md:py-12">
        <a {...linkProps(href)} className="block no-underline transition-transform duration-200 hover:-translate-y-1">
          <img src={picture} alt={pictureAlt} className="block w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" />
        </a>
        <div className="flex flex-col gap-4">
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h2 className="m-0 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">{title}</h2>
          <div className="text-[16px] leading-[1.6] text-[#d4d3cd] [&_b]:text-white">{body}</div>
          {tries && (
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {tries.map((t, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-[1.5] text-[#d4d3cd]">
                  <span className="mt-[1px] flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[11px] text-white">{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="pt-1">
            <a {...linkProps(href)} className="inline-flex items-center rounded-lg bg-white px-5 py-3 text-[15.5px] font-semibold text-[#0b0b0b] no-underline hover:bg-[#e9e8e3]">
              {cta} <span aria-hidden className="ml-2">↗</span>
            </a>
          </div>
          {note && <div className="text-[13px] leading-[1.5] text-[#a3a29c] [&_a]:text-white! [&_a]:decoration-white/40!">{note}</div>}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Swatches --- */

/** A row of color steps with a name, for the map palette. Color appears here because the map uses it. */
export function Ramp({ name, note, steps }: { name: string; note?: ReactNode; steps: readonly string[] }) {
  return (
    <div className="grid items-center gap-x-6 gap-y-2 py-3 md:grid-cols-[200px_1fr]">
      <div className="flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold text-primary">{name}</span>
        {note && <span className="text-[13px] leading-[1.45] text-tertiary">{note}</span>}
      </div>
      <div className="flex overflow-hidden rounded-xl ring-1 ring-[var(--color-border-secondary)]">
        {steps.map((c) => (
          <div key={c} className="flex h-14 flex-1 items-end p-1.5" style={{ background: c }}>
            <span className="rounded bg-white/85 px-1 font-mono text-[10.5px] text-[#0b0b0b]">{c}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
