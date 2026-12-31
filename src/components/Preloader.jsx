import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const SLOGANS = [
  {
    hi: 'सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास',
    en: 'Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas',
  },
  {
    hi: 'राष्ट्र प्रथम, सदैव प्रथम',
    en: 'Nation First, Always First',
  },
  {
    hi: 'विकसित भारत, आत्मनिर्भर भारत',
    en: 'Viksit Bharat, Aatmanirbhar Bharat',
  },
  {
    hi: 'एक भारत, श्रेष्ठ भारत',
    en: 'Ek Bharat, Shreshtha Bharat',
  },
];

const SLOGAN_INTERVAL_MS = 800;
const TOTAL_DURATION_MS = SLOGANS.length * SLOGAN_INTERVAL_MS;

function LotusSvg({ className = '', stroke = '#1C1917', fillSaffron = '#E86B12', fillGreen = '#096817' }) {
  return (
    <svg viewBox="0 0 120 110" fill="none" className={className} aria-hidden="true">
      {/* Center & Side Petals */}
      <path
        d="M60 12C50 28 45 46 47 64C53 68 67 68 73 64C75 46 70 28 60 12Z"
        fill={fillSaffron}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M47 64C34 55 24 41 25 25C36 28 46 39 49 54"
        fill={fillSaffron}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M73 64C86 55 96 41 95 25C84 28 74 39 71 54"
        fill={fillSaffron}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M44 68C28 66 15 57 10 43C22 42 34 48 45 60"
        fill={fillSaffron}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M76 68C92 66 105 57 110 43C98 42 86 48 75 60"
        fill={fillSaffron}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Base Leaves */}
      <path
        d="M60 66C51 74 38 78 24 76C32 67 45 64 60 66Z"
        fill={fillGreen}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M60 66C69 74 82 78 96 76C88 67 75 64 60 66Z"
        fill={fillGreen}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M60 66C56 75 56 82 60 88C64 82 64 75 60 66Z"
        fill={fillGreen}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Stem */}
      <path d="M56 86V98M64 86V98" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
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
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFEAD2] via-[#FFFAF5] to-[#FFE2C2] px-4 transition-opacity duration-450 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Mission Protect India"
    >
      {/* Top-Left Flowing Tricolor Wave */}
      <svg
        viewBox="0 0 600 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 h-32 w-72 sm:h-48 sm:w-[460px]"
        aria-hidden="true"
      >
        <path d="M0 0H520C390 120 220 140 0 210V0Z" fill="#E86B12" opacity="0.28" />
        <path d="M0 0H440C330 95 190 110 0 165V0Z" fill="#096817" />
        <path d="M0 0H395C295 82 170 95 0 140V0Z" fill="#FFFFFF" />
        <path d="M0 0H350C260 68 145 78 0 115V0Z" fill="#E86B12" />
      </svg>

      {/* Bottom-Right Flowing Tricolor Wave */}
      <svg
        viewBox="0 0 600 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 h-32 w-72 rotate-180 sm:h-48 sm:w-[460px]"
        aria-hidden="true"
      >
        <path d="M0 0H520C390 120 220 140 0 210V0Z" fill="#E86B12" opacity="0.24" />
        <path d="M0 0H430C325 90 185 105 0 155V0Z" fill="#096817" />
        <path d="M0 0H380C285 78 160 90 0 130V0Z" fill="#FFFFFF" />
        <path d="M0 0H330C245 64 135 74 0 105V0Z" fill="#E86B12" />
      </svg>

      {/* Subtle Watermark Lotus on Right */}
      <div
        className="pointer-events-none absolute right-[-40px] top-1/2 -translate-y-1/2 opacity-[0.12] sm:right-6"
        aria-hidden="true"
      >
        <LotusSvg
          className="h-64 w-64 sm:h-96 sm:w-96"
          stroke="#E86B12"
          fillSaffron="transparent"
          fillGreen="transparent"
        />
      </div>

      {/* Top-Right Lotus Emblem */}
      <div className="pointer-events-none absolute right-4 top-4 flex flex-col items-center sm:right-8 sm:top-6">
        <LotusSvg className="h-12 w-14 sm:h-16 sm:w-18" />
      </div>

      {/* Center Card Content */}
      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        {/* Modi ji Portrait with Tricolor Ring */}
        <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          <div
            className="absolute inset-0 animate-spin rounded-full bg-gradient-to-tr from-[#E86B12] via-white to-[#096817] p-1.5 shadow-md"
            style={{ animationDuration: '4s' }}
            aria-hidden="true"
          >
            <div className="h-full w-full rounded-full bg-[#FFFAF5]" />
          </div>
          <img
            src="/images/modi-loader.jpg"
            alt="Narendra Modi"
            className="relative h-32 w-32 rounded-full border-4 border-white object-cover object-top shadow-lg sm:h-40 sm:w-40"
          />
        </div>

        {/* Brand Name */}
        <h2 className="mt-5 font-heading text-2xl font-black tracking-tight text-[#1C1917] sm:text-3xl">
          {lang === 'hi' ? 'मिशन प्रोटेक्ट इंडिया' : 'Mission Protect India'}
        </h2>
        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#E86B12]">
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
        <div className="mt-3 h-2 w-56 overflow-hidden rounded-full bg-stone-200/80 shadow-inner sm:w-64">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E86B12] to-[#096817] transition-all ease-linear"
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
