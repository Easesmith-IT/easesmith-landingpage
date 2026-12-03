import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/company/easesmith",
    icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/easesmiths/",
    icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/easesmith/",
    icon: Instagram,
  },
];

function ContactBlock({ compact = false }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        Start a conversation
      </span>
      <div
        className={`flex ${
          compact ? "flex-col gap-2.5" : "flex-wrap items-center gap-6"
        }`}
      >
        <a
          href="mailto:info@easesmith.com"
          className="inline-flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#006763]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#00a099]">
            <Mail size={16} />
          </span>
          <span>info@easesmith.com</span>
        </a>
        <a
          href="tel:+918925687688"
          className="inline-flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#006763]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#00a099]">
            <Phone size={16} />
          </span>
          <span>+91 89256 87688</span>
        </a>
        <div className="flex items-center gap-2">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-[#00a099]/40 hover:text-[#006763]"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function NiwaFooter() {
  return (
    <>
      {/* Mobile Footer */}
      <footer className="flex flex-col gap-5 bg-[#faf9f7] px-4 pt-6 pb-24 md:hidden">
        <ContactBlock compact />

        <div className="flex items-center justify-between border-t border-slate-200/80 pt-4">
          <div className="flex items-center gap-2">
            <Image
              src="/products/niwa/niwa-logo-wordmark.png"
              alt="NiWa"
              width={320}
              height={88}
              className="h-8 w-auto object-contain"
            />
            <span className="font-display text-[18px] font-medium leading-[24px] text-[#1a1c1b]">
              NiWa
            </span>
          </div>
          <span className="text-[12px] leading-[16px] text-[#3d4948]">
            © 2026 NiWa Systems
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/products/niwa/privacy-policy"
            className="flex min-h-[44px] items-center text-[12px] font-medium leading-[16px] text-[#3d4948] transition-colors hover:text-[#006763]"
          >
            Privacy
          </Link>
          <Link
            href="/products/niwa/terms-and-conditions"
            className="flex min-h-[44px] items-center text-[12px] font-medium leading-[16px] text-[#3d4948] transition-colors hover:text-[#006763]"
          >
            Terms
          </Link>
          <Link
            href="/contact-us"
            className="flex min-h-[44px] items-center text-[12px] font-medium leading-[16px] text-[#3d4948] transition-colors hover:text-[#006763]"
          >
            Contact
          </Link>
        </div>
      </footer>

      {/* Desktop Footer */}
      <footer className="hidden border-t border-slate-200 bg-white py-10 md:block">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2">
              <Image
                src="/products/niwa/niwa-logo-wordmark.png"
                alt="NiWa"
                width={320}
                height={88}
                className="h-[26px] w-auto object-contain"
              />
              <span className="ml-2 text-sm text-slate-500">
                © 2026 NiWa Inc. All rights reserved.
              </span>
            </div>

            <ContactBlock />
          </div>

          <div className="flex items-center justify-end gap-6 border-t border-slate-100 pt-5 text-sm text-slate-500">
            <Link
              href="/products/niwa/privacy-policy"
              className="transition-colors hover:text-slate-900"
            >
              Privacy
            </Link>
            <Link
              href="/products/niwa/terms-and-conditions"
              className="transition-colors hover:text-slate-900"
            >
              Terms
            </Link>
            <Link
              href="/contact-us"
              className="transition-colors hover:text-slate-900"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
