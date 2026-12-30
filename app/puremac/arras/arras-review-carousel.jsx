"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

function move(track, direction) {
  const position = track.scrollLeft;
  const end = track.scrollWidth - track.clientWidth;
  if (end < 2) return;
  if (direction > 0 && end - position < 2) {
    track.scrollTo({ left: 0, behavior: "instant" });
    return;
  }
  if (direction < 0 && position < 2) {
    track.scrollTo({ left: end, behavior: "instant" });
    return;
  }

  const offsets = Array.from(track.children, card => card.offsetLeft);
  const target = direction > 0
    ? offsets.find(offset => offset > position + 2) ?? end
    : offsets.findLast(offset => offset < position - 2) ?? 0;
  track.scrollTo({ left: Math.min(target, end) });
}

export default function ArrasReviewCarousel({ children }) {
  const track = useRef(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const scroller = track.current;
    function updateOverflow() { setCanScroll(scroller.scrollWidth - scroller.clientWidth >= 2); }
    const resize = new ResizeObserver(updateOverflow);
    resize.observe(scroller);
    updateOverflow();
    return () => resize.disconnect();
  }, []);

  return (
    <div
      className="ar-reviews"
      role="group"
      aria-roledescription="carousel"
      aria-labelledby="arras-community-heading"
    >
      <div className="ar-review-controls" data-ready={canScroll}>
        <button type="button" aria-label="Previous Reddit comment" aria-controls="arras-review-track" onClick={() => move(track.current, -1)}><ArrowLeft size={20} /></button>
        <button type="button" aria-label="Next Reddit comment" aria-controls="arras-review-track" onClick={() => move(track.current, 1)}><ArrowRight size={20} /></button>
      </div>
      <div
        id="arras-review-track"
        className="ar-review-track"
        ref={track}
        role="group"
        aria-label="Scrollable Reddit comments"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}
