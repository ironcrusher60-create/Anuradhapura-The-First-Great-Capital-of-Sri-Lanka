import { useState, type FormEvent } from 'react';
import { Code2, Mail, MessageCircle, Phone, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, WHATSAPP_DEFAULT_MESSAGE } from '../utils/heritageLogic';
import { TypewriterText } from './TypewriterText';

interface CreatorAndContactSectionProps {
  onNotify?: (message: string) => void;
}

export function CreatorAndContactSection({ onNotify }: CreatorAndContactSectionProps) {
  const { language, t, typingSoundEnabled } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = buildWhatsAppUrl('94707380188', WHATSAPP_DEFAULT_MESSAGE);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError(t.contact.validationMissing);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t.contact.validationEmail);
      return;
    }

    setError('');
    setSubmitted(true);
    onNotify?.(t.contact.notifyPrepared(trimmedName));
  };

  return (
    <div className="bg-[#F4EFE6] dark:bg-[#12100E] text-[#1C1917] dark:text-[#FBF9F5] border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
      {/* About Website Creator (#about-developer) */}
      <section id="about-developer" className="py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white dark:bg-[#1A1613] border border-[#C89D48]/40 p-8 sm:p-12 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#C89D48]/15 border border-[#C89D48]/40 flex items-center justify-center mx-auto mb-5">
              <Code2 className="w-6 h-6 text-[#8C6239] dark:text-[#D4AF37]" />
            </div>

            <p className="text-xs uppercase tracking-[0.26em] text-[#8C6239] dark:text-[#D4AF37] font-semibold">
              {t.contact.createdByLabel}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white tracking-wide">
              {t.contact.creatorName}
            </h2>
            <TypewriterText
              key={`creator-quote-${language}`}
              as="blockquote"
              text={`“${t.contact.creatorQuote}”`}
              speedMs={20}
              enableSound={typingSoundEnabled}
              className="mt-4 font-editorial italic text-xl sm:text-2xl text-stone-700 dark:text-stone-200 max-w-2xl mx-auto leading-relaxed"
            />

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#25D366] text-[#0A1F12] font-semibold text-sm hover:bg-[#2EE070] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.connectWhatsApp}</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-stone-300 dark:border-white/20 text-[#1C1917] dark:text-stone-200 text-sm font-medium hover:bg-stone-100 dark:hover:bg-white/10 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{t.contact.sendProjectInquiry}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section (#contact) */}
      <section
        id="contact"
        className="py-16 sm:py-20 border-t border-stone-200 dark:border-white/10 scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold">
              {t.contact.directContactKicker}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white">
              {t.contact.inquiryHeading}
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {t.contact.inquiryDescription}
            </p>

            <div className="pt-4 space-y-3 text-sm text-stone-700 dark:text-stone-300">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C6239] dark:text-[#D4AF37]" />
                <span className="font-mono-tabular">0707380188 (+94 70 738 0188)</span>
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#15803D] dark:text-[#25D366] hover:underline font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.chatVia}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-xl bg-white dark:bg-[#1A1613] border border-[#C89D48]/40 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#15803D] dark:text-[#25D366]" />
                <h4 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                  {t.contact.preparedTitle}
                </h4>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {t.contact.preparedDesc(name)}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      '94707380188',
                      `Hello Rusiru Thanuja! My name is ${name} (${email}). ${message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#25D366] text-[#0A1F12] font-semibold text-xs sm:text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.contact.openWhatsApp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 rounded-md border border-stone-300 dark:border-white/20 text-xs sm:text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#1A1613] border border-stone-200 dark:border-white/10 space-y-4 shadow-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs text-stone-600 dark:text-stone-300 mb-1.5"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#FBF9F5] dark:bg-black/35 border border-stone-200 dark:border-white/15 text-sm text-[#1C1917] dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none focus:border-[#B68D40]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs text-stone-600 dark:text-stone-300 mb-1.5"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#FBF9F5] dark:bg-black/35 border border-stone-200 dark:border-white/15 text-sm text-[#1C1917] dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none focus:border-[#B68D40]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs text-stone-600 dark:text-stone-300 mb-1.5"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FBF9F5] dark:bg-black/35 border border-stone-200 dark:border-white/15 text-sm text-[#1C1917] dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none focus:border-[#B68D40]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-amber-600 dark:text-amber-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C89D48] text-[#12100E] font-semibold text-sm hover:bg-[#DFB764] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.sendInquiryButton}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Premium Museum Footer */}
      <footer className="py-10 pb-24 sm:pb-24 border-t border-stone-200 dark:border-white/10 text-xs text-stone-500 dark:text-stone-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            {t.contact.footerCopyright}{' '}
            <span className="text-[#1C1917] dark:text-stone-200 font-medium">
              {t.contact.footerCreator}
            </span>
          </p>
          <p className="font-sinhala text-stone-600 dark:text-stone-300">
            {t.contact.footerTagline}
          </p>
        </div>
      </footer>
    </div>
  );
}

export function WhatsAppFloat() {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl('94707380188', WHATSAPP_DEFAULT_MESSAGE);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contact.connectWhatsApp}
      data-testid="whatsapp-float-btn"
      className="pointer-events-auto inline-flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full bg-[#25D366] text-[#07190E] font-semibold text-sm shadow-xl hover:bg-[#2EE070] transition-transform duration-200 hover:scale-105 animate-slow-float"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">{t.contact.whatsAppButton}</span>
    </a>
  );
}

