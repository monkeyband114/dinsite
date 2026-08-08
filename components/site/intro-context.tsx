"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type IntroState = { done: boolean; finish: () => void };

const IntroContext = createContext<IntroState>({ done: true, finish: () => {} });

/** Coordinates the preloader with entrance animations (hero waits for it). */
export function IntroProvider({
  children,
  initialDone = false,
}: {
  children: ReactNode;
  initialDone?: boolean;
}) {
  const [done, setDone] = useState(initialDone);
  return (
    <IntroContext.Provider value={{ done, finish: () => setDone(true) }}>
      {children}
    </IntroContext.Provider>
  );
}

export const useIntro = () => useContext(IntroContext);
