"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSlide, useSteps } from "../SlideContext";
import { Count, Fold, Frame, Photo, Plus, Rise, Roll, ease } from "./ui";

const QUESTIONS = [
  ["Client priority", "Will Align command leadership attention when competing demands arise?"],
  ["Decision authority", "Who can make decisions without another internal approval?"],
  ["Market access", "Which insurers will actually commit capacity to this particular risk?"],
  ["Technical work", "Who negotiates policy language and reconciles the layers?"],
  ["Execution", "Who owns the work when a financing or construction deadline approaches?"],
  ["Accountability", "Can Align reach a principal with authority and an ownership stake?"],
];

/** Slide 2: accordion */
export function Questions() {
  const [open, setOpen] = useSteps(QUESTIONS.length);
  return (
    <Frame
      title="How important is Align to its broker?"
      lead="Gallagher reported $13.94B in 2025 global revenue. What priority would Align command?"
      source="Source: Arthur J. Gallagher & Co., 2025 Annual Report, consolidated total revenue (including reimbursements)."
    >
      <ul className="border-b border-ink/20">
        {QUESTIONS.map(([name, question], i) => {
          const on = open === i;
          return (
            <Rise as="li" i={i} key={name} className="relative border-t border-ink/20">
              <motion.i initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 origin-left bg-teal" />
              <button aria-expanded={on} onClick={() => setOpen(i)} className={`group relative w-full overflow-hidden px-3 transition-colors duration-300 fit:px-5 ${on ? "text-white" : ""}`}>
                {!on && <i className="absolute inset-0 origin-left scale-x-0 bg-timber transition-transform duration-400 ease-deck group-hover:scale-x-100" />}
                <span className="relative flex h-14 items-center justify-between fit:h-[51px]">
                  <strong className={`font-display text-[27px] leading-none font-bold transition-transform duration-300 ease-deck fit:text-[31px] ${on ? "" : "group-hover:translate-x-4"}`}>{name}</strong>
                  <Plus open={on} />
                </span>
                <Fold open={on} className="relative pb-5 text-xl leading-snug fit:text-[27px]">{question}</Fold>
              </button>
            </Rise>
          );
        })}
      </ul>
      <Rise i={7} as="p" className="mt-auto pt-6 text-xl leading-tight font-bold text-teal fit:text-[23px]">At Nahai, Align would be a strategically important client to the owners of the firm.</Rise>
    </Frame>
  );
}

const CHAIN = ["Client", "Relationship executive", "Practice and management approvals", "Placement / wholesale specialists", "Insurers"];
const COSTS = [
  ["Decision-making", "How many approvals stand between Align and a decision?"],
  ["Accountability", "Who owns the outcome when the work crosses departments?"],
  ["Client priority", "Where will Align rank among the brokerage’s competing demands?"],
];

/** Slide 3: a request walks down the staircase; tabs hold the costs */
export function Layers() {
  /* Scrolling walks down the stairs first, then through the remaining tabs. */
  const last = CHAIN.length - 1;
  const [step, setStep] = useSteps(CHAIN.length + COSTS.length - 1);
  const at = Math.min(step, last), cost = Math.max(0, step - last);
  return (
    <Frame
      tone="dark"
      title="Bureaucratic fatigue: an entrepreneur’s case for Nahai"
      lead="JW, you built your business to move decisively. Your insurance advisor should operate the same way."
      source="Source: Gallagher Specialty public construction practice. Diagram represents potential handoffs, not a verified Gallagher workflow."
    >
      <div className="relative min-h-0 fit:flex-1">
        <h3 className="mb-4 text-lg font-semibold text-haze fit:mb-0">Potential layers of coordination</h3>
        <ol className="grid gap-2 fit:block">
          {CHAIN.map((name, i) => (
            <Rise as="li" i={i} key={name} style={{ "--x": `${i * 14}%`, "--y": `${38 + i * 66}px` }} className="fit:absolute fit:top-(--y) fit:left-(--x) fit:w-[25%]">
              <motion.button
                aria-current={at === i ? "step" : undefined}
                onClick={() => setStep(i)}
                animate={{ y: at === i ? [0, 9, 0] : 0 }}
                transition={{ duration: 0.4 }}
                className={`grid h-15 w-full place-items-center rounded-sm px-3 text-center text-[17px] leading-tight font-semibold transition-colors duration-300 fit:text-lg ${at === i ? "bg-timber text-ink" : i < at ? "bg-lagoon text-white" : "bg-white/10 text-white hover:bg-white/25"}`}
              >
                {name}
              </motion.button>
            </Rise>
          ))}
        </ol>
        <div className="mt-6 flex items-end gap-4 fit:absolute fit:bottom-3 fit:left-0 fit:mt-0">
          <span className="font-display text-[84px] leading-[0.75] font-bold text-timber tabular-nums fit:text-[150px]"><Roll id={at}>{at}</Roll></span>
          <p className="max-w-[9ch] text-xl leading-tight">potential {at === 1 ? "handoff" : "handoffs"}</p>
        </div>
        <Rise i={4} className="mt-8 fit:absolute fit:top-0 fit:right-0 fit:mt-0 fit:w-[46%]">
          <h3 className="text-lg font-semibold text-haze">The cost of unnecessary complexity</h3>
          <div role="tablist" className="mt-3 flex border-b border-white/25">
            {COSTS.map(([name], i) => (
              <button key={name} role="tab" aria-selected={cost === i} onClick={() => setStep(last + i)} className="group relative flex-1 py-2.5 text-[17px] font-semibold text-haze transition-colors hover:text-white aria-selected:text-white fit:text-lg">
                {name}
                <i className={`absolute inset-x-0 -bottom-px h-[3px] origin-left bg-timber transition-transform duration-400 ease-deck ${cost === i ? "" : "scale-x-0 group-hover:scale-x-30"}`} />
              </button>
            ))}
          </div>
          <Roll id={cost} className="ml-auto pt-5 font-display text-[27px] leading-[1.12] font-semibold fit:w-[88%] fit:text-right fit:text-[33px]">{COSTS[cost][1]}</Roll>
        </Rise>
      </div>
      <Rise i={7} as="p" className="pt-6 text-xl leading-tight font-bold text-timber fit:absolute fit:right-0 fit:bottom-4 fit:max-w-[17ch] fit:pt-0 fit:text-right fit:text-[23px]">Institutional capabilities without the institutional fatigue.</Rise>
    </Frame>
  );
}

const DISCIPLINES = [
  ["Placement", "Named placement lead"],
  ["Claims", "Principal-led escalation"],
  ["Risk control", "Coordinated with placement"],
  ["Service", "Dedicated account team"],
  ["Capacity", "Domestic and global market access"],
  ["Coverage", "Proposed independent counsel"],
];
const ROW_Y = [80, 230, 380];
/* Entrance: the circle, then each line draws out and its item appears, one at a time. */
const turn = (i) => 1.25 + i * 0.5;
const draw = {
  hide: { pathLength: 0, opacity: 0, transition: { delay: 0.8, duration: 0.01 } },
  show: (i) => ({ pathLength: 1, opacity: 1, transition: { delay: turn(i), duration: 0.4, opacity: { delay: turn(i), duration: 0.01 } } }),
};

/** Slide 4: every discipline runs straight to one person */
export function DirectAccess() {
  const { shown } = useSlide();
  const [on, setOn] = useSteps(DISCIPLINES.length);
  const [fresh, setFresh] = useState(true); // still in the entrance sequence
  useEffect(() => {
    if (!shown) { setFresh(true); return; }
    const t = setTimeout(() => setFresh(false), 1900);
    return () => clearTimeout(t);
  }, [shown]);
  const wire = (i) => {
    const left = i < 3, y = ROW_Y[i % 3];
    return left ? `M500 230C400 230 420 ${y} 330 ${y}` : `M500 230C600 230 580 ${y} 670 ${y}`;
  };
  const node = ([name, text], i) => (
    <Rise delay={turn(i) + 0.25} key={name} className="min-h-0">
      <button
        aria-pressed={on === i}
        onClick={() => setOn(i)}
       
        className={`flex h-full w-full flex-col justify-center px-4 py-3 transition-all duration-300 ease-deck active:scale-95 fit:px-6 ${i < 3 ? "fit:items-end fit:text-right" : ""} ${on === i ? "bg-timber" : "hover:bg-pale"}`}
      >
        <strong className="font-display text-[30px] leading-none font-bold fit:text-[38px]">{name}</strong>
        <span className={`mt-1.5 text-lg leading-tight transition-colors ${on === i ? "text-ink" : "text-muted"}`}>{text}</span>
      </button>
    </Rise>
  );
  return (
    <Frame title="One firm. One team. Direct access" lead="A 34-person firm. No organizational silos separating Align from its decision-makers.">
      <div className="relative grid min-h-0 gap-3 fit:flex-1 fit:grid-cols-[33fr_34fr_33fr] fit:gap-0">
        <svg viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 hidden size-full fill-none fit:block [&_path]:[vector-effect:non-scaling-stroke]">
          {DISCIPLINES.map((_, i) => <motion.path key={i} variants={draw} custom={i} d={wire(i)} className="stroke-ink/25 stroke-2" />)}
          <motion.path key={on} d={wire(on)} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: shown ? 1 : 0, opacity: shown ? 1 : 0 }} transition={{ duration: 0.5, delay: shown && fresh ? turn(0) : 0 }} className="stroke-timber stroke-[7]" />
        </svg>
        <div className="order-1 grid gap-1 fit:order-none fit:grid-rows-3 fit:gap-3">{DISCIPLINES.slice(0, 3).map(node)}</div>
        <Rise i={0} className="relative grid place-items-center">
          <motion.div key={on} animate={{ scale: [1, 1.045, 1] }} transition={{ duration: 0.45 }} className="flex w-full flex-col items-center justify-center rounded-lg bg-ink px-6 py-9 text-center text-white fit:size-[300px] fit:rounded-full">
            <p className="text-lg font-semibold text-timber">Align Real Estate</p>
            <strong className="my-3 font-display text-[42px] leading-[0.95] font-bold">Shahrad Nahai</strong>
            <p className="text-lg leading-snug text-haze">Managing principal<br />Direct access</p>
          </motion.div>
        </Rise>
        <div className="order-1 grid gap-1 fit:order-none fit:grid-rows-3 fit:gap-3">{DISCIPLINES.slice(3).map((d, i) => node(d, i + 3))}</div>
      </div>
    </Frame>
  );
}

const EXPOSURES = [
  ["Property", "Fire, water damage, theft and catastrophe", ["Fire", "Water damage", "Theft", "Catastrophe"]],
  ["Time", "Delay in completion and financing costs", ["Delay in completion", "Financing costs"]],
  ["Liability", "Injury, defects and completed operations", ["Injury", "Defects", "Completed operations"]],
  ["Contracts", "Lender, GC and subcontractor requirements", ["Lender", "GC", "Subcontractor"]],
];

export const ChallengeBackdrop = () => (
  <Photo src="/photos/roof.jpg" position="50% 0%" overlay="bg-[linear-gradient(90deg,#10272d_30%,#10272dd0_60%,#10272d8c),linear-gradient(0deg,#10272d,transparent_22%)]" />
);

/** Slide 5: tabs over the photo */
export function Challenge() {
  const { shown } = useSlide();
  const [on, setOn] = useSteps(EXPOSURES.length);
  return (
    <Frame tone="dark" title="The $400M challenge is an insurance problem" lead="It calls for risk analysis, underwriting strategy and contractual discipline, not simply a larger brokerage.">
      <div className="grid min-h-0 gap-8 fit:flex-1 fit:grid-cols-[41fr_59fr] fit:gap-16">
        <Rise>
          <strong className="-ml-1 block font-display text-[104px] leading-[0.95] font-bold tracking-[-0.03em] text-timber tabular-nums fit:text-[min(14cqw,26cqh)]">$<Count value={400} run={shown} />M</strong>
          <h3 className="mt-4 text-2xl font-bold">Assumed construction value</h3>
          <p className="mt-2 text-lg leading-normal text-haze fit:text-xl fit:leading-normal">Establish insurable values, soft costs, delay exposure and catastrophe limits. Construction value alone does not determine the required limit.</p>
        </Rise>
        <Rise i={3}>
          <div role="tablist" className="grid grid-cols-2 gap-1 fit:grid-cols-4">
            {EXPOSURES.map(([name], i) => (
              <button key={name} role="tab" aria-selected={on === i} onClick={() => setOn(i)} className="group relative overflow-hidden bg-white/12 px-4 py-3.5 text-xl fit:@max-[1150px]:px-3 fit:@max-[1150px]:text-lg font-bold transition-colors duration-300 aria-selected:text-ink active:scale-95">
                <i className={`absolute inset-0 origin-bottom bg-timber transition-transform duration-400 ease-deck ${on === i ? "" : "scale-y-0 group-hover:scale-y-8"}`} />
                <span className="relative">{name}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-lg text-haze">{EXPOSURES[on][1]}</p>
          <ul className="mt-2">
            {EXPOSURES[on][2].map((part, i) => (
              <motion.li key={part} initial={{ opacity: 0, transform: "translateY(50px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} transition={{ duration: 0.55, ease, delay: i * 0.09 }} className="border-b border-white/30 py-2.5 font-display text-[38px] leading-none font-bold fit:py-3 fit:text-[52px]">{part}</motion.li>
            ))}
          </ul>
        </Rise>
      </div>
    </Frame>
  );
}
