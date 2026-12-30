import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { API_BASE_URL, siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '', // honeypot
};

export function ContactPage() {
  const { t } = useLanguage();
  const c = t.contactPage;

  usePageMeta(c.eyebrow, c.subtitle);

  const [formData, setFormData] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', referenceId: '' });

  function validate() {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = c.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = c.errors.email;
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = c.errors.subject;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = c.errors.message;
    }
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus({ type: 'loading', message: '', referenceId: '' });

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: data.message || c.errors.networkError,
          referenceId: '',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: data.message,
        referenceId: data.referenceId || '',
      });
      setFormData(INITIAL_CONTACT);
    } catch {
      setStatus({
        type: 'error',
        message: c.errors.networkError,
        referenceId: '',
      });
    }
  }

  const inputBaseClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-navy-900 placeholder:text-slate-400 transition-all focus:border-[#0B1F3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15';

  return (
    <div>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Sidebar */}
        <aside className="space-y-6 lg:col-span-5">
          <div
            data-aos="fade-up"
            className="overflow-hidden rounded-2xl border border-navy-800 bg-[#0B1F3A] text-white shadow-lg"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#E48200] via-white to-[#138808]" />
            <div className="p-6">
              <h2 className="font-heading text-xl font-bold text-white">
                {c.detailsHeading}
              </h2>
              <div className="mt-5 space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E48200] text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                      {c.emailLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-200">
                      {siteConfig.contact.email ? (
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="underline hover:text-[#FDBA74]"
                        >
                          {siteConfig.contact.email}
                        </a>
                      ) : (
                        siteConfig.contact.emailPlaceholder
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E48200] text-white">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                      {c.phoneLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-200">
                      {siteConfig.contact.phone ? (
                        <a
                          href={`tel:${siteConfig.contact.phone}`}
                          className="underline hover:text-[#FDBA74]"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      ) : (
                        siteConfig.contact.phonePlaceholder
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <NoticeBanner title={c.locationTitle}>{c.locationNotice}</NoticeBanner>

          <div
            data-aos="fade-up"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="font-heading text-lg font-bold text-navy-900">
              {t.contactExtra.routingHeading}
            </h2>
            <div className="mt-4 space-y-2.5">
              {t.contactExtra.routes.map((r) => (
                <button
                  key={r.title}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, subject: r.title }));
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: '' }));
                    }
                  }}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-colors hover:border-[#0B1F3A] hover:bg-white"
                >
                  <p className="text-xs font-bold text-navy-900">{r.title}</p>
                  <p className="mt-1 text-xs text-slate-600">{r.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Form Card */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:col-span-7"
        >
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-8">
            <h2 className="font-heading text-xl font-bold text-navy-900">
              {c.formHeading}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">{c.subtitle}</p>
          </div>

          <div className="p-6 sm:p-8">
            {status.type === 'success' && (
              <div
                className="mb-6 rounded-xl border border-india-green/40 bg-india-green-light p-4 text-sm text-navy-950"
                role="status"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-india-green" />
                  <div>
                    <p className="font-semibold">{status.message}</p>
                    {status.referenceId && (
                      <p className="mt-1 text-xs text-slate-700">
                        {c.referenceLabel} <code>{status.referenceId}</code>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {status.type === 'error' && (
              <div
                className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                role="alert"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                  <p>{status.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {c.nameLabel} <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {c.emailFieldLabel} <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {c.phoneFieldLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <Phone
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {c.subjectLabel} <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <FileText
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                >
                  {c.messageLabel} <span className="text-red-600">*</span>
                </label>
                <div className="relative mt-1.5">
                  <MessageSquare
                    className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className={inputBaseClass}
                  />
                </div>
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#13315C] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
              >
                {status.type === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4 text-[#E48200]" aria-hidden="true" />
                )}
                {status.type === 'loading' ? c.submittingBtn : c.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
