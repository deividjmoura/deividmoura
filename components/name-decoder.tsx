"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=<>?/";

export type NameDecoderStyle = "cascade" | "flow";

export type NameDecoderProps = {
  text: string;
  durationMs?: number;
  glitchIntensity?: number;
  decodeStyle?: NameDecoderStyle;
  className?: string;
};

type DecoderFrame = {
  glyphs: string[];
  locked: boolean[];
  decoded: boolean;
};

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

function finalFrame(text: string): DecoderFrame {
  const glyphs = Array.from(text);
  return {
    glyphs,
    locked: glyphs.map(() => true),
    decoded: true,
  };
}

export function NameDecoder({
  text,
  durationMs = 1850,
  glitchIntensity = 0.16,
  decodeStyle = "cascade",
  className,
}: NameDecoderProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasPlayed = useRef(false);
  const reduceMotion = Boolean(useReducedMotion());
  const [frame, setFrame] = useState<DecoderFrame>(() => ({
    glyphs: Array.from(text),
    locked: Array.from(text, () => true),
    decoded: false,
  }));

  useEffect(() => {
    const element = containerRef.current;
    const characters = Array.from(text);
    if (!element) return;

    hasPlayed.current = false;
    setFrame({
      glyphs: characters,
      locked: characters.map(() => true),
      decoded: false,
    });

    if (reduceMotion) {
      hasPlayed.current = true;
      setFrame(finalFrame(text));
      return;
    }

    let intervalId: number | undefined;
    let observer: IntersectionObserver | undefined;
    let cancelled = false;

    const play = () => {
      if (cancelled || hasPlayed.current) return;
      hasPlayed.current = true;

      const totalDuration = Math.max(800, durationMs);
      const letterCount = characters.filter((character) => character !== " ").length;
      const wordCount = text.trim().split(/\s+/).length;
      const settleWindow = Math.min(260, totalDuration * 0.2);
      const wordPause = decodeStyle === "cascade" && wordCount > 1
        ? Math.min(230, totalDuration * 0.14)
        : 0;
      const stagger = (totalDuration - settleWindow - wordPause * Math.max(0, wordCount - 1))
        / Math.max(1, letterCount - 1);

      let letterIndex = 0;
      let wordIndex = 0;
      const lockTimes = characters.map((character) => {
        if (character === " ") {
          wordIndex += 1;
          return -1;
        }

        const lockAt = letterIndex * stagger + wordIndex * wordPause + settleWindow;
        letterIndex += 1;
        return lockAt;
      });

      const startedAt = window.performance.now();
      setFrame({
        glyphs: characters.map((character) => character === " " ? " " : randomGlyph()),
        locked: characters.map((character) => character === " "),
        decoded: false,
      });

      const update = () => {
        if (cancelled) return;
        const elapsed = window.performance.now() - startedAt;
        const decoded = elapsed >= totalDuration;
        const glyphs = characters.map((character, index) => {
          if (character === " " || decoded || elapsed >= lockTimes[index]) return character;
          return randomGlyph();
        });
        const locked = characters.map((character, index) => (
          character === " " || decoded || elapsed >= lockTimes[index]
        ));

        setFrame({ glyphs, locked, decoded });
        if (decoded && intervalId !== undefined) window.clearInterval(intervalId);
      };

      update();
      intervalId = window.setInterval(update, 52);
    };

    if (typeof IntersectionObserver === "undefined") {
      play();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            play();
            observer?.disconnect();
          }
        },
        { threshold: 0.35, rootMargin: "0px 0px -4% 0px" },
      );
      observer.observe(element);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [decodeStyle, durationMs, reduceMotion, text]);

  const intensity = Math.min(1, Math.max(0, glitchIntensity));
  const decoderStyle = {
    "--decoder-glow": `${4 + intensity * 10}px`,
    "--decoder-glow-alpha": `${0.08 + intensity * 0.28}`,
    "--decoder-glitch-shift": `${intensity * 1.5}px`,
  } as CSSProperties;
  const words = text.trim().split(/\s+/);
  let characterIndex = 0;

  return (
    <span
      ref={containerRef}
      className={className ? `name-decoder ${className}` : "name-decoder"}
      data-decoded={frame.decoded ? "true" : "false"}
      style={decoderStyle}
    >
      <span className="sr-only">{text}</span>
      <span className="name-decoder-terminal" aria-hidden="true">
        <span className="name-decoder-output">
          {words.map((word, wordIndex) => {
            const renderedWord = (
              <Fragment key={`${word}-${wordIndex}`}>
                {wordIndex > 0 && <span className="name-decoder-space">{"\u00a0"}</span>}
                <span className={`name-decoder-word ${wordIndex === 0 ? "name-decoder-word-primary" : "name-decoder-word-accent"}`}>
                  {Array.from(word).map((character) => {
                    const index = characterIndex;
                    characterIndex += 1;
                    return (
                      <span className="name-decoder-character" data-locked={frame.locked[index] ? "true" : "false"} key={`${index}-${character}`}>
                        {frame.glyphs[index] ?? character}
                      </span>
                    );
                  })}
                </span>
              </Fragment>
            );
            if (wordIndex < words.length - 1) characterIndex += 1;
            return renderedWord;
          })}
          <span className="name-decoder-cursor">{frame.decoded ? "_" : "▌"}</span>
        </span>
      </span>
    </span>
  );
}
