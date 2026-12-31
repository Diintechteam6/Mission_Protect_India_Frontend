import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

export function PrivacyPolicyPage() {
  const { t } = useLanguage();
  const p = t.privacy;

  usePageMeta(p.eyebrow, p.subtitle);

  return (
    <div>
      <PageHeader eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-navy-900/85 sm:px-6 sm:text-base lg:px-8">
        <section className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          {p.sections.map((section, idx) => (
            <div key={section.heading} className={idx > 0 ? 'mt-6' : ''}>
              <h2 className="font-heading text-xl font-bold text-navy-900">
                {section.heading}
              </h2>
              <p className="mt-2">{section.body}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
