"use client";

import { createContext, useContext, useEffect } from "react";

/*
 * ステップの 中の「やって みる」が おわった ことを Steps に しらせる。
 * Steps は それを うけて、下の「つぎへ」を 光らせる(上から じゅんに すすむ ため)。
 */
export const StepPartCtx = createContext<(() => void) | null>(null);

export function useStepPartDone(done: boolean) {
  const tell = useContext(StepPartCtx);
  useEffect(() => {
    if (done) tell?.();
  }, [done, tell]);
}
