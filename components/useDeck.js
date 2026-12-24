"use client";
import Lenis from "lenis";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DESIGN_HEIGHT, DESIGN_WIDTH, STACK_BELOW } from "./config";

const TRAVEL = 0.95; // seconds from one slide to the next
const glide = (t) => 1 - Math.pow(1 - t, 4);
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Scaling, slide changes and every way to move: wheel, keys, swipe, hash. */
export default function useDeck(total) {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [stacked, setStacked] = useState(false);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(null); // { at, count } of the current slide
  const [pressed, setPressed] = useState(null);
  const deck = useRef(null);
  const track = useRef(null);
  const lenis = useRef(null);
  const menu = useRef(null);
  const current = useRef(0);
  const isStacked = useRef(false);
  const lockedUntil = useRef(0);
  const stepper = useRef(null); // the current slide's { at, count, go }
  const cameBack = useRef(false); // entering backwards opens the slide on its last tab

  const goTo = useCallback((n, back = false) => {
    const next = Math.max(0, Math.min(total - 1, n));
    if (next === current.current) return;
    if (isStacked.current) {
      track.current.children[next].scrollIntoView({ behavior: "smooth" });
      return;
    }
    cameBack.current = back;
    const far = Math.abs(next - current.current) > 1;
    setPrevious(current.current);
    current.current = next;
    lockedUntil.current = performance.now() + 800;
    setIndex(next);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis.current?.scrollTo(next * deck.current.clientHeight, { duration: far ? 1.3 : TRAVEL, easing: glide, lock: true, force: true, immediate: calm });
  }, [total]);

  /** Scroll, arrows and swipes: next tab first, next slide only after the last tab. */
  const advance = useCallback((dir) => {
    const s = stepper.current;
    if (!isStacked.current && s && s.at + dir >= 0 && s.at + dir < s.count) {
      lockedUntil.current = performance.now() + 420;
      s.go(s.at + dir);
    } else goTo(current.current + dir, dir < 0);
  }, [goTo]);

  /** Slides call this so the arrow keys and the step marks know about them. */
  const register = useCallback((s) => {
    stepper.current = s;
    setStep(s && { at: s.at, count: s.count });
  }, []);

  /* Fit by height: one zoom for everything, canvas never wider than the design. */
  useIsoLayoutEffect(() => {
    const fit = () => {
      const zoom = window.innerHeight / DESIGN_HEIGHT;
      const width = Math.min(window.innerWidth / zoom, DESIGN_WIDTH);
      /* Tall portrait windows would leave a canvas too narrow to read, so they stack as well. */
      const stack = window.innerWidth < STACK_BELOW || width < 860;
      const root = document.documentElement.style;
      root.setProperty("--zoom", zoom);
      root.setProperty("--canvas-w", `${width}px`);
      isStacked.current = stack;
      setStacked(stack);
    };
    fit();
    const fromHash = parseInt(location.hash.slice(1), 10);
    if (fromHash >= 1 && fromHash <= total) {
      current.current = fromHash - 1;
      setIndex(fromHash - 1);
    }
    setReady(true);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [total]);

  /* Lenis moves the sheets; gestures decide when (see below), so there is never any free scroll. */
  useEffect(() => {
    if (stacked) return;
    const l = new Lenis({ wrapper: deck.current, content: track.current, smoothWheel: false, autoRaf: true });
    const settle = () => l.scrollTo(current.current * deck.current.clientHeight, { immediate: true, force: true });
    lenis.current = l;
    settle();
    const resized = new ResizeObserver(() => { l.resize(); settle(); });
    resized.observe(deck.current);
    return () => { resized.disconnect(); l.destroy(); lenis.current = null; };
  }, [stacked]);

  /* Stacked: keep the same slide in view on entry, then the frame that fills the screen is current. */
  useEffect(() => {
    const root = deck.current;
    if (!stacked) return;
    const frames = [...track.current.children];
    frames[current.current].scrollIntoView({ behavior: "instant" });
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        current.current = frames.indexOf(e.target);
        setIndex(current.current);
      }
    }, { root, threshold: 0.55 });
    frames.forEach((f) => seen.observe(f));
    return () => seen.disconnect();
  }, [stacked]);

  useEffect(() => {
    if (ready) history.replaceState(null, "", `#${index + 1}`);
  }, [index, ready]);

  useEffect(() => {
    let travelled = 0, last = 0, fired = false, start = null, release;

    /* One wheel gesture moves exactly one tab or slide. */
    const onWheel = (e) => {
      if (e.ctrlKey || isStacked.current || menu.current?.open) return;
      e.preventDefault();
      const now = performance.now();
      if (now - last > 160) { travelled = 0; fired = false; }
      last = now;
      if (now < lockedUntil.current) return;
      if (fired && Math.abs(e.deltaY) < 80) return; // trackpad momentum
      if (fired) { fired = false; travelled = 0; }
      travelled += e.deltaY * (e.deltaMode === 1 ? 30 : 1);
      if (Math.abs(travelled) > 30) {
        advance(Math.sign(travelled));
        fired = true;
      }
    };

    const onKey = (e) => {
      if (menu.current?.open || e.ctrlKey || e.metaKey || e.altKey) return;
      const act = (key, run) => {
        e.preventDefault();
        setPressed(key);
        clearTimeout(release);
        release = setTimeout(() => setPressed(null), 180);
        run();
      };
      const onSlider = e.target.matches("input");
      if (e.key === "ArrowDown") act("right", () => advance(1));
      else if (e.key === "ArrowUp") act("left", () => advance(-1));
      else if (e.key === "PageDown") act("right", () => advance(1)); // clicker remotes
      else if (e.key === "PageUp") act("left", () => advance(-1));
      else if (onSlider) return; // left/right move the slider
      else if (e.key === "ArrowRight") act("right", () => advance(1));
      else if (e.key === "ArrowLeft") act("left", () => advance(-1));
      else if (e.key === " " && !e.target.closest("button")) act("right", () => advance(e.shiftKey ? -1 : 1));
      else if (e.key === "Home") act(null, () => goTo(0));
      else if (e.key === "End") act(null, () => goTo(total - 1));
    };

    const onTouchStart = (e) => {
      const skip = e.target.closest("input") || e.touches.length > 1;
      start = skip ? null : [e.touches[0].clientX, e.touches[0].clientY];
    };
    const onTouchEnd = (e) => {
      if (!start || isStacked.current || menu.current?.open) return;
      const dx = start[0] - e.changedTouches[0].clientX;
      const dy = start[1] - e.changedTouches[0].clientY;
      const main = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(main) > 50) advance(Math.sign(main));
    };

    const onHash = () => {
      const n = parseInt(location.hash.slice(1), 10);
      if (n) goTo(n - 1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("hashchange", onHash);
    return () => {
      clearTimeout(release);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("hashchange", onHash);
    };
  }, [goTo, advance, total]);

  return { index, previous, stacked, ready, step, pressed, deck, track, menu, goTo, advance, register, cameBack };
}
