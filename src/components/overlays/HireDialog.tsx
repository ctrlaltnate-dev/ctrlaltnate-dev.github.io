import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundFX } from '../../utils/sound';
import { overlayBackdropStyle } from './OverlayPrimitives';

export function HireDialog() {
  const { isHireOpen, setIsHireOpen, data, t, theme } = useApp();
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [message, setMessage] = useState('');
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

  useEffect(() => {
    if (!isHireOpen) return;
    setSent(false);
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
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, delay: 0.14, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') smoothClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isHireOpen, smoothClose]);

  if (!isHireOpen) return null;

  const template = t.hire.templates[selectedTemplate] || t.hire.templates[0];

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
      <div className="fixed inset-0 z-[85] flex items-center justify-center p-4 pointer-events-none">
        <div
          ref={cardRef}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label={t.hire.title}
          className="lg-modal pointer-events-auto w-full max-w-[560px] rounded-[30px] overflow-hidden"
        >
        <div data-modal-stagger className="flex items-start justify-between gap-3 px-6 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div>
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] accent-text">
              INQUIRY · {data.personalInfo.location}
            </div>
            <h2 className="font-display italic text-3xl font-black uppercase m-0 leading-tight">
              {t.hire.title}
            </h2>
            <p className="text-[14px] mt-1 m-0" style={{ color: 'var(--ink-secondary)' }}>
              {t.hire.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={smoothClose}
            aria-label="Close inquiry dialog"
            className="btn-close-x w-10 h-10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div data-lenis-prevent className="p-6 space-y-5 max-h-[75vh] overflow-y-auto overscroll-contain">
          {sent ? (
            <div
              className="rounded-2xl border p-5 text-center space-y-2"
              style={{ borderColor: 'var(--accent-border)', backgroundColor: 'var(--accent-soft)' }}
            >
              <Check className="w-8 h-8 accent-text mx-auto" />
              <h3 className="font-display text-2xl font-bold m-0">{t.hire.sentTitle}</h3>
              <p className="text-[13px] m-0" style={{ color: 'var(--ink-secondary)' }}>
                {t.hire.sentDesc}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.hire.templates.map((tpl, idx) => {
                  const active = idx === selectedTemplate;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedTemplate(idx);
                      }}
                      className="text-left px-3.5 py-2.5 rounded-xl border text-[12px] font-semibold cursor-pointer transition-all"
                      style={
                        active
                          ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                          : { borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)', color: 'var(--ink-secondary)' }
                      }
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  {t.hire.messageLabel}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.hire.messagePlaceholder}
                  className="w-full rounded-2xl border px-3.5 py-2.5 text-[13px] outline-none resize-none focus:border-[var(--accent)]"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSend}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[13px] font-bold cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Send className="w-4 h-4" />
                  <span>{t.hire.send}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border text-[12px] font-semibold cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                >
                  {copied ? <Check className="w-4 h-4 accent-text" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? t.hire.copied : t.hire.copyEmail}</span>
                </button>
              </div>
            </>
          )}

          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
          >
            <a href={`mailto:${data.personalInfo.email}`} className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]">
              <Mail className="w-3.5 h-3.5 accent-text" />
              <span>{data.personalInfo.email}</span>
            </a>
            <a href="tel:+66925388313" className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]">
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
