import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  CalendarClock,
  Check,
  Code2,
  Copy,
  Cpu,
  Mail,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundFX } from '../../utils/sound';
import { overlayBackdropStyle } from './OverlayPrimitives';

function TrackIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'iot':
      return <Cpu className={className} />;
    case 'fullstack':
      return <Code2 className={className} />;
    case 'interview':
      return <CalendarClock className={className} />;
    case 'freelance':
      return <Wrench className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export function HireDialog() {
  const { isHireOpen, setIsHireOpen, data, t, theme, language } = useApp();
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [message, setMessage] = useState('');
  const [isCustomEdited, setIsCustomEdited] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const smoothClose = useCallback(() => {
    const tl = gsap.timeline({ onComplete: () => setIsHireOpen(false) });
    if (cardRef.current) {
      tl.to(cardRef.current, { opacity: 0, y: 20, scale: 0.96, duration: 0.22, ease: 'power2.in' }, 0);
    }
    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.22, ease: 'power2.in' }, 0);
    }
  }, [setIsHireOpen]);

  // Seed template on open & language switch if user hasn't edited custom text
  useEffect(() => {
    if (!isHireOpen) return;
    const tpl = t.hire.templates[selectedTemplate] || t.hire.templates[0];
    if (!isCustomEdited && tpl?.body) {
      setMessage(tpl.body);
    }
  }, [isHireOpen, language, selectedTemplate, isCustomEdited, t.hire.templates]);

  useEffect(() => {
    if (!isHireOpen) return;
    setSent(false);
    if (!message.trim()) {
      const tpl = t.hire.templates[selectedTemplate] || t.hire.templates[0];
      if (tpl?.body) {
        setMessage(tpl.body);
        setIsCustomEdited(false);
      }
    }
    if (backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'willChange' }
      );
    }
    if (cardRef.current) {
      gsap.set(cardRef.current, { willChange: 'transform, opacity' });
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 26, scale: 0.955 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          ease: 'expo.out',
          clearProps: 'transform,opacity,willChange',
        }
      );
      const items = cardRef.current.querySelectorAll('[data-modal-stagger]');
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, delay: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') smoothClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHireOpen, smoothClose]);

  if (!isHireOpen) return null;

  const template = t.hire.templates[selectedTemplate] || t.hire.templates[0];

  const handleSelectTrack = (idx: number) => {
    soundFX.playClick();
    setSelectedTemplate(idx);
    const nextTpl = t.hire.templates[idx];
    if (nextTpl?.body && !isCustomEdited) {
      setMessage(nextTpl.body);
    }
  };

  const handleResetTemplate = () => {
    soundFX.playClick();
    if (template?.body) {
      setMessage(template.body);
      setIsCustomEdited(false);
    }
  };

  const handleClear = () => {
    soundFX.playClick();
    setMessage('');
    setIsCustomEdited(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.personalInfo.email);
      soundFX.playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSend = () => {
    soundFX.playSuccess();
    const body = message.trim()
      ? `${message.trim()}\n\n— Sent via ctrlaltnatedev portfolio`
      : `Hi Ekkaluck (Nate),\n\nI'd like to discuss ${template.label}.\n\n— Sent via ctrlaltnatedev portfolio`;
    const mailto = `mailto:${data.personalInfo.email}?subject=${encodeURIComponent(
      template.subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <>
      <div
        ref={backdropRef}
        onClick={smoothClose}
        className="fixed inset-0 z-[84]"
        style={overlayBackdropStyle(theme === 'light')}
      />
      <div className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-4 pointer-events-none">
        <div
          ref={cardRef}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label={t.hire.title}
          className="lg-modal pointer-events-auto w-full max-w-[600px] rounded-[30px] overflow-hidden"
        >
          {/* Header */}
          <div
            data-modal-stagger
            className="flex items-start justify-between gap-3 px-6 pt-6 pb-5 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="space-y-1">
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] accent-text">
                INQUIRY · {data.personalInfo.location}
              </div>
              <h2 className="font-display italic text-[30px] sm:text-[34px] font-black uppercase m-0 leading-[1.02]">
                {t.hire.title}
              </h2>
              <p className="text-[13.5px] m-0 pt-0.5 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                {t.hire.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={smoothClose}
              aria-label="Close inquiry dialog"
              className="btn-close-x w-10 h-10 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div data-lenis-prevent className="p-6 space-y-5 max-h-[78vh] overflow-y-auto overscroll-contain">
            {sent ? (
              <div
                className="rounded-2xl border p-6 text-center space-y-3"
                style={{ borderColor: 'var(--accent-border)', backgroundColor: 'var(--accent-soft)' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display italic text-2xl font-black uppercase m-0">{t.hire.sentTitle}</h3>
                <p className="text-[13.5px] m-0 max-w-sm mx-auto" style={{ color: 'var(--ink-secondary)' }}>
                  {t.hire.sentDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-[12px] font-semibold cursor-pointer hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.hire.composeAnother}</span>
                </button>
              </div>
            ) : (
              <>
                {/* Step 1: Track selection */}
                <div data-modal-stagger className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] font-semibold"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {t.hire.stepTrack}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {t.hire.templates.map((tpl, idx) => {
                      const active = idx === selectedTemplate;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => handleSelectTrack(idx)}
                          className="group text-left p-3 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all duration-200"
                          style={
                            active
                              ? {
                                  backgroundColor: 'var(--accent)',
                                  color: 'var(--accent-ink)',
                                  borderColor: 'var(--accent)',
                                  boxShadow: '0 8px 24px -10px color-mix(in srgb, var(--accent) 55%, transparent)',
                                }
                              : {
                                  borderColor: 'var(--border)',
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--ink)',
                                }
                          }
                        >
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                            style={
                              active
                                ? {
                                    backgroundColor: 'rgba(11, 17, 12, 0.14)',
                                    color: 'var(--accent-ink)',
                                  }
                                : {
                                    backgroundColor: 'var(--accent-soft)',
                                    color: 'var(--accent)',
                                    border: '1px solid var(--accent-border)',
                                  }
                            }
                          >
                            <TrackIcon id={tpl.id} className="w-[18px] h-[18px]" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-bold leading-tight truncate">{tpl.label}</div>
                            {tpl.desc && (
                              <div
                                className="text-[11px] leading-snug mt-0.5 truncate"
                                style={{
                                  color: active ? 'rgba(11, 17, 12, 0.72)' : 'var(--ink-muted)',
                                }}
                              >
                                {tpl.desc}
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Message Composer */}
                <div data-modal-stagger className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="hire-message"
                      className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] font-semibold"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {t.hire.stepMessage}
                    </label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleResetTemplate}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono-tech text-[10px] uppercase tracking-wider cursor-pointer transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t.hire.resetTemplate}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleClear}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono-tech text-[10px] uppercase tracking-wider cursor-pointer transition-colors hover:border-[#ff4b5e] hover:text-[#ff4b5e]"
                        style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{t.hire.clearMessage}</span>
                      </button>
                    </div>
                  </div>

                  <div
                    className="rounded-2xl border overflow-hidden transition-colors focus-within:border-[var(--accent)]"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
                  >
                    <textarea
                      id="hire-message"
                      rows={6}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setIsCustomEdited(true);
                      }}
                      placeholder={t.hire.messagePlaceholder}
                      className="w-full bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none resize-y font-mono-tech"
                      style={{ color: 'var(--ink)' }}
                    />
                    <div
                      className="flex items-center justify-between gap-2 px-4 py-2 border-t font-mono-tech text-[10px]"
                      style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                    >
                      <span className="truncate">{t.hire.hintBrackets}</span>
                      <span className="shrink-0 tabular-nums">{message.length} chars</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div data-modal-stagger className="flex flex-wrap gap-2.5 pt-0.5">
                  <button
                    type="button"
                    onClick={handleSend}
                    className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[13.5px] font-bold cursor-pointer transition-all hover:opacity-92 active:scale-[0.99]"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                      boxShadow: '0 10px 26px -12px color-mix(in srgb, var(--accent) 65%, transparent)',
                    }}
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.hire.send}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border text-[12.5px] font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                  >
                    {copied ? <Check className="w-4 h-4 accent-text" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t.hire.copied : t.hire.copyEmail}</span>
                  </button>
                </div>
              </>
            )}

            {/* Footer direct contact strip */}
            <div
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
            >
              <a
                href={`mailto:${data.personalInfo.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
              >
                <Mail className="w-3.5 h-3.5 accent-text" />
                <span>{data.personalInfo.email}</span>
              </a>
              <a
                href="tel:+66925388313"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
              >
                <Phone className="w-3.5 h-3.5 accent-text" />
                <span>{data.personalInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
