"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";

interface IndianArtBackgroundProps {
  scrollYProgress: MotionValue<number>;
  isRevealed: boolean;
}

export function IndianArtBackground({
  scrollYProgress,
  isRevealed,
}: IndianArtBackgroundProps) {
  // Multi-plane parallax depth transforms
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const houseY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const floraY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1F1410]">
      {/* Layer 1: Warm Golden-Hour Indian Dusk Sky & Celestial Geometric Halo */}
      <motion.div
        style={{ y: skyY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Desktop / Tablet Landscape Composition */}
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E120F" />
              <stop offset="32%" stopColor="#43231B" />
              <stop offset="65%" stopColor="#7E3D2C" />
              <stop offset="88%" stopColor="#BA6C46" />
              <stop offset="100%" stopColor="#D69564" />
            </linearGradient>

            <radialGradient id="sunHalo" cx="50%" cy="54%" r="42%">
              <stop offset="0%" stopColor="#F4C786" stopOpacity="0.88" />
              <stop offset="28%" stopColor="#DF945B" stopOpacity="0.48" />
              <stop offset="62%" stopColor="#A85138" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#43231B" stopOpacity="0" />
            </radialGradient>

            <pattern
              id="jaaliLattice"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M24 0 L48 24 L24 48 L0 24 Z"
                fill="none"
                stroke="#DEC092"
                strokeWidth="0.6"
                opacity="0.22"
              />
              <circle
                cx="24"
                cy="24"
                r="6"
                fill="none"
                stroke="#DEC092"
                strokeWidth="0.5"
                opacity="0.2"
              />
            </pattern>
          </defs>

          <rect width="1600" height="1000" fill="url(#skyGrad)" />
          <rect width="1600" height="1000" fill="url(#sunHalo)" />

          {/* Distant Misty Idukki / Western Ghats Hills */}
          <path
            d="M0 690 Q240 595 490 655 T980 630 T1380 650 L1600 620 V1000 H0 Z"
            fill="#341B15"
            opacity="0.55"
          />
          <path
            d="M0 740 Q320 660 660 720 T1240 695 L1600 725 V1000 H0 Z"
            fill="#281511"
            opacity="0.72"
          />

          {/* Ornamental Concentric Indian Sun/Moon Geometry behind the house */}
          <g transform="translate(800, 480)" opacity="0.34">
            <circle
              r="250"
              fill="none"
              stroke="#F3D6A4"
              strokeWidth="0.9"
              strokeDasharray="4 8"
            />
            <circle r="295" fill="none" stroke="#DEC092" strokeWidth="0.6" />
            <circle
              r="345"
              fill="none"
              stroke="#DEC092"
              strokeWidth="0.5"
              strokeDasharray="2 10"
            />
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1="-256"
                x2="0"
                y2="-286"
                stroke="#F3D6A4"
                strokeWidth="0.9"
                transform={`rotate(${i * 15})`}
              />
            ))}
          </g>
        </svg>

        {/* Mobile Portrait Sky & Celestial Halo */}
        <svg
          viewBox="0 0 800 1200"
          preserveAspectRatio="xMidYMid slice"
          className="block h-full w-full md:hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyGradMob" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E120F" />
              <stop offset="36%" stopColor="#43231B" />
              <stop offset="68%" stopColor="#7E3D2C" />
              <stop offset="90%" stopColor="#BA6C46" />
              <stop offset="100%" stopColor="#D69564" />
            </linearGradient>
            <radialGradient id="sunHaloMob" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#F4C786" stopOpacity="0.88" />
              <stop offset="32%" stopColor="#DF945B" stopOpacity="0.46" />
              <stop offset="68%" stopColor="#A85138" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#43231B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="1200" fill="url(#skyGradMob)" />
          <rect width="800" height="1200" fill="url(#sunHaloMob)" />
          <path
            d="M0 840 Q160 760 360 810 T800 780 V1200 H0 Z"
            fill="#341B15"
            opacity="0.58"
          />
          <path
            d="M0 890 Q240 830 500 880 T800 860 V1200 H0 Z"
            fill="#281511"
            opacity="0.74"
          />
          <g transform="translate(400, 560)" opacity="0.34">
            <circle
              r="210"
              fill="none"
              stroke="#F3D6A4"
              strokeWidth="0.9"
              strokeDasharray="4 8"
            />
            <circle r="250" fill="none" stroke="#DEC092" strokeWidth="0.6" />
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1="-216"
                x2="0"
                y2="-242"
                stroke="#F3D6A4"
                strokeWidth="0.9"
                transform={`rotate(${i * 18})`}
              />
            ))}
          </g>
        </svg>
      </motion.div>

      {/* Layer 2: Ornamental Indian Archways & Jaali Colonnade */}
      <motion.div
        style={{ y: archY }}
        className="absolute inset-0 will-change-transform"
      >
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <g opacity="0.42">
            <path
              d="M70 1000 V430 C70 340 150 300 200 260 C250 300 330 340 330 430 V1000 Z"
              fill="#2B1813"
              stroke="#C59B5F"
              strokeWidth="1.2"
            />
            <path
              d="M92 980 V445 C92 365 158 330 200 294 C242 330 308 365 308 445 V980"
              fill="url(#jaaliLattice)"
              stroke="#DEC092"
              strokeWidth="0.8"
              opacity="0.7"
            />
            <path
              d="M1270 1000 V430 C1270 340 1350 300 1400 260 C1450 300 1530 340 1530 430 V1000 Z"
              fill="#2B1813"
              stroke="#C59B5F"
              strokeWidth="1.2"
            />
            <path
              d="M1292 980 V445 C1292 365 1358 330 1400 294 C1442 330 1508 365 1508 445 V980"
              fill="url(#jaaliLattice)"
              stroke="#DEC092"
              strokeWidth="0.8"
              opacity="0.7"
            />
          </g>
          <path
            d="M360 1000 V470 C360 330 510 250 615 205 C695 170 755 125 800 88 C845 125 905 170 985 205 C1090 250 1240 330 1240 470 V1000"
            fill="none"
            stroke="#DEC092"
            strokeWidth="1.2"
            opacity="0.32"
          />
          <path
            d="M395 1000 V482 C395 352 532 276 632 232 C706 200 760 158 800 124 C840 158 894 200 968 232 C1068 276 1205 352 1205 482 V1000"
            fill="none"
            stroke="#DEC092"
            strokeWidth="0.7"
            strokeDasharray="6 6"
            opacity="0.26"
          />
        </svg>

        {/* Mobile Scalloped Central Arch */}
        <svg
          viewBox="0 0 800 1200"
          preserveAspectRatio="xMidYMid slice"
          className="block h-full w-full md:hidden"
          aria-hidden="true"
        >
          <path
            d="M70 1200 V440 C70 300 190 220 275 180 C335 150 370 118 400 92 C430 118 465 150 525 180 C610 220 730 300 730 440 V1200"
            fill="none"
            stroke="#DEC092"
            strokeWidth="1.2"
            opacity="0.35"
          />
          <path
            d="M98 1200 V452 C98 322 210 246 288 208 C342 182 374 150 400 126 C426 150 458 182 512 208 C590 246 702 322 702 452 V1200"
            fill="none"
            stroke="#DEC092"
            strokeWidth="0.7"
            strokeDasharray="6 6"
            opacity="0.26"
          />
        </svg>
      </motion.div>

      {/* Layer 3: Illustrated Kerala-Modern Courtyard Residence */}
      <motion.div
        style={{ y: houseY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Desktop Residence */}
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hearthGlow" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="#FFE0A3" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#E59A54" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6D3422" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="wallTone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5D3225" />
              <stop offset="100%" stopColor="#2F1A14" />
            </linearGradient>
            <linearGradient id="roofTone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#24130F" />
              <stop offset="100%" stopColor="#3B1E17" />
            </linearGradient>
          </defs>

          <rect x="0" y="810" width="1600" height="190" fill="#1D110D" />
          <path d="M240 810 H1360 L1440 865 H160 Z" fill="#2A1712" />
          <line
            x1="220"
            y1="810"
            x2="1380"
            y2="810"
            stroke="#C59B5F"
            strokeWidth="1"
            opacity="0.38"
          />

          <rect
            x="335"
            y="605"
            width="930"
            height="205"
            fill="url(#wallTone)"
            stroke="#C59B5F"
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />

          <path
            d="M270 618 L800 412 L1330 618 L1275 636 L800 448 L325 636 Z"
            fill="url(#roofTone)"
            stroke="#DEC092"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <path
            d="M360 605 L800 434 L1240 605"
            fill="none"
            stroke="#C59B5F"
            strokeWidth="0.8"
            opacity="0.4"
          />
          <path
            d="M800 378 V412 M786 394 L800 380 L814 394"
            stroke="#DEC092"
            strokeWidth="1.3"
            fill="none"
            opacity="0.7"
          />

          <path
            d="M718 810 V662 C718 602 882 602 882 662 V810 Z"
            fill="#1A0E0B"
            stroke="#DEC092"
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
          <path
            d="M732 810 V668 C732 618 868 618 868 668 V810 Z"
            fill="url(#hearthGlow)"
          />
          <rect
            x="764"
            y="690"
            width="32"
            height="120"
            fill="#2B1711"
            opacity="0.55"
          />
          <rect
            x="804"
            y="690"
            width="32"
            height="120"
            fill="#2B1711"
            opacity="0.55"
          />

          {[430, 565, 1035, 1170].map((x) => (
            <rect
              key={x}
              x={x - 10}
              y="632"
              width="20"
              height="178"
              fill="#291611"
              stroke="#C59B5F"
              strokeWidth="0.7"
              strokeOpacity="0.4"
            />
          ))}

          {[478, 1072].map((x) => (
            <g key={x}>
              <path
                d={`M${x} 760 V686 C${x} 662 ${x + 56} 662 ${x + 56} 686 V760 Z`}
                fill="#F0B56E"
                opacity="0.45"
                stroke="#DEC092"
                strokeWidth="0.9"
              />
              <path
                d={`M${x + 28} 668 V760 M${x} 716 H${x + 56}`}
                stroke="#2D1812"
                strokeWidth="1.2"
              />
            </g>
          ))}
        </svg>

        {/* Mobile Portrait Scaled Courtyard Home */}
        <svg
          viewBox="0 0 800 1200"
          preserveAspectRatio="xMidYMid slice"
          className="block h-full w-full md:hidden"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hearthGlowMob" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="#FFE0A3" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#E59A54" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6D3422" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="wallToneMob" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5D3225" />
              <stop offset="100%" stopColor="#2F1A14" />
            </linearGradient>
            <linearGradient id="roofToneMob" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#24130F" />
              <stop offset="100%" stopColor="#3B1E17" />
            </linearGradient>
          </defs>

          <rect x="0" y="965" width="800" height="235" fill="#1D110D" />
          <path d="M80 965 H720 L770 1020 H30 Z" fill="#2A1712" />
          <line
            x1="80"
            y1="965"
            x2="720"
            y2="965"
            stroke="#C59B5F"
            strokeWidth="1"
            opacity="0.38"
          />

          <rect
            x="130"
            y="785"
            width="540"
            height="180"
            fill="url(#wallToneMob)"
            stroke="#C59B5F"
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />

          <path
            d="M80 795 L400 625 L720 795 L680 810 L400 655 L120 810 Z"
            fill="url(#roofToneMob)"
            stroke="#DEC092"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <path
            d="M400 595 V625 M388 609 L400 597 L412 609"
            stroke="#DEC092"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />

          <path
            d="M332 965 V836 C332 786 468 786 468 836 V965 Z"
            fill="#1A0E0B"
            stroke="#DEC092"
            strokeWidth="1.3"
            strokeOpacity="0.65"
          />
          <path
            d="M344 965 V840 C344 798 456 798 456 840 V965 Z"
            fill="url(#hearthGlowMob)"
          />

          {[205, 550].map((x) => (
            <g key={x}>
              <path
                d={`M${x} 920 V855 C${x} 834 ${x + 46} 834 ${x + 46} 855 V920 Z`}
                fill="#F0B56E"
                opacity="0.45"
                stroke="#DEC092"
                strokeWidth="0.9"
              />
              <path
                d={`M${x + 23} 838 V920 M${x} 880 H${x + 46}`}
                stroke="#2D1812"
                strokeWidth="1.1"
              />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Layer 4: Foreground Stylized Indian Botanical & Palm Art Framing */}
      <motion.div
        style={{ y: floraY }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <motion.g
            animate={isRevealed ? { rotate: [-0.8, 0.8, -0.8] } : { rotate: 0 }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "80px 920px" }}
          >
            <path
              d="M40 1000 C85 820 120 640 165 450"
              stroke="#19100C"
              strokeWidth="10"
              fill="none"
            />
            <g transform="translate(162, 455)" fill="#1E261B" opacity="0.88">
              <path d="M0 0 C-95 -45 -190 -20 -255 45 C-170 25 -85 15 0 0 Z" />
              <path d="M0 0 C-75 -95 -165 -115 -245 -75 C-165 -65 -80 -35 0 0 Z" />
              <path d="M0 0 C25 -110 115 -140 205 -105 C120 -85 55 -45 0 0 Z" />
              <path d="M0 0 C95 -55 185 -35 250 30 C165 15 80 10 0 0 Z" />
              <path d="M0 0 C85 25 145 95 170 175 C115 110 60 55 0 0 Z" />
            </g>
            <path
              d="M0 880 C70 810 155 775 245 775 C175 825 95 860 0 880 Z"
              fill="#262E20"
              stroke="#C59B5F"
              strokeWidth="0.7"
              strokeOpacity="0.4"
            />
            <path
              d="M0 940 C95 890 195 880 295 900 C205 935 105 955 0 940 Z"
              fill="#192016"
              stroke="#C59B5F"
              strokeWidth="0.7"
              strokeOpacity="0.35"
            />
          </motion.g>

          <motion.g
            animate={isRevealed ? { rotate: [0.8, -0.8, 0.8] } : { rotate: 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "1520px 920px" }}
          >
            <path
              d="M1560 1000 C1510 810 1475 630 1430 435"
              stroke="#19100C"
              strokeWidth="10"
              fill="none"
            />
            <g transform="translate(1432, 440)" fill="#1E261B" opacity="0.88">
              <path d="M0 0 C95 -45 190 -20 255 45 C170 25 85 15 0 0 Z" />
              <path d="M0 0 C75 -95 165 -115 245 -75 C165 -65 80 -35 0 0 Z" />
              <path d="M0 0 C-25 -110 -115 -140 -205 -105 C-120 -85 -55 -45 0 0 Z" />
              <path d="M0 0 C-95 -55 -185 -35 -250 30 C-165 15 -80 10 0 0 Z" />
              <path d="M0 0 C-85 25 -145 95 -170 175 C-115 110 -60 55 0 0 Z" />
            </g>
            <path
              d="M1600 875 C1525 805 1440 770 1350 770 C1420 820 1500 855 1600 875 Z"
              fill="#262E20"
              stroke="#C59B5F"
              strokeWidth="0.7"
              strokeOpacity="0.4"
            />
            <path
              d="M1600 945 C1505 895 1405 885 1305 905 C1395 940 1495 960 1600 945 Z"
              fill="#192016"
              stroke="#C59B5F"
              strokeWidth="0.7"
              strokeOpacity="0.35"
            />
          </motion.g>

          {[280, 420, 1180, 1320].map((cx) => (
            <g
              key={cx}
              transform={`translate(${cx}, 868)`}
              opacity="0.55"
              stroke="#DEC092"
              strokeWidth="0.9"
              fill="#5D2D21"
            >
              <path d="M0 -24 C10 -10 10 6 0 16 C-10 6 -10 -10 0 -24 Z" />
              <path d="M0 16 C-18 8 -22 -8 -14 -18 C-4 -10 0 2 0 16 Z" />
              <path d="M0 16 C18 8 22 -8 14 -18 C4 -10 0 2 0 16 Z" />
            </g>
          ))}
        </svg>

        {/* Mobile Botanical Corner Fronds */}
        <svg
          viewBox="0 0 800 1200"
          preserveAspectRatio="xMidYMid slice"
          className="block h-full w-full md:hidden"
          aria-hidden="true"
        >
          <path
            d="M0 1040 C75 965 155 940 230 955 C155 995 75 1030 0 1040 Z"
            fill="#262E20"
            stroke="#C59B5F"
            strokeWidth="0.7"
            strokeOpacity="0.4"
          />
          <path
            d="M800 1040 C725 965 645 940 570 955 C645 995 725 1030 800 1040 Z"
            fill="#262E20"
            stroke="#C59B5F"
            strokeWidth="0.7"
            strokeOpacity="0.4"
          />
          <path
            d="M0 1120 C95 1065 190 1055 270 1085 C180 1115 90 1135 0 1120 Z"
            fill="#192016"
            stroke="#C59B5F"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />
          <path
            d="M800 1120 C705 1065 610 1055 530 1085 C620 1115 710 1135 800 1120 Z"
            fill="#192016"
            stroke="#C59B5F"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />
        </svg>
      </motion.div>

      {/* Soft editorial vignette for high text legibility over the digital art */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(26,15,11,0.42)_0%,rgba(24,14,10,0.64)_58%,rgba(17,10,7,0.84)_100%)]" />
      <div className="paper-grain pointer-events-none absolute inset-0" />
    </div>
  );
}
