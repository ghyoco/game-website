"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { CARDS_DATA } from "@/data/cards";

function HeroBannerWithCardSlider() {
  const [touchPaused, setTouchPaused] = useState(false);
  const loopedCards = [...CARDS_DATA, ...CARDS_DATA];

  return (
    <div className="enter-stagger-3 relative mx-auto mt-14 max-w-[1140px]">
      {/* Natural bg.png Purple Radial Cloud Backdrop */}
      <div
        className="pointer-events-none absolute -inset-x-8 -inset-y-10 opacity-90 blur-2xl"
        style={{ background: "var(--gradient-hero-cloud)" }}
      />

      {/* Hero Banner Shell: bg.png on the left + Infinite Looping Card Slider on the right */}
      <div className="relative z-10 overflow-hidden rounded-[18px] border border-[#33284d] bg-[#141716] p-5 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_0_0_rgba(200,180,203,0.16)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Left: Official bg.png Hero Banner */}
          <div className="lg:col-span-6 overflow-hidden rounded-[12px] border border-[#272626] bg-[#000000] outline-1 -outline-offset-1 outline-white/10">
            <Image
              src="/bg.png"
              alt="KISATARA — Babi Ngepet vs Warga"
              width={1024}
              height={576}
              unoptimized
              className="aspect-video w-full object-cover"
            />
          </div>

          {/* Right: Infinite Slow-Looping Card Slider (pauses on hover or touch) */}
          <div
            className="hero-card-Viewport lg:col-span-6 overflow-hidden py-3"
            onTouchStart={() => setTouchPaused(true)}
            onTouchEnd={() => setTouchPaused(false)}
            onTouchCancel={() => setTouchPaused(false)}
          >
            <div
              data-paused={touchPaused ? "true" : "false"}
              className="hero-card-track gap-3.5 pr-3.5"
            >
              {loopedCards.map((card, idx) => (
                <Link
                  key={`${card.id}-${idx}`}
                  href="/cards"
                  aria-label={card.name}
                  className="tcg-card-pop w-[148px] sm:w-[162px] shrink-0 rounded-[12px] border border-[#272626] bg-[#111111] p-2 block"
                >
                  <Image
                    src={card.svgPath}
                    alt={card.name}
                    width={630}
                    height={880}
                    unoptimized
                    className="w-full aspect-[630/880] object-contain"
                  />
                  <span className="mt-2 block text-center text-[12px] font-medium text-[#edecee] truncate">
                    {card.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-[1200px] px-6">
      {/* 1. Hero Block */}
      <section className="pt-8 pb-14 text-center">
        <div className="enter-stagger-1 mx-auto flex flex-col items-center justify-center">
          <Image
            src="/logo.svg"
            alt="KISATARA Logo"
            width={420}
            height={156}
            priority
            unoptimized
            className="h-20 sm:h-28 lg:h-32 w-auto object-contain drop-shadow-[0_12px_36px_rgba(136,112,182,0.35)]"
          />
          <h1 className="sr-only">
            KISATARA — Babi Ngepet
          </h1>
          <Image
            src="/babi-ngepet-title.png"
            alt="Babi Ngepet"
            width={1024}
            height={178}
            priority
            unoptimized
            className="mt-4 h-9 sm:h-12 lg:h-14 w-auto object-contain drop-shadow-[0_8px_24px_rgba(136,112,182,0.3)]"
          />
        </div>

        <p className="enter-stagger-2 mx-auto mt-6 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.6] text-[#918d8d]">
          {t.landing.lead}
        </p>

        <HeroBannerWithCardSlider />
      </section>

      {/* 2. What the Project Is For — 3-Column Resource Card Grid */}
      <section className="py-12 space-y-10">
        <div className="text-center space-y-2.5">
          <h2 className="text-heading-block text-[32px] sm:text-[40px] text-[#ffffff]">
            {t.landing.purposeHeading}
          </h2>
          <p className="mx-auto max-w-[560px] text-[16px] leading-[1.55] text-[#918d8d]">
            {t.landing.purposeSubheading}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {t.landing.purposeCards.map((card) => (
            <article
              key={card.title}
              className="obsidian-panel flex flex-col justify-between rounded-[16px] p-8 text-left transition-colors hover:border-[#5c478a]"
            >
              <div>
                <div className="mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-[#5c478a] to-[#a892c4]" />
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#ffffff] leading-[1.3]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#918d8d]">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
