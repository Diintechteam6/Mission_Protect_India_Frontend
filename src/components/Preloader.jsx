import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const SLOGANS = [
  {
    hi: 'राष्ट्र प्रथम, सदैव प्रथम',
    en: 'Nation First, Always First',
  },
  {
    hi: 'एक भारत, श्रेष्ठ भारत',
    en: 'Ek Bharat, Shreshtha Bharat',
  },
  {
    hi: 'सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास',
    en: 'Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas',
  },
  {
    hi: 'विकसित भारत, आत्मनिर्भर भारत',
    en: 'Viksit Bharat, Aatmanirbhar Bharat',
  },
];

const SLOGAN_INTERVAL_MS = 800;
const TOTAL_DURATION_MS = SLOGANS.length * SLOGAN_INTERVAL_MS;

function MpiShieldSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M40 6L12 18V38C12 56.4 24 71.2 40 76C56 71.2 68 56.4 68 38V18L40 6Z"
        fill="#1C1917"
        stroke="#E86B12"
        strokeWidth="3.5"
      />
      <path d="M24 27H56" stroke="#E86B12" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M24 40H56" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M24 53H56" stroke="#096817" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="40" cy="40" r="4" fill="#1C1917" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export function Preloader() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [sloganIndex, setSloganIndex] = useState(0);
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    const startTimer = setTimeout(() => setProgress(100), 40);

    const sloganTimer = setInterval(() => {
      setSloganIndex((prev) => (prev + 1) % SLOGANS.length);
    }, SLOGAN_INTERVAL_MS);

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, TOTAL_DURATION_MS);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, TOTAL_DURATION_MS + 450);

    return () => {
      clearTimeout(startTimer);
      clearInterval(sloganTimer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const current = SLOGANS[sloganIndex];

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-stone-100 px-4 transition-opacity duration-450 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Mission Protect India"
    >
      {/* Top Tricolor Accent Bar */}
      <div
        className="fixed inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#E86B12] via-white to-[#096817]"
        aria-hidden="true"
      />

      {/* Top-Right MPI Shield Emblem */}
      <div className="pointer-events-none absolute right-5 top-5 sm:right-8 sm:top-7">
        <MpiShieldSvg className="h-11 w-11 sm:h-14 sm:w-14" />
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          <div
            className="absolute inset-0 animate-spin rounded-full bg-gradient-to-tr from-[#E86B12] via-stone-200 to-[#096817] p-1 shadow-md"
            style={{ animationDuration: '4s' }}
            aria-hidden="true"
          >
            <div className="h-full w-full rounded-full bg-white" />
          </div>
          <img
            src="/images/modi-loader.jpg"
            alt="Narendra Modi"
            className="relative h-32 w-32 rounded-full border-4 border-white object-cover object-top shadow-lg sm:h-40 sm:w-40"
          />
        </div>

        <h2 className="mt-5 font-heading text-2xl font-black tracking-tight text-[#1C1917] sm:text-3xl">
          {lang === 'hi' ? 'मिशन प्रोटेक्ट इंडिया' : 'Mission Protect India'}
        </h2>
        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-stone-600">
          {lang === 'hi' ? 'राष्ट्र प्रथम | सुरक्षा सर्वोपरि' : 'Nation First | Security Supreme'}
        </p>

        {/* Swapping Slogans */}
        <div className="mt-4 flex min-h-[64px] items-center justify-center">
          <div key={sloganIndex} className="animate-slogan-swap">
            <p className="text-base font-bold text-[#1C1917] sm:text-lg">
              “{current.hi}”
            </p>
            {lang !== 'hi' && (
              <p className="mt-1 text-xs font-medium text-stone-600 sm:text-sm">
                {current.en}
              </p>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-1.5 w-56 overflow-hidden rounded-full bg-stone-200 sm:w-64">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E86B12] via-[#1C1917] to-[#096817] transition-all ease-linear"
            style={{
              width: `${progress}%`,
              transitionDuration: `${TOTAL_DURATION_MS}ms`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
