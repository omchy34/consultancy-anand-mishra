"use client";

import { useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, TextPlugin);

export default function TypingText({ phrases }: { phrases: string[] }) {
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      textRef.current!.textContent = "";
      const timeline = gsap.timeline({ repeat: -1 });
      phrases.forEach((phrase) => {
        // types the phrase, waits, then yoyo deletes it
        timeline.to(textRef.current, {
          text: phrase,
          duration: phrase.length * 0.07,
          ease: "none",
          yoyo: true,
          repeat: 1,
          repeatDelay: 1.5,
        });
      });
    });
  });

  return (
    <>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden>
        <span ref={textRef}>{phrases[0]}</span>
        <span className="ml-1 animate-pulse font-light">|</span>
      </span>
    </>
  );
}