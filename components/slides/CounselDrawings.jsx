"use client";
import { motion } from "motion/react";
import { spring } from "./ui";

/* One diagram per issue on the independent counsel slide. Each assembles itself when opened. */
const pop = (i) => ({ initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 }, transition: { ...spring, delay: i * 0.09 } });
const draw = (i, duration = 0.6) => ({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration, delay: i * 0.09 } });
const Rows = ({ x, y, widths, gap = 18 }) => widths.map((w, i) => <motion.path key={i} {...draw(i + 2, 0.4)} className="stroke-ink/30 stroke-4" d={`M${x} ${y + i * gap}h${w}`} />);
const label = "fill-ink text-[19px] font-bold";

export const DRAWINGS = [
  <g key="contract">
    <motion.rect {...pop(0)} className="fill-paper" x="80" y="6" width="220" height="260" />
    <Rows x={104} y={36} widths={[100, 170, 150]} />
    {["Indemnity", "Insurance"].map((t, i) => (
      <motion.g key={t} {...pop(4 + i * 2)}><rect className="fill-timber" x="96" y={90 + i * 56} width="188" height="48" /><text className={label} x="110" y={121 + i * 56}>{t}</text></motion.g>
    ))}
    <Rows x={104} y={222} widths={[170, 120]} />
  </g>,
  <g key="policy">
    <motion.g {...pop(0)}><rect className="fill-lagoon" x="16" y="52" width="160" height="180" /><text className="fill-white text-[19px] font-bold" x="30" y="86">Certificate</text></motion.g>
    <motion.g {...pop(2)}><rect className="fill-paper" x="146" y="10" width="206" height="252" /><text className={label} x="168" y="48">Policy</text></motion.g>
    <Rows x={168} y={76} widths={[160, 140, 162, 124, 154, 146, 90]} gap={24} />
  </g>,
  <g key="tower">
    {[204, 142, 80, 18].map((y, i) => (
      <motion.rect key={y} {...pop(i * 1.5)} className={i === 2 ? "fill-rust" : "fill-lagoon"} x={i === 2 ? 142 : 92} y={y} width="196" height="56" />
    ))}
  </g>,
  <g key="frame" className="fill-none">
    <motion.path {...draw(0, 0.9)} className="stroke-timber stroke-[13]" d="M30 254H350M30 30H350M100 92H280" />
    <motion.path {...draw(2, 0.9)} className="stroke-timber stroke-[9]" d="M42 250V34M100 250V34M280 250V34M338 250V34M145 250V190M190 250V190M235 250V190M145 90V34M235 90V34M100 190H280" />
    <motion.path {...draw(9, 0.3)} className="stroke-ink stroke-5" d="M194 80l-9 9 10 5-9 12" />
    <motion.circle {...draw(11, 0.5)} className="stroke-[#ff9076] stroke-5" cx="190" cy="92" r="40" />
  </g>,
];
