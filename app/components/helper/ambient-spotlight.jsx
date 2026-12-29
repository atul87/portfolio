"use client";

import { useEffect, useRef } from "react";

export default function AmbientSpotlight() {
  const layerRef = useRef(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let active = false;
    let nextX = 0;
    let nextY = 0;
    let listening = false;

    const flush = () => {
      rafId = 0;
      el.style.setProperty("--mx", `${nextX}px`);
      el.style.setProperty("--my", `${nextY}px`);
      if (!active) {
        active = true;
        el.style.opacity = "1";
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      nextX = event.clientX;
      nextY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const resetSpotlight = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      active = false;
      el.style.opacity = "0";
    };

    const attach = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerleave", resetSpotlight);
      window.addEventListener("blur", resetSpotlight);
    };

    const detach = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", resetSpotlight);
      window.removeEventListener("blur", resetSpotlight);
      resetSpotlight();
    };

    const syncCapabilities = () => {
      const enabled = pointerQuery.matches && !motionQuery.matches;
      el.dataset.spotlightActive = enabled ? "true" : "false";
      if (enabled) {
        attach();
      } else {
        detach();
      }
    };

    syncCapabilities();
    pointerQuery.addEventListener("change", syncCapabilities);
    motionQuery.addEventListener("change", syncCapabilities);

    return () => {
      detach();
      pointerQuery.removeEventListener("change", syncCapabilities);
      motionQuery.removeEventListener("change", syncCapabilities);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      data-spotlight="true"
      className="ambient-spotlight"
    />
  );
}
