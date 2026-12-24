"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSteps } from "../SlideContext";
import { DRAWINGS } from "./CounselDrawings";
import { Fold, Frame, Plus, Rise, ease, spring } from "./ui";

const ISSUES = [
  ["Contract requirements", "Review indemnity and insurance provisions before execution. Preserve the owner’s intended risk transfer."],
  ["Policy compliance", "Examine actual contractor policies at inception and renewal, not certificates alone."],
  ["OCIP integrity", "Identify inconsistent wording, exclusions and attachment provisions across the full tower."],
  ["Builder’s Risk wording", "Review LEG defects coverage. Bennett reports SDV assisted with the latest revisions."],
];

/** Slide 11: accordion that redraws the picture beside it */
export function Counsel() {
  const [on, setOn] = useSteps(ISSUES.length);
  return (
    <Frame
      title="Independent counsel raises the standard"
      lead="Will Bennett of SDV identified four issues that warrant independent scrutiny."
      source="Source: Will Bennett, SDV, Prospect Assistance correspondence, December 3, 2026."
    >
      <div className="grid min-h-0 gap-6 fit:flex-1 fit:grid-cols-2 fit:gap-14">
        <ul className="self-start border-b border-ink/20">
          {ISSUES.map(([name, text], i) => (
            <Rise as="li" i={i} key={name} className="relative border-t border-ink/20">
              <button aria-expanded={on === i} onClick={() => setOn(i)} className="group w-full py-4 fit:py-[21px]">
                <i className={`absolute top-0 bottom-0 left-0 w-1.5 origin-top bg-timber transition-transform duration-400 ease-deck ${on === i ? "" : "scale-y-0 group-hover:scale-y-100"}`} />
                <span className={`flex items-center justify-between font-display text-[30px] leading-none font-bold transition-all duration-300 ease-deck fit:text-[35px] ${on === i ? "pl-6 text-teal" : "pl-0 group-hover:pl-6"}`}>{name}<Plus open={on === i} /></span>
                <Fold open={on === i} className="pt-3 pr-8 pl-6 text-lg leading-snug text-muted fit:text-xl fit:leading-snug">{text}</Fold>
              </button>
            </Rise>
          ))}
        </ul>
        <Rise i={2} className="grid min-h-0 place-items-center overflow-hidden bg-ink p-8">
          <svg key={on} viewBox="0 0 380 272" aria-hidden="true" className="max-h-60 w-[88%] fit:max-h-full">{DRAWINGS[on]}</svg>
        </Rise>
      </div>
    </Frame>
  );
}

const SERIES = [
  ["Program architecture", [[1, "Design the wrap before placement"], [6, "Owner’s Interest and project liability"], [7, "Contractual risk transfer and endorsements"]]],
  ["Coverage integrity", [[2, "Shared limits and competing legal interests"], [3, "Builder’s Risk / GL coverage gaps"], [4, "Excess liability tower integrity"]]],
  ["Lifecycle risk", [[5, "Completed operations beyond construction"], [8, "Builder’s Risk to permanent insurance handoff"], [9, "Change orders, limits and audit exposure"]]],
];

/* Condensed from the two issue pages pictured in the PowerPoint. */
const SHEETS = [
  {
    tab: "Issue 01: Design the wrap",
    title: "Design the Wrap Before You Buy It",
    intro: "An OCIP is a project-level risk financing decision, not simply a substitute for contractor insurance.",
    action: "At feasibility, commission a written comparison of traditional risk transfer, an owner-only policy, owner/GC coverage and an OCIP or CCIP. Resolve gaps before notice to proceed.",
  },
  {
    tab: "Issue 04: Tower integrity",
    title: "A Liability Tower Is Only as Strong as Its Layers",
    intro: "The policy schedule describes purchased limits. It does not establish that each layer will respond to the same claim.",
    action: "Make an endorsement-level tower comparison a binding deliverable. The owner should know which layer, if any, does not provide the intended breadth of protection.",
  },
];

/** Slide 12: tabs for the series, and two sheets that swap places */
export function Advisory() {
  const [group, setGroup] = useSteps(SERIES.length);
  const [front, setFront] = useState(0);
  useEffect(() => { if (group < SHEETS.length) setFront(group); }, [group]); // bring up the issue that belongs to the tab
  return (
    <Frame
      tone="timber"
      title="Technical depth demonstrated in our advisory work"
      lead="Our nine-part Construction Risk Advisory series addresses decisions owners face from feasibility to closeout."
      source="Source: Nahai Construction Risk Advisory Series, Issues 01–09, December 2026. General information; actual terms and facts control."
    >
      <div className="grid min-h-0 gap-8 fit:flex-1 fit:grid-cols-[46fr_54fr] fit:gap-14">
        <Rise className="grid fit:relative fit:block">
          {SHEETS.map((s, i) => {
            const top = front === i;
            return (
              <motion.button
                key={s.tab}
                aria-pressed={top}
                onClick={() => setFront(top ? 1 - i : i)}
                initial={false}
                animate={top ? { rotate: 0, x: 0, y: 0, scale: 1, zIndex: 2 } : { rotate: 5, x: 34, y: 8, scale: 0.95, zIndex: 1 }}
                whileHover={top ? { y: -6 } : { x: 62, rotate: 8 }}
                whileTap={{ scale: 0.97 }}
                transition={spring}
                className="col-start-1 row-start-1 mr-8 flex flex-col gap-2.5 bg-white p-6 shadow-[0_18px_40px_-18px_rgb(16_39_45/0.7)] fit:absolute fit:inset-y-0 fit:right-14 fit:left-0 fit:mr-0 fit:mb-3 fit:p-7"
              >
                <span className="border-b-2 border-ink pb-2 text-[15px] font-bold">{s.tab}</span>
                <strong className="font-display text-[30px] leading-none font-bold text-balance fit:text-[37px]">{s.title}</strong>
                <span className="text-[17px] leading-snug text-muted">{s.intro}</span>
                <span className="mt-auto bg-ink p-4 text-[15px] leading-snug text-white"><b className="block text-timber">Owner action</b>{s.action}</span>
              </motion.button>
            );
          })}
        </Rise>
        <Rise i={2} className="flex flex-col">
          <div role="tablist" className="relative grid grid-cols-3 border-b-2 border-ink/30">
            <motion.i initial={false} animate={{ x: `${group * 100}%` }} transition={spring} className="absolute inset-y-0 left-0 w-1/3 bg-ink" />
            {SERIES.map(([name], i) => (
              <button key={name} role="tab" aria-selected={group === i} onClick={() => setGroup(i)} className="relative px-2 py-3 text-center text-[17px] leading-tight font-bold transition duration-300 hover:text-white aria-selected:text-white [&:not([aria-selected=true])]:hover:bg-ink/60 fit:text-lg">{name}</button>
            ))}
          </div>
          <ul>
            {SERIES[group][1].map(([n, title], i) => {
              const sheet = n === 1 ? 0 : n === 4 ? 1 : null;
              const inner = <><span className="w-[1.3em] flex-none font-display text-[42px] leading-none font-bold tabular-nums fit:text-[54px]">{n}</span><span className="text-xl leading-tight font-semibold fit:text-2xl">{title}</span></>;
              const row = "flex w-full items-center gap-3 border-b border-ink/30 py-3 fit:py-3.5";
              return (
                <motion.li key={n} initial={{ opacity: 0, transform: "translateY(50px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} transition={{ duration: 0.55, ease, delay: i * 0.09 }}>
                  {sheet === null ? <div className={row}>{inner}</div> : (
                    <button onClick={() => setFront(sheet)} className={`${row} group transition-all duration-300 hover:pl-4`}>{inner}<span className="ml-auto flex-none rounded bg-ink px-3 py-1 text-[15px] font-semibold text-white transition-transform group-hover:scale-108">Read</span></button>
                  )}
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-auto pt-6 pb-2 text-xl leading-tight font-bold fit:text-[22px]">The advisory work starts well before binding and continues after completion.</p>
        </Rise>
      </div>
    </Frame>
  );
}

const COMPARE = [
  ["Client priority", "What standing will Align have?", "Strategically important client to firm leadership"],
  ["Decision authority", "Who approves decisions? How many levels?", "Direct access to the managing principal"],
  ["Team structure", "Who does the work? Where are the handoffs?", "One team, coordinated across all disciplines"],
  ["Capacity and terms", "Which insurers, shares and wording?", "Carrier-by-carrier evidence and coverage review"],
  ["Compensation", "Who receives compensation and from whom?", "Disclose intermediary roles and remuneration"],
  ["Claims and escalation", "Who answers when a serious loss occurs?", "Principal-led escalation and claims advocacy"],
];

/** Slide 13: ask Gallagher's question, then turn over Nahai's answer */
export function Compare() {
  const [shown, setShown] = useSteps(COMPARE.length + 1);
  const cols = "grid fit:grid-cols-[23fr_35fr_42fr] fit:gap-x-5";
  const all = shown === COMPARE.length;
  return (
    <Frame
      title="Gallagher has the scale. Make it prove the advantage"
      lead="Require written answers from Gallagher and compare them with Nahai’s proposed commitments."
      source="Gallagher account-specific arrangements are unverified. Nahai commitments are proposed for Align."
    >
      <div className={`${cols} pb-3 text-xl font-bold`}>
        <span className="hidden fit:block">Evaluation</span>
        <span className="hidden fit:block">Gallagher: demand proof</span>
        <span className="flex items-center justify-between text-teal">Nahai: our commitment
          <button onClick={() => setShown(all ? 0 : COMPARE.length)} className="rounded border-2 border-teal px-3 py-0.5 text-[15px] transition duration-200 hover:bg-teal hover:text-white active:scale-95">{all ? "Hide all" : "Show all"}</button>
        </span>
      </div>
      <ul className="flex min-h-0 flex-1 flex-col fit:pb-1">
        {COMPARE.map(([topic, ask, pledge], i) => {
          const open = i < shown;
          return (
            <Rise as="li" i={i} key={topic} className={`${cols} group items-stretch gap-y-1.5 border-t border-ink/20 py-3 leading-tight fit:min-h-0 fit:flex-1 fit:py-0`}>
              <strong className="self-center font-display text-[28px] leading-none font-bold transition-transform duration-300 ease-deck group-hover:translate-x-2 fit:text-[30px]">{topic}</strong>
              <span className="self-center text-lg fit:text-xl"><small className="block text-[15px] font-semibold text-muted fit:hidden">Gallagher: demand proof</small>{ask}</span>
              <button aria-expanded={open} aria-label={open ? pledge : `Show Nahai’s commitment on ${topic}`} onClick={() => setShown(open ? i : i + 1)} className="min-h-14 perspective-[900px] fit:my-1 fit:min-h-0">
                <motion.span initial={false} animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }} className="relative block size-full min-h-14 transform-3d fit:min-h-0">
                  <span className="absolute inset-0 flex items-center justify-between bg-pale px-5 text-lg font-semibold text-muted transition-colors duration-300 backface-hidden group-hover:bg-timber group-hover:text-ink">See our commitment<Plus /></span>
                  <span className="absolute inset-0 flex rotate-x-180 items-center bg-teal px-5 text-lg font-semibold text-white backface-hidden fit:text-xl">{pledge}</span>
                </motion.span>
              </button>
            </Rise>
          );
        })}
      </ul>
    </Frame>
  );
}
