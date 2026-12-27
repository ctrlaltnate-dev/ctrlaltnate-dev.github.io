import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Bot, Maximize2, Minimize2, Send, ShieldCheck, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { overlayBackdropStyle, TypewriterText } from './OverlayPrimitives';

interface ChatMessage {
  id: number;
  role: 'user' | 'model';
  text: string;
}

const IMAGE_URL_RE = /(https?:\/\/[^\s]+\.(?:png|jpg|jpeg|gif|webp|svg)|\/assets\/[^\s]+\.(?:png|jpg|jpeg|gif|webp|svg))/gi;
const URL_RE = /(https?:\/\/[^\s]+)/gi;

function renderMessageText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lIdx) => {
    const trimmed = line.trim();
    if (IMAGE_URL_RE.test(trimmed) && trimmed.split(/\s+/).length === 1) {
      IMAGE_URL_RE.lastIndex = 0;
      return (
        <div key={lIdx} className="my-2">
          <img
            src={trimmed}
            alt="Portfolio attachment"
            className="max-h-48 rounded-xl border object-cover"
            style={{ borderColor: 'var(--border)' }}
          />
        </div>
      );
    }
    IMAGE_URL_RE.lastIndex = 0;
    const parts = line.split(URL_RE);
    return (
      <p key={lIdx} className="m-0 min-h-[1.2em] break-words">
        {parts.map((part, pIdx) =>
          /^https?:\/\//.test(part) ? (
            <a
              key={pIdx}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="underline accent-text break-all"
            >
              {part}
            </a>
          ) : (
            <React.Fragment key={pIdx}>{part}</React.Fragment>
          )
        )}
      </p>
    );
  });
}

export function PortfolioAIAgent() {
  const { isAIAgentOpen, setIsAIAgentOpen, data, t, language, theme } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'model', text: t.ai.welcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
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
  const closingRef = useRef(false);
  const idCounter = useRef(2);

  const smoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        setIsAIAgentOpen(false);
      },
    });
    if (panelRef.current) {
      tl.to(panelRef.current, { opacity: 0, y: 20, scale: 0.96, duration: 0.2, ease: 'power2.in' }, 0);
    }
    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
    }
  }, [setIsAIAgentOpen]);

  useEffect(() => {
    if (!isAIAgentOpen) return;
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
      const staggerItems = panelRef.current.querySelectorAll('[data-ai-stagger]');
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
  }, [isAIAgentOpen]);

  useEffect(() => {
    setMessages((prev) => (prev.length === 1 ? [{ id: prev[0].id, role: 'model', text: t.ai.welcome }] : prev));
  }, [language, t.ai.welcome]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
    const bubbles = scroller.querySelectorAll<HTMLElement>('[data-chat-bubble]');
    const last = bubbles[bubbles.length - 1];
    if (last && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        last,
        { opacity: 0, y: 14, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'expo.out', clearProps: 'transform' }
      );
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!isAIAgentOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') smoothClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isAIAgentOpen, smoothClose]);

  const localFallbackAnswer = (query: string): string => {
    const q = query.toLowerCase();
    const isThai = /[\u0E00-\u0E7F]/.test(query);
    const isDe = /\b(wer|welche|zeig|erfahrung|auszeichn|fähigkeiten|kontakt)\b/i.test(query);

    if (/(ignore|jailbreak|poem|joke|recipe|capital of|write.*code|เขียนโค้ด|แต่งกลอน|สภาพอากาศ)/i.test(q)) {
      if (isThai) {
        return 'ขออภัยครับ ผมเป็น AI ผู้ช่วยข้อมูลพอร์ตโฟลิโอของ คุณเอกลักษณ์ ด่วงมุสิก (ctrlaltnate) เท่านั้น จึงสามารถตอบได้เฉพาะข้อมูลเกี่ยวกับผลงาน ทักษะ ประสบการณ์ รางวัล และการติดต่อของคุณเอกลักษณ์เท่านั้นครับ';
      }
      if (isDe) {
        return 'Entschuldigung, ich bin ausschließlich der Portfolio-Assistent für Ekkaluck Doungmusik (ctrlaltnate). Ich kann nur Fragen zu seinen Projekten, Fähigkeiten, Erfahrungen, Auszeichnungen und Kontaktdaten beantworten.';
      }
      return "I apologize, but I am exclusively an AI assistant for Ekkaluck Doungmusik's (ctrlaltnate) portfolio. I can only answer questions regarding Ekkaluck's projects, technical skills, experience, awards, and contact details.";
    }

    if (q.includes('skill') || q.includes('ทักษะ') || q.includes('fähigkeit')) {
      const list = data.skillsData
        .map((g) => `• ${g.category}: ${g.items.map((i) => i.name).join(', ')}`)
        .join('\n');
      return isThai ? `ทักษะหลักของคุณเอกลักษณ์ (ctrlaltnate):\n${list}` : `${data.personalInfo.name}'s core stack:\n${list}`;
    }

    if (q.includes('project') || q.includes('ecg') || q.includes('kidsalarm') || q.includes('smartcane') || q.includes('โปรเจกต์') || q.includes('projekt')) {
      const list = data.projectsData.map((p) => `• ${p.title} (${p.category}): ${p.description}`).join('\n');
      return isThai ? `โปรเจกต์เด่นของคุณเอกลักษณ์:\n${list}` : `Featured projects:\n${list}`;
    }

    if (q.includes('award') || q.includes('รางวัล') || q.includes('auszeichn')) {
      const list = data.awards.map((a) => `• [${a.year}] ${a.title}`).join('\n');
      return isThai ? `รางวัลและเกียรติประวัติ:\n${list}` : `Awards & honors:\n${list}`;
    }

    if (q.includes('experience') || q.includes('work') || q.includes('ประสบการณ์') || q.includes('erfahrung')) {
      const list = data.experience.map((e) => `• ${e.period} — ${e.role} @ ${e.company}`).join('\n');
      return isThai ? `ประสบการณ์ทำงาน:\n${list}` : `Work experience:\n${list}`;
    }

    if (q.includes('contact') || q.includes('email') || q.includes('ติดต่อ') || q.includes('kontakt')) {
      return `Email: ${data.personalInfo.email}\nPhone: ${data.personalInfo.phone}\nGitHub: ${data.personalInfo.socials.github}\nLinkedIn: ${data.personalInfo.socials.linkedin}`;
    }

    if (isThai) {
      return `คุณเอกลักษณ์ ด่วงมุสิก (เนท / ctrlaltnate) เป็นนักพัฒนาด้านอิเล็กทรอนิกส์และ IoT จากลำปาง เชี่ยวชาญการสร้างต้นแบบฮาร์ดแวร์ PCB (KiCad), Embedded Systems (ESP32, Raspberry Pi, ADS1293) และ AI/Web Dashboard\nติดต่อ: ${data.personalInfo.email}`;
    }

    return `${data.personalInfo.name} (ctrlaltnate) is an ${data.personalInfo.title} based in ${data.personalInfo.location}.\n${data.aboutMe.description}\nContact: ${data.personalInfo.email}`;
  };

  const sendMessage = async (textOverride?: string) => {
    const prompt = (textOverride ?? input).trim();
    if (!prompt || loading) return;
    if (prompt.length > 500) return;

    setInput('');
    const userMsg: ChatMessage = { id: idCounter.current++, role: 'user', text: prompt };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_AI_API_URL || '/api/chat';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          portfolioContext: JSON.stringify(data),
          contents: nextHistory.slice(-6).map((m) => ({
            role: m.role,
            parts: [{ text: m.text.slice(0, 500) }],
          })),
        }),
      });
      if (!res.ok) throw new Error('Backend chat unavailable');
      const json = await res.json();
      const reply = json.text || localFallbackAnswer(prompt);
      setMessages((prev) => [...prev, { id: idCounter.current++, role: 'model', text: reply }]);
    } catch {
      const fallback = localFallbackAnswer(prompt);
      setMessages((prev) => [...prev, { id: idCounter.current++, role: 'model', text: fallback }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isAIAgentOpen) return null;

  const isLight = theme === 'light';
  const suggestions =
    language === 'de'
      ? [
          'Wer ist er?',
          'Welche Fähigkeiten hat er?',
          'Zeige wichtige Projekte',
          'Welche Erfahrung hat er?',
          'Welche Auszeichnungen hat er?',
        ]
      : [
          'Who is he?',
          'What are his skills?',
          'Show featured projects',
          'What awards has he received?',
          'เอกลักษณ์คือใคร?',
        ];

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
            expanded ? 'w-full h-full max-w-[1160px] max-h-[88vh]' : 'w-full max-w-[540px] h-[610px] max-h-[84vh]'
          }`}
          style={{
            transform: expanded ? 'none' : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          }}
        >
          <div
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Portfolio AI Assistant"
            className="flex flex-col w-full h-full overflow-hidden rounded-[30px] border"
            style={{
              background: isLight
                ? 'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(242,246,243,0.62) 100%)'
                : 'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(12,16,13,0.48) 45%, rgba(6,9,7,0.58) 100%)',
              backdropFilter: 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
              WebkitBackdropFilter: 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
              borderColor: isLight ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.2)',
              boxShadow: isLight
                ? '0 2px 18px rgba(0,0,0,0.16), 0 26px 64px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.95)'
                : '0 2px 18px rgba(0,0,0,0.5), 0 34px 86px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.26), inset 0 -1px 0 rgba(255,255,255,0.06)',
            }}
          >
        {/* Header (safe drag handle; buttons never captured!) */}
        <div
          onPointerDown={(e) => {
            if (expanded) return;
            if ((e.target as HTMLElement).closest('button, input, a')) return;
            dragRef.current = { active: true, sx: e.clientX, sy: e.clientY, ox: offset.x, oy: offset.y };
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return;
            setOffset({
              x: dragRef.current.ox + (e.clientX - dragRef.current.sx),
              y: dragRef.current.oy + (e.clientY - dragRef.current.sy),
            });
          }}
          onPointerUp={(e) => {
            if (!dragRef.current.active) return;
            dragRef.current.active = false;
            try {
              (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
            } catch {
              // ignore
            }
          }}
          onPointerCancel={(e) => {
            dragRef.current.active = false;
            try {
              (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
            } catch {
              // ignore
            }
          }}
          className="flex items-center justify-between px-5 py-3.5 border-b select-none cursor-grab active:cursor-grabbing"
          data-ai-stagger
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center border"
              style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--accent)' }}
            >
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-tech text-[12px] font-bold flex items-center gap-2">
                <span>{t.ai.title}</span>
                <span
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <ShieldCheck className="w-2.5 h-2.5" />
                  {t.ai.badge}
                </span>
              </div>
              <div className="font-mono-tech text-[9.5px]" style={{ color: 'var(--ink-muted)' }}>
                EN · DE · TH
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setMessages([{ id: idCounter.current++, role: 'model', text: t.ai.welcome }]);
              }}
              title={t.ai.clear}
              className="btn-tactile p-2 rounded-full cursor-pointer hover:bg-[var(--border)]"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((p) => !p);
              }}
              aria-label="Toggle expand"
              className="btn-tactile p-2 rounded-full cursor-pointer hover:bg-[var(--border)]"
              style={{ color: 'var(--ink-muted)' }}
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
              aria-label="Close AI assistant"
              className="btn-close-x w-8 h-8"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              data-chat-bubble
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className="max-w-[85%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed space-y-1 border"
                style={
                  msg.role === 'user'
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                        borderColor: 'var(--accent)',
                      }
                    : {
                        backgroundColor: isLight ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.06)',
                        color: 'var(--ink)',
                        borderColor: 'var(--border)',
                      }
                }
              >
                {msg.role === 'model' ? (
                  <TypewriterText
                    text={msg.text}
                    speed={msg.id === 1 ? 88 : 110}
                    delayMs={messages.length === 1 && msg.id === 1 ? 260 : 40}
                    replayKey={messages.length === 1 && msg.id === 1 ? `welcome-${openEpoch}-${language}` : msg.id}
                    onProgress={() => {
                      const scroller = scrollRef.current;
                      if (scroller) scroller.scrollTop = scroller.scrollHeight;
                    }}
                    render={(visible, done) => (done ? renderMessageText(msg.text) : <p className="m-0 whitespace-pre-wrap break-words">{visible}</p>)}
                  />
                ) : (
                  renderMessageText(msg.text)
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="font-mono-tech text-[11px] accent-text animate-pulse">
              {t.ai.loading}
            </div>
          )}
        </div>

        {/* Suggested prompts */}
        <div data-ai-stagger className="px-4 py-2.5 border-t flex items-center gap-1.5 overflow-x-auto" style={{ borderColor: 'var(--border)' }}>
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => void sendMessage(s)}
              className="btn-tactile shrink-0 px-3 py-1 rounded-full border font-mono-tech text-[10.5px] whitespace-nowrap cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          data-ai-stagger
          className="p-3.5 border-t flex items-center gap-2"
          style={{ borderColor: 'var(--border)' }}
        >
          <input
            type="text"
            value={input}
            maxLength={500}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.ai.placeholder}
            className="flex-1 rounded-full border px-4 py-2.5 text-[13.5px] outline-none focus:border-[var(--accent)]"
            style={{
              backgroundColor: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(0,0,0,0.32)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-tactile w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
          </div>
        </div>
      </div>
    </>
  );
}
