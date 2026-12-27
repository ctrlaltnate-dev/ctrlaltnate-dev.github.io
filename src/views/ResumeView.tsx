import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Briefcase, Download, GraduationCap, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SkillFilter } from '../types/portfolio';
import { exportDeveloperCV } from '../utils/exportCv';
import {
  OdometerNumber,
  Reveal,
  StickySectionHeader,
} from '../components/MotionPrimitives';
import { LiquidGlassSkills } from '../components/LiquidGlassSkills';

/* ==========================================================================
   SteppedTimeline — Snaps smoothly straight from dot to dot (never stops mid-line!)
   Completed & active nodes fill SOLID neon green; final node has ZERO dangling tail.
   ========================================================================== */
function SteppedTimeline<T>({
  items,
  getPeriod,
  language,
  renderCard,
}: {
  items: T[];
  getPeriod: (item: T) => string;
  language: string;
  renderCard: (item: T, idx: number, isActive: boolean) => React.ReactNode;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardWrapRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const evaluate = () => {
      raf = 0;
      const vh = Math.max(window.innerHeight, 1);
      const threshold = vh * 0.68;
      const enterRange = Math.min(200, vh * 0.28);
      const exitRange = Math.min(130, vh * 0.18);
      let next = 0;

      for (let i = 0; i < items.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          next = i;
        }

        const cardEl = cardWrapRefs.current[i];
        if (cardEl && !prefersReduced) {
          const stagger = (i % 3) * 28;
          const enterRaw = (vh - (rect.top + stagger)) / Math.max(enterRange, 1);
          const exitRaw = (rect.bottom - 12) / Math.max(exitRange, 1);
          const pEnter = Math.max(0, Math.min(1, enterRaw));
          const pExit = Math.max(0, Math.min(1, exitRaw));
          const p = Math.min(pEnter, pExit);
          const e = 1 - Math.pow(1 - p, 3);
          const dir = pExit < pEnter ? -1 : 1;

          cardEl.style.setProperty('--bento-op', e.toFixed(3));
          cardEl.style.setProperty('--bento-ty', `${((1 - e) * dir * 24).toFixed(1)}px`);
          cardEl.style.setProperty('--bento-sc', (0.93 + 0.07 * e).toFixed(3));
        }
      }
      setActiveIdx((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(evaluate);
    };

    evaluate();
    const t1 = window.setTimeout(evaluate, 160);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {items.map((item, idx) => {
        const isReached = idx <= activeIdx;
        const isLineFilled = idx < activeIdx;
        const isLast = idx === items.length - 1;
        const period = getPeriod(item);

        return (
          <div
            key={idx}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="grid grid-cols-[20px_1fr] sm:grid-cols-[28px_1fr] md:grid-cols-[120px_28px_1fr] gap-3 sm:gap-5 items-stretch"
          >
            {/* Desktop Column 1: Year aligned with the dot on the far left; spins in when dot fills */}
            <div className="hidden md:flex justify-end items-start pt-3 pr-1">
              <DesktopTimelineYear period={period} active={isReached} language={language} />
            </div>

            {/* Column 2 (Mobile Col 1): Dead-center Node Dot + Per-Step Connector (ZERO tail on last!) */}
            <div className="relative flex flex-col items-center">
              <span
                className="mt-6 sm:mt-8 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 shrink-0 relative z-10"
                style={{
                  backgroundColor: isReached ? 'var(--accent)' : 'var(--bg)',
                  borderColor: isReached ? 'var(--accent)' : 'var(--border-strong)',
                  boxShadow: isReached ? '0 0 14px rgba(var(--accent-rgb), 0.72)' : 'none',
                  transform: isReached ? 'scale(1.1)' : 'scale(1)',
                  transition:
                    'background-color 0.34s ease, border-color 0.34s ease, box-shadow 0.38s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="flex-1 w-[2px] -mb-[40px] sm:-mb-[56px] relative rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--border)' }}
                >
                  <span
                    className="absolute inset-0 origin-top rounded-full"
                    style={{
                      backgroundColor: 'var(--accent)',
                      boxShadow: '0 0 10px rgba(var(--accent-rgb), 0.55)',
                      transform: `scaleY(${isLineFilled ? 1 : 0})`,
                      transition: 'transform 0.56s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </span>
              )}
            </div>

            {/* Column 3 (Mobile Col 2): Timeline Card with dynamic scroll-tracked reveal/exit */}
            <div
              ref={(el) => {
                cardWrapRefs.current[idx] = el;
              }}
              data-bento-reveal="card"
              className="min-w-0"
            >
              {renderCard(item, idx, isReached)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DesktopTimelineYear({
  period,
  active,
  language,
}: {
  period: string;
  active: boolean;
  language: string;
}) {
  const parts = period.split('—').map((p) => p.trim());
  const wrapClass = `flex flex-col items-end text-right transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    active ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none'
  }`;

  if (parts.length === 1) {
    return (
      <div className={wrapClass}>
        <div className="font-display italic font-black text-[42px] accent-text leading-none pr-0.5">
          {active ? <OdometerNumber key={`s-${period}`} value={parts[0]} replayOnHover /> : parts[0]}
        </div>
      </div>
    );
  }

  const [startRaw, endRaw] = parts;
  const yearMatch = endRaw.match(/(\d{4})$/);
  const hasMonthStart = !/^\d{4}$/.test(startRaw);

  if (hasMonthStart && yearMatch) {
    const year = yearMatch[1];
    const endMonth = endRaw.replace(year, '').trim();
    const monthLabel = endMonth ? `${startRaw}—${endMonth}` : startRaw;
    return (
      <div className={wrapClass}>
        <span
          className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] mb-0.5 whitespace-nowrap"
          style={{ color: 'var(--ink-muted)' }}
        >
          {monthLabel}
        </span>
        <div className="font-display italic font-black text-[40px] accent-text leading-none pr-0.5">
          {active ? <OdometerNumber key={`m-${year}`} value={year} replayOnHover /> : year}
        </div>
      </div>
    );
  }

  return (
    <div className={wrapClass}>
      <div className="font-display italic font-black text-[38px] accent-text leading-[0.95] pr-0.5">
        {active ? <OdometerNumber key={`e-${endRaw}`} value={endRaw} replayOnHover /> : endRaw}
      </div>
      <span
        className="w-5 h-[1.5px] my-1 rounded-full"
        style={{ backgroundColor: 'var(--accent-border)' }}
        aria-hidden="true"
      />
      <div
        className="flex items-baseline gap-1.5 font-display italic font-bold text-[22px] leading-none pr-0.5"
        style={{ color: 'var(--ink-muted)' }}
      >
        <span className="font-mono-tech not-italic text-[9px] font-semibold uppercase tracking-[0.14em] opacity-80">
          {language === 'de' ? 'VON' : 'FROM'}
        </span>
        {active ? <OdometerNumber key={`st-${startRaw}`} value={startRaw} replayOnHover /> : startRaw}
      </div>
    </div>
  );
}

function PeriodBadge({ period, language }: { period: string; language: string }) {
  const parts = period.split('—').map((p) => p.trim());

  // Mobile-only compact top-right badge (on desktop, year lives beside the timeline dot!)
  if (parts.length === 1) {
    return (
      <div className="flex md:hidden flex-col items-end justify-start shrink-0">
        <div className="font-display italic font-black text-[26px] sm:text-4xl accent-text leading-none pr-0.5">
          <OdometerNumber value={parts[0]} replayOnHover />
        </div>
      </div>
    );
  }

  const [startRaw, endRaw] = parts;
  // Month range within same year e.g. "Feb — Apr 2018"
  const yearMatch = endRaw.match(/(\d{4})$/);
  const hasMonthStart = !/^\d{4}$/.test(startRaw);

  if (hasMonthStart && yearMatch) {
    const year = yearMatch[1];
    const endMonth = endRaw.replace(year, '').trim();
    const monthLabel = endMonth ? `${startRaw}—${endMonth}` : startRaw;
    return (
      <div className="flex md:hidden flex-col items-end justify-start shrink-0">
        <span
          className="font-mono-tech text-[9px] sm:text-[10.5px] font-semibold uppercase tracking-[0.12em] mb-0.5 sm:mb-1 whitespace-nowrap"
          style={{ color: 'var(--ink-muted)' }}
        >
          {monthLabel}
        </span>
        <div className="font-display italic font-black text-[24px] sm:text-4xl accent-text leading-none pr-0.5">
          <OdometerNumber value={year} replayOnHover />
        </div>
      </div>
    );
  }

  // Stacked year range (compact top-right on mobile only)
  return (
    <div className="flex md:hidden flex-col items-end justify-start gap-0.5 shrink-0">
      <div
        className="flex items-baseline gap-1 font-display italic font-bold text-[15px] sm:text-[22px] leading-none pr-0.5"
        style={{ color: 'var(--ink-muted)' }}
      >
        <span className="font-mono-tech not-italic text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.12em] opacity-80">
          {language === 'de' ? 'VON' : 'FROM'}
        </span>
        <OdometerNumber value={startRaw} replayOnHover />
      </div>
      <span
        className="w-4 h-[1.5px] my-0.5 rounded-full"
        style={{ backgroundColor: 'var(--accent-border)' }}
        aria-hidden="true"
      />
      <div className="font-display italic font-black text-[24px] sm:text-4xl accent-text leading-none pr-0.5">
        <OdometerNumber value={endRaw} replayOnHover />
      </div>
    </div>
  );
}

function matchSkillFilter(category: string, filter: SkillFilter): boolean {
  if (filter === 'ALL') return true;
  const c = category.toLowerCase();
  if (filter === 'PROGRAMMING') return c.includes('program') || c.includes('database') || c.includes('datenbank');
  if (filter === 'IOT') return c.includes('iot') || c.includes('elektron') || c.includes('electron');
  if (filter === 'SYSTEMS') return c.includes('system');
  if (filter === 'TOOLS') return c.includes('tool');
  return true;
}

export function ResumeView() {
  const { data, t, language, setSelectedAward } = useApp();
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('ALL');

  const visibleSkillGroups = useMemo(
    () => data.skillsData.filter((g) => matchSkillFilter(g.category, skillFilter)),
    [data.skillsData, skillFilter]
  );

  return (
    <div className="space-y-10 sm:space-y-14 md:space-y-20">
      {/* Header + CV Export */}
      <Reveal>
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-5 pt-2">
          <div>
            <div className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] accent-text mb-1.5">
              DOSSIER · {data.personalInfo.location}
            </div>
            <h1 className="font-display italic text-[40px] sm:text-6xl font-black uppercase tracking-tight m-0 leading-[0.96]">
              {t.resume.title}
            </h1>
            <p className="text-[14.5px] sm:text-[16px] mt-2 m-0 max-w-[60ch] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t.resume.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => exportDeveloperCV(data)}
            className="btn-tactile btn-accent inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-[13.5px] font-bold cursor-pointer shrink-0 w-full sm:w-auto"
          >
            <Download className="w-4 h-4" />
            <span>{t.resume.exportCv}</span>
          </button>
        </section>
      </Reveal>

      {/* Experience — First in career dossier */}
      <section className="space-y-4 sm:space-y-6">
        <StickySectionHeader
          icon={<Briefcase className="w-6 h-6 sm:w-7 sm:h-7 accent-text shrink-0" />}
          title={t.resume.experience}
        />

        <SteppedTimeline
          items={data.experience}
          getPeriod={(job) => job.period}
          language={language}
          renderCard={(job, _idx, isReached) => (
            <article
              className="lg-surface lg-surface-interactive rounded-2xl sm:rounded-[30px] p-4 sm:p-7 space-y-3.5 sm:space-y-5 transition-colors duration-300"
              style={{
                borderColor: isReached ? 'var(--accent-border)' : undefined,
              }}
            >
              <div className="flex items-start justify-between gap-3 sm:gap-5">
                <div className="flex items-start sm:items-center gap-3 sm:gap-6 min-w-0 flex-1">
                  <div
                    className="w-11 h-11 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-white p-1.5 sm:p-2 border shrink-0 flex items-center justify-center shadow-sm"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="space-y-0.5 sm:space-y-1 min-w-0">
                    <h3 className="font-display text-[19px] sm:text-3xl md:text-[38px] font-black leading-[1.08] tracking-tight m-0 break-words">
                      {job.role}
                    </h3>
                    <div className="text-[12.5px] sm:text-[16px] md:text-[18px] font-semibold accent-text leading-snug">
                      {job.company}
                    </div>
                  </div>
                </div>
                <PeriodBadge period={job.period} language={language} />
              </div>

              <ul
                className="space-y-1.5 sm:space-y-2 list-none p-0 m-0 text-[13.5px] sm:text-[15.5px] leading-relaxed sm:pl-[104px]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {job.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2.5 sm:gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        />
      </section>

      {/* Education — Follows Experience */}
      <section className="space-y-4 sm:space-y-6">
        <StickySectionHeader
          icon={<GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 accent-text shrink-0" />}
          title={t.resume.education}
        />

        <SteppedTimeline
          items={data.education}
          getPeriod={(edu) => edu.year}
          language={language}
          renderCard={(edu, _idx, isReached) => (
            <article
              className="lg-surface lg-surface-interactive rounded-2xl sm:rounded-[30px] p-4 sm:p-7 flex items-start md:items-center justify-between gap-3 sm:gap-6 transition-colors duration-300"
              style={{
                borderColor: isReached ? 'var(--accent-border)' : undefined,
              }}
            >
              <div className="flex items-start sm:items-center gap-3 sm:gap-6 min-w-0 flex-1">
                <div
                  className="w-11 h-11 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl sm:rounded-3xl bg-white p-1.5 sm:p-2.5 border shrink-0 flex items-center justify-center shadow-sm"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <img
                    src={edu.logo}
                    alt={edu.school}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-0.5 sm:space-y-1 min-w-0">
                  <h3 className="font-display text-[19px] sm:text-3xl md:text-4xl font-black leading-[1.08] tracking-tight m-0 break-words">
                    {edu.degree}
                  </h3>
                  <div className="text-[12.5px] sm:text-[16px] md:text-[17px] font-medium leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                    {edu.school}
                  </div>
                </div>
              </div>
              <PeriodBadge period={edu.year} language={language} />
            </article>
          )}
        />
      </section>

      {/* Skills Marquee — All skills flowing continuously */}
      <section className="space-y-6">
        <StickySectionHeader title={t.resume.skills} />

        {/* Individual REAL WebGL @ybouane/liquidglass floating droplet skill cards */}
        <LiquidGlassSkills
          items={data.skillsData.flatMap((g) =>
            g.items.map((item) => ({ ...item, category: g.category }))
          )}
        />
      </section>

      {/* Awards & Honors */}
      <section className="space-y-6">
        <StickySectionHeader
          icon={<Award className="w-6 h-6 sm:w-7 sm:h-7 accent-text shrink-0" />}
          title={t.resume.achievements}
        />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.awards.map((award, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedAward(award)}
                className="lg-surface lg-surface-interactive rounded-3xl overflow-hidden text-left group cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={award.image}
                    alt={award.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 lg-photo-veil rounded-full px-3 py-1 font-mono-tech text-[11px] font-bold">
                    {award.year}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <h3 className="font-display text-[23px] font-bold leading-snug m-0">
                    {award.title}
                  </h3>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider accent-text font-semibold">
                    <span>{t.resume.viewDetails}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
    </div>
  );
}
