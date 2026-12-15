"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();

  if (pathname === "/demo") {
    return null;
  }

  return (
    <footer className="mt-24 border-t border-[#272626] bg-[#000000] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-end gap-4">
            <Link href="/" className="press-scale inline-flex">
              <Image
                src="/logo.svg"
                alt="KISATARA Logo"
                width={130}
                height={48}
                unoptimized
                className="h-8 w-auto object-contain"
              />
            </Link>
            <span
              aria-hidden="true"
              className="mb-0.5 h-7 w-px bg-[#272626]"
            />
            <Image
              src="/dkv-untar-logo.png"
              alt="DKV UNTAR"
              width={393}
              height={299}
              unoptimized
              className="h-11 w-auto object-contain"
            />
          </div>
          <p className="mt-3 text-[13px] text-[#918d8d]">
            {t.footer.folkloreNote}
          </p>
        </div>

        <a
          href="https://www.instagram.com/kisatara.tcg/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram @kisatara.tcg"
          className="press-scale inline-flex items-center gap-2 rounded-full border border-[#272626] bg-[#111111] px-4 py-2 text-[14px] font-medium text-[#d1d3d4] hover:border-[#8870b6] hover:text-[#ffffff]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-[#a892c4]"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
          <span>@kisatara.tcg</span>
        </a>
      </div>
    </footer>
  );
}
