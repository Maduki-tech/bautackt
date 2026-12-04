"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Keeps its children invisible (but still taking up space, so nothing shifts)
 * while the element with id `targetId` is on screen, and shows them once it has scrolled out.
 */
export function RevealAfter({ targetId, children }: { targetId: string; children: ReactNode }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    // -64px top margin: the sticky header (h-16) covers that strip, so "under the header" counts as out of view.
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div className={`transition-[opacity,visibility] duration-200 ${shown ? "visible opacity-100" : "invisible opacity-0"}`}>
      {children}
    </div>
  );
}
