"use client";
import { motion, useMotionValueEvent, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useSlide, useSteps } from "../SlideContext";
import { Count, Frame, Rise, spring } from "./ui";

/* Bottom of the tower first. */
const LAYERS = [
  { name: "$100M primary", shares: [25, 25, 25, 25] },
  { name: "$100M xs $100M", shares: [25, 25, 50] },
  { name: "$100M xs $200M", shares: [50, 50] },
  { name: "$100M xs $300M", shares: [50, 50] },
];

/* Slabs are drawn in a shallow isometric view: x runs down-right, y down-left, z up. */
const LEN = 500, DEPTH = 130, HIGH = 50, RISE = 0.2, GAP = 20;
const at = (x, y, z) => `${(DEPTH * 0.9 + x - y * 0.9).toFixed(1)},${(x * RISE + y * 0.32 - z).toFixed(1)}`;
const face = (...p) => p.map((q) => at(...q)).join(" ");

function Block({ from, to, fill, tint }) {
  const h = HIGH * fill;
  return (
    <>
      <polygon points={face([from, DEPTH, 0], [to, DEPTH, 0], [to, DEPTH, HIGH], [from, DEPTH, HIGH])} className={tint} />
      <polygon points={face([to, 0, 0], [to, DEPTH, 0], [to, DEPTH, HIGH], [to, 0, HIGH])} className="fill-[#173f45]" />
      <polygon points={face([from, 0, HIGH], [to, 0, HIGH], [to, DEPTH, HIGH], [from, DEPTH, HIGH])} className={fill > 0.99 ? "fill-[#f0c587]" : "fill-[#6fa5a5]"} />
      {fill > 0 && (
        <>
          <polygon points={face([from, DEPTH, 0], [to, DEPTH, 0], [to, DEPTH, h], [from, DEPTH, h])} className="fill-timber" />
          <polygon points={face([to, 0, 0], [to, DEPTH, 0], [to, DEPTH, h], [to, 0, h])} className="fill-[#a86f25]" />
        </>
      )}
    </>
  );
}

/* On its own, so only the tower redraws while the loss is moving. */
function Tower({ loss, shown, pick }) {
  const [level, setLevel] = useState(0);
  const [hover, setHover] = useState(null);
  const eased = useSpring(0, { stiffness: 90, damping: 20 });
  useEffect(() => { eased.set(loss); }, [loss, eased]);
  useMotionValueEvent(eased, "change", (v) => setLevel(Math.max(0, Math.min(400, v))));
  return (
    <svg viewBox="-176 -72 806 440" className="w-full overflow-visible fit:h-full" role="group" aria-label="Four stacked layers of $100M">
      {LAYERS.map(({ name, shares }, i) => {
        const fill = Math.max(0, Math.min(1, level / 100 - i));
        const lit = hover === i;
        let x = 0;
        return (
          <motion.g
            key={name}
            role="button"
            aria-label={`${name}. Test a loss of $${(i + 1) * 100}M`}
            initial={{ opacity: 0, y: (3 - i) * (HIGH + GAP) + 110 }}
            animate={shown ? { opacity: 1, y: (3 - i) * (HIGH + GAP), x: lit ? -22 : 0 } : { opacity: 0, y: (3 - i) * (HIGH + GAP) + 110 }}
            transition={{ ...spring, stiffness: 150, delay: shown && hover === null && level === 0 ? 0.8 + i * 0.16 : 0 }}
            onClick={() => pick(i + 1)}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            className="cursor-pointer outline-none"
          >
            <text x="-20" y={DEPTH * 0.32 - 12} textAnchor="end" className={`text-[19px] font-bold transition-colors ${lit || fill > 0 ? "fill-timber" : "fill-white"}`}>{name}</text>
            {shares.map((s, j) => {
              const from = x, to = x + (s / 100) * LEN - 5;
              x += (s / 100) * LEN;
              const mid = (from + to) / 2;
              return (
                <g key={j}>
                  <Block from={from} to={to} fill={fill} tint={j % 2 ? "fill-[#2f6b6f]" : "fill-[#27595e]"} />
                  <text transform={`matrix(1 ${RISE} 0 1 ${mid} ${mid * RISE + DEPTH * 0.32 - HIGH / 2 + 7})`} textAnchor="middle" className={`text-[21px] font-bold ${fill > 0.55 ? "fill-ink" : "fill-white"}`}>${s}M</text>
                </g>
              );
            })}
          </motion.g>
        );
      })}
    </svg>
  );
}

/** Slide 7: drag a loss through the tower */
export default function Capacity() {
  const { shown } = useSlide();
  const [step, setStep] = useSteps(5);
  const [loss, setLoss] = useState(0);
  useEffect(() => setLoss(step * 100), [step]);

  const reached = LAYERS.filter((_, i) => loss > i * 100);
  const insurers = reached.reduce((n, l) => n + l.shares.length, 0);
  const change = (v) => { setLoss(v); if (v % 100 === 0) setStep(v / 100); };

  return (
    <Frame
      tone="dark"
      title="The $400M capacity case, layer by layer"
      lead="A hypothetical shared and layered property placement. Insurer participations in $M."
      source="Hypothetical only. Insured values, perils, deductibles, shares, wording and capacity require confirmation."
    >
      <div className="grid min-h-0 gap-8 fit:flex-1 fit:grid-cols-[34fr_66fr] fit:gap-10">
        <Rise className="flex flex-col fit:pb-3">
          <label htmlFor="loss" className="text-xl font-bold">Test a loss</label>
          <output htmlFor="loss" className="mt-1 font-display text-[88px] leading-none font-bold tracking-[-0.03em] text-timber tabular-nums fit:text-[128px]">${loss}M</output>
          <input id="loss" type="range" min={0} max={400} step={5} value={loss} onChange={(e) => change(+e.target.value)} className="slider mt-3" style={{ "--v": `${loss / 4}%` }} />
          <div className="flex justify-between text-[15px] text-haze"><span>$0M</span><span>$400M total</span></div>
          <dl className="mt-6 grid grid-cols-2 gap-6 fit:mt-auto">
            <div><dt className="text-[17px] leading-tight text-haze">Layers reached</dt><dd className="font-display text-[46px] leading-tight font-bold"><Count value={reached.length} /> <span className="text-2xl text-haze">of 4</span></dd></div>
            <div><dt className="text-[17px] leading-tight text-haze">Participations reached</dt><dd className="font-display text-[46px] leading-tight font-bold"><Count value={insurers} /> <span className="text-2xl text-haze">of 11</span></dd></div>
          </dl>
          <p className="mt-2 text-[15px] text-haze">11 illustrative insurer participations across four layers</p>
        </Rise>
        <Tower loss={loss} shown={shown} pick={setStep} />
      </div>
    </Frame>
  );
}
