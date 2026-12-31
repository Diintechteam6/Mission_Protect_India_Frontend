import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  HeartHandshake,
  Lightbulb,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { API_BASE_URL } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_FORM = {
  fullName: '',
  city: '',
  state: '',
  mobile: '',
  email: '',
  profession: '',
  interestType: 'Volunteer',
  message: '',
  consentGiven: false,
  website: '', // honeypot
};

const CONTRIBUTION_OPTIONS = [
  { value: 'Volunteer', icon: HeartHandshake },
  { value: 'Member', icon: Users },
  { value: 'Event Support', icon: Sparkles },
  { value: 'Research/Ideas', icon: Lightbulb },
];

export function JoinUsPage() {
  const { lang, t } = useLanguage();
  const f = t.joinForm;

  usePageMeta(f.eyebrow, f.subtitle);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', referenceId: '' });

  function validate() {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = f.errors.fullName;
    }
    if (!formData.city.trim()) nextErrors.city = f.errors.city;
    if (!formData.state.trim()) nextErrors.state = f.errors.state;
    if (!/^[+]?[0-9\s-]{10,15}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = f.errors.mobile;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = f.errors.email;
    }
    if (!formData.consentGiven) {
      nextErrors.consentGiven = f.errors.consentGiven;
    }
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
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
      const response = await fetch(`${API_BASE_URL}/api/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: data.message || f.errors.networkError,
          referenceId: '',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: data.message,
        referenceId: data.referenceId || '',
      });
      setFormData(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message: f.errors.networkError,
        referenceId: '',
      });
    }
  }

  const inputBaseClass =
    'w-full rounded-xl border border-navy-900/15 bg-saffron-100/50/70 py-2.5 pl-10 pr-3.5 text-sm text-navy-900 placeholder:text-white/70 transition-all focus:border-[#E86B12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E86B12]/20';

  return (
    <div className="bg-[#FFFAF5]">
      <section className="relative flex min-h-[300px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[360px]">
        <img
          src="/images/about/intro-modi.jpg"
          alt={f.title}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#096817] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {f.eyebrow}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-black text-white sm:text-5xl">
            {f.title}
          </h1>
          <div className="mt-3 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
          <p className="mt-3 max-w-xl text-sm text-stone-200 sm:text-base">{f.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Institutional Info Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border-2 border-white shadow-md">
              <img
                src="/images/about/mission-youth.jpg"
                alt={f.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div
              data-aos="fade-up"
              className="overflow-hidden rounded-2xl border border-orange-300/40 bg-gradient-to-br from-[#E86B12] via-[#E86B12] to-[#E86B12] text-white shadow-lg"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-white via-[#096817] to-white" />
              <div className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-100">
                  {t.brandName}
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold">
                  {lang === 'hi'
                    ? 'सहभागिता के माध्यम'
                    : 'Ways You Can Contribute'}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  {lang === 'hi'
                    ? 'अपनी रुचि और क्षमता के अनुसार मिशन प्रोटेक्ट इंडिया की राष्ट्रीय पहल से जुड़ें।'
                    : 'Choose how you would like to engage with Mission Protect India’s civic and ideological initiatives.'}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {CONTRIBUTION_OPTIONS.map(({ value, icon: Icon }) => (
                    <li
                      key={value}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-slate-100"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#E86B12]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{f.interests[value]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-white/20 bg-black/20 p-4">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#096817]"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] leading-relaxed text-white/80">
                      {lang === 'hi'
                        ? 'आपकी व्यक्तिगत जानकारी पूर्णतः गोपनीय रखी जाती है और कभी सार्वजनिक नहीं की जाती।'
                        : 'Your personal details are kept strictly confidential and are never exposed publicly.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Form Card */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="overflow-hidden rounded-2xl border border-navy-900/15 bg-white shadow-lg lg:col-span-8"
          >
            <div className="border-b border-navy-900/10 bg-saffron-100/50/70 px-6 py-4 sm:px-8">
              <h2 className="font-heading text-lg font-bold text-navy-900">
                {f.title}
              </h2>
              <p className="mt-0.5 text-xs text-navy-900/70">{f.subtitle}</p>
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
                        <p className="mt-1 text-xs text-navy-900/85">
                          {f.referenceLabel} <code>{status.referenceId}</code>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  className="mb-6 rounded-xl border border-saffron-600 bg-saffron-100 p-4 text-sm text-red-900"
                  role="alert"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" />
                    <p>{status.message}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="join-website">Website</label>
                  <input
                    id="join-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                {/* Contribution Type Visual Selector */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
                    {f.interestType} <span className="text-saffron-600">*</span>
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {CONTRIBUTION_OPTIONS.map(({ value, icon: Icon }) => {
                      const selected = formData.interestType === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, interestType: value }))
                          }
                          className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-center text-xs font-semibold transition-all ${
                            selected
                              ? 'border-[#E86B12] bg-[#E86B12] text-white shadow-sm'
                              : 'border-navy-900/15 bg-saffron-100/50/70 text-navy-900/85 hover:border-navy-900/25 hover:bg-saffron-100'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              selected ? 'text-white' : 'text-navy-900/70'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-tight">{f.interests[value]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {f.fullName} <span className="text-saffron-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                      aria-hidden="true"
                    />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-saffron-600">{errors.fullName}</p>
                  )}
                </div>

                {/* City & State */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                    >
                      {f.city} <span className="text-saffron-600">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <MapPin
                        className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                        aria-hidden="true"
                      />
                      <input
                        id="city"
                        name="city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className={inputBaseClass}
                      />
                    </div>
                    {errors.city && (
                      <p className="mt-1 text-xs text-saffron-600">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="state"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                    >
                      {f.state} <span className="text-saffron-600">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <MapPin
                        className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                        aria-hidden="true"
                      />
                      <input
                        id="state"
                        name="state"
                        type="text"
                        required
                        value={formData.state}
                        onChange={handleChange}
                        className={inputBaseClass}
                      />
                    </div>
                    {errors.state && (
                      <p className="mt-1 text-xs text-saffron-600">{errors.state}</p>
                    )}
                  </div>
                </div>

                {/* Mobile & Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="mobile"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                    >
                      {f.mobile} <span className="text-saffron-600">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <Phone
                        className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                        aria-hidden="true"
                      />
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder={f.mobilePlaceholder}
                        className={inputBaseClass}
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-saffron-600">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                    >
                      {f.email} <span className="text-saffron-600">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                        aria-hidden="true"
                      />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={inputBaseClass}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-xs text-saffron-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Profession */}
                <div>
                  <label
                    htmlFor="profession"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {f.profession}
                  </label>
                  <div className="relative mt-1.5">
                    <Briefcase
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                      aria-hidden="true"
                    />
                    <input
                      id="profession"
                      name="profession"
                      type="text"
                      value={formData.profession}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
                  >
                    {f.message}
                  </label>
                  <div className="relative mt-1.5">
                    <MessageSquare
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-white/70"
                      aria-hidden="true"
                    />
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={f.messagePlaceholder}
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                {/* Consent Box */}
                <div className="rounded-xl border border-navy-900/15 bg-saffron-100/50 p-4">
                  <div className="flex items-start gap-3">
                    <input
                      id="consentGiven"
                      name="consentGiven"
                      type="checkbox"
                      checked={formData.consentGiven}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 rounded border-navy-900/25 text-[#001489] focus:ring-[#001489]"
                    />
                    <label
                      htmlFor="consentGiven"
                      className="text-xs leading-relaxed text-navy-900/85"
                    >
                      <Lock
                        className="mr-1 inline h-3.5 w-3.5 text-[#001489]"
                        aria-hidden="true"
                      />
                      {f.consentPrefix}{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-[#001489] underline"
                      >
                        {f.privacyLinkText}
                      </Link>
                      . <span className="text-saffron-600">*</span>
                    </label>
                  </div>
                  {errors.consentGiven && (
                    <p className="mt-2 text-xs text-saffron-600">{errors.consentGiven}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E86B12] to-[#E86B12] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#E86B12]/25 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
                >
                  {status.type === 'loading' && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  {status.type === 'loading' ? f.submittingBtn : f.submitBtn}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
