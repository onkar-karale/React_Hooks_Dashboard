import { useLayoutEffect, useRef } from "react";

/** Tracks commits of the calling component and updates the badge & flash without extra renders. */
export function useRenderTracker<T extends HTMLElement>() {
  const countRef = useRef(0);
  const targetRef = useRef<T>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    countRef.current += 1;
    const count = countRef.current;

    if (badgeRef.current) {
      badgeRef.current.textContent = `Renders: ${count}`;
    }

    const node = targetRef.current;
    if (!node || count <= 1) return;
    node.classList.remove("is-flashing");
    void node.offsetWidth;
    node.classList.add("is-flashing");
  });

  return { targetRef, badgeRef };
}
