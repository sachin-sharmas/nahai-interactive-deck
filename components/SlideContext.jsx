"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const SlideContext = createContext(null);

/** `active`: this slide is on screen. `shown`: its content should be visible (stays true once seen on phones). */
export const useSlide = () => useContext(SlideContext);

export function SlideProvider({ active, stacked, goTo, register, cameBack, children }) {
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (active) setSeen(true); }, [active]);
  const value = useMemo(
    () => ({ active, stacked, shown: stacked ? seen : active, goTo, register, cameBack }),
    [active, stacked, seen, goTo, register, cameBack],
  );
  return <SlideContext.Provider value={value}>{children}</SlideContext.Provider>;
}

/** Tabs, accordion rows or steps that scrolling and the arrow keys walk through before the slide changes. */
export function useSteps(count, start = 0) {
  const { active, stacked, register, cameBack } = useSlide();
  const [at, go] = useState(start);
  useEffect(() => {
    if (active && !stacked) go(cameBack.current ? count - 1 : start);
  }, [active, stacked, count, start, cameBack]);
  useEffect(() => {
    if (!active) return;
    register({ at, count, go });
    return () => register(null);
  }, [active, at, count, register]);
  return [at, go];
}
