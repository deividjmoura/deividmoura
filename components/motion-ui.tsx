"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 32,
    restDelta: 0.001,
  });
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <m.div
      className="scroll-progress"
      style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
      aria-hidden="true"
    />
  );
}

export function ScrollTicker() {
  const tickerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: tickerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [28, -128]);
  const reduceMotion = Boolean(useReducedMotion());
  const phrases = [
    <>IDEIA <strong>→</strong> INTERFACE</>,
    <>CÓDIGO COM <strong>PROPÓSITO</strong></>,
    <>PRODUTOS <strong>DIGITAIS</strong></>,
    <>TECNOLOGIA PARA <strong>PESSOAS</strong></>,
  ];

  return (
    <section className="motion-ticker" ref={tickerRef} aria-label="Da ideia à experiência digital">
      <p className="sr-only">Ideias transformadas em interfaces, produtos digitais e tecnologia para pessoas.</p>
      <m.div
        className="motion-ticker-track"
        style={{ x: reduceMotion ? 0 : x }}
        aria-hidden="true"
      >
        {[0, 1, 2].map((set) => (
          <span className="motion-ticker-set" key={set}>
            {phrases.map((phrase, index) => (
              <span className="motion-ticker-item" key={`${set}-${index}`}>
                {phrase}<i aria-hidden="true">/</i>
              </span>
            ))}
          </span>
        ))}
      </m.div>
    </section>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
};

export function Reveal({ children, className, delay = 0, distance = 26 }: RevealProps) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <m.div
      className={className ? `motion-reveal ${className}` : "motion-reveal"}
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: "0px 0px -36px 0px" }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </m.div>
  );
}

type MagneticLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  strength?: number;
  target?: "_blank" | "_self";
  rel?: string;
};

export function MagneticLink({
  href,
  className,
  children,
  strength = 0.08,
  target,
  rel,
}: MagneticLinkProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 260, damping: 22, mass: 0.18 });
  const y = useSpring(pointerY, { stiffness: 260, damping: 22, mass: 0.18 });

  const handlePointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left - bounds.width / 2) * strength);
    pointerY.set((event.clientY - bounds.top - bounds.height / 2) * strength);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <m.a
      href={href}
      className={className}
      target={target}
      rel={rel}
      style={reduceMotion ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={reduceMotion ? undefined : { scale: 1.025 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      {children}
    </m.a>
  );
}
