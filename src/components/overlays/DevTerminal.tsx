import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Maximize2, Minimize2, Terminal, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundFX } from '../../utils/sound';
import { overlayBackdropStyle, TypewriterText } from './OverlayPrimitives';

interface Line {
  id: number;
  type: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

const QUICK_COMMANDS = [
  'help',
  'skills',
  'projects',
  'iot-status',
  'experience',
  'sudo hire',
  'clear',
];

export function DevTerminal() {
  const {
    isTerminalOpen,
    setIsTerminalOpen,
    data,
    theme,
    setLanguage,
    setSelectedProject,
    setIsHireOpen,
  } = useApp();

  const [lines, setLines] = useState<Line[]>([
    { id: 1, type: 'accent', text: '⚡ ctrlaltnate@portfolio:~$ system ready [type "help" for commands]' },
    { id: 2, type: 'out', text: '⌨️ Shortcuts: [`] or [Ctrl+K] toggle · [↑/↓] history · [Esc] close' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [aiMode, setAiMode] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [openEpoch, setOpenEpoch] = useState(0);
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; ox: number; oy: number }>({
    active: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closingRef = useRef(false);
  const idCounter = useRef(3);

  const smoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        setIsTerminalOpen(false);
      },
    });
    if (panelRef.current) {
      tl.to(panelRef.current, { opacity: 0, y: 20, scale: 0.96, duration: 0.2, ease: 'power2.in' }, 0);
    }
    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
    }
  }, [setIsTerminalOpen]);

  useEffect(() => {
    if (!isTerminalOpen) return;
    closingRef.current = false;
    setOpenEpoch((n) => n + 1);
    const tl = gsap.timeline();
    if (backdropRef.current) {
      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'willChange' },
        0
      );
    }
    if (panelRef.current) {
      gsap.set(panelRef.current, { willChange: 'transform, opacity' });
      tl.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          ease: 'expo.out',
          clearProps: 'transform,opacity,willChange',
        },
        0.04
      );
      const staggerItems = panelRef.current.querySelectorAll('[data-term-stagger]');
      if (staggerItems.length) {
        tl.fromTo(
          staggerItems,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }
    }
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => window.clearTimeout(focusTimer);
  }, [isTerminalOpen]);

  const [pulseCmd, setPulseCmd] = useState(false);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
    const latest = scroller.querySelectorAll<HTMLElement>('[data-term-line]');
    const last = latest[latest.length - 1];
    if (last && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        last,
        { opacity: 0, y: 10, x: -4 },
        { opacity: 1, y: 0, x: 0, duration: 0.34, ease: 'expo.out', clearProps: 'transform' }
      );
    }
  }, [lines]);

  useEffect(() => {
    if (!isTerminalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') smoothClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isTerminalOpen, smoothClose]);

  const append = (entries: Omit<Line, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: idCounter.current++ })),
    ]);
  };

  const askEmbeddedAI = async (question: string) => {
    append([{ type: 'out', text: '[ctrlaltnate@ai] thinking...' }]);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          portfolioContext: JSON.stringify({
            personalInfo: data.personalInfo,
            aboutMe: data.aboutMe,
            skills: data.skillsData.map((g) => `${g.category}: ${g.items.map((i) => i.name).join(', ')}`),
            experience: data.experience.map((e) => `${e.role} @ ${e.company} (${e.period})`),
            awards: data.awards.map((a) => `[${a.year}] ${a.title}`),
            projects: data.projectsData.map((p) => `${p.id}: ${p.title} - ${p.description}`),
          }),
          contents: [{ role: 'user', parts: [{ text: question }] }],
        }),
      });
      if (!res.ok) throw new Error('API unavailable');
      const json = await res.json();
      append([{ type: 'accent', text: `[AI] ${json.text || 'No response.'}` }]);
    } catch {
      const q = question.toLowerCase();
      if (q.includes('skill') || q.includes('ทักษะ')) {
        append([
          {
            type: 'accent',
            text: `[AI] Skills: ${data.skillsData.map((g) => `${g.category} (${g.items.map((i) => i.name).join(', ')})`).join(' | ')}`,
          },
        ]);
      } else if (q.includes('project') || q.includes('ecg') || q.includes('ผลงาน')) {
        append([
          {
            type: 'accent',
            text: `[AI] Featured: ${data.projectsData.map((p) => `${p.title} [${p.id}]`).join(' · ')}`,
          },
        ]);
      } else {
        append([
          {
            type: 'accent',
            text: `[AI] ${data.personalInfo.name} — ${data.personalInfo.title} based in ${data.personalInfo.location}. Email: ${data.personalInfo.email}. Type "projects", "skills", or "exit" to leave AI mode.`,
          },
        ]);
      }
    }
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    soundFX.playKeypress();
    setPulseCmd(true);
    window.setTimeout(() => setPulseCmd(false), 260);
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);
    inputRef.current?.focus();

    append([{ type: 'cmd', text: `${aiMode ? 'ctrlaltnate@ai' : 'ctrlaltnate@dev'}$ ${trimmed}` }]);
    const lower = trimmed.toLowerCase();

    if (aiMode) {
      if (lower === 'exit' || lower === 'back' || lower === 'quit') {
        setAiMode(false);
        append([{ type: 'out', text: 'Exited ctrlaltnate@ai chat mode.' }]);
        return;
      }
      void askEmbeddedAI(trimmed);
      return;
    }

    if (lower === 'clear') {
      const scroller = scrollRef.current;
      if (scroller) {
        gsap.to(scroller, {
          opacity: 0,
          y: -8,
          duration: 0.18,
          ease: 'power2.in',
          onComplete: () => {
            setLines([]);
            gsap.fromTo(scroller, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
          },
        });
      } else {
        setLines([]);
      }
      return;
    }

    if (lower === 'exit' || lower === 'quit' || lower === 'close') {
      smoothClose();
      return;
    }

    if (lower === 'help') {
      append([
        {
          type: 'out',
          text: [
            'Available commands:',
            '  help                         Show this command list',
            '  ai | agent                   Enter embedded ctrlaltnate@ai mode',
            '  about | bio                  Owner identity & summary',
            '  skills                       Categorized technical stack',
            '  projects                     List featured projects with IDs',
            '  open <id>                    Open ProjectViewer (e.g. open ecg-ai)',
            '  iot-status                   Live status of 4 IoT nodes',
            '  experience                   Work roles & history',
            '  awards                       Honors & competition awards',
            '  lang <en|de>                 Switch UI language',
            '  contact | hire               Email, phone & social links',
            '  sudo hire                    Open HireDialog directly',
            '  matrix                       Toggle alternate matrix display',
            '  clear                        Clear console buffer',
            '  exit                         Close console',
          ].join('\n'),
        },
      ]);
      return;
    }

    if (lower === 'ai' || lower === 'agent') {
      setAiMode(true);
      append([
        { type: 'accent', text: 'Switched to embedded ctrlaltnate@ai mode (PORTFOLIO ONLY).' },
        { type: 'out', text: 'Ask about projects, skills, awards, or type "exit" to return.' },
      ]);
      return;
    }

    if (lower === 'about' || lower === 'bio') {
      append([
        { type: 'accent', text: `${data.personalInfo.name} — ${data.personalInfo.title}` },
        { type: 'out', text: `Location: ${data.personalInfo.location} | Born: ${data.personalInfo.birthday}` },
        { type: 'out', text: data.aboutMe.description },
      ]);
      return;
    }

    if (lower === 'skills') {
      append(
        data.skillsData.map((g) => ({
          type: 'out' as const,
          text: `[${g.category}] ${g.items.map((i) => i.name).join(', ')}`,
        }))
      );
      return;
    }

    if (lower === 'projects') {
      append(
        data.projectsData.map((p) => ({
          type: 'out' as const,
          text: `• ${p.id.padEnd(16)} ${p.title} (${p.category})`,
        }))
      );
      return;
    }

    if (lower.startsWith('open ')) {
      const target = lower.slice(5).trim();
      const match = data.projectsData.find(
        (p) => p.id.toLowerCase() === target || p.title.toLowerCase().includes(target)
      );
      if (match) {
        soundFX.playSuccess();
        setSelectedProject(match);
        append([{ type: 'accent', text: `Opening case study: ${match.title} [${match.id}]` }]);
      } else {
        append([{ type: 'error', text: `Project "${target}" not found. Run "projects" for valid IDs.` }]);
      }
      return;
    }

    if (lower === 'iot-status') {
      append([
        { type: 'accent', text: 'NODE-01  ADS1293-ECG    [ONLINE]  500Hz · 74 BPM · Lead-II OK' },
        { type: 'accent', text: 'NODE-02  BLE-HOSPITAL   [ONLINE]  RSSI -58dBm · FSM Active' },
        { type: 'accent', text: 'NODE-03  SMARTCANE-GPS  [ONLINE]  IMU 0.98G · In Safe Zone' },
        { type: 'accent', text: 'NODE-04  RC522-GATEWAY  [ONLINE]  13.56MHz · Cloud Sync OK' },
      ]);
      return;
    }

    if (lower === 'experience') {
      append(
        data.experience.map((e) => ({
          type: 'out' as const,
          text: `${e.period} | ${e.role} @ ${e.company}\n  - ${e.details.join('\n  - ')}`,
        }))
      );
      return;
    }

    if (lower === 'awards') {
      append(
        data.awards.map((a) => ({
          type: 'out' as const,
          text: `[${a.year}] ${a.title}`,
        }))
      );
      return;
    }

    if (lower.startsWith('lang ')) {
      const code = lower.slice(5).trim();
      if (code === 'en' || code === 'de') {
        setLanguage(code);
        append([{ type: 'accent', text: `Language switched to "${code.toUpperCase()}".` }]);
      } else {
        append([{ type: 'error', text: 'Usage: lang en | lang de' }]);
      }
      return;
    }

    if (lower === 'contact' || lower === 'hire') {
      append([
        { type: 'accent', text: `Email   : ${data.personalInfo.email}` },
        { type: 'out', text: `Phone   : ${data.personalInfo.phone}` },
        { type: 'out', text: `GitHub  : ${data.personalInfo.socials.github}` },
        { type: 'out', text: `LinkedIn: ${data.personalInfo.socials.linkedin}` },
      ]);
      return;
    }

    if (lower === 'sudo hire') {
      soundFX.playSuccess();
      append([{ type: 'accent', text: 'Access granted. Opening technical inquiry dialog...' }]);
      setTimeout(() => setIsHireOpen(true), 600);
      return;
    }

    if (lower === 'matrix') {
      setMatrixMode((prev) => !prev);
      append([{ type: 'accent', text: `Matrix phosphor mode ${!matrixMode ? 'ENABLED' : 'DISABLED'}.` }]);
      return;
    }

    append([{ type: 'error', text: `Unknown command: "${trimmed}". Type "help" for available commands.` }]);
  };

  if (!isTerminalOpen) return null;

  // CRITICAL: ignore pointerdown on buttons/inputs so setPointerCapture never steals click!
  const onPointerDownHeader = (e: React.PointerEvent) => {
    if (expanded) return;
    if ((e.target as HTMLElement).closest('button, input, a')) return;
    dragRef.current = {
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMoveHeader = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    setOffset({
      x: dragRef.current.ox + (e.clientX - dragRef.current.sx),
      y: dragRef.current.oy + (e.clientY - dragRef.current.sy),
    });
  };

  const onPointerUpHeader = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const isLight = theme === 'light' && !matrixMode;

  return (
    <>
      {/* Separate GPU-smooth darkened & blurred backdrop layer */}
      <div
        ref={backdropRef}
        onClick={smoothClose}
        className="fixed inset-0 z-[79]"
        style={overlayBackdropStyle(isLight)}
      />

      {/* Non-fading container so child backdrop-filter never pops or stutters */}
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 pointer-events-none">
        <div
          className={`pointer-events-auto flex ${
            expanded ? 'w-full h-full max-w-[1260px] max-h-[88vh]' : 'w-full max-w-[780px] h-[540px] max-h-[84vh]'
          }`}
          style={{
            transform: expanded ? 'none' : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          }}
        >
          <div
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Developer Console"
            className="flex flex-col w-full h-full overflow-hidden rounded-[28px] border"
            style={{
              background: matrixMode
                ? 'rgba(4, 16, 6, 0.72)'
                : isLight
                ? 'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(242,246,243,0.62) 100%)'
                : 'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(12,16,13,0.48) 45%, rgba(6,9,7,0.58) 100%)',
              backdropFilter: 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
              WebkitBackdropFilter: 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
              borderColor: matrixMode
                ? 'rgba(57,255,20,0.45)'
                : isLight
                ? 'rgba(255,255,255,0.88)'
                : 'rgba(255,255,255,0.2)',
              boxShadow: isLight
                ? '0 2px 18px rgba(0,0,0,0.16), 0 26px 64px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.95)'
                : '0 2px 18px rgba(0,0,0,0.5), 0 34px 86px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.26), inset 0 -1px 0 rgba(255,255,255,0.06)',
              color: matrixMode ? '#39ff14' : isLight ? '#0b110c' : '#f4f7f4',
            }}
          >
        {/* Header (drag handle; buttons stop propagation so clicks ALWAYS fire!) */}
        <div
          onPointerDown={onPointerDownHeader}
          onPointerMove={onPointerMoveHeader}
          onPointerUp={onPointerUpHeader}
          onPointerCancel={onPointerUpHeader}
          className="flex items-center justify-between px-5 py-3.5 border-b select-none cursor-grab active:cursor-grabbing"
          data-term-stagger
          style={{ borderColor: isLight ? 'rgba(11,17,12,0.1)' : 'rgba(255,255,255,0.12)' }}
        >
          <div className="flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold">
            <Terminal className="w-4 h-4 accent-text" />
            <span>{aiMode ? 'ctrlaltnate@ai — chat' : 'ctrlaltnate@dev — cli'}</span>
            {matrixMode && (
              <span className="px-1.5 py-0.5 rounded bg-[#39ff14]/20 text-[#39ff14] text-[9px] uppercase">
                MATRIX
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((p) => !p);
              }}
              aria-label={expanded ? 'Minimize console' : 'Expand console'}
              className="btn-tactile p-2 rounded-full cursor-pointer hover:bg-white/15"
              style={{ color: isLight ? 'rgba(11,17,12,0.7)' : 'rgba(255,255,255,0.8)' }}
            >
              {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                smoothClose();
              }}
              aria-label="Close console"
              className={`btn-close-x w-8 h-8 ${isLight ? '' : 'btn-close-x--dark'}`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Output Buffer */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-2 font-mono-tech text-[12.5px] leading-relaxed whitespace-pre-wrap transition-shadow duration-200"
          style={{
            boxShadow: pulseCmd ? 'inset 0 0 28px rgba(var(--accent-rgb), 0.12)' : 'none',
          }}
        >
          {lines.map((line) => (
            <div
              key={line.id}
              data-term-line
              style={{
                color:
                  line.type === 'cmd'
                    ? isLight ? '#0b110c' : '#ffffff'
                    : line.type === 'accent'
                    ? isLight ? '#0b8c23' : '#39ff14'
                    : line.type === 'error'
                    ? '#ff5b6b'
                    : matrixMode
                    ? 'rgba(57,255,20,0.84)'
                    : isLight
                    ? 'rgba(11,17,12,0.76)'
                    : 'rgba(244,247,244,0.82)',
              }}
            >
              {line.type === 'cmd' ? (
                line.text
              ) : (
                <TypewriterText
                  text={line.text}
                  speed={line.id <= 2 ? 95 : 160}
                  delayMs={line.id === 1 ? 220 : line.id === 2 ? 620 : 10}
                  replayKey={line.id <= 2 ? `boot-${openEpoch}-${line.id}` : line.id}
                  cursor={line.id === 1 || line.id === 2 || line.id === lines[lines.length - 1]?.id}
                  onProgress={() => {
                    const scroller = scrollRef.current;
                    if (scroller) scroller.scrollTop = scroller.scrollHeight;
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Quick suggestions */}
        <div
          data-term-stagger
          className="px-4 py-2.5 border-t flex items-center gap-1.5 overflow-x-auto"
          style={{ borderColor: isLight ? 'rgba(11,17,12,0.08)' : 'rgba(255,255,255,0.1)' }}
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="btn-tactile shrink-0 px-3 py-1 rounded-full border font-mono-tech text-[10.5px] whitespace-nowrap cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                borderColor: isLight ? 'rgba(11,17,12,0.15)' : 'rgba(255,255,255,0.16)',
                color: isLight ? 'rgba(11,17,12,0.78)' : 'rgba(255,255,255,0.78)',
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const val = input;
            setInput('');
            runCommand(val);
          }}
          data-term-stagger
          className="flex items-center gap-2.5 px-5 py-3.5 border-t"
          style={{ borderColor: isLight ? 'rgba(11,17,12,0.1)' : 'rgba(255,255,255,0.12)' }}
        >
          <span className="font-mono-tech text-[13px] font-bold accent-text shrink-0">
            {aiMode ? 'ai>' : '$'}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (history.length === 0) return;
                const next = Math.min(history.length - 1, historyIdx + 1);
                setHistoryIdx(next);
                setInput(history[next] || '');
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = Math.max(-1, historyIdx - 1);
                setHistoryIdx(next);
                setInput(next === -1 ? '' : history[next] || '');
              }
            }}
            placeholder={aiMode ? 'Ask ctrlaltnate@ai (or type "exit")...' : 'Type command...'}
            className="flex-1 bg-transparent outline-none font-mono-tech text-[12.5px]"
            style={{ color: isLight ? '#0b110c' : '#ffffff' }}
            autoComplete="off"
            spellCheck={false}
          />
        </form>
          </div>
        </div>
      </div>
    </>
  );
}
