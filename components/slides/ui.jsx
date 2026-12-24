"use client";
/* Pieces shared by the slides. */
import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { useSlide } from "../SlideContext";

export const ease = [0.22, 0.8, 0.2, 1];
export const spring = { type: "spring", stiffness: 260, damping: 26 };
export const TITLE = "font-display text-[clamp(34px,7cqw,54px)] leading-[1.02] font-bold tracking-[-0.018em] text-balance fit:whitespace-nowrap";

/* Entrances wait for the sheet to land, then rise from below one after another.
   They animate one `transform` string plus opacity, which browsers run on the graphics card. */
const LAND = 0.45;
const away = { delay: 0.8, duration: 0.01 };
const enter = {
  hide: { opacity: 0, transform: "translateY(70px)", transition: away },
  show: ({ i, delay }) => ({ opacity: 1, transform: "translateY(0px)", transition: { duration: 0.8, ease, delay: delay ?? LAND + 0.25 + i * 0.13 } }),
};
const word = {
  hide: { transform: "translateY(115%) rotate(6deg)", transition: away },
  show: (i) => ({ transform: "translateY(0%) rotate(0deg)", transition: { duration: 0.8, ease, delay: LAND + i * 0.075 } }),
};

/** Everything inside enters when the slide arrives. */
export const Scene = ({ className = "", ...props }) => {
  const { shown } = useSlide();
  return <motion.div initial="hide" animate={shown ? "show" : "hide"} className={className} {...props} />;
};
export const Rise = ({ i = 0, delay, as = "div", ...props }) => {
  const Tag = motion[as];
  return <Tag variants={enter} custom={{ i, delay }} {...props} />;
};
/** Rises word by word out of a hidden edge. */
export const Title = ({ as: Tag = "h2", className = "", children }) => (
  <Tag className={`${TITLE} ${className}`}>
    {children.split(" ").map((w, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        <span className="-mt-[0.1em] -mb-[0.22em] inline-block overflow-hidden pt-[0.1em] pb-[0.22em] align-bottom">
          <motion.span variants={word} custom={i} className="inline-block origin-bottom-left">{w}</motion.span>
        </span>
      </Fragment>
    ))}
  </Tag>
);

const SOFT = { light: "text-muted", dark: "text-haze", timber: "text-ink/80" };

export function Frame({ title, lead, source = "Confidential discussion draft, December 2026", tone = "light", children }) {
  return (
    <Scene className="relative flex flex-1 flex-col px-5 pt-10 fit:h-full fit:px-16 fit:pt-11">
      <Title className="fit:text-[min(4.15cqw,7.9cqh)]">{title}</Title>
      <Rise as="p" className={`mt-3 text-lg leading-snug fit:text-[min(1.55cqw,2.95cqh)] ${SOFT[tone]}`}>{lead}</Rise>
      <div className="relative flex min-h-0 flex-1 flex-col pt-7">{children}</div>
      <p className={`flex min-h-[58px] items-center pt-6 pb-16 text-[15px] leading-tight fit:py-0 fit:pr-[330px] ${SOFT[tone]}`}>{source}</p>
    </Scene>
  );
}

/** Opens to its content's height. */
export const Fold = ({ open, className = "", children }) => (
  <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.45, ease }} inert={!open} className="overflow-hidden">
    <div className={className}>{children}</div>
  </motion.div>
);

export const Plus = ({ open }) => (
  <motion.svg viewBox="0 0 20 20" animate={{ rotate: open ? 135 : 0 }} transition={spring} className="size-5 flex-none fill-none stroke-current stroke-2" aria-hidden="true"><path d="M10 2v16M2 10h16" /></motion.svg>
);

export const Tick = ({ on, className = "" }) => (
  <span className={`grid size-6 flex-none place-items-center rounded border-2 transition-colors duration-200 ${on ? "border-timber bg-timber" : "border-current"} ${className}`}>
    <svg viewBox="0 0 16 16" className="w-4 fill-none stroke-ink stroke-[2.5]"><motion.path d="M2.5 8.5 6.5 12.5 13.5 4" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.25 }} /></svg>
  </span>
);

/** Swaps its content with a short upward roll whenever `id` changes. */
export const Roll = ({ id, className = "", children }) => (
  <motion.div key={id} initial={{ opacity: 0, transform: "translateY(46px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} transition={{ duration: 0.45, ease }} className={className}>{children}</motion.div>
);

/** Counts to `value`, starting over from zero whenever `run` turns true. */
export function Count({ value, run = true, format = (n) => Math.round(n) }) {
  const [n, setN] = useState(value);
  const from = useRef(0);
  useEffect(() => {
    if (!run) { from.current = 0; return; }
    const c = animate(from.current, value, { duration: 0.9, ease, onUpdate: (v) => { from.current = v; setN(v); } });
    return () => c.stop();
  }, [value, run]);
  return <>{format(n)}</>;
}

/** Full-bleed photo that drifts with the pointer and settles as the slide arrives. */
export function Photo({ src, position = "center", className = "", overlay }) {
  const { shown, active } = useSlide();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(useTransform(mx, (v) => v * -26), { stiffness: 60, damping: 18 });
  const y = useSpring(useTransform(my, (v) => v * -18), { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (!active) return;
    const move = (e) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [active, mx, my]);
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <motion.div style={{ x, y }} className="absolute -inset-5 will-change-transform">
        <motion.img src={src} alt="" initial={{ transform: "scale(1.18)" }} animate={{ transform: shown ? "scale(1)" : "scale(1.18)" }} transition={{ duration: 2.4, ease }} style={{ objectPosition: position }} decoding="async" className="size-full object-cover will-change-transform" />
      </motion.div>
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}

export const Action = ({ children, ...props }) => (
  <button {...props} className="group relative overflow-hidden rounded-md bg-timber px-7 py-3.5 text-lg font-bold text-ink transition-transform duration-200 hover:-translate-y-1 active:translate-y-0 active:scale-95">
    <span className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-deck group-hover:scale-x-100" />
    <span className="relative flex items-center gap-3">{children}<svg viewBox="0 0 24 12" className="w-6 fill-none stroke-current stroke-2 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" /></svg></span>
  </button>
);

export const Draft = ({ dark = false, children }) => <p className={`pt-3 text-[15px] leading-snug ${dark ? "text-[#ffb59f]" : "text-rust"}`}>{children}</p>;
