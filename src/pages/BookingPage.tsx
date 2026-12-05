import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { LanguageCode, TourOptionId } from '../types/site';

interface BookingFormState {
  tour: TourOptionId;
  date: string;
  time: string;
  passengers: string;
  tourLanguage: LanguageCode;
  name: string;
  email: string;
  phone: string;
  pickup: 'no' | 'yes';
  pickupLocation: string;
  duration: string;
  places: string;
  notes: string;
  consent: boolean;
}

const TIME_SLOTS = [
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingPage() {
  const { lang, selectedTour, navigate, t } = useSite();

  const [form, setForm] = useState<BookingFormState>({
    tour: selectedTour,
    date: '',
    time: '10:00',
    passengers: '2',
    tourLanguage: lang,
    name: '',
    email: '',
    phone: '',
    pickup: 'no',
    pickupLocation: '',
    duration: '2h',
    places: '',
    notes: '',
    consent: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, tour: selectedTour }));
  }, [selectedTour]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    const today = getTodayIso();

    if (!form.date) {
      nextErrors.date = t.form.err.required;
    } else if (form.date < today) {
      nextErrors.date = t.form.err.date;
    }

    if (!form.time) {
      nextErrors.time = t.form.err.required;
    }

    const pax = Number(form.passengers);
    if (!form.passengers || Number.isNaN(pax) || pax < 1 || pax > 6) {
      nextErrors.passengers = t.form.err.passengers;
    }

    if (!form.name.trim()) {
      nextErrors.name = t.form.err.required;
    }

    if (!form.email.trim()) {
      nextErrors.email = t.form.err.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = t.form.err.email;
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = t.form.err.required;
    } else if (phoneDigits.length < 7) {
      nextErrors.phone = t.form.err.phone;
    }

    if (form.pickup === 'yes' && !form.pickupLocation.trim()) {
      nextErrors.pickupLocation = t.form.err.required;
    }

    if (!form.consent) {
      nextErrors.consent = t.form.err.consent;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildBookingText = (): string => {
    const lines = [
      `${SITE_CONFIG.brand} — ${t.booking.h1}`,
      `────────────────────`,
      `${t.form.tour}: ${t.form.tourOpt[form.tour]}`,
      `${t.form.date}: ${form.date}`,
      `${t.form.time}: ${form.time}`,
      `${t.form.passengers}: ${form.passengers}`,
      `${t.form.language}: ${t.form.langOpt[form.tourLanguage]}`,
      `${t.form.pickup}: ${form.pickup === 'yes' ? `${t.form.yes} (${form.pickupLocation.trim()})` : t.form.no}`,
    ];

    if (form.tour === 'custom') {
      lines.push(`${t.form.duration}: ${form.duration}`);
      if (form.places.trim()) {
        lines.push(`${t.form.places}: ${form.places.trim()}`);
      }
    }

    lines.push(
      `${t.form.name}: ${form.name.trim()}`,
      `${t.form.email}: ${form.email.trim()}`,
      `${t.form.phone}: ${form.phone.trim()}`
    );

    if (form.notes.trim()) {
      lines.push(`${t.form.notes}: ${form.notes.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedMessage(buildBookingText());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const resetForm = () => {
    setSubmittedMessage(null);
    setErrors({});
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.booking.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            {t.booking.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.booking.intro}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Form or Confirmation Summary */}
          <div className="lg:col-span-7">
            {submittedMessage ? (
              <div className="p-7 sm:p-9 rounded-xl border border-slate-200 bg-[#EEF3F9] space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0E2A4D] text-white flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                      {t.form.okTitle}
                    </h2>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {t.form.okText}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-5 space-y-2">
                  <p className="text-xs font-semibold text-[#1A4B84]">
                    {t.form.summaryTitle}
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.form.openWhatsapp}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={buildMailtoUrl(`${SITE_CONFIG.brand} — ${t.booking.h1}`, submittedMessage)}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0E2A4D] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t.form.sendEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copied ? t.form.copied : t.form.copyMessage}</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-sm font-semibold text-[#1A4B84] hover:text-[#0E2A4D] underline underline-offset-4 cursor-pointer"
                  >
                    {t.form.again}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white space-y-6"
              >
                <p className="text-xs sm:text-sm text-slate-600 bg-[#EEF3F9] p-4 rounded-lg border border-slate-200/80">
                  {t.booking.notice}
                </p>

                {/* Tour Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-tour" className="block text-sm font-semibold text-[#0E2A4D]">
                    {t.form.tour}
                  </label>
                  <select
                    id="booking-tour"
                    value={form.tour}
                    onChange={(e) =>
                      setForm({ ...form, tour: e.target.value as TourOptionId })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                  >
                    {(Object.keys(t.form.tourOpt) as TourOptionId[]).map((key) => (
                      <option key={key} value={key}>
                        {t.form.tourOpt[key]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Custom Tour Extras */}
                {form.tour === 'custom' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-[#FAFAFA] border border-slate-200">
                    <div className="space-y-1.5">
                      <label htmlFor="booking-duration" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.duration}
                      </label>
                      <select
                        id="booking-duration"
                        value={form.duration}
                        onChange={(e) => setForm({ ...form, duration: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                      >
                        <option value="1h30">1h30</option>
                        <option value="2h">2h</option>
                        <option value="3h">3h</option>
                        <option value="4h">4h</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="booking-places" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.places}
                      </label>
                      <input
                        id="booking-places"
                        type="text"
                        value={form.places}
                        onChange={(e) => setForm({ ...form, places: e.target.value })}
                        placeholder={t.form.placesPlaceholder}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="booking-date" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.date} *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIso()}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#1A4B84] focus:outline-none"
                    />
                    {errors.date && (
                      <p className="text-xs text-red-600">{errors.date}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="booking-time" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.time} *
                    </label>
                    <select
                      id="booking-time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#1A4B84] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p className="text-xs text-red-600">{errors.time}</p>
                    )}
                  </div>
                </div>

                {/* Passengers & Tour Language */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="booking-pax" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.passengers} *
                    </label>
                    <select
                      id="booking-pax"
                      value={form.passengers}
                      onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#1A4B84] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={String(n)}>
                          {n}
                        </option>
                      ))}
                    </select>
                    {errors.passengers && (
                      <p className="text-xs text-red-600">{errors.passengers}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="booking-lang" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.language}
                    </label>
                    <select
                      id="booking-lang"
                      value={form.tourLanguage}
                      onChange={(e) =>
                        setForm({ ...form, tourLanguage: e.target.value as LanguageCode })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                    >
                      {(Object.keys(t.form.langOpt) as LanguageCode[]).map((key) => (
                        <option key={key} value={key}>
                          {t.form.langOpt[key]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="booking-name" className="block text-sm font-semibold text-[#0E2A4D]">
                      {t.form.name} *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="booking-email" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.email} *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.phone} *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+351 9..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#1A4B84] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Hotel Pickup */}
                <div className="space-y-3">
                  <span className="block text-sm font-semibold text-[#0E2A4D]">
                    {t.form.pickup}
                  </span>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, pickup: 'no', pickupLocation: '' })}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                        form.pickup === 'no'
                          ? 'bg-[#0E2A4D] text-white border-[#0E2A4D]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {t.form.no}
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, pickup: 'yes' })}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                        form.pickup === 'yes'
                          ? 'bg-[#0E2A4D] text-white border-[#0E2A4D]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {t.form.yes}
                    </button>
                  </div>

                  {form.pickup === 'yes' && (
                    <div className="space-y-1.5 pt-1">
                      <label htmlFor="booking-pickup-location" className="block text-sm font-semibold text-[#0E2A4D]">
                        {t.form.pickupLocation} *
                      </label>
                      <input
                        id="booking-pickup-location"
                        type="text"
                        value={form.pickupLocation}
                        onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                        placeholder={t.form.pickupPlaceholder}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                      />
                      {errors.pickupLocation && (
                        <p className="text-xs text-red-600">{errors.pickupLocation}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#0E2A4D]">
                    {t.form.notes}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder={t.form.notesPlaceholder}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A4B84] focus:outline-none"
                  />
                </div>

                {/* Privacy Consent */}
                <div className="space-y-1.5">
                  <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0E2A4D] focus:ring-[#1A4B84]"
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
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.form.submitWhatsapp}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Conditions & Direct WhatsApp */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                {t.booking.condTitle}
              </h2>
              <dl className="divide-y divide-slate-200 text-sm">
                {t.booking.cond.map((c) => (
                  <div key={c.t} className="py-3.5 space-y-1">
                    <dt className="font-semibold text-[#0E2A4D]">{c.t}</dt>
                    <dd className="text-slate-600 leading-relaxed">{c.d}</dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 border-t border-slate-200 space-y-1">
                <h3 className="text-sm font-semibold text-[#0E2A4D]">
                  {t.booking.childTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.booking.childText}
                </p>
              </div>
            </div>

            <div className="p-7 rounded-xl border border-slate-200 bg-[#0E2A4D] text-white space-y-4">
              <h2 className="font-display text-xl font-semibold">
                {t.booking.whatsappDirectTitle}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                {t.booking.whatsappDirectText}
              </p>
              <a
                href={buildWhatsAppUrl(
                  `${SITE_CONFIG.brand} — ${t.form.tourOpt[form.tour]}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#071A31] bg-white hover:bg-[#EEF3F9] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp ({SITE_CONFIG.phone})</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
