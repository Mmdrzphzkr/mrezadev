import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import avatarFront from "@/assets/avatar-front.jpg";
import avatarLeft from "@/assets/avatar-left.jpg";

/**
 * Pseudo-3D avatar figure:
 *  – CSS perspective transforms driven by pointer position
 *  – swaps between front / left-turn images based on mouse X
 *  – gentle idle floating animation
 *  – shadow that reacts to tilt
 */
export default function Avatar3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  /* ——— pointer tracking ——— */
  const pointerX = useMotionValue(0); // −1 … +1
  const pointerY = useMotionValue(0);

  const springCfg = { stiffness: 120, damping: 18, mass: 0.6 };
  const smoothX = useSpring(pointerX, springCfg);
  const smoothY = useSpring(pointerY, springCfg);

  /* perspective transforms */
  const rotateY = useTransform(smoothX, [-1, 1], [22, -22]);
  const rotateX = useTransform(smoothY, [-1, 1], [-12, 12]);
  const translateY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const translateX = useTransform(smoothX, [-1, 1], [-8, 8]);

  /* shadow reacts to tilt */
  const shadowX = useTransform(smoothX, [-1, 1], [18, -18]);
  const shadowBlur = useTransform(smoothY, [-1, 1], [28, 44]);
  const shadowFilter = useTransform(shadowBlur, (v) => `blur(${v}px)`);

  /* which sprite to show */
  const [sprite, setSprite] = useState<"front" | "left" | "right">("front");

  const handleMove = useCallback(
    (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = ((e.clientX - cx) / (rect.width / 2));
      const ny = ((e.clientY - cy) / (rect.height / 2));
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));

      // swap sprite based on horizontal position
      if (nx < -0.35) setSprite("left");
      else if (nx > 0.35) setSprite("right");
      else setSprite("front");
    },
    [pointerX, pointerY],
  );

  const handleLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    setSprite("front");
  }, [pointerX, pointerY]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || isMobile) return;
    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave);
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [handleMove, handleLeave, isMobile]);

  /* idle float on mobile */
  const idleY = isMobile ? { y: [0, -10, 0] } : {};
  const idleTrans = isMobile
    ? { duration: 4, repeat: Infinity, ease: "easeInOut" as const }
    : undefined;

  /* "right" sprite is just the left image mirrored */
  const imgSrc = sprite === "left" ? avatarLeft : avatarFront;
  const mirrorClass = sprite === "right" ? "-scale-x-100" : "";

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center"
      style={{ perspective: 900 }}
    >
      {/* glow behind figure */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 55%, rgba(249,92,75,0.13) 0%, rgba(249,92,75,0.04) 50%, transparent 72%)",
        }}
      />

      <motion.div
        style={{
          rotateY: isMobile ? 0 : rotateY,
          rotateX: isMobile ? 0 : rotateX,
          translateY: isMobile ? 0 : translateY,
          translateX: isMobile ? 0 : translateX,
          transformStyle: "preserve-3d",
        }}
        animate={idleY}
        transition={idleTrans}
        className="relative"
      >
        {/* avatar image */}
        <motion.img
          key={sprite}
          src={imgSrc}
          alt="محمدرضا پرهیزکار — آواتار سه‌بعدی"
          initial={{ opacity: 0.7, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={`pointer-events-none relative z-10 h-auto w-full max-w-[280px] select-none object-contain sm:max-w-[320px] md:max-w-[360px] ${mirrorClass}`}
          draggable={false}
        />

        {/* dynamic shadow */}
        <motion.div
          style={{
            x: isMobile ? 0 : shadowX,
            filter: isMobile ? "blur(32px)" : shadowFilter,
          }}
          className="absolute -bottom-4 left-1/2 -z-10 h-[18%] w-[70%] -translate-x-1/2 rounded-[50%] bg-black/[0.12]"
        />
      </motion.div>

      {/* interaction hint on desktop */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.6 }}
          className="mono-label pointer-events-none absolute bottom-1 start-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-ink/35"
        >
          ← move cursor →
        </motion.div>
      )}
    </div>
  );
}
