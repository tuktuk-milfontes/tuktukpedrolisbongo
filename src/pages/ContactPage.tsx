import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';

export function ContactPage() {
  const { navigate, t } = useSite();
  const [mapLoaded, setMapLoaded] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
    consent?: string;
  }>({});
  const [sentText, setSentText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = t.form.err.required;
    if (!email.trim()) {
      nextErrors.email = t.form.err.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.form.err.email;
    }
    if (!message.trim()) nextErrors.message = t.form.err.required;
    if (!consent) nextErrors.consent = t.form.err.consent;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const lines = [
      `${SITE_CONFIG.brand} — ${t.contact.eyebrow}`,
      `${t.form.name}: ${name.trim()}`,
      `${t.form.email}: ${email.trim()}`,
    ];
    if (phone.trim()) lines.push(`${t.form.phone}: ${phone.trim()}`);
    lines.push(`${t.form.message}: ${message.trim()}`);

    setSentText(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!sentText) return;
    try {
      await navigator.clipboard.writeText(sentText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.contact.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            {t.contact.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.contact.intro}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Contact Channels Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] hover:border-[#1A4B84] transition-colors space-y-2"
            >
              <Phone className="w-5 h-5 text-[#1A4B84]" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500">{t.contact.phone}</p>
              <p className="text-base font-semibold text-[#0E2A4D] tabular-nums">
                {SITE_CONFIG.phone}
              </p>
            </a>

            <a
              href={buildWhatsAppUrl(`${SITE_CONFIG.brand} — Lisbon Private Tours`)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] hover:border-[#1A4B84] transition-colors space-y-2"
            >
              <MessageCircle className="w-5 h-5 text-[#1A4B84]" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500">{t.contact.whatsapp}</p>
              <p className="text-base font-semibold text-[#0E2A4D] tabular-nums inline-flex items-center gap-1.5">
                <span>{SITE_CONFIG.phone}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </p>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] hover:border-[#1A4B84] transition-colors space-y-2"
            >
              <Mail className="w-5 h-5 text-[#1A4B84]" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500">{t.contact.email}</p>
              <p className="text-base font-semibold text-[#0E2A4D] break-all">
                {SITE_CONFIG.email}
              </p>
            </a>

            <a
              href={SITE_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] hover:border-[#1A4B84] transition-colors space-y-2"
            >
              <Instagram className="w-5 h-5 text-[#1A4B84]" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500">{t.contact.instagram}</p>
              <p className="text-base font-semibold text-[#0E2A4D] inline-flex items-center gap-1.5">
                <span>{SITE_CONFIG.instagramHandle}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </p>
            </a>

            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] hover:border-[#1A4B84] transition-colors space-y-2"
            >
              <MapPin className="w-5 h-5 text-[#1A4B84]" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500">{t.contact.meeting}</p>
              <p className="text-sm sm:text-base font-semibold text-[#0E2A4D]">
                {SITE_CONFIG.address}
              </p>
            </a>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-2">
              <Clock className="w-5 h-5 text-[#1A4B84]" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500">{t.contact.hours}</p>
              <p className="text-base font-semibold text-[#0E2A4D] tabular-nums">
                {t.contact.hoursValue}
              </p>
            </div>
          </div>

          {/* Map Consent + Quick Message Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Map with privacy consent */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                {t.contact.mapConsentTitle}
              </h2>
              {mapLoaded ? (
                <div className="overflow-hidden rounded-xl border border-slate-200 h-80 sm:h-96 bg-slate-100">
                  <iframe
                    title={SITE_CONFIG.address}
                    src={SITE_CONFIG.mapsEmbed}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-[#EEF3F9] p-8 h-80 sm:h-96 flex flex-col items-center justify-center text-center space-y-4">
                  <MapPin className="w-8 h-8 text-[#1A4B84]" aria-hidden="true" />
                  <div className="space-y-1 max-w-sm">
                    <p className="font-semibold text-[#0E2A4D]">{SITE_CONFIG.address}</p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.contact.mapConsent}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors cursor-pointer"
                    >
                      {t.contact.loadMap}
                    </button>
                    <a
                      href={SITE_CONFIG.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0E2A4D] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
                    >
                      <span>{t.contact.mapBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Contact Form */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                {t.contact.formTitle}
              </h2>

              {sentText ? (
                <div className="p-7 rounded-xl border border-slate-200 bg-[#EEF3F9] space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#0E2A4D] text-white flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-semibold text-[#0E2A4D]">
                        {t.form.okContactTitle}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {t.form.okContactText}
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 bg-white p-4 rounded-lg border border-slate-200">
                    {sentText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(sentText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.form.openWhatsapp}</span>
                    </a>
                    <a
                      href={buildMailtoUrl(`${SITE_CONFIG.brand} — ${t.contact.eyebrow}`, sentText)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0E2A4D] bg-white border border-slate-300 rounded-lg"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{t.form.sendEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copied ? t.form.copied : t.form.copyMessage}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSentText(null);
                      setMessage('');
                    }}
                    className="text-sm font-semibold text-[#1A4B84] underline underline-offset-4 cursor-pointer"
                  >
                    {t.form.again}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-6 sm:p-7 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-4"
                >
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.name} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.email} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.phone}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#1A4B84] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.message} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.form.messagePlaceholder}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0E2A4D]"
                      />
                      <span>
                        {t.form.consent}{' '}
                        <button
                          type="button"
                          onClick={() => navigate('privacy')}
                          className="font-semibold text-[#1A4B84] underline underline-offset-2 cursor-pointer"
                        >
                          {t.form.privacy}
                        </button>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-xs text-red-600">{errors.consent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.form.contactSubmitWhatsapp}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
