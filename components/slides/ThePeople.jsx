"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { SHOW_DRAFT_NOTES } from "../config";
import { useSlide, useSteps } from "../SlideContext";
import { Count, Draft, Frame, Photo, Rise, Roll, Tick, spring } from "./ui";

/* name, role, what the "Who handles" button calls it */
const PEOPLE = [
  ["Shahrad Nahai", "Managing principal, practice leader and direct point of accountability", "Accountability"],
  ["Harry", "Construction placement lead and market strategy", "Market strategy"],
  ["Ivana", "Coordination and client communication", "Client communication"],
  ["Account & claims teams", "Dedicated service, claims advocacy and escalation", "Claims advocacy"],
  ["Will Bennett / SDV", "Proposed specialist insurance coverage counsel", "Coverage counsel"],
];

/** Slide 14: ask who handles something, see the person */
export function Team() {
  const [on, setOn] = useSteps(PEOPLE.length);
  return (
    <Frame tone="dark" title="Know exactly who will work for Align" lead="Entrepreneur to entrepreneur: the people who earn your business remain accountable for it.">
      <Rise role="group" aria-label="Who handles" className="flex flex-wrap items-center gap-2 text-lg">
        <span className="mr-2 font-bold">Who handles</span>
        {PEOPLE.map(([, , need], i) => (
          <button key={need} aria-pressed={on === i} onClick={() => setOn(i)} className="rounded-full border-2 border-white/40 px-4 py-1 font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-timber hover:text-timber active:scale-95 aria-pressed:border-timber aria-pressed:bg-timber aria-pressed:text-ink">{need}</button>
        ))}
      </Rise>
      <ul className="mt-4 flex min-h-0 flex-1 flex-col fit:mt-5">
        {PEOPLE.map(([name, role], i) => {
          const me = on === i;
          return (
            <Rise as="li" i={i} key={name} className={`min-h-0 border-t border-white/25 transition-[flex-grow] duration-500 ease-deck fit:basis-0 ${me ? "fit:grow-[1.9]" : "fit:grow"}`}>
              <button aria-pressed={me} onClick={() => setOn(i)} className={`grid size-full items-center gap-x-8 gap-y-1 py-3 transition-opacity duration-300 fit:grid-cols-[52fr_48fr] fit:py-0 ${me ? "" : "opacity-60 hover:opacity-100"}`}>
                <strong className={`font-display leading-none font-bold tracking-[-0.015em] text-[30px] transition duration-500 ease-deck fit:origin-left fit:text-[36px] ${me ? "text-timber fit:translate-x-2 fit:scale-[1.85]" : ""}`}>{name}</strong>
                <span className={`origin-left text-lg leading-snug transition-transform duration-500 ease-deck ${me ? "fit:scale-[1.2] fit:pr-24" : ""}`}>{role}</span>
              </button>
            </Rise>
          );
        })}
      </ul>
      {SHOW_DRAFT_NOTES && <Draft dark>Confirm individual assignments, credentials and external participation before final presentation.</Draft>}
    </Frame>
  );
}

const COMMITMENTS = [
  ["Underwriters at your table", "Fly key underwriters to Align’s offices and arrange site visits, subject to availability."],
  ["National practice leaders", "Arrange direct access to senior construction, wholesale and international specialists."],
  ["Claims advocacy", "Lead major claims, escalate to senior carrier executives and engage counsel as warranted."],
  ["Independent coverage counsel", "Engage specialist attorneys to scrutinize contractual risk transfer and policy wording."],
  ["Commit our own economics", "Allocate an agreed portion of our retainer to approved counsel and risk managers."],
  ["Risk management", "Coordinate risk engineering, loss prevention and contractor compliance throughout construction."],
];

/** Slide 15: cards turn over; tick what Gallagher will match */
export function Commitments() {
  const [step, setStep] = useSteps(COMMITMENTS.length + 1);
  const [matched, setMatched] = useState([]);
  const toggle = (i) => setMatched((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]));
  return (
    <Frame
      title="We will invest in the relationship"
      lead="Align deserves a commitment of our people, our relationships and our economics."
      source="Proposed commitments; external participation and funding arrangements subject to agreement and applicable requirements."
    >
      <ul className="grid min-h-0 flex-1 gap-3 fit:grid-cols-3 fit:grid-rows-2">
        {COMMITMENTS.map(([name, text], i) => {
          const open = step === i + 1, on = matched.includes(i);
          return (
            <Rise as="li" i={i} key={name} className="flex min-h-0 flex-col">
              <button aria-expanded={open} onClick={() => setStep(open ? 0 : i + 1)} className="group min-h-36 flex-1 perspective-[1200px] fit:min-h-0">
                <motion.span initial={false} animate={{ rotateY: open ? 180 : 0 }} whileHover={{ rotateY: open ? 170 : 12 }} transition={{ type: "spring", stiffness: 120, damping: 17 }} className="relative block size-full min-h-36 transform-3d fit:min-h-0">
                  <span className="absolute inset-0 flex flex-col justify-between bg-ink p-5 text-white backface-hidden">
                    <strong className="max-w-[17ch] font-display text-[32px] leading-[0.98] font-bold fit:text-[35px]">{name}</strong>
                    <span className="text-[17px] font-semibold text-timber">Turn over</span>
                  </span>
                  <span className="absolute inset-0 flex rotate-y-180 items-center bg-timber p-5 text-lg leading-snug font-semibold text-ink backface-hidden fit:text-[21px] fit:leading-snug">{text}</span>
                </motion.span>
              </button>
              <button role="checkbox" aria-checked={on} aria-label={`Gallagher matches in writing: ${name}`} onClick={() => toggle(i)} className="flex items-center gap-3 py-2 text-[17px] font-semibold transition duration-200 hover:translate-x-1 hover:text-teal active:scale-98"><Tick on={on} />Gallagher matches in writing</button>
            </Rise>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-x-6 pt-2 pb-2 text-xl leading-tight font-bold text-teal fit:text-[23px]">
        Ask Gallagher to match these commitments in writing.
        <span aria-live="polite" className="flex items-baseline gap-2 text-ink"><Roll id={matched.length} className="font-display text-4xl leading-none tabular-nums">{matched.length}</Roll>of 6 matched</span>
      </div>
    </Frame>
  );
}

const CLIENTS = ["Omninet Capital", "3D Investments", "CloudKitchens", "Presidio Bay Ventures"];
const WORK = [
  [67.3, "San Francisco mass timber", "OCIP and Builder’s Risk feasibility. Separate catastrophe and delay options."],
  [68, "Rancho Mirage residential", "Two wood-frame projects; combined hard costs. OCIP and Builder’s Risk market strategy."],
  [100.9, "SF property program", "Reported insured value. Property and casualty program, including excess liability."],
];

export const WorkBackdrop = () => (
  <Photo src="/photos/downtown.jpg" position="50% 60%" overlay="bg-[linear-gradient(90deg,#10272df5_25%,#10272dc9_70%,#10272d99),linear-gradient(0deg,#10272d,transparent_25%)]" />
);

/** Slide 16: tabs with a figure that counts */
export function Work() {
  const { shown } = useSlide();
  const [on, setOn] = useSteps(WORK.length);
  const [value, name, text] = WORK[on];
  const whole = Number.isInteger(value);
  return (
    <Frame tone="dark" title="Judge our capability by the work" lead="Selected client relationships and relevant engagement examples">
      <ul className="grid grid-cols-2 gap-x-4 border-y border-white/35 fit:flex fit:justify-between">
        {CLIENTS.map((c, i) => <Rise as="li" i={i} key={c} className="py-2.5 font-display text-[23px] leading-tight font-bold transition-colors duration-300 hover:text-timber fit:py-3.5 fit:text-[30px]">{c}</Rise>)}
      </ul>
      <div className="grid min-h-0 flex-1 content-center gap-6 pt-6 fit:grid-cols-[58fr_42fr] fit:items-center fit:gap-12 fit:pt-0">
        <div>
          <strong className="block font-display text-[88px] leading-[0.9] font-bold tracking-[-0.03em] text-timber tabular-nums fit:text-[min(14cqw,26cqh)]">$<Count value={value} run={shown} format={(n) => n.toFixed(whole ? 0 : 1)} />M</strong>
          <Roll id={on} className="mt-4 max-w-[46ch] text-xl leading-snug fit:text-[23px]">{text}</Roll>
        </div>
        <Rise i={3}>
          <h3 className="mb-2 text-lg font-semibold text-haze">Selected engagements</h3>
          <div role="tablist" className="relative grid auto-rows-[72px]">
            <motion.i initial={false} animate={{ y: `${on * 100}%` }} transition={spring} className="absolute inset-x-0 top-0 h-[72px] bg-timber" />
            {WORK.map(([, label], i) => (
              <button key={label} role="tab" aria-selected={on === i} onClick={() => setOn(i)} className="relative border-b border-white/30 px-5 text-xl leading-tight font-bold transition-all duration-300 hover:pl-8 aria-selected:text-ink fit:text-2xl">{label}</button>
            ))}
          </div>
        </Rise>
      </div>
      {SHOW_DRAFT_NOTES && <Draft dark>Before external use: confirm permission to name clients, corroborate project status and amounts, and add verified placement results.</Draft>}
    </Frame>
  );
}
