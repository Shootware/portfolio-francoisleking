"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_PHRASES } from "./heroTabsConfig";
import { motionTokens } from "@/lib/motion-tokens";

interface HeroTypewriterProps {
  shouldAnimate: boolean;
}

export function HeroTypewriter({ shouldAnimate }: HeroTypewriterProps) {
  const [typedText, setTypedText] = useState("");
  const isDeletingRef = useRef(false);
  const indexRef = useRef(0);
  const phraseIndexRef = useRef(0);
  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!shouldAnimate) {
      setTypedText(HERO_PHRASES[0]);
      return;
    }

    indexRef.current = 0;
    isDeletingRef.current = false;
    phraseIndexRef.current = 0;
    setTypedText("");

    const tick = () => {
      const phrase = HERO_PHRASES[phraseIndexRef.current];
      if (!isDeletingRef.current) {
        setTypedText(phrase.substring(0, indexRef.current + 1));
        indexRef.current++;
        if (indexRef.current === phrase.length) {
          timeoutIdRef.current = setTimeout(() => {
            isDeletingRef.current = true;
            tick();
          }, motionTokens.duration.heroTypewriterHold * 1000);
          return;
        }
      } else {
        setTypedText(phrase.substring(0, indexRef.current - 1));
        indexRef.current--;
        if (indexRef.current === 0) {
          isDeletingRef.current = false;
          phraseIndexRef.current = (phraseIndexRef.current + 1) % HERO_PHRASES.length;
          timeoutIdRef.current = setTimeout(tick, motionTokens.duration.heroTypewriterCycle * 1000);
          return;
        }
      }
      timeoutIdRef.current = setTimeout(tick, isDeletingRef.current ? 30 : 65);
    };

    tick();
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
        timeoutIdRef.current = null;
      }
    };
  }, [shouldAnimate]);

  return (
    <p className="hero-role">
      {typedText}
      <span
        className="typing-cursor"
        style={{
          animation: shouldAnimate ? `h-blink ${motionTokens.duration.heroCursorBlink}s infinite steps(2)` : "none",
          opacity: 1,
        }}
      >
        |
      </span>
    </p>
  );
}
