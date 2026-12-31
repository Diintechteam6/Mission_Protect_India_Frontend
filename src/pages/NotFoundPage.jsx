import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();
  const n = t.notFound;

  usePageMeta(n.title, n.message);

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-bold uppercase tracking-widest text-saffron-600">
        {n.eyebrow}
      </p>
      <h1 className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl">
        {n.title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-navy-900/75 sm:text-base">
        {n.message}
      </p>
      <Link
        to="/"
        className="mt-7 rounded-md bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
      >
        {n.backBtn}
      </Link>
    </div>
  );
}
