import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';

  const footerLinks = [
    { path: '/', label: t.nav['/'] },
    { path: '/about', label: t.nav['/about'] },
    { path: '/campaigns', label: t.nav['/campaigns'] },
    { path: '/modi-ansh', label: t.nav['/modi-ansh'] },
    { path: '/national-security', label: t.nav['/national-security'] },
    { path: '/expressways', label: isHi ? 'एक्सप्रेसवे व हाईवे' : 'Expressways' },
    { path: '/media', label: t.nav['/media'] },
    { path: '/contact', label: t.nav['/contact'] },
  ];

  return (
    <footer className="bg-[#1C1917] text-stone-300">
      {/* Top Tricolor Accent */}
      <div
        className="h-1.5 w-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Top Brand + Quick CTA Bar */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-stone-800 pb-8 md:flex-row md:items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2 shadow-md transition-transform hover:scale-[1.01]"
          >
            <div className="flex h-9 w-14 shrink-0 items-center justify-center overflow-hidden">
              <img
                src="/images/mpi-logo.png"
                alt={t.brandName}
                className="h-full w-full scale-[1.6] object-contain"
              />
            </div>
            <h2 className="font-heading text-base font-black text-[#1C1917] sm:text-lg">
              {t.brandName}
            </h2>
          </Link>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/join-us"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E86B12] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#D25A08] sm:text-sm"
            >
              <span>{t.joinUs}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#096817] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#075212] sm:text-sm"
            >
              <span>{t.footer.contactLink}</span>
            </Link>
          </div>
        </div>

        {/* Main 3-Column Grid */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: About & Disclaimer */}
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-stone-300">
              {t.footer.taglineSecondary}
            </p>
            <p className="mt-4 rounded-2xl border border-stone-800 bg-stone-900/70 p-4 text-xs leading-relaxed text-stone-400">
              {t.footer.disclaimer}
            </p>
          </div>

          {/* Column 2: Quick Pages */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              {t.footer.navigationHeading}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {footerLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-1.5 text-stone-300 transition-colors hover:text-[#E86B12]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E86B12]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              {t.footer.channelsHeading}
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 text-stone-300 hover:text-[#E86B12]"
                >
                  <Mail className="h-4 w-4 text-[#E86B12]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              )}
              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-2.5 text-stone-300 hover:text-[#E86B12]"
                >
                  <Phone className="h-4 w-4 text-[#E86B12]" aria-hidden="true" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              )}
              <div className="flex items-center gap-2.5 text-stone-300">
                <MapPin className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>{isHi ? 'नई दिल्ली, भारत' : 'New Delhi, India'}</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {siteConfig.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-stone-700 bg-stone-800/80 px-3 py-1.5 text-xs font-semibold text-stone-200 transition-colors hover:border-[#E86B12] hover:text-[#E86B12]"
                    >
                      {social.name}
                    </a>
                  ) : (
                    <Link
                      key={social.name}
                      to="/contact"
                      className="rounded-lg border border-stone-800 bg-stone-900/60 px-3 py-1.5 text-xs font-medium text-stone-400 transition-colors hover:border-[#E86B12] hover:text-white"
                    >
                      {social.name}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-stone-800 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center sm:pr-40">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-[#E86B12]">
              {t.footer.privacyLink}
            </Link>
            <Link to="/admin" className="hover:text-[#E86B12]">
              {isHi ? 'एडमिन पैनल' : 'Admin'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
