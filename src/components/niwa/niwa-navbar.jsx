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
  { label: "Home", icon: "home", href: "/products/niwa#top", active: true },
  {
    label: "Solutions",
    icon: "apps",
    href: "/products/niwa#mobile-operations",
    active: false,
  },
  {
    label: "Platform",
    icon: "hub",
    href: "/products/niwa#connected-workspace",
    active: false,
  },
  {
    label: "Pricing",
    icon: "payments",
    href: "/products/niwa#mobile-ai",
    active: false,
  },
];

export default function NiwaNavbar() {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <>
      {/* Mobile Fixed Top Header */}
      <header className="fixed top-0 z-50 w-full bg-white/90 pt-[env(safe-area-inset-top,0px)] shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl md:hidden">
        <div className="flex h-16 items-center justify-between gap-2 px-4">
          <Link
            href="/products/niwa"
            className="flex min-w-0 items-center gap-2"
          >
            <Image
              src="/products/niwa/niwa-logo-wordmark.png"
              alt="NiWa"
              width={320}
              height={88}
              className="h-8 w-auto shrink-0 object-contain"
              priority
            />
            <span className="font-display truncate text-[18px] font-medium leading-[24px] text-[#1a1c1b]">
              Home
            </span>
          </Link>
          <a
            href="https://calendly.com/mavyakunal/business-call"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#006763] px-4 text-[12px] font-medium leading-[16px] text-white transition-colors hover:bg-[#00837d]"
          >
            Request a demo
          </a>
        </div>
      </header>

      {/* Desktop Sticky Header */}
      <header className="sticky top-0 z-50 hidden border-b border-slate-100 bg-white/95 backdrop-blur-md md:block">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/products/niwa"
            className="group flex items-center gap-2.5"
          >
            <Image
              src="/products/niwa/niwa-logo-wordmark.png"
              alt="NiWa"
              width={320}
              height={88}
              className="h-[30px] w-auto object-contain"
              priority
            />
          </Link>

          <nav className="flex items-center gap-8 text-sm font-medium text-slate-600">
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
              className="inline-block px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              Sign in
            </a>
            <Link
              href="/products/niwa#cta"
              className="rounded-lg bg-[#00a099] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00827c] hover:shadow-md hover:shadow-[#00a099]/20"
            >
              Request a demo
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 z-50 w-full bg-white/90 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl md:hidden"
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
