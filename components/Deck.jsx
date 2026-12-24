"use client";
import { MotionConfig } from "motion/react";
import { memo } from "react";
import { SlideProvider } from "./SlideContext";
import { slides } from "./slides";
import useDeck from "./useDeck";

const TOTAL = slides.length;
const GROUNDS = {
  paper: "bg-paper text-ink",
  pale: "bg-pale text-ink",
  timber: "bg-timber text-ink",
  teal: "bg-teal text-white",
  ink: "bg-ink text-white",
};
const isDark = (ground) => ground === "teal" || ground === "ink";
const ARROWS = { left: "M10 3 5 8l5 5", right: "m6 3 5 5-5 5" };

const Key = ({ dir, label, pressed, disabled, onClick, className = "" }) => (
  <button
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className={`grid size-10 place-items-center rounded-md border border-current/35 transition duration-150 enabled:hover:-translate-y-0.5 enabled:hover:border-timber enabled:hover:bg-timber enabled:hover:text-ink enabled:active:translate-y-0.5 enabled:active:scale-90 disabled:cursor-default disabled:opacity-25 fit:size-8 ${pressed ? "translate-y-0.5 scale-90 border-timber bg-timber text-ink" : ""} ${className}`}
  >
    <svg viewBox="0 0 16 16" className="w-4 fill-none stroke-current stroke-2"><path d={ARROWS[dir]} /></svg>
  </button>
);

/* Memoised, so changing a tab or slide only redraws the slides involved. */
const Sheet = memo(function Sheet({ number, slide, active, place, stacked, ...deck }) {
  const { title, ground, Backdrop, Slide } = slide;
  return (
    <section aria-label={`Slide ${number}: ${title}`} inert={!stacked && !place.startsWith("active")} className={`slide ${GROUNDS[ground]} ${place}`}>
      <SlideProvider active={active} stacked={stacked} {...deck}>
        <Content Backdrop={Backdrop} Slide={Slide} />
      </SlideProvider>
    </section>
  );
});

const Content = memo(function Content({ Backdrop, Slide }) {
  return (
    <>
      {Backdrop && <Backdrop />}
      <div className="canvas"><Slide /></div>
    </>
  );
});

export default function Deck() {
  const { index, previous, stacked, ready, step, pressed, deck, track, menu, goTo, advance, register, cameBack } = useDeck(TOTAL);
  const dark = isDark(slides[index].ground);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`fixed inset-0 ${stacked ? "stacked" : "fitted"} ${ready ? "" : "opacity-0"}`}>
        <main ref={deck} className="deck absolute inset-0">
          <div ref={track} className="track" style={{ "--slides": TOTAL }}>
            {slides.map((s, i) => (
              <Sheet
                key={s.id}
                number={i + 1}
                slide={s}
                active={ready && i === index}
                place={i === index ? "active" : `${i < index ? "before" : "after"} ${Math.abs(i - index) > 1 && i !== previous ? "far" : ""}`}
                stacked={stacked}
                goTo={goTo}
                register={register}
                cameBack={cameBack}
              />
            ))}
          </div>
        </main>

        {/* Window-level controls: outside the canvas, never scaled */}
        <div className="fixed inset-x-0 top-0 z-10 h-1" aria-hidden="true">
          <div className="h-full origin-left bg-timber transition-transform duration-700 ease-deck" style={{ transform: `scaleX(${(index + 1) / TOTAL})` }} />
        </div>

        <nav aria-label="Slides" className="fixed top-1/2 right-0 z-10 hidden -translate-y-1/2 fit:grid">
          {slides.map((s, i) => (
            <button key={s.id} aria-label={`Go to slide ${i + 1}: ${s.title}`} aria-current={i === index ? "true" : undefined} onClick={() => goTo(i)} className="group relative flex h-5 w-9 items-center justify-end pr-2.5">
              <i className={`h-[3px] rounded-full transition-all duration-300 ease-deck ${i === index ? `w-5 ${dark ? "bg-timber" : "bg-ink"}` : `w-2.5 group-hover:w-5 ${dark ? "bg-white/45 group-hover:bg-white" : "bg-ink/35 group-hover:bg-ink"}`}`} />
              <span className="pointer-events-none absolute right-10 translate-x-3 rounded bg-ink px-3 py-1.5 text-[15px] whitespace-nowrap text-white opacity-0 ring-1 ring-white/20 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100">{s.title}</span>
            </button>
          ))}
        </nav>

        <div className={`fixed right-2 bottom-1.5 z-10 flex items-center gap-1.5 rounded-lg bg-ink/90 p-1 text-white transition-colors duration-500 fit:right-11 fit:bottom-2.5 fit:bg-transparent fit:p-0 ${dark ? "" : "fit:text-ink"}`}>
          {step && (
            <span className="mr-1.5 hidden gap-1 fit:flex" aria-hidden="true">
              {Array.from({ length: step.count }, (_, i) => (
                <i key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === step.at ? "w-5 bg-current" : "w-1.5 bg-current/35"}`} />
              ))}
            </span>
          )}
          <Key dir="left" pressed={pressed === "left"} label="Previous" onClick={() => advance(-1)} disabled={index === 0 && !step?.at} />
          <Key dir="right" pressed={pressed === "right"} label="Next" onClick={() => advance(1)} disabled={index === TOTAL - 1} />
          <button aria-label={`Slide ${index + 1} of ${TOTAL}. Open slide list`} onClick={() => menu.current.showModal()} className="rounded px-2 py-1.5 text-[15px] font-semibold tabular-nums transition hover:bg-timber hover:text-ink">
            {index + 1} / {TOTAL}
          </button>
        </div>

        <dialog
          ref={menu}
          aria-label="All slides"
          onClick={(e) => e.target === menu.current && menu.current.close()}
          className="m-auto max-h-[94vh] w-[min(980px,94vw)] overscroll-contain bg-paper text-ink opacity-0 transition duration-300 backdrop:bg-ink/80 open:opacity-100 starting:open:translate-y-8 starting:open:opacity-0"
        >
          <div className="px-8 py-5">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold">All slides</h2>
              <button className="rounded px-3 py-1.5 font-semibold text-teal transition hover:bg-pale" onClick={() => menu.current.close()}>Close</button>
            </div>
            <ol className="gap-8 sm:columns-2">
              {slides.map((s, i) => (
                <li key={s.id} className="break-inside-avoid border-t border-ink/15">
                  <button
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => { menu.current.close(); goTo(i); }}
                    className={`flex w-full gap-3 py-2 leading-tight transition-all duration-200 hover:pl-3 hover:text-teal ${i === index ? "font-bold text-teal" : ""}`}
                  >
                    <span className="min-w-6 tabular-nums opacity-60">{i + 1}</span>{s.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </dialog>
      </div>
    </MotionConfig>
  );
}
