import { DM_Sans, Space_Grotesk } from "next/font/google";
import NiwaFooter from "@/components/niwa/niwa-footer";
import NiwaNavbar from "@/components/niwa/niwa-navbar";
import "./niwa.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export default function NiwaProductLayout({ children }) {
  return (
    <div
      className={`niwa-root ${dmSans.variable} ${spaceGrotesk.variable} min-h-screen antialiased selection:bg-[#00a099]/15 selection:text-[#00a099]`}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
      />
      <NiwaNavbar />
      <main>{children}</main>
      <NiwaFooter />
    </div>
  );
}
