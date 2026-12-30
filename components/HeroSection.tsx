"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DM_Sans, Fraunces } from "next/font/google";

gsap.registerPlugin(useGSAP);

const body = DM_Sans({ subsets: ["latin"] });
const heading = Fraunces({ subsets: ["latin"] });

// Edit these
const whatsappLink = "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20to%20book%20a%20session";
const video = ""; // put your file in /public, then write "/intro.mp4"
const poster = ""; // optional thumbnail, for example "/poster.jpg"
const info = [
  { label: "Sessions", value: "[Online / In person]" },
  { label: "Duration", value: "[Minutes]" },
  { label: "Language", value: "[Languages]" },
];

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // animate only if the user has not asked for reduced motion
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-text]", { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
        gsap.from("[data-video]", { scale: 0.92, autoAlpha: 0, duration: 1.2, delay: 0.3, ease: "power3.out" });
        gsap.to("[data-glow]", { x: 40, y: 30, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={`${body.className} relative flex min-h-dvh items-center overflow-hidden bg-[#1C0C1A] text-[#FBEFF4]`}>
      <div data-glow aria-hidden className="absolute -left-32 -top-32 h-112 w-md rounded-full bg-[#8E2F6E]/40 blur-[100px]" />
      <div data-glow aria-hidden className="absolute -bottom-40 -right-24 h-104 w-104 rounded-full bg-[#E8739A]/25 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-5 lg:gap-x-12 pb-16 pt-28 lg:grid-cols-2">
        <div className="lg:self-end">
          <p data-text className="mb-5 inline-block rounded-full border border-[#F2A0BB]/40 px-4 py-2 text-sm text-[#F2A0BB]">
            Private one-to-one sessions
          </p>
          <h1 data-text className={`${heading.className} text-4xl leading-tight sm:text-5xl xl:text-6xl`}>
            A calm space to talk and feel better
          </h1>
          <p data-text className="mt-6 max-w-md text-lg text-[#FBEFF4]/75">
            [Who you help and how, in one or two lines.]
          </p>
        </div>

        <div data-video className="w-full lg:col-start-2 lg:row-start-1 lg:row-span-2 rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl shadow-black/50">
          <div className="aspect-video overflow-hidden rounded-2xl bg-black/40">
            {video ? (
              <video src={video} poster={poster || undefined} controls playsInline preload="metadata" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-[#F2A0BB]">Your video here</div>
            )}
          </div>
        </div>

        <div className="lg:self-start">
          <div data-text className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="rounded-full relative overflow-hidden before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/40 before:content-[''] before:transition-all before:duration-700 hover:before:left-[130%] transition duration-300 hover:-translate-y-1 active:scale-95 bg-linear-to-r from-[#F9BDD0] to-[#E8739A] px-8 py-4 text-center font-semibold text-[#1C0C1A] shadow-lg shadow-[#E8739A]/30 hover:shadow-xl hover:shadow-[#E8739A]/50">
              Chat on WhatsApp
            </a>
            <a href="#work" className="rounded-full border border-white/25 px-8 py-4 text-center font-medium relative overflow-hidden before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/40 before:content-[''] before:transition-all before:duration-700 hover:before:left-[130%] transition duration-300 hover:-translate-y-1 active:scale-95 hover:border-[#F2A0BB] hover:bg-white/10">
              See my work
            </a>
          </div>

          <dl data-text className="mt-10 grid gap-3 sm:grid-cols-3">
            {info.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <dt className="text-sm text-[#F2A0BB]">{item.label}</dt>
                <dd className="mt-1 font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}