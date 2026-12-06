import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, Copy, ArrowUpRight, Orbit, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, Cube3DIcon } from '../components/Icons';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEndpoint = Boolean(personal.contactFormEndpoint && personal.contactFormEndpoint.trim());

  const validate = () => {
    if (!formData.name.trim()) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) return 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorMsg = validate();
    if (errorMsg) {
      setStatus({ type: 'error', text: errorMsg });
      return;
    }

    if (hasEndpoint) {
      try {
        setStatus({ type: 'submitting', text: 'Transmitting message...' });
        const res = await fetch(personal.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Submission failed');

        confetti({
          particleCount: 65,
          spread: 55,
          origin: { y: 0.65 },
          colors: ['#8B5CF6', '#38BDF8', '#E2E8F0'],
        });
        setStatus({
          type: 'sent',
          text: 'Your message has been delivered via the configured email service.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: `Automatic delivery failed. Please email directly at ${personal.contact.email}.`,
        });
      }
      return;
    }

    // Honest client-side mailto dispatch when no external form endpoint is configured
    const subjectLine = encodeURIComponent(`[Portfolio] ${formData.subject.trim()}`);
    const bodyText = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${personal.contact.email}?subject=${subjectLine}&body=${bodyText}`;

    setStatus({
      type: 'mailto',
      text: `Opened your default email client addressed to ${personal.contact.email}. If it did not open, copy the email address on the left.`,
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Orbit className="w-3.5 h-3.5" />
          <span>09 / COMMUNICATION TERMINAL</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          LET'S CONNECT.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-lg mt-3 font-sans"
        >
          Interested in collaborating on AI/ML projects, software engineering internships, or full-stack development? Reach out directly.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Dispatch & Verified Channels */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl luxury-glass border-white/10 space-y-3 hud-frame">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-accentBlue">
                  DIRECT EMAIL
                </span>
                <h3 className="text-xl font-bold font-display text-white mt-0.5">Email Dispatch</h3>
              </div>
              {personal.badgeImage && (
                <img
                  src={personal.badgeImage}
                  alt={personal.name}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-full object-cover border border-accentBlue/45 shadow-blue-glow shrink-0"
                />
              )}
            </div>
            <p className="text-xs text-textMuted font-sans leading-relaxed">
              Copy my email address or click to open a direct message in your mail client.
            </p>

            <div className="p-3 rounded-2xl bg-[#04050A] border border-white/10 flex items-center justify-between gap-2 mt-3">
              <a
                href={`mailto:${personal.contact.email}`}
                className="text-xs font-mono text-accentSilver hover:text-white truncate flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-accentViolet shrink-0" />
                <span className="truncate">{personal.contact.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-mono text-accentSilver hover:text-white transition-colors flex items-center gap-1 shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-6 rounded-3xl luxury-glass border-white/10 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-textMuted">
              VERIFIED CHANNELS
            </span>

            <div className="space-y-2">
              {[
                {
                  name: 'GitHub',
                  handle: `@${personal.contact.githubUsername}`,
                  url: personal.contact.github,
                  icon: GithubIcon,
                },
                {
                  name: 'LinkedIn',
                  handle: 'rakesh-biswal',
                  url: personal.contact.linkedin,
                  icon: LinkedinIcon,
                },
                {
                  name: 'Instagram',
                  handle: '@rakesh._.biswal',
                  url: personal.contact.instagram,
                  icon: InstagramIcon,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-accentViolet/45 hover:bg-white/[0.04] transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-accentSilver group-hover:text-accentBlue transition-colors" />
                      <span className="text-xs font-semibold text-white">{item.name}</span>
                    </div>
                    <span className="text-[11px] font-mono text-textMuted flex items-center gap-1 group-hover:text-white">
                      {item.handle}
                      <ArrowUpRight className="w-3.5 h-3.5 text-accentViolet" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* 3D & Design Portfolio Accounts (Sketchfab, ArtStation, Behance, Spline) */}
          <div className="p-6 rounded-3xl luxury-glass border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest uppercase text-accentBlue flex items-center gap-1.5">
                <Cube3DIcon className="w-3.5 h-3.5" />
                <span>3D & DESIGN PLATFORMS</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'Sketchfab', url: personal.contact.sketchfab, fallback: 'https://sketchfab.com' },
                { name: 'ArtStation', url: personal.contact.artstation, fallback: 'https://www.artstation.com' },
                { name: 'Behance', url: personal.contact.behance, fallback: 'https://www.behance.net' },
                { name: 'Spline', url: personal.contact.spline, fallback: 'https://spline.design' },
              ].map((plat) => {
                const hasProfile = Boolean(plat.url && plat.url.trim());
                return (
                  <a
                    key={plat.name}
                    href={hasProfile ? plat.url : plat.fallback}
                    target="_blank"
                    rel="noreferrer"
                    title={
                      hasProfile
                        ? `Open Rakesh's ${plat.name} profile`
                        : `${plat.name} (set your profile URL in portfolioData.js)`
                    }
                    className="px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-accentBlue/45 transition-all flex items-center justify-between text-xs font-mono"
                  >
                    <span className={hasProfile ? 'text-white' : 'text-textMuted'}>
                      {plat.name}
                    </span>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 ${
                        hasProfile ? 'text-accentBlue' : 'text-textMuted/60'
                      }`}
                    />
                  </a>
                );
              })}
            </div>
            <p className="text-[10px] font-mono text-textMuted">
              Add your Sketchfab, ArtStation, Behance, or Spline profile URLs in portfolioData.js.
            </p>
          </div>
        </div>

        {/* Right: Validated Contact Terminal Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl luxury-glass border-white/10 hud-frame">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10 text-[10px] font-mono text-textMuted">
              <span>MESSAGE COMPOSER</span>
              <span className="text-accentBlue">
                {hasEndpoint ? 'DIRECT API DISPATCH' : 'EMAIL CLIENT DISPATCH'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-[11px] font-mono text-textMuted block">
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#04050A] border border-white/10 focus:border-accentViolet focus:outline-none text-xs text-white font-sans placeholder:text-neutral-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-[11px] font-mono text-textMuted block">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#04050A] border border-white/10 focus:border-accentViolet focus:outline-none text-xs text-white font-sans placeholder:text-neutral-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-[11px] font-mono text-textMuted block">
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  placeholder="Internship Opportunity / Project Collaboration"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#04050A] border border-white/10 focus:border-accentViolet focus:outline-none text-xs text-white font-sans placeholder:text-neutral-600"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-[11px] font-mono text-textMuted block">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Share details about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#04050A] border border-white/10 focus:border-accentViolet focus:outline-none text-xs text-white font-sans placeholder:text-neutral-600 resize-none"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`p-3.5 rounded-2xl text-xs font-sans flex items-start gap-2.5 border ${
                    status.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                      : status.type === 'sent'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : 'bg-accentBlue/10 border-accentBlue/30 text-accentSilver'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-accentBlue shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="w-full py-3 rounded-full font-mono text-xs font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all flex items-center justify-center gap-2 shadow-luxury disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5 text-accentViolet" />
                <span>
                  {status.type === 'submitting'
                    ? 'TRANSMITTING...'
                    : hasEndpoint
                    ? 'TRANSMIT MESSAGE'
                    : 'COMPOSE IN EMAIL CLIENT'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
