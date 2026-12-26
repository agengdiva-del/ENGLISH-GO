import React from "react";

export function GraduationCapLogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      <path d="M32 6L4 19L32 32L60 19L32 6Z" fill="#0F2942" />
      <path d="M32 6L60 19L32 32V6Z" fill="#183F66" />
      <path d="M14 24.5V35.5C14 38.5 22 42 32 42C42 42 50 38.5 50 35.5V24.5L32 33L14 24.5Z" fill="#1D72F3" />
      <path d="M53 22V35" stroke="#F7C631" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="53" cy="36.5" r="3" fill="#F7C631" />
    </svg>
  );
}

export function StudentAvatar({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#DCEBFF" />
      <circle cx="32" cy="32" r="29" fill="#EBF3FF" />
      <path d="M14 57C16.5 46.5 23.5 42 32 42C40.5 42 47.5 46.5 50 57" fill="#1D72F3" />
      <path d="M27 42L32 49L37 42" fill="#FFFFFF" />
      <rect x="27" y="34" width="10" height="10" rx="4" fill="#F6C8A5" />
      <circle cx="32" cy="26" r="11" fill="#FAD7BD" />
      <path d="M21 24C21 16.5 26 12 32 12C38.5 12 43 16.5 43 24C41 21 37 19.5 32 19.5C27 19.5 23 21 21 24Z" fill="#1B3252" />
      <circle cx="28" cy="26.5" r="1.5" fill="#0F2942" />
      <circle cx="36" cy="26.5" r="1.5" fill="#0F2942" />
      <path d="M28.5 31C30 32.5 34 32.5 35.5 31" stroke="#B96E52" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function RobotBuddyAvatar({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#EBF3FF" />
      <line x1="32" y1="10" x2="32" y2="17" stroke="#1D72F3" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="9" r="3.5" fill="#38BDF8" />
      <rect x="13" y="25" width="5" height="14" rx="2.5" fill="#1D72F3" />
      <rect x="46" y="25" width="5" height="14" rx="2.5" fill="#1D72F3" />
      <rect x="16" y="16" width="32" height="29" rx="13" fill="#FFFFFF" stroke="#CFE0F7" strokeWidth="2" />
      <rect x="20" y="21" width="24" height="15" rx="7.5" fill="#0F2942" />
      <circle cx="27" cy="28.5" r="3" fill="#38BDF8" />
      <circle cx="37" cy="28.5" r="3" fill="#38BDF8" />
      <path d="M28 40C30.5 41.8 33.5 41.8 36 40" stroke="#1D72F3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LondonOwlScene({ className = "w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 300" fill="none" className={className} aria-label="Ilustrasi burung hantu EnglishGo di London">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7EAFF" />
          <stop offset="100%" stopColor="#F5F9FF" />
        </linearGradient>
      </defs>
      <rect width="360" height="300" rx="24" fill="url(#skyGrad)" />

      {/* Soft Clouds */}
      <ellipse cx="66" cy="52" rx="44" ry="18" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="95" cy="46" rx="26" ry="16" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="290" cy="44" rx="46" ry="18" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="265" cy="52" rx="30" ry="14" fill="#FFFFFF" fillOpacity="0.85" />

      {/* City Skyline Silhouette */}
      <path d="M0 240H360V300H0V240Z" fill="#CBDDF5" />
      <rect x="15" y="165" width="42" height="75" rx="3" fill="#DCE9FA" />
      <rect x="65" y="185" width="38" height="55" rx="3" fill="#D2E2F7" />
      <rect x="210" y="175" width="44" height="65" rx="3" fill="#DCE9FA" />

      {/* Big Ben on Right */}
      <g transform="translate(262, 42)">
        <rect x="14" y="54" width="46" height="150" fill="#E3B979" />
        <rect x="18" y="60" width="38" height="40" rx="3" fill="#F2D199" />
        {/* Clock face */}
        <circle cx="37" cy="80" r="14" fill="#FFFDF7" stroke="#8C6239" strokeWidth="2.5" />
        <line x1="37" y1="80" x2="37" y2="71" stroke="#0F2942" strokeWidth="2" strokeLinecap="round" />
        <line x1="37" y1="80" x2="43" y2="83" stroke="#0F2942" strokeWidth="2" strokeLinecap="round" />
        {/* Spire */}
        <polygon points="11,54 37,20 63,54" fill="#465D75" />
        <polygon points="24,36 37,4 50,36" fill="#32475C" />
        <line x1="37" y1="0" x2="37" y2="8" stroke="#F7C631" strokeWidth="2.5" />
        {/* Tower details */}
        <rect x="22" y="110" width="8" height="24" rx="2" fill="#C49556" />
        <rect x="33" y="110" width="8" height="24" rx="2" fill="#C49556" />
        <rect x="44" y="110" width="8" height="24" rx="2" fill="#C49556" />
        <rect x="22" y="144" width="8" height="32" rx="2" fill="#C49556" />
        <rect x="33" y="144" width="8" height="32" rx="2" fill="#C49556" />
        <rect x="44" y="144" width="8" height="32" rx="2" fill="#C49556" />
      </g>

      {/* Red Double-Decker London Bus on Left */}
      <g transform="translate(10, 152)">
        <rect x="0" y="12" width="112" height="72" rx="12" fill="#DC2626" />
        <rect x="8" y="20" width="20" height="18" rx="3" fill="#DBEAFE" />
        <rect x="32" y="20" width="20" height="18" rx="3" fill="#DBEAFE" />
        <rect x="56" y="20" width="20" height="18" rx="3" fill="#DBEAFE" />
        <rect x="80" y="20" width="22" height="18" rx="3" fill="#DBEAFE" />
        <rect x="8" y="46" width="20" height="18" rx="3" fill="#BFDBFE" />
        <rect x="32" y="46" width="20" height="18" rx="3" fill="#BFDBFE" />
        <rect x="56" y="46" width="20" height="18" rx="3" fill="#BFDBFE" />
        <rect x="84" y="46" width="18" height="28" rx="3" fill="#991B1B" />
        <rect x="4" y="40" width="104" height="4" fill="#F7C631" />
        <circle cx="24" cy="84" r="11" fill="#1E293B" />
        <circle cx="24" cy="84" r="5" fill="#94A3B8" />
        <circle cx="84" cy="84" r="11" fill="#1E293B" />
        <circle cx="84" cy="84" r="5" fill="#94A3B8" />
      </g>

      {/* Classic Streetlamp */}
      <g transform="translate(36, 98)">
        <rect x="10" y="28" width="4" height="118" fill="#1E293B" />
        <rect x="6" y="140" width="12" height="8" rx="2" fill="#0F172A" />
        <polygon points="4,28 20,28 17,12 7,12" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
        <polygon points="3,12 21,12 12,4" fill="#0F172A" />
      </g>

      {/* Road / Ground */}
      <rect x="0" y="242" width="360" height="58" fill="#475569" />
      <rect x="0" y="242" width="360" height="6" fill="#94A3B8" />

      {/* Center Mascot Owl with Graduation Cap & Book */}
      <g transform="translate(96, 62)">
        {/* Owl Body */}
        <ellipse cx="84" cy="116" rx="54" ry="58" fill="#7C5134" />
        <ellipse cx="84" cy="126" rx="38" ry="42" fill="#F7DEC3" />
        {/* Feather pattern */}
        <path d="M68 112Q74 117 80 112M88 112Q94 117 100 112M76 126Q84 132 92 126" stroke="#D3A77C" strokeWidth="2.5" strokeLinecap="round" />

        {/* Owl Head */}
        <circle cx="84" cy="64" r="44" fill="#8C5B3A" />
        {/* Ear tufts */}
        <path d="M44 42L56 30L64 46Z" fill="#7C5134" />
        <path d="M124 42L112 30L104 46Z" fill="#7C5134" />

        {/* Big Owl Eyes */}
        <circle cx="65" cy="64" r="19" fill="#FFFFFF" stroke="#6B4429" strokeWidth="3" />
        <circle cx="103" cy="64" r="19" fill="#FFFFFF" stroke="#6B4429" strokeWidth="3" />
        <circle cx="67" cy="64" r="10.5" fill="#0F2942" />
        <circle cx="101" cy="64" r="10.5" fill="#0F2942" />
        <circle cx="63" cy="60" r="3.5" fill="#FFFFFF" />
        <circle cx="97" cy="60" r="3.5" fill="#FFFFFF" />

        {/* Beak */}
        <polygon points="77,72 91,72 84,84" fill="#F59E0B" />

        {/* Graduation Cap */}
        <path d="M54 32V22C54 18 114 18 114 22V32C114 36 54 36 54 32Z" fill="#1E293B" />
        <polygon points="84,4 36,19 84,33 132,19" fill="#0F172A" />
        <line x1="120" y1="22" x2="125" y2="42" stroke="#F7C631" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="125" cy="44" r="3.5" fill="#F7C631" />

        {/* Wings holding book */}
        <ellipse cx="32" cy="134" rx="14" ry="24" transform="rotate(-18 32 134)" fill="#6B4429" />
        <ellipse cx="136" cy="134" rx="14" ry="24" transform="rotate(18 136 134)" fill="#6B4429" />

        {/* Open Blue Book */}
        <g transform="translate(34, 118)">
          <path d="M6 14C6 8 42 4 50 14V76C42 66 6 70 6 76V14Z" fill="#1D72F3" stroke="#1557C0" strokeWidth="2" />
          <path d="M94 14C94 8 58 4 50 14V76C58 66 94 70 94 76V14Z" fill="#2563EB" stroke="#1557C0" strokeWidth="2" />
          <text x="50" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Better
          </text>
          <text x="50" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            English
          </text>
          <text x="50" y="62" textAnchor="middle" fill="#FDE047" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Brighter You
          </text>
        </g>
      </g>
    </svg>
  );
}

export function LibertyBannerIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="libSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CFE5FF" />
          <stop offset="100%" stopColor="#9BC4F5" />
        </linearGradient>
      </defs>
      <rect width="220" height="140" fill="url(#libSky)" />
      <ellipse cx="55" cy="36" rx="42" ry="14" fill="#FFFFFF" fillOpacity="0.65" />
      <ellipse cx="145" cy="112" rx="68" ry="18" fill="#FFFFFF" fillOpacity="0.45" />
      {/* Statue of Liberty */}
      <g transform="translate(115, 10)">
        {/* Torch arm */}
        <path d="M40 52L28 18L35 16L48 48Z" fill="#5D9E93" />
        <rect x="25" y="11" width="9" height="8" rx="1" fill="#467C73" />
        <path d="M29.5 2C33 6 33 11 29.5 12C26 11 26 6 29.5 2Z" fill="#F59E0B" />
        {/* Crown rays */}
        <path d="M48 34L42 22M52 32L50 18M58 32L59 18M64 34L69 21M68 38L77 28" stroke="#5D9E93" strokeWidth="2.5" strokeLinecap="round" />
        {/* Head & Robe */}
        <circle cx="58" cy="44" r="10" fill="#6BB0A5" />
        <path d="M44 54C44 50 72 50 72 54L80 130H36L44 54Z" fill="#5D9E93" />
        <path d="M46 66L72 88M43 82L74 106M41 98L76 122" stroke="#458278" strokeWidth="2" />
        {/* Tablet */}
        <rect x="64" y="64" width="14" height="20" rx="2" transform="rotate(-10 64 64)" fill="#7EC2B7" stroke="#458278" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function NewOpportunitiesScene({ className = "w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 155" fill="none" className={className} aria-label="Ilustrasi perjalanan menuju peluang baru">
      <defs>
        <linearGradient id="sunriseSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="60%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>
      <rect width="360" height="155" rx="20" fill="url(#sunriseSky)" />

      {/* Sun */}
      <circle cx="176" cy="78" r="28" fill="#FBBF24" fillOpacity="0.65" />
      <circle cx="176" cy="78" r="18" fill="#FEF08A" />

      {/* Distant Mountains */}
      <polygon points="60,122 142,46 218,122" fill="#8FB3D9" />
      <polygon points="142,46 164,74 148,70 132,76 124,66" fill="#FFFFFF" />
      <polygon points="150,122 238,38 334,122" fill="#6E94BD" />
      <polygon points="238,38 265,68 244,62 225,70 216,60" fill="#FFFFFF" />

      {/* Rolling Hills & Winding Path */}
      <path d="M0 112Q90 95 190 112T360 106V155H0V112Z" fill="#70A35E" />
      <path d="M0 124Q110 112 220 128T360 122V155H0V124Z" fill="#88BA72" />
      <path d="M108 155C122 132 158 122 184 108C194 103 198 104 190 112C168 128 148 138 144 155Z" fill="#E3C499" />

      {/* Hiker with Backpack */}
      <g transform="translate(52, 54)">
        <rect x="10" y="64" width="7" height="28" rx="3" fill="#1E293B" />
        <rect x="20" y="62" width="7" height="30" rx="3" fill="#0F172A" />
        <rect x="0" y="28" width="16" height="28" rx="6" fill="#2563EB" />
        <path d="M12 26C12 22 28 22 28 26L30 64H10L12 26Z" fill="#0F2942" />
        <circle cx="21" cy="14" r="9" fill="#F3C3A1" />
        <path d="M12 13C12 7 29 6 30 14C26 11 16 11 12 13Z" fill="#1E293B" />
        <line x1="34" y1="38" x2="36" y2="92" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Wooden Signpost "NEW OPPORTUNITIES" */}
      <g transform="translate(232, 60)">
        <rect x="44" y="42" width="8" height="44" fill="#78350F" />
        <rect x="0" y="4" width="102" height="44" rx="5" fill="#D9A875" stroke="#925A2C" strokeWidth="2" />
        <text x="51" y="22" textAnchor="middle" fill="#451A03" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
          NEW
        </text>
        <text x="51" y="37" textAnchor="middle" fill="#451A03" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
          OPPORTUNITIES
        </text>
      </g>
    </svg>
  );
}

export function OwlProgressBanner({ className = "w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 150" fill="none" className={className} aria-label="Practice makes progress">
      <defs>
        <linearGradient id="progSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>
      <rect width="360" height="150" rx="20" fill="url(#progSky)" />
      {/* Soft Skyline */}
      <rect x="14" y="88" width="28" height="62" fill="#BFDBFE" />
      <rect x="48" y="72" width="32" height="78" fill="#93C5FD" fillOpacity="0.6" />
      <rect x="275" y="76" width="32" height="74" fill="#93C5FD" fillOpacity="0.6" />
      <rect x="314" y="92" width="30" height="58" fill="#BFDBFE" />

      {/* Cute Owl on Left */}
      <g transform="translate(52, 24)">
        <ellipse cx="52" cy="84" rx="40" ry="42" fill="#7C5134" />
        <ellipse cx="52" cy="92" rx="26" ry="29" fill="#F7DEC3" />
        <circle cx="52" cy="48" r="32" fill="#8C5B3A" />
        <circle cx="38" cy="48" r="14" fill="#FFFFFF" stroke="#6B4429" strokeWidth="2.5" />
        <circle cx="66" cy="48" r="14" fill="#FFFFFF" stroke="#6B4429" strokeWidth="2.5" />
        <circle cx="40" cy="48" r="7.5" fill="#0F2942" />
        <circle cx="64" cy="48" r="7.5" fill="#0F2942" />
        <circle cx="37" cy="45" r="2.5" fill="#FFFFFF" />
        <circle cx="61" cy="45" r="2.5" fill="#FFFFFF" />
        <polygon points="46,55 58,55 52,65" fill="#F59E0B" />
        {/* Cap */}
        <polygon points="52,2 14,16 52,28 90,16" fill="#0F172A" />
        <rect x="30" y="18" width="44" height="10" rx="3" fill="#1E293B" />
        <line x1="82" y1="18" x2="86" y2="34" stroke="#F7C631" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Sign Board */}
      <g transform="translate(152, 32)">
        <rect x="0" y="0" width="166" height="86" rx="14" fill="#FFFBEB" stroke="#E2E8F0" strokeWidth="2" />
        <text x="83" y="34" textAnchor="middle" fill="#0F2942" fontSize="17" fontWeight="700" fontStyle="italic" fontFamily="Lora, Georgia, serif">
          “Practice
        </text>
        <text x="83" y="54" textAnchor="middle" fill="#0F2942" fontSize="17" fontWeight="700" fontStyle="italic" fontFamily="Lora, Georgia, serif">
          makes
        </text>
        <text x="83" y="74" textAnchor="middle" fill="#1D72F3" fontSize="17" fontWeight="700" fontStyle="italic" fontFamily="Lora, Georgia, serif">
          progress!”
        </text>
      </g>
    </svg>
  );
}

export function AchievementShield({
  variant,
  unlocked = true,
}: {
  variant: "streak" | "lesson" | "vocab" | "speaking";
  unlocked?: boolean;
}) {
  const palettes = {
    streak: { outer: "#EF4444", inner: "#F97316", stroke: "#DC2626" },
    lesson: { outer: "#3B82F6", inner: "#1D72F3", stroke: "#1D4ED8" },
    vocab: { outer: "#10B981", inner: "#059669", stroke: "#047857" },
    speaking: { outer: "#FACC15", inner: "#EAB308", stroke: "#CA8A04" },
  };
  const p = palettes[variant];

  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      className={`w-14 h-16 transition-opacity ${unlocked ? "opacity-100" : "opacity-40 grayscale"}`}
      aria-hidden="true"
    >
      <path
        d="M32 3L58 14V36C58 51.5 46.8 62.5 32 69C17.2 62.5 6 51.5 6 36V14L32 3Z"
        fill={p.outer}
        stroke={p.stroke}
        strokeWidth="2.5"
      />
      <path
        d="M32 9L52 17.5V35.5C52 48 43.2 57 32 62.5C20.8 57 12 48 12 35.5V17.5L32 9Z"
        fill={p.inner}
      />
      {variant === "streak" && (
        <path
          d="M33 20C33 20 42 28 42 36C42 41.5 37.5 46 32 46C26.5 46 22 41.5 22 36C22 31.5 25 27.5 27 26C26.5 29 28.5 31 30 31C29 26.5 31 22 33 20Z"
          fill="#FFFBEB"
        />
      )}
      {variant === "lesson" && (
        <path
          d="M21 24H30C31.2 24 32 25 32 26V44C32 43 31 42 29.5 42H21V24ZM43 24H34C32.8 24 32 25 32 26V44C32 43 33 42 34.5 42H43V24Z"
          fill="#FFFFFF"
        />
      )}
      {variant === "vocab" && (
        <g>
          <rect x="20" y="26" width="24" height="16" rx="4" fill="#FFFFFF" />
          <text x="32" y="37" textAnchor="middle" fill="#047857" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            ABC
          </text>
        </g>
      )}
      {variant === "speaking" && (
        <g>
          <rect x="27" y="21" width="10" height="16" rx="5" fill="#FFFFFF" />
          <path d="M23 33C23 38 27 42 32 42C37 42 41 38 41 33M32 42V47M27 47H37" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
