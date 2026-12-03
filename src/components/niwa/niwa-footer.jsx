import Image from "next/image";
import Link from "next/link";

export default function NiwaFooter() {
  return (
    <>
      {/* Mobile Footer */}
      <footer className="flex flex-col gap-4 bg-[#faf9f7] px-4 pt-4 pb-24 md:hidden">
        <div className="flex items-center justify-between">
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
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Image
              src="/products/niwa/niwa-logo-wordmark.png"
              alt="NiWa"
              width={320}
              height={88}
              className="h-[26px] w-auto object-contain"
            />
            <span className="ml-2">© 2026 NiWa Inc. All rights reserved.</span>
          </div>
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
      </footer>
    </>
  );
}
