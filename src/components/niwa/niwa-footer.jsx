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

export default function NiwaFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-10 pb-24 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-2.5">
            <Link href="/products/niwa" className="inline-flex items-center">
              <Image
                src="/products/niwa/niwa-logo-wordmark.png"
                alt="NiWa"
                width={320}
                height={88}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm text-slate-500">
              All-in-one business operations system by Easesmith.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Start a conversation
            </span>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <a
                href="mailto:info@easesmith.com"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 transition-colors hover:text-[#006763]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#00a099]">
                  <Mail size={16} />
                </span>
                <span>info@easesmith.com</span>
              </a>
              <a
                href="tel:+918925687688"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 transition-colors hover:text-[#006763]"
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
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 border-t border-slate-100 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center">
          <span>© 2026 NiWa Inc. All rights reserved.</span>
          <div className="flex items-center gap-6">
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
      </div>
    </footer>
  );
}
