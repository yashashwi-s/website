"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import Image from "next/image";

const COMPACT_QUERY = "(max-width: 480px)";
const SPRING_MOVE = { type: "spring", duration: 0.26, bounce: 0 };
const DRAG_THRESHOLD_PX = 4;
const TAP_SLOP_PX = 10;

const GEOMETRY = {
  regular: {
    first: { x: 0.05, y: 0.04 },
    second: { x: 0.62, y: 0.32 },
  },
  compact: {
    first: { x: 0.01, y: 0.34 },
    second: { x: 0.52, y: 0.34 },
  },
};

function getPoseOffset(pose, compact, artWidth) {
  if (pose === 0 || artWidth <= 0) {
    return { x: 0, y: 0 };
  }
  const g = compact ? GEOMETRY.compact : GEOMETRY.regular;
  return {
    x: (g.second.x - g.first.x) * artWidth,
    y: (g.second.y - g.first.y) * artWidth,
  };
}

function getStatusMessage(pose, compact) {
  if (pose === 1) {
    return "Clock at lower right.";
  }
  return compact ? "Clock at lower left." : "Clock at upper left.";
}

export default function ArrasNextPreview({ storeOffer }) {
  const prefersReducedMotion = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isPickedUp, setIsPickedUp] = useState(false);
  const [statusText, setStatusText] = useState("");

  const artRef = useRef(null);
  const clockPosRef = useRef(null);
  const poseRef = useRef(0);
  const compactRef = useRef(false);
  const reducedRef = useRef(false);
  const dragRef = useRef(null);
  const animRef = useRef({ x: null, y: null });
  const lastArtWidthRef = useRef(0);
  const buttonPointerRef = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const transform = useTransform([x, y], ([vx, vy]) => `translate3d(${vx}px, ${vy}px, 0)`);

  reducedRef.current = Boolean(prefersReducedMotion);

  const stopAnimations = useCallback(() => {
    animRef.current.x?.stop();
    animRef.current.y?.stop();
    animRef.current.x = null;
    animRef.current.y = null;
  }, []);

  const moveToPose = useCallback(
    (targetPose, { shouldAnimate }) => {
      const artWidth = artRef.current?.clientWidth ?? 0;
      const target = getPoseOffset(targetPose, compactRef.current, artWidth);

      if (!shouldAnimate || reducedRef.current) {
        stopAnimations();
        x.jump(target.x);
        y.jump(target.y);
        return;
      }

      animRef.current.x = animate(x, target.x, SPRING_MOVE);
      animRef.current.y = animate(y, target.y, SPRING_MOVE);
    },
    [stopAnimations, x, y]
  );

  const commitPose = useCallback(
    (nextPose, { shouldAnimate, announce }) => {
      const changed = nextPose !== poseRef.current;
      poseRef.current = nextPose;
      moveToPose(nextPose, { shouldAnimate });
      if (announce && changed) {
        setStatusText(getStatusMessage(nextPose, compactRef.current));
      }
    },
    [moveToPose]
  );

  const cancelActiveDrag = useCallback(
    ({ shouldAnimate }) => {
      const currentDrag = dragRef.current;
      if (!currentDrag) return;
      dragRef.current = null;
      setIsPickedUp(false);
      if (currentDrag.mode === "drag" && clockPosRef.current) {
        try {
          if (clockPosRef.current.hasPointerCapture(currentDrag.pointerId)) {
            clockPosRef.current.releasePointerCapture(currentDrag.pointerId);
          }
        } catch {
          // Ignore if capture was already released by the browser.
        }
      }
      moveToPose(poseRef.current, { shouldAnimate });
    },
    [moveToPose]
  );

  useEffect(() => {
    setHydrated(true);

    const mediaQuery = window.matchMedia(COMPACT_QUERY);
    const applyGeometry = (force) => {
      const nextCompact = mediaQuery.matches;
      const artWidth = artRef.current?.clientWidth ?? 0;
      const compactChanged = nextCompact !== compactRef.current;
      const widthChanged = Math.abs(artWidth - lastArtWidthRef.current) > 0.5;

      if (!force && !compactChanged && !widthChanged) {
        return;
      }

      compactRef.current = nextCompact;
      lastArtWidthRef.current = artWidth;
      setIsCompact(nextCompact);

      if (dragRef.current) {
        cancelActiveDrag({ shouldAnimate: false });
      } else {
        moveToPose(poseRef.current, { shouldAnimate: false });
      }
    };

    applyGeometry(true);

    const handleMediaChange = () => applyGeometry(true);
    const handleOrientationChange = () => applyGeometry(true);

    mediaQuery.addEventListener("change", handleMediaChange);
    window.addEventListener("orientationchange", handleOrientationChange);

    let observer = null;
    if (typeof ResizeObserver !== "undefined" && artRef.current) {
      observer = new ResizeObserver(() => applyGeometry(false));
      observer.observe(artRef.current);
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && dragRef.current?.mode === "drag") {
        cancelActiveDrag({ shouldAnimate: !reducedRef.current });
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("orientationchange", handleOrientationChange);
      window.removeEventListener("keydown", handleKeyDown);
      observer?.disconnect();
      stopAnimations();
    };
  }, [cancelActiveDrag, moveToPose, stopAnimations]);

  const handleButtonPointerDown = () => {
    buttonPointerRef.current = true;
  };

  const handleButtonClick = (event) => {
    const isPointerActivation = buttonPointerRef.current || event.detail > 0;
    buttonPointerRef.current = false;

    if (dragRef.current) {
      dragRef.current = null;
      setIsPickedUp(false);
    }

    const nextPose = poseRef.current === 0 ? 1 : 0;
    commitPose(nextPose, {
      shouldAnimate: isPointerActivation && !reducedRef.current,
      announce: true,
    });
  };

  const handleClockPointerDown = (event) => {
    if (!hydrated || !event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (dragRef.current) return;

    const isDirectDragPointer =
      !reducedRef.current && (event.pointerType === "mouse" || event.pointerType === "pen");

    if (!isDirectDragPointer) {
      dragRef.current = {
        mode: "tap",
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        moved: false,
      };
      return;
    }

    const artEl = artRef.current;
    const clockEl = clockPosRef.current;
    if (!artEl || !clockEl) return;

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Proceed even if pointer capture is unavailable in synthetic environments.
    }

    stopAnimations();

    const artRect = artEl.getBoundingClientRect();
    const artW = artRect.width;
    const artH = artRect.height;
    const clockW = clockEl.offsetWidth;
    const clockH = clockEl.offsetHeight;
    const first = compactRef.current ? GEOMETRY.compact.first : GEOMETRY.regular.first;
    const baseLeft = first.x * artW;
    const baseTop = first.y * artW;
    const curX = x.get();
    const curY = y.get();

    dragRef.current = {
      mode: "drag",
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      offsetX: event.clientX - (artRect.left + baseLeft + curX),
      offsetY: event.clientY - (artRect.top + baseTop + curY),
      baseLeft,
      baseTop,
      minX: -baseLeft,
      maxX: Math.max(-baseLeft, artW - clockW - baseLeft),
      minY: -baseTop,
      maxY: Math.max(-baseTop, artH - clockH - baseTop),
      dragging: false,
    };
  };

  const handleClockPointerMove = (event) => {
    const active = dragRef.current;
    if (!active || active.pointerId !== event.pointerId) return;

    const distance = Math.hypot(
      event.clientX - active.startClientX,
      event.clientY - active.startClientY
    );

    if (active.mode === "tap") {
      if (distance > TAP_SLOP_PX) {
        active.moved = true;
      }
      return;
    }

    if (!active.dragging) {
      if (distance < DRAG_THRESHOLD_PX) return;
      active.dragging = true;
      setIsPickedUp(true);
    }

    const artEl = artRef.current;
    if (!artEl) return;
    const artRect = artEl.getBoundingClientRect();
    const rawX = event.clientX - artRect.left - active.offsetX - active.baseLeft;
    const rawY = event.clientY - artRect.top - active.offsetY - active.baseTop;
    const clampedX = Math.min(active.maxX, Math.max(active.minX, rawX));
    const clampedY = Math.min(active.maxY, Math.max(active.minY, rawY));

    x.jump(clampedX);
    y.jump(clampedY);
  };

  const handleClockPointerUp = (event) => {
    const active = dragRef.current;
    if (!active || active.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setIsPickedUp(false);

    if (active.mode === "tap") {
      if (!active.moved) {
        const nextPose = poseRef.current === 0 ? 1 : 0;
        commitPose(nextPose, {
          shouldAnimate: !reducedRef.current,
          announce: true,
        });
      }
      return;
    }

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore if pointer capture is already released.
    }

    if (!active.dragging) {
      const nextPose = poseRef.current === 0 ? 1 : 0;
      commitPose(nextPose, {
        shouldAnimate: !reducedRef.current,
        announce: true,
      });
      return;
    }

    const artWidth = artRef.current?.clientWidth ?? 0;
    const pose0 = getPoseOffset(0, compactRef.current, artWidth);
    const pose1 = getPoseOffset(1, compactRef.current, artWidth);
    const curX = x.get();
    const curY = y.get();
    const dist0 = Math.hypot(curX - pose0.x, curY - pose0.y);
    const dist1 = Math.hypot(curX - pose1.x, curY - pose1.y);
    const nearestPose = dist1 < dist0 ? 1 : 0;

    commitPose(nearestPose, {
      shouldAnimate: !reducedRef.current,
      announce: true,
    });
  };

  const handleClockPointerCancel = (event) => {
    const active = dragRef.current;
    if (!active || active.pointerId !== event.pointerId) return;
    cancelActiveDrag({ shouldAnimate: !reducedRef.current });
  };

  const handleClockLostPointerCapture = (event) => {
    const active = dragRef.current;
    if (!active || active.mode !== "drag" || active.pointerId !== event.pointerId) return;
    cancelActiveDrag({ shouldAnimate: !reducedRef.current });
  };

  return (
    <section id="coming-next" className="ar-wrap ar-next" aria-labelledby="arras-next-title">
      <div className="ar-next-intro">
        <h2 id="arras-next-title">Instruments for your desktop.</h2>
        <p className="ar-next-lead">
          In the next Arras, your photos can share a desktop with a Swiss clock, a Japanese solar almanac and a bank of system meters.
        </p>
      </div>

      <figure className="ar-next-figure">
        <div ref={artRef} className="ar-next-art">
          <div className="ar-next-piece ar-next-piece-kyoto">
            <Image
              src="/puremac/arras/next/clean/kyoto-light.webp"
              width={688}
              height={322}
              sizes="(max-width: 480px) 55vw, (max-width: 959px) 52vw, 354px"
              alt="Kyoto almanac showing the Lesser Snow solar term"
              loading="lazy"
              draggable={false}
            />
          </div>

          {!isCompact && (
            <div className="ar-next-piece ar-next-piece-field">
              <Image
                src="/puremac/arras/next/clean/field-dark.webp"
                width={712}
                height={334}
                sizes="(max-width: 959px) 54vw, 368px"
                alt="TX-Field console with four segmented meters"
                loading="lazy"
                draggable={false}
              />
            </div>
          )}

          <motion.div
            ref={clockPosRef}
            initial={false}
            className={`ar-next-clock-pos${isPickedUp ? " is-picked" : ""}`}
            data-interactive={hydrated ? "true" : "false"}
            style={{ transform }}
            onPointerDown={handleClockPointerDown}
            onPointerMove={handleClockPointerMove}
            onPointerUp={handleClockPointerUp}
            onPointerCancel={handleClockPointerCancel}
            onLostPointerCapture={handleClockLostPointerCapture}
          >
            <div className="ar-next-clock-art">
              <Image
                src="/puremac/arras/next/clean/helvetia-light.webp"
                width={456}
                height={454}
                sizes="(max-width: 480px) 46vw, (max-width: 959px) 34vw, 232px"
                alt="Helvetia clock with two subdials and a red seconds hand"
                loading="lazy"
                draggable={false}
              />
            </div>
          </motion.div>
        </div>

        <div className="ar-next-meta">
          <button
            type="button"
            className="ar-next-action"
            data-ready={hydrated ? "true" : "false"}
            aria-describedby="arras-next-caption"
            aria-hidden={!hydrated || undefined}
            tabIndex={hydrated ? 0 : -1}
            disabled={!hydrated}
            onPointerDown={handleButtonPointerDown}
            onClick={handleButtonClick}
          >
            Move the clock
          </button>
          <figcaption id="arras-next-caption" className="ar-next-caption">
            <span className="ar-next-caption-regular">
              Helvetia Chronograph with Kyoto Solar Almanac and TX-Field.
            </span>
            <span className="ar-next-caption-compact">
              Helvetia Chronograph with Kyoto Solar Almanac.
            </span>
          </figcaption>
        </div>

        <p className="ar-next-sr" role="status" aria-live="polite" aria-atomic="true">
          {statusText}
        </p>
      </figure>

      <div className="ar-next-detail">
        <p className="ar-next-body">
          The suite has 115+ native widgets and 345+ layouts. Each widget has three layouts that fit the same space.
        </p>
        <p className="ar-next-body">
          Make your own in Widget Studio, or use Claude or Codex to design, preview and place a widget on your Mac.
        </p>

        <details className="ar-next-disclosure">
          <summary>How local authoring works</summary>
          <p>
            On macOS 14–26, <code>arras-mcp</code> connects your tools to Arras at{" "}
            <code>127.0.0.1</code>. You approve each capability. The connection works in the
            sandboxed Mac App Store edition and runs without an Arras cloud server.
          </p>
        </details>

        <p className="ar-next-companion">An iOS companion is coming soon.</p>

        {storeOffer && (
          <p className="ar-next-support">
            Buying the current Mac app supports development. Pay once and get updates through Apple.
          </p>
        )}

        <div className="ar-next-links">
          {storeOffer && (
            <a
              className="ar-next-cta"
              href={storeOffer.url}
              aria-label={`Get Arras Widgets on the Mac App Store, ${storeOffer.price}`}
            >
              Get Arras Widgets · {storeOffer.price}
            </a>
          )}
          <a className="ar-next-secondary" href="#install">
            Installation options
          </a>
        </div>
      </div>
    </section>
  );
}
