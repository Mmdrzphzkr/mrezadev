import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/** نشانگر با تأخیر — فقط روی دسکتاپ با ماوس */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hot, setHot] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.55 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHot(!!t?.closest?.("a, button, [role='button']"));
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[65] hidden lg:block"
      >
        <motion.div
          animate={{
            scale: hot ? 1.9 : 1,
            borderColor: hot ? "rgba(32,184,176,0.95)" : "rgba(245,240,230,0.5)",
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-full border"
          style={{
            width: 30,
            height: 30,
            marginLeft: -15,
            marginTop: -15,
            borderColor: "rgba(245,240,230,0.5)",
          }}
        />
    </motion.div>
  );
}
