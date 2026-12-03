"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Product", href: "/products/niwa#workspace" },
  { label: "Solutions", href: "/products/niwa#modules" },
  { label: "Pricing", href: "/products/niwa#ai-actions" },
  { label: "Resources", href: "/products/niwa#integrations" },
];

const mobileTabs = [
  { label: "Home", icon: "home", href: "/products/niwa#top" },
  { label: "Solutions", icon: "apps", href: "/products/niwa#operations" },
  { label: "Platform", icon: "hub", href: "/products/niwa#workspace" },
  { label: "Pricing", icon: "payments", href: "/products/niwa#ai-actions" },
];

export default function NiwaNavbar() {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md md:sticky">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link
            href="/products/niwa"
            className="group flex min-w-0 items-center gap-2.5"
          >
            <Image
              src="/products/niwa/niwa-logo-wordmark.png"
              alt="NiWa"
              width={320}
              height={88}
              className="h-8 w-auto shrink-0 object-contain md:h-[30px]"
              priority
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-[#00a099]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://niwa.easesmith.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 sm:inline-block"
            >
              Sign in
            </a>
            <a
              href="https://calendly.com/mavyakunal/business-call"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] shrink-0 items-center justify-center rounded-lg bg-[#00a099] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00827c] hover:shadow-md hover:shadow-[#00a099]/20 sm:text-sm"
            >
              Request a demo
            </a>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 z-50 w-full bg-white/95 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl md:hidden"
      >
        <div className="flex h-16 items-center justify-around px-2">
          {mobileTabs.map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <Link
                key={tab.label}
                href={tab.href}
                onClick={() => setActiveTab(tab.label)}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1 px-2 transition-colors ${
                  isActive
                    ? "font-medium text-[#006763]"
                    : "text-[#3d4948] hover:text-[#1a1c1b]"
                }`}
              >
                <span className="material-symbols-outlined">{tab.icon}</span>
                <span className="text-[12px] font-medium leading-[16px]">
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
