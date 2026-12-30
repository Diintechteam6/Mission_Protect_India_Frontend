import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          <div>
            <h2 className="font-heading text-lg font-bold text-white">
              {t.brandName}
            </h2>
            <p className="mt-1 text-sm font-medium text-saffron-500">
              {t.footer.taglinePrimary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {t.footer.taglineSecondary}
            </p>
            <p className="mt-4 rounded-md border border-navy-700 bg-navy-900/70 p-3 text-xs leading-relaxed text-slate-300">
              {t.footer.disclaimer}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.navigationHeading}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 transition-colors hover:text-saffron-500"
                  >
                    {t.nav[item.path] || item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/first-honouree"
                  className="text-slate-300 transition-colors hover:text-saffron-500"
                >
                  {t.footer.honoureeLink}
                </Link>
              </li>
              <li>
                <Link
                  to="/join-us"
                  className="text-slate-300 transition-colors hover:text-saffron-500"
                >
                  {t.joinUs}
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-300 transition-colors hover:text-saffron-500"
                >
                  {t.footer.privacyLink}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.channelsHeading}
            </h3>
            <ul className="mt-4 space-y-2 break-words text-sm">
              <li>
                <span className="text-slate-400">{t.footer.emailLabel} </span>
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-slate-200 underline hover:text-saffron-500"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="text-slate-200">
                    {siteConfig.contact.emailPlaceholder}
                  </span>
                )}
              </li>
              <li>
                <span className="text-slate-400">{t.footer.phoneLabel} </span>
                {siteConfig.contact.phone ? (
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="text-slate-200 underline hover:text-saffron-500"
                  >
                    {siteConfig.contact.phone}
                  </a>
                ) : (
                  <span className="text-slate-200">
                    {siteConfig.contact.phonePlaceholder}
                  </span>
                )}
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t.footer.socialLabel}
              </p>
              <ul className="mt-2 space-y-1.5 break-words text-xs text-slate-300">
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.name}>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-saffron-500"
                      >
                        {social.name}
                      </a>
                    ) : (
                      <span>
                        {social.name}: {social.placeholderLabel}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              {t.footer.privacyLink}
            </Link>
            <Link to="/contact" className="hover:text-white">
              {t.footer.contactLink}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
