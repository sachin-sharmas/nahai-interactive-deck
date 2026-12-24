"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSlide, useSteps } from "../SlideContext";
import { Count, Fold, Frame, Plus, Rise, Roll, Tick, ease, spring } from "./ui";

const STEPS = [
  ["Feasibility", "Exposure, lender and deadline review"],
  ["Contract review", "Negotiate the allocation of risk"],
  ["Program design", "Values, limits and retentions"],
  ["Submission", "Control the underwriting narrative"],
  ["Market strategy", "Solicit and track every insurer share"],
  ["Negotiation", "Challenge exclusions and inconsistencies"],
  ["Binding", "Reconcile and verify policy terms"],
  ["Administration", "One team through completion and claims"],
];

/** Slide 6: one line from first review to closeout */
export function Placement() {
  const { active } = useSlide();
  const [on, setOn] = useSteps(STEPS.length);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    if (!active || on === STEPS.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setOn(on + 1), 1300);
    return () => clearTimeout(t);
  }, [playing, active, on, setOn]);
  const play = () => { if (on === STEPS.length - 1) setOn(0); setPlaying(!playing); };
  return (
    <Frame tone="timber" title="Who owns the placement from day one?" lead="One accountable principal directs the entire engagement, with no departmental handoff of responsibility.">
      <div className="grid min-h-0 grid-cols-[auto_1fr] items-center gap-x-6 overflow-hidden fit:flex-1 fit:gap-x-12">
        <motion.span key={on} initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease }} className="w-[0.55em] text-center font-display text-[150px] leading-[0.8] font-bold text-ink/90 tabular-nums fit:text-[330px]">{on + 1}</motion.span>
        <Roll id={on}>
          <h3 className="font-display text-[42px] leading-[0.95] font-bold tracking-[-0.02em] fit:text-[92px]">{STEPS[on][0]}</h3>
          <p className="mt-3 text-xl leading-snug fit:text-[30px]">{STEPS[on][1]}</p>
        </Roll>
      </div>
      <Rise i={3} className="relative mt-6 pb-2">
        <div className="mb-2 flex items-center gap-4">
          <button onClick={play} aria-label={playing ? "Pause" : "Play all eight steps"} className="grid size-11 flex-none place-items-center rounded-full bg-ink text-white transition duration-200 hover:scale-112 active:scale-90">
            <svg viewBox="0 0 16 16" className="w-4 fill-current"><path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 1.5v13l10-6.5z"} /></svg>
          </button>
          <span className="text-lg font-bold">One accountable principal, all eight steps</span>
        </div>
        <ol className="relative grid grid-cols-2 gap-1 fit:grid-cols-8 fit:gap-0 fit:pt-4">
          <i className="absolute inset-x-0 top-2.5 hidden h-1 bg-ink/25 fit:block" />
          <motion.i animate={{ scaleX: (on + 0.5) / STEPS.length }} initial={false} transition={{ duration: 0.6, ease }} className="absolute inset-x-0 top-2.5 hidden h-1 origin-left bg-ink fit:block" />
          {STEPS.map(([name], i) => (
            <li key={name}>
              <button aria-current={on === i ? "step" : undefined} onClick={() => { setPlaying(false); setOn(i); }} className="group relative w-full py-2 text-[17px] leading-tight fit:@max-[1150px]:text-[15px] fit:pt-4 fit:text-center">
                <i className={`absolute -top-3 left-1/2 hidden size-5 -translate-x-1/2 rounded-full border-4 border-ink transition duration-300 group-hover:scale-130 fit:block ${on === i ? "scale-150 bg-white" : i < on ? "bg-ink" : "bg-timber"}`} />
                <span className={`transition-all ${on === i ? "font-extrabold" : "font-medium group-hover:font-bold"}`}>{name}</span>
              </button>
            </li>
          ))}
        </ol>
      </Rise>
    </Frame>
  );
}

const MARKETS = [
  ["Domestic specialty", "Zurich, Westchester, Great American", "Screen for wood-frame appetite, project size, geography and deductible requirements.", "bg-ink text-white"],
  ["London and international", "Lloyd’s and specialty company markets", "Explore shared and excess participations through approved wholesale channels.", "bg-teal text-white"],
  ["Wholesale trading partners", "Amwins, RT Specialty and other specialist intermediaries", "Confirm distribution access, exclusivity, remuneration and named underwriters.", "bg-timber text-ink"],
];
const EVIDENCE = ["Named insurer", "Layer", "Quoted share", "Wording", "Exclusions", "Status", "Decision owner"];

/** Slide 8: sliding panels, and a checklist to use in the room */
export function Markets() {
  const [on, setOn] = useSteps(MARKETS.length);
  const [have, setHave] = useState([]);
  const toggle = (e) => setHave((h) => (h.includes(e) ? h.filter((x) => x !== e) : [...h, e]));
  return (
    <Frame title="Global capacity without global bureaucracy" lead="Prospective domestic and international markets, subject to appetite and confirmed capacity.">
      <div className="flex min-h-0 flex-col gap-2 fit:flex-1 fit:flex-row">
        {MARKETS.map(([kind, names, text, tint], i) => (
          <Rise key={kind} i={i} className={`min-w-0 transition-[flex-grow] duration-600 ease-deck fit:basis-0 ${on === i ? "fit:grow-[2.5]" : "fit:grow"}`}>
            <button aria-expanded={on === i} onClick={() => setOn(i)} className={`flex size-full flex-col overflow-hidden p-6 ${tint}`}>
              <span className="text-[19px] leading-tight font-bold">{kind}</span>
              <strong className={`mt-4 font-display leading-[1.02] font-bold fit:mt-auto ${on === i ? "text-[34px] fit:text-[50px]" : "text-[27px] fit:text-[28px] fit:@max-[1150px]:text-[21px]"}`}>{names}</strong>
              <Fold open={on === i} className="pt-3 text-lg leading-snug fit:w-[480px] fit:@max-[1150px]:w-[340px] fit:text-xl fit:leading-snug">{text}</Fold>
            </button>
          </Rise>
        ))}
      </div>
      <Rise i={4} className="pt-5">
        <div className="flex items-baseline justify-between">
          <h3 className="text-xl font-bold">Demand the evidence</h3>
          <p aria-live="polite" className="font-semibold text-teal">{have.length} of 7 in hand</p>
        </div>
        <div className="mt-2 h-1 bg-ink/15"><motion.div initial={false} animate={{ scaleX: have.length / 7 }} transition={spring} className="h-full origin-left bg-timber" /></div>
        <div className="mt-2 grid grid-cols-2 gap-x-4 fit:flex fit:justify-between fit:@max-[1150px]:grid fit:@max-[1150px]:grid-cols-4">
          {EVIDENCE.map((e) => (
            <button key={e} role="checkbox" aria-checked={have.includes(e)} onClick={() => toggle(e)} className="flex items-center gap-2.5 py-2 text-[17px] font-medium whitespace-nowrap transition duration-200 hover:-translate-y-0.5 hover:text-teal active:scale-95">
              <Tick on={have.includes(e)} />{e}
            </button>
          ))}
        </div>
      </Rise>
    </Frame>
  );
}

const TOWER = [
  { name: "$20M xs $30M", size: 20, from: 30 },
  { name: "$10M xs $20M", size: 10, from: 20 },
  { name: "$10M xs $10M", size: 10, from: 10 },
  { name: "$8M xs $2M", size: 8, from: 2 },
  { name: "$2M primary", size: 2, from: 0 },
];
const TESTS = [
  ["Completed operations", "Duration, endorsements and aggregate treatment"],
  ["Attachment & exhaustion", "Test how each excess carrier responds above the underlying limits"],
  ["Exclusions & follow form", "Resolve carrier-specific deviations before binding"],
];

/** Slide 9: pull a layer out of the tower; accordion for the tests */
export function Ocip() {
  const { shown } = useSlide();
  /* Scrolling climbs the tower from the primary up, then opens the remaining tests. */
  const top = TOWER.length - 1;
  const [step, setStep] = useSteps(TOWER.length + TESTS.length - 1);
  const on = Math.max(0, top - step), test = Math.max(0, step - top);
  const layer = TOWER[on];
  return (
    <Frame
      tone="dark"
      title="A $50M OCIP must work as one program"
      lead="Illustrative limit. Final limits depend on exposure, contracts and lender requirements."
      source="Hypothetical structure. Each layer is subject to insurer review, actual policy terms and binding."
    >
      <div className="grid min-h-0 gap-8 fit:flex-1 fit:grid-cols-2 fit:gap-16">
        <div className="flex min-h-0 flex-col">
          <div role="group" aria-label="Liability tower, drawn to scale" className="flex h-[380px] min-h-0 flex-col gap-1 pr-8 fit:h-auto fit:flex-1 fit:pr-12">
            {TOWER.map((t, i) => (
              <motion.button
                key={t.name}
                aria-pressed={on === i}
                onClick={() => setStep(top - i)}
                initial={{ scaleY: 0, x: 0 }}
                animate={{ scaleY: shown ? 1 : 0, x: on === i ? 32 : 0 }}
                transition={{ ...spring, scaleY: { duration: 0.5, ease, delay: shown ? 0.75 + (4 - i) * 0.13 : 0.6 } }}
                style={{ flex: `${t.size} 1 0`, originY: 1 }}
                className={`flex min-h-0 items-center justify-between px-5 text-lg leading-none font-bold transition-colors duration-300 fit:text-[21px] ${on === i ? "bg-timber text-ink" : "bg-white/16 hover:bg-white/32"}`}
              >
                <span className={t.size < 3 ? "text-[15px] leading-[14px] fit:text-[15px]" : ""}>{t.name}</span>
              </motion.button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 fit:pr-12">
            <strong className="text-xl font-bold">$50M total illustrative limit</strong>
            <Roll id={on} className="text-lg text-timber">{layer.from === 0 ? "Responds first, up to $2M" : `Attaches at $${layer.from}M, exhausts at $${layer.from + layer.size}M`}</Roll>
          </div>
        </div>
        <div>
          <Rise as="h3" i={2} className="font-display text-[30px] leading-none font-bold fit:text-[34px]">Where we challenge every insurer</Rise>
          <ul className="mt-5 border-b border-white/30">
            {TESTS.map(([name, text], i) => (
              <Rise as="li" i={i + 3} key={name} className="border-t border-white/30">
                <button aria-expanded={test === i} onClick={() => setStep(top + i)} className="group w-full py-4">
                  <span className={`flex items-center justify-between text-[23px] leading-tight font-bold transition-all duration-300 group-hover:pl-3 group-hover:text-timber ${test === i ? "text-timber" : ""}`}>{name}<Plus open={test === i} /></span>
                  <Fold open={test === i} className="pt-2 text-xl leading-snug">{text}</Fold>
                </button>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* The loss climbs from the bottom layer, so the last list item fills first. */
function LossTower({ order, heading, layers, step, gapAt, children }) {
  const last = layers.length - 1;
  return (
    <Rise i={order}>
      <h3 className="text-[23px] font-bold">{heading}</h3>
      <ol className="mt-3 grid gap-1.5">
        {layers.map((text, i) => {
          const hit = step > last - i, gap = i === gapAt;
          return (
            <motion.li key={i} initial={false} animate={{ x: hit && gap ? [0, -14, 12, -8, 5, 0] : 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="relative grid h-[78px] place-items-center overflow-hidden bg-white/8 text-[21px] font-bold transition-colors hover:bg-white/16 fit:h-[84px] fit:text-2xl">
              <motion.i initial={false} animate={{ scaleY: hit ? 1 : 0 }} transition={{ duration: 0.55, ease }} className={`absolute inset-0 origin-bottom ${gap ? "bg-rust" : "bg-lagoon"}`} />
              <motion.span initial={false} animate={{ opacity: hit ? 1 : 0, y: hit ? 0 : 16 }} transition={{ duration: 0.35, delay: hit ? 0.2 : 0 }} className="relative">{text}</motion.span>
            </motion.li>
          );
        })}
      </ol>
      <p className={`mt-4 flex items-baseline gap-3 transition-opacity duration-500 ${step > last ? "" : "opacity-0"}`}>{children}</p>
    </Rise>
  );
}

/** Slide 10: run the loss, one layer at a time */
export function Hole() {
  const { active } = useSlide();
  const [step, setStep] = useSteps(4);
  const [auto, setAuto] = useState(false);
  useEffect(() => { setAuto(active); }, [active]);
  useEffect(() => {
    if (!auto) return;
    if (step >= 3) { setAuto(false); return; }
    const t = setTimeout(() => setStep(step + 1), step === 0 ? 1900 : 750);
    return () => clearTimeout(t);
  }, [auto, step, setStep]);
  const done = step === 3;
  const figure = "font-display text-[58px] leading-none font-bold tabular-nums fit:text-[76px]";
  return (
    <Frame tone="dark" title="A $50M tower can leave a $10M hole" lead="Simplified $30M loss within a hypothetical $50M tower, with a restrictive $10M layer and no drop-down.">
      <div className="grid gap-8 fit:grid-cols-2 fit:gap-12">
        <LossTower order={0} heading="Aligned policy wording" layers={["$10M paid", "$10M paid", "$10M paid"]} step={step}>
          <span className={`${figure} text-white`}>$<Count value={30} run={done} />M</span><span className="text-xl">assumed recovery</span>
        </LossTower>
        <LossTower order={2} heading="Restrictive excess wording" layers={["$10M potentially paid", "$10M potentially uninsured", "$10M potentially paid"]} step={step} gapAt={1}>
          <span className={`${figure} text-[#ff9076]`}>$<Count value={10} run={done} />M</span><span className="text-xl">potential coverage gap</span>
        </LossTower>
      </div>
      <div className="mt-auto flex flex-col items-start gap-4 pt-6 text-[17px] leading-snug text-haze fit:flex-row fit:items-center fit:gap-7 fit:pt-0">
        <button onClick={() => { setStep(0); setAuto(true); }} className="group flex flex-none items-center gap-3 rounded-md border-2 border-timber px-5 py-2.5 text-lg font-bold text-timber transition duration-200 hover:bg-timber hover:text-ink active:scale-95">
          <svg viewBox="0 0 16 16" className="w-4 fill-none stroke-current stroke-2 transition-transform duration-500 group-hover:-rotate-180" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.8-3.8M5 1v3.5h3.5" /></svg>
          Run the $30M loss again
        </button>
        <p>Illustration only: actual outcomes vary with exclusions, exhaustion, attachment, facts and applicable law.</p>
      </div>
    </Frame>
  );
}
