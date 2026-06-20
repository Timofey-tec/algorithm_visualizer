import { useCallback, useRef, useState } from 'react';

export type AnimationStatus = 'idle' | 'running' | 'paused' | 'done';

export function useAnimationQueue<T>(
  steps: T[],
  onStep: (step: T, index: number) => void,
  onDone: () => void
) {
  const [status, setStatus] = useState<AnimationStatus>('idle');
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speedRef = useRef(50);
  const stepsRef = useRef(steps);
  stepsRef.current = steps;

  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const run = useCallback(() => {
    const tick = () => {
      if (indexRef.current >= stepsRef.current.length) {
        setStatus('done');
        onDone();
        return;
      }
      onStep(stepsRef.current[indexRef.current], indexRef.current);
      indexRef.current++;
      timerRef.current = setTimeout(tick, speedRef.current);
    };
    tick();
  }, [onStep, onDone]);

  const start = useCallback((speed: number) => {
    speedRef.current = speed;
    indexRef.current = 0;
    setStatus('running');
    run();
  }, [run]);

  const pause = useCallback(() => {
    clear();
    setStatus('paused');
  }, [clear]);

  const resume = useCallback((speed: number) => {
    speedRef.current = speed;
    setStatus('running');
    run();
  }, [run]);

  const reset = useCallback(() => {
    clear();
    indexRef.current = 0;
    setStatus('idle');
  }, [clear]);

  return { status, start, pause, resume, reset };
}
