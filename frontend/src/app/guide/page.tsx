"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";

export default function GuidePage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-[1120px] px-6 py-10">
      {/* Top Hero Banner with bg.png as Background + Redirect Link to KISATARA Guide Book PDF in a New Tab */}
      <section className="relative overflow-hidden rounded-[20px] border border-[#33284d] bg-[#111111] shadow-[0_24px_64px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(200,180,203,0.18)]">
        {/* Background Image (bg.png) */}
        <div className="absolute inset-0">
          <Image
            src="/bg.png"
            alt="KISATARA Buku Aturan Background"
            fill
            unoptimized
            priority
            className="object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg in oklab, rgba(12, 8, 19, 0.58) 0%, rgba(17, 17, 17, 0.86) 65%, rgba(17, 17, 17, 0.96) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex min-h-[420px] flex-col items-center justify-center px-6 py-16 text-center sm:px-12 sm:py-24">
          <h1 className="text-display-block text-[40px] sm:text-[56px] text-[#ffffff]">
            {t.guidePage.title}
          </h1>
          <p className="mx-auto mt-5 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.6] text-[#d1d3d4]">
            {t.guidePage.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3.5">
            <a
              href="/KISATARA_Buku_Aturan_ID.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale inline-flex items-center gap-2.5 rounded-full bg-[#ffffff] px-7 py-3.5 text-[15px] font-semibold text-[#000000] shadow-[0_8px_28px_rgba(255,255,255,0.2)] hover:opacity-90"
            >
              <span>{t.guidePage.openPdfCta}</span>
            </a>
            <a
              href="#video-tutorial"
              className="press-scale inline-flex items-center gap-2.5 rounded-full border border-[#8870b6] bg-[#261f37]/50 px-7 py-3.5 text-[15px] font-semibold text-[#edecee] hover:bg-[#5c478a]/40 hover:text-[#ffffff]"
            >
              <span>{t.guidePage.openVideoCta}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Embedded Self-Hosted Tutorial Video */}
      <section
        id="video-tutorial"
        className="mt-10 obsidian-panel rounded-[20px] p-5 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
      >
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-heading-block text-[24px] sm:text-[30px] text-[#ffffff]">
              {t.guidePage.videoSectionTitle}
            </h2>
            <p className="mt-1.5 max-w-[640px] text-[14px] sm:text-[15px] leading-[1.6] text-[#918d8d]">
              {t.guidePage.videoSectionDesc}
            </p>
          </div>
          <a
            href="/tutorial-kisatara.mp4"
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale shrink-0 self-start rounded-full border border-[#33284d] bg-[#191919] px-4 py-2 text-[13px] font-semibold text-[#c8b4cb] hover:border-[#8870b6] hover:text-[#ffffff] sm:self-auto"
          >
            {t.guidePage.videoOpenTab}
          </a>
        </div>

        <div className="overflow-hidden rounded-[12px] border border-[#272626] bg-[#000000]">
          <video
            controls
            preload="metadata"
            playsInline
            poster="/tutorial-poster.jpg"
            className="aspect-[1778/1000] w-full bg-[#000000] object-contain"
          >
            <source src="/tutorial-kisatara.mp4" type="video/mp4" />
          </video>
        </div>
      </section>
    </div>
  );
}
