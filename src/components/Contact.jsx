import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent, profileMeta } from '../data/portfolioData';
import { api } from '../lib/api';
import { Reveal } from './Motion';

export default function Contact() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].contact;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileMeta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profileMeta.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSent(false);

    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError(t.form.errorRequired);
      return;
    }

    setSending(true);
    try {
      await api.sendMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err.message || t.form.errorServer);
    } finally {
      setSending(false);
    }
  };

  const buildWhatsappHref = () => {
    const parts = [];
    if (name.trim()) parts.push(`${lang === 'fr' ? 'Bonjour Delor Christ, je suis' : 'Hi Delor Christ, I am'} ${name.trim()}.`);
    if (message.trim()) parts.push(message.trim());
    if (parts.length === 0) {
      parts.push(
        lang === 'fr'
          ? 'Bonjour Delor Christ, je souhaite discuter d’un projet avec vous.'
          : 'Hi Delor Christ, I would like to discuss a project with you.'
      );
    }
    return `${profileMeta.whatsappHref}?text=${encodeURIComponent(parts.join('\n\n'))}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-[#B4F000]/70 bg-[#121616] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Info Column */}
          <Reveal x={-20} y={0} className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-5 bg-[#B4F000]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A9A9] sm:text-base">
              {t.subtitle}
            </p>

            {/* Contact Details */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#262E2E] bg-[#181D1D] p-4">
                <a
                  href={`mailto:${profileMeta.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-white hover:text-[#B4F000]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#B4F000]" />
                  <span className="truncate">{profileMeta.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t.copyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262E2E] bg-[#121616] px-3 py-2 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#B4F000] hover:text-[#B4F000]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B4F000]" />
                      <span>{t.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={profileMeta.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-[#262E2E] bg-[#181D1D] p-4 text-sm font-medium text-white transition-colors hover:border-[#B4F000]/50 hover:text-[#B4F000]"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#B4F000]" />
                <span>{profileMeta.phone}</span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-[#262E2E] bg-[#181D1D] p-4 text-sm font-medium text-[#CBD5E1]">
                <MapPin className="h-5 w-5 shrink-0 text-[#B4F000]" />
                <span>{profileMeta.location}</span>
              </div>
            </div>

            {/* Socials + CV Download */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={profileMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#262E2E] bg-[#181D1D] px-4 text-xs font-semibold text-white transition-colors hover:border-[#B4F000] hover:text-[#B4F000]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profileMeta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#262E2E] bg-[#181D1D] px-4 text-xs font-semibold text-white transition-colors hover:border-[#B4F000] hover:text-[#B4F000]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profileMeta.cvPath}
                download="CV-Bagui-Serge.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#B4F000]/50 bg-[#181D1D] px-4 text-xs font-semibold text-[#B4F000] transition-colors hover:bg-[#B4F000] hover:text-[#0E1111]"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadCv}</span>
              </a>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal x={20} y={0} delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]"
                  >
                    {t.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="w-full rounded-lg border border-[#262E2E] bg-[#0E1111] px-4 py-3 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#B4F000] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]"
                  >
                    {t.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.form.emailPlaceholder}
                    className="w-full rounded-lg border border-[#262E2E] bg-[#0E1111] px-4 py-3 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#B4F000] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]"
                >
                  {t.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.form.messagePlaceholder}
                  className="w-full resize-y rounded-lg border border-[#262E2E] bg-[#0E1111] px-4 py-3 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#B4F000] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="mt-4 text-sm font-medium text-red-400">
                  {error}
                </p>
              )}

              {sent && (
                <p role="status" className="mt-4 text-sm font-medium text-[#B4F000]">
                  {t.form.sentNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B4F000] px-6 py-3 text-sm font-semibold text-[#0E1111] transition-colors duration-200 hover:bg-[#C8FF1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? t.form.sending : t.form.submit}</span>
                </motion.button>

                <motion.a
                  href={buildWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#B4F000] bg-transparent px-6 py-3 text-sm font-semibold text-[#B4F000] transition-colors duration-200 hover:bg-[#B4F000] hover:text-[#0E1111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F000] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.form.whatsapp}</span>
                </motion.a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
