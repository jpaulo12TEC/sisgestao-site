import { useId } from "react";

/** Véu tecnológico compartilhado (Produto + Método) — continuidade de fundo. */
export default function TechVeil() {
  const uid = useId().replace(/:/g, "");
  const a = `${uid}-mesh-a`;
  const b = `${uid}-mesh-b`;
  const c = `${uid}-mesh-c`;
  const soft = `${uid}-mesh-soft`;

  return (
    <div className="tech-veil" aria-hidden="true">
      <div className="tech-veil__wash" />
      <div className="tech-veil__grid" />
      <svg className="tech-veil__mesh" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={a} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0%" stopColor="#7a93b0" stopOpacity="0" />
            <stop offset="40%" stopColor="#5a7a9a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7a93b0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={b} x1="0" y1="0.2" x2="1" y2="0">
            <stop offset="0%" stopColor="#6b8cac" stopOpacity="0" />
            <stop offset="50%" stopColor="#4a6f98" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8aa4c0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={c} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#007bff" stopOpacity="0" />
            <stop offset="45%" stopColor="#5b8fd4" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#9bb4cc" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={soft} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8aa0b8" stopOpacity="0" />
            <stop offset="50%" stopColor="#6a849e" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#8aa0b8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Poucas âncoras um pouco mais presentes */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path stroke={`url(#${a})`} strokeWidth="0.45" d="M-60 120 C160 40, 340 200, 520 130 S820 20, 980 110 S1240 240, 1500 160" />
          <path stroke={`url(#${b})`} strokeWidth="0.4" d="M-50 430 C180 370, 420 520, 680 450 S1000 300, 1240 420 S1480 560, 1540 480" />
          <path stroke={`url(#${a})`} strokeWidth="0.42" d="M-40 700 C220 640, 480 780, 760 700 S1100 560, 1360 680 S1520 780, 1540 720" />
        </g>
        {/* Campo denso de hairlines */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
          <path stroke={`url(#${soft})`} strokeWidth="0.28" d="M-40 55 C180 10, 360 110, 540 60 S860 -20, 1040 55 S1280 150, 1520 80" />
          <path stroke={`url(#${soft})`} strokeWidth="0.22" d="M-40 90 C180 30, 360 150, 540 95 S860 10, 1040 90 S1280 200, 1520 120" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-50 130 C190 85, 370 190, 550 140 S870 40, 1050 130 S1290 230, 1520 160" />
          <path stroke={`url(#${soft})`} strokeWidth="0.22" d="M-50 175 C200 130, 380 240, 560 185 S860 70, 1040 165 S1300 280, 1520 200" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-40 215 C210 170, 390 275, 570 220 S870 110, 1050 210 S1310 320, 1520 245" />
          <path stroke={`url(#${b})`} strokeWidth="0.3" d="M-40 250 C200 200, 380 320, 560 265 S860 140, 1040 250 S1300 370, 1520 280" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M-55 280 C175 235, 355 350, 535 295 S835 175, 1015 285 S1275 400, 1515 315" />
          <path stroke={`url(#${soft})`} strokeWidth="0.24" d="M-60 310 C160 260, 340 380, 520 320 S800 200, 980 310 S1240 430, 1500 350" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-45 345 C185 300, 365 415, 545 360 S845 245, 1025 350 S1285 465, 1515 390" />
          <path stroke={`url(#${soft})`} strokeWidth="0.26" d="M-30 380 C180 340, 360 460, 540 410 S820 290, 1000 400 S1280 520, 1520 440" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M-50 410 C170 370, 350 485, 530 435 S810 320, 990 425 S1270 540, 1515 470" />
          <path stroke={`url(#${c})`} strokeWidth="0.28" d="M-50 490 C160 450, 360 560, 560 510 S840 390, 1040 500 S1300 610, 1520 540" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-35 520 C195 480, 395 585, 595 530 S895 415, 1095 525 S1355 640, 1520 570" />
          <path stroke={`url(#${soft})`} strokeWidth="0.22" d="M-40 545 C200 500, 400 620, 600 560 S900 440, 1100 555 S1340 670, 1520 600" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M-55 585 C185 545, 385 660, 585 600 S885 485, 1085 595 S1345 710, 1520 640" />
          <path stroke={`url(#${soft})`} strokeWidth="0.26" d="M-50 620 C180 575, 380 700, 600 640 S900 520, 1120 640 S1360 760, 1520 690" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-40 655 C210 615, 410 730, 630 670 S930 555, 1150 675 S1390 790, 1520 725" />
          <path stroke={`url(#${b})`} strokeWidth="0.28" d="M-30 760 C220 720, 420 840, 640 780 S940 660, 1140 770 S1360 880, 1540 820" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M-45 790 C205 755, 405 865, 625 810 S925 700, 1125 810 S1365 910, 1530 860" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M-40 820 C200 785, 420 900, 660 840 S960 730, 1180 840 S1400 940, 1540 890" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-50 855 C190 825, 410 930, 650 875 S950 775, 1170 875 S1390 970, 1540 925" />

          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M40 -40 C10 140, 130 290, 80 450 S0 650, 120 810 S230 950, 190 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.24" d="M100 -40 C70 140, 200 280, 150 440 S70 640, 190 800 S300 940, 260 990" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M180 -35 C150 145, 270 295, 210 455 S120 655, 250 815 S350 955, 310 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.22" d="M260 -30 C300 120, 200 280, 290 450 S400 640, 280 800 S220 940, 340 990" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M370 -45 C410 125, 300 285, 390 455 S500 645, 380 805 S320 945, 440 1000" />
          <path stroke={`url(#${b})`} strokeWidth="0.3" d="M480 -40 C520 130, 400 290, 520 450 S640 630, 500 790 S420 940, 560 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M590 -35 C630 135, 510 295, 630 455 S750 635, 610 795 S530 945, 670 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M700 -50 C760 110, 620 270, 740 430 S880 610, 760 770 S680 940, 820 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M800 -40 C840 130, 720 290, 840 450 S960 630, 820 790 S760 940, 900 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.24" d="M900 -20 C860 140, 980 300, 900 460 S780 640, 920 800 S1040 940, 960 990" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M990 -35 C950 145, 1070 305, 990 465 S870 645, 1010 805 S1130 945, 1050 1000" />
          <path stroke={`url(#${c})`} strokeWidth="0.26" d="M1080 -40 C1140 120, 1020 290, 1160 450 S1280 630, 1120 790 S1060 940, 1220 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M1170 -45 C1230 125, 1110 295, 1250 455 S1370 635, 1210 795 S1150 945, 1310 1000" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M1260 -30 C1220 150, 1320 310, 1240 480 S1120 660, 1300 820 S1380 940, 1320 980" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M1330 -40 C1290 160, 1390 320, 1310 490 S1190 670, 1370 830 S1450 950, 1390 990" />
          <path stroke={`url(#${soft})`} strokeWidth="0.22" d="M1400 -20 C1360 160, 1460 320, 1380 490 S1260 670, 1440 830 S1520 940, 1480 980" />

          <path stroke={`url(#${soft})`} strokeWidth="0.22" d="M-40 200 C240 250, 480 120, 720 210 S1040 340, 1280 230 S1480 140, 1540 210" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-30 340 C280 400, 560 260, 840 360 S1160 500, 1400 380 S1520 300, 1540 360" />
          <path stroke={`url(#${soft})`} strokeWidth="0.2" d="M-50 580 C260 520, 500 690, 760 610 S1060 480, 1300 590 S1480 700, 1540 640" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M-45 470 C250 530, 520 390, 800 490 S1120 620, 1380 510 S1520 430, 1540 490" />
          <path stroke={`url(#${soft})`} strokeWidth="0.18" d="M200 -50 C160 180, 320 360, 240 540 S160 720, 300 900 S400 1020, 360 1080" />
          <path stroke={`url(#${soft})`} strokeWidth="0.16" d="M640 -60 C700 100, 560 260, 680 420 S820 600, 700 760 S620 930, 760 990" />
          <path stroke={`url(#${soft})`} strokeWidth="0.16" d="M1520 100 C1280 160, 1040 40, 800 130 S480 260, 240 150 S40 60, -40 120" />
          <path stroke={`url(#${soft})`} strokeWidth="0.16" d="M1540 650 C1300 590, 1060 740, 820 660 S500 540, 260 650 S40 760, -40 700" />
          <path stroke={`url(#${soft})`} strokeWidth="0.16" d="M-20 150 C100 300, -20 460, 120 620 S260 800, 80 960 S-40 1080, 40 1140" />
          <path stroke={`url(#${soft})`} strokeWidth="0.16" d="M1480 -30 C1420 150, 1540 320, 1460 490 S1340 670, 1520 840 S1600 980, 1540 1040" />
        </g>
      </svg>
    </div>
  );
}
