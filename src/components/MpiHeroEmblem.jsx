export function MpiHeroEmblem() {
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center">
      {/* Soft ambient glow behind emblem */}
      <div
        className="absolute inset-6 rounded-full bg-gradient-to-tr from-saffron-500/15 via-navy-900/5 to-india-green/15 blur-2xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Mission Protect India Emblem"
        className="relative z-10 h-auto w-full drop-shadow-xl"
      >
        <defs>
          <linearGradient id="saffronGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF9933" />
            <stop offset="100%" stopColor="#D96B00" />
          </linearGradient>
          <linearGradient id="navyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#13315C" />
            <stop offset="100%" stopColor="#08172C" />
          </linearGradient>
          <linearGradient id="greenGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#15803D" />
            <stop offset="100%" stopColor="#138808" />
          </linearGradient>
        </defs>

        {/* Outer soft ring */}
        <circle cx="210" cy="195" r="158" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <circle
          cx="210"
          cy="195"
          r="146"
          fill="none"
          stroke="url(#saffronGrad)"
          strokeWidth="3"
          strokeDasharray="10 6"
          opacity="0.7"
        />

        {/* Top Chakra-inspired Crest */}
        <circle cx="210" cy="54" r="22" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="2.5" />
        <circle cx="210" cy="54" r="14" fill="none" stroke="#1D447D" strokeWidth="1.5" />
        <circle cx="210" cy="54" r="3.5" fill="#0B1F3A" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x2 = 210 + Math.cos(angle) * 14;
          const y2 = 54 + Math.sin(angle) * 14;
          return (
            <line
              key={i}
              x1="210"
              y1="54"
              x2={x2}
              y2={y2}
              stroke="#1D447D"
              strokeWidth="1.2"
            />
          );
        })}

        {/* Sunburst rays behind shield */}
        <path
          d="M210 92 L226 122 L194 122 Z M155 110 L182 132 L162 146 Z M265 110 L258 146 L238 132 Z"
          fill="url(#saffronGrad)"
          opacity="0.85"
        />

        {/* Central Shield */}
        <path
          d="M210 104 L124 134 V206 C124 268 161 312 210 330 C259 312 296 268 296 206 V134 L210 104 Z"
          fill="url(#navyGrad)"
          stroke="url(#saffronGrad)"
          strokeWidth="5"
        />
        <path
          d="M210 116 L136 142 V204 C136 258 168 296 210 314 C252 296 284 258 284 204 V142 L210 116 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.3"
        />

        {/* Tricolor bands inside shield */}
        <path d="M152 170 H268" stroke="#FF9933" strokeWidth="7" strokeLinecap="round" />
        <path d="M152 192 H268" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <path d="M152 214 H268" stroke="#138808" strokeWidth="7" strokeLinecap="round" />

        {/* Central Chakra Emblem */}
        <circle cx="210" cy="192" r="15" fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="210" cy="192" r="5" fill="#FF9933" />

        {/* Shield Motto */}
        <text
          x="210"
          y="258"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="Inter, sans-serif"
        >
          NATION FIRST
        </text>
        <text
          x="210"
          y="278"
          textAnchor="middle"
          fill="#FF9933"
          fontSize="11"
          fontWeight="600"
          letterSpacing="1.5"
          fontFamily="Inter, sans-serif"
        >
          SECURITY • UNITY
        </text>

        {/* Tricolor Swooshes at Base */}
        <path
          d="M78 300 Q145 344 210 326 Q275 344 342 300"
          fill="none"
          stroke="url(#saffronGrad)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M88 310 Q148 352 210 335 Q272 352 332 310"
          fill="none"
          stroke="url(#greenGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Bottom Banner */}
        <rect x="64" y="338" width="292" height="44" rx="22" fill="#0B1F3A" />
        <rect
          x="67"
          y="341"
          width="286"
          height="38"
          rx="19"
          fill="none"
          stroke="#F28500"
          strokeWidth="1.5"
        />
        <text
          x="210"
          y="365"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="800"
          letterSpacing="1.8"
          fontFamily="Merriweather, Georgia, serif"
        >
          MISSION PROTECT INDIA
        </text>

        {/* Sub-pill */}
        <rect
          x="105"
          y="390"
          width="210"
          height="22"
          rx="11"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <text
          x="210"
          y="405"
          textAnchor="middle"
          fill="#0B1F3A"
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="Inter, sans-serif"
        >
          ★ राष्ट्र प्रथम • सुरक्षा सर्वोपरि ★
        </text>
      </svg>
    </div>
  );
}
