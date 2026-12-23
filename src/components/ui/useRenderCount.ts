import { useLayoutEffect, useRef } from "react";

/** Counts commits of the component that calls it. Does not set state. */
export function useRenderCount() {
  const count = useRef(0);
  count.current += 1;
  return count.current;
}

/** Restarts a one-shot glow on the node after the first render. */
export function useRenderFlash<T extends HTMLElement>(renders: number) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || renders <= 1) return;
    node.classList.remove("is-flashing");
    void node.offsetWidth;
    node.classList.add("is-flashing");
  }, [renders]);

  return ref;
}
