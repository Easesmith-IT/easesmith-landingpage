"use client";

import { useEffect, useState } from "react";

const moduleGridItems = [
  {
    label: "Customers",
    icon: "groups",
    href: "#workspace",
    delay: "0ms",
    cardClass: "border-teal-100 hover:border-teal-300",
    iconBoxClass: "bg-teal-50 text-teal-600 border-teal-200/70",
  },
  {
    label: "Follow-ups",
    icon: "event_repeat",
    href: "#workspace",
    delay: "50ms",
    cardClass: "border-blue-100 hover:border-blue-300",
    iconBoxClass: "bg-blue-50 text-blue-600 border-blue-200/70",
  },
  {
    label: "AI Calls",
    icon: "call",
    href: "#ai-actions",
    delay: "100ms",
    cardClass: "border-orange-100 hover:border-orange-300",
    iconBoxClass: "bg-orange-50 text-orange-600 border-orange-200/70",
  },
  {
    label: "Orders",
    icon: "inventory_2",
    href: "#operations",
    delay: "150ms",
    cardClass: "border-indigo-100 hover:border-indigo-300",
    iconBoxClass: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  },
  {
    label: "Invoices",
    icon: "receipt_long",
    href: "#operations",
    delay: "200ms",
    cardClass: "border-rose-100 hover:border-rose-300",
    iconBoxClass: "bg-rose-50 text-rose-600 border-rose-200/70",
  },
  {
    label: "Payments",
    icon: "payments",
    href: "#operations",
    delay: "250ms",
    cardClass: "border-emerald-100 hover:border-emerald-300",
    iconBoxClass: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
  },
  {
    label: "Team Tasks",
    icon: "task_alt",
    href: "#operations",
    delay: "300ms",
    cardClass: "border-amber-100 hover:border-amber-300",
    iconBoxClass: "bg-amber-50 text-amber-600 border-amber-200/70",
  },
  {
    label: "Reports",
    icon: "bar_chart",
    href: "#operations",
    delay: "350ms",
    cardClass: "border-lime-200/80 hover:border-lime-300",
    iconBoxClass: "bg-lime-50 text-lime-700 border-lime-200/80",
  },
];

const mobileModuleTiles = [
  {
    label: "Customers",
    icon: "group",
    tileClass: "bg-[#7ff6ed]/30 text-[#00201e]",
    iconBoxClass: "bg-[#006763] text-white",
  },
  {
    label: "Follow-ups",
    icon: "task_alt",
    tileClass: "bg-[#dbe1ff]/40 text-[#00174b]",
    iconBoxClass: "bg-[#0051d5] text-white",
  },
  {
    label: "AI Calls",
    icon: "call",
    tileClass: "bg-[#ffdbce]/50 text-[#370e00]",
    iconBoxClass: "bg-[#cc4900] text-[#fffbff]",
  },
  {
    label: "Orders",
    icon: "inventory_2",
    tileClass: "bg-[#dbe1ff]/60 text-[#00174b]",
    iconBoxClass: "bg-[#316bf3] text-[#fefcff]",
  },
  {
    label: "Invoices",
    icon: "receipt_long",
    tileClass: "bg-[#ffdbce]/40 text-[#370e00]",
    iconBoxClass: "bg-[#a33900] text-white",
  },
  {
    label: "Payments",
    icon: "payments",
    tileClass: "bg-[#7ff6ed]/40 text-[#00201e]",
    iconBoxClass: "bg-[#00837d] text-[#f3fffd]",
  },
  {
    label: "Team Tasks",
    icon: "checklist",
    tileClass: "bg-[#ffdbce]/30 text-[#370e00]",
    iconBoxClass: "bg-[#cc4900] text-[#fffbff]",
  },
  {
    label: "Reports",
    icon: "bar_chart",
    tileClass: "bg-[#7ff6ed]/25 text-[#00201e]",
    iconBoxClass: "bg-[#006763] text-white",
  },
];

const dailyOperationCards = [
  {
    title: "Customer Management",
    description:
      "Complete account histories, key contacts, custom fields, and live activity timelines in one searchable directory.",
    icon: "groups",
    delay: "0ms",
    cardHoverClass: "hover:border-teal-200 hover:bg-teal-50/20",
    iconBoxClass: "bg-teal-50 text-teal-600 border-teal-200/70",
  },
  {
    title: "Sales Follow-ups",
    description:
      "Automated task queues, due-date reminders, and clear ownership so no warm lead or renewal ever slips through.",
    icon: "event_repeat",
    delay: "60ms",
    cardHoverClass: "hover:border-blue-200 hover:bg-blue-50/20",
    iconBoxClass: "bg-blue-50 text-blue-600 border-blue-200/70",
  },
  {
    title: "AI Calling",
    description:
      "Automate routine check-ins, payment reminders, and order confirmations with instant call transcripts and outcomes.",
    icon: "call",
    delay: "120ms",
    cardHoverClass: "hover:border-orange-200 hover:bg-orange-50/20",
    iconBoxClass: "bg-orange-50 text-orange-600 border-orange-200/70",
  },
  {
    title: "Orders & Invoices",
    description:
      "Convert approved quotes into orders and branded invoices in one click, with real-time delivery tracking.",
    icon: "receipt_long",
    delay: "180ms",
    cardHoverClass: "hover:border-indigo-200 hover:bg-indigo-50/20",
    iconBoxClass: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  },
  {
    title: "Payment Tracking",
    description:
      "Monitor paid, pending, and overdue balances at a glance with automated reconciliation and receipt dispatch.",
    icon: "payments",
    delay: "240ms",
    cardHoverClass: "hover:border-emerald-200 hover:bg-emerald-50/20",
    iconBoxClass: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
  },
  {
    title: "Team Operations",
    description:
      "Assign cross-functional handoffs, track daily SLA targets, and keep operations aligned without endless status meetings.",
    icon: "task_alt",
    delay: "300ms",
    cardHoverClass: "hover:border-rose-200 hover:bg-rose-50/20",
    iconBoxClass: "bg-rose-50 text-rose-600 border-rose-200/70",
  },
];

const mobileDailyOperationCards = [
  {
    title: "Customer Management",
    description:
      "Keep every contact, account note, and interaction history organized in one searchable place.",
    icon: "groups",
    iconBoxClass: "bg-[#7ff6ed]/50 text-[#00201e]",
  },
  {
    title: "Sales Follow-ups",
    description:
      "Never let a warm lead or renewal slip through the cracks with automated reminders.",
    icon: "upcoming",
    iconBoxClass: "bg-[#dbe1ff]/50 text-[#00174b]",
  },
  {
    title: "AI Calling",
    description:
      "Automate routine check-ins, payment reminders, and order confirmations with natural voice AI.",
    icon: "record_voice_over",
    iconBoxClass: "bg-[#ffdbce]/50 text-[#370e00]",
  },
  {
    title: "Orders & Invoices",
    description:
      "Turn approved quotes into orders and branded invoices in a single tap.",
    icon: "receipt",
    iconBoxClass: "bg-[#dbe1ff]/40 text-[#00174b]",
  },
  {
    title: "Payment Tracking",
    description:
      "See paid, pending, and overdue balances at a glance with real-time reconciliation.",
    icon: "paid",
    iconBoxClass: "bg-[#7ff6ed]/40 text-[#00201e]",
  },
  {
    title: "Team Operations",
    description:
      "Assign tasks, track daily handoffs, and keep every department aligned without extra meetings.",
    icon: "workspaces",
    iconBoxClass: "bg-[#ffdbce]/40 text-[#370e00]",
  },
];

const aiPrompts = [
  {
    key: "overdue",
    label: "Call overdue customers",
    hoverClass: "hover:bg-blue-50 hover:text-blue-700",
  },
  {
    key: "followups",
    label: "Show today's follow-ups",
    hoverClass: "hover:bg-blue-50 hover:text-blue-700",
  },
  {
    key: "invoice",
    label: "Create invoice",
    hoverClass: "hover:bg-indigo-50 hover:text-indigo-700",
  },
  {
    key: "summary",
    label: "Summarise customer history",
    hoverClass: "hover:bg-orange-50 hover:text-orange-700",
  },
];

const mobileAiQueueData = {
  overdue: {
    title: "Call overdue customers",
    subtitle: "AI Queue • 2 accounts ready",
    items: [
      { name: "Apex Supply Co.", meta: "18 days overdue", amount: "₹4,120" },
      { name: "Northstar Retail", meta: "21 days overdue", amount: "₹2,890" },
    ],
  },
  followups: {
    title: "Show today's follow-ups",
    subtitle: "AI Queue • 2 tasks due today",
    items: [
      {
        name: "Meridian Logistics Ltd.",
        meta: "Confirm Q3 freight schedule",
        amount: "2:00 PM",
      },
      {
        name: "Harborview Foods",
        meta: "Renewal quote check-in",
        amount: "4:30 PM",
      },
    ],
  },
  invoice: {
    title: "Create invoice",
    subtitle: "AI Draft • Ready to send",
    items: [
      {
        name: "Summit Hardware",
        meta: "Order #SO-492 • Net 15",
        amount: "₹3,450",
      },
      {
        name: "Cascade Builders",
        meta: "Order #SO-495 • Net 30",
        amount: "₹8,120",
      },
    ],
  },
  summary: {
    title: "Summarise customer history",
    subtitle: "AI Summary • Last 90 days",
    items: [
      {
        name: "Meridian Logistics Ltd.",
        meta: "12 orders • 100% on-time",
        amount: "₹42,800",
      },
      {
        name: "Apex Supply Co.",
        meta: "4 orders • 1 open balance",
        amount: "₹11,400",
      },
    ],
  },
};

const integrations = [
  {
    label: "CRM",
    icon: "hub",
    cardHoverClass: "hover:border-teal-300",
    iconBoxClass: "bg-teal-50 text-teal-600",
  },
  {
    label: "Accounting",
    icon: "account_balance",
    cardHoverClass: "hover:border-blue-300",
    iconBoxClass: "bg-blue-50 text-blue-600",
  },
  {
    label: "ERP",
    icon: "lan",
    cardHoverClass: "hover:border-indigo-300",
    iconBoxClass: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "WhatsApp",
    icon: "chat",
    cardHoverClass: "hover:border-emerald-300",
    iconBoxClass: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Email",
    icon: "mail",
    cardHoverClass: "hover:border-orange-300",
    iconBoxClass: "bg-orange-50 text-orange-600",
  },
  {
    label: "Spreadsheets",
    icon: "table_chart",
    cardHoverClass: "hover:border-amber-300",
    iconBoxClass: "bg-amber-50 text-amber-600",
  },
];

const mobileIntegrations = [
  {
    label: "CRM",
    icon: "hub",
    iconBoxClass: "bg-[#7ff6ed]/40 text-[#00201e]",
  },
  {
    label: "Accounting",
    icon: "calculate",
    iconBoxClass: "bg-[#dbe1ff]/40 text-[#00174b]",
  },
  {
    label: "ERP",
    icon: "dns",
    iconBoxClass: "bg-[#ffdbce]/40 text-[#370e00]",
  },
  {
    label: "WhatsApp",
    icon: "chat",
    iconBoxClass: "bg-[#7ff6ed]/50 text-[#00201e]",
  },
  {
    label: "Email",
    icon: "mail",
    iconBoxClass: "bg-[#dbe1ff]/50 text-[#00174b]",
  },
  {
    label: "Spreadsheets",
    icon: "table_chart",
    iconBoxClass: "bg-[#ffdbce]/50 text-[#370e00]",
  },
];

function ConnectedWorkflowGraphic({ className = "h-auto w-full max-w-[400px]" }) {
  return (
    <svg
      aria-label="NiWa Connected Workflow Graphic"
      className={className}
      height="220"
      viewBox="0 0 400 220"
      width="400"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="tealGrad" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#00a099" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#00a099" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <rect
        fill="url(#tealGrad)"
        height="200"
        rx="20"
        stroke="#00a099"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        width="380"
        x="10"
        y="10"
      />
      <path
        d="M 85 110 C 135 110, 135 65, 185 65"
        fill="none"
        stroke="#00a099"
        strokeDasharray="6 4"
        strokeWidth="2.5"
      />
      <path
        d="M 85 110 C 135 110, 135 155, 185 155"
        fill="none"
        stroke="#3b82f6"
        strokeDasharray="6 4"
        strokeWidth="2.5"
      />
      <path
        d="M 215 65 C 265 65, 265 110, 315 110"
        fill="none"
        stroke="#f97316"
        strokeDasharray="6 4"
        strokeWidth="2.5"
      />
      <path
        d="M 215 155 C 265 155, 265 110, 315 110"
        fill="none"
        stroke="#84cc16"
        strokeDasharray="6 4"
        strokeWidth="2.5"
      />
      <rect
        fill="#ffffff"
        height="50"
        rx="14"
        stroke="#00a099"
        strokeWidth="2"
        width="50"
        x="35"
        y="85"
      />
      <circle cx="60" cy="104" fill="#00a099" r="7" />
      <path
        d="M 48 122 C 48 115, 72 115, 72 122"
        fill="none"
        stroke="#00a099"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <rect
        fill="#ffffff"
        height="50"
        rx="14"
        stroke="#3b82f6"
        strokeWidth="2"
        width="50"
        x="175"
        y="40"
      />
      <rect
        fill="#eff6ff"
        height="20"
        rx="4"
        stroke="#3b82f6"
        strokeWidth="2"
        width="20"
        x="190"
        y="55"
      />
      <path
        d="M 195 65 L 199 69 L 206 61"
        fill="none"
        stroke="#3b82f6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <rect
        fill="#ffffff"
        height="50"
        rx="14"
        stroke="#f97316"
        strokeWidth="2"
        width="50"
        x="175"
        y="130"
      />
      <circle
        cx="200"
        cy="155"
        fill="#fff7ed"
        r="10"
        stroke="#f97316"
        strokeWidth="2"
      />
      <path
        d="M 196 155 L 204 155 M 200 151 L 200 159"
        stroke="#f97316"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect fill="#00a099" height="50" rx="14" width="50" x="315" y="85" />
      <circle cx="340" cy="110" fill="#ffffff" fillOpacity="0.2" r="11" />
      <path
        d="M 335 110 L 339 114 L 346 106"
        fill="none"
        stroke="#ffffff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function ModularOperationsGraphic({ className = "h-auto w-full max-w-[360px]" }) {
  return (
    <svg
      aria-label="NiWa Modular Operations Graphic"
      className={className}
      height="200"
      viewBox="0 0 360 200"
      width="360"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        fill="#f8fafc"
        height="180"
        rx="18"
        stroke="#e2e8f0"
        strokeWidth="1.5"
        width="340"
        x="10"
        y="10"
      />
      <rect
        fill="#ffffff"
        height="62"
        rx="12"
        stroke="#00a099"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        width="130"
        x="30"
        y="32"
      />
      <circle cx="52" cy="54" fill="#e6f6f5" r="10" />
      <circle cx="52" cy="54" fill="#00a099" r="4" />
      <rect fill="#1e293b" height="7" rx="3.5" width="68" x="70" y="47" />
      <rect fill="#94a3b8" height="5" rx="2.5" width="46" x="70" y="60" />
      <rect
        fill="#ffffff"
        height="62"
        rx="12"
        stroke="#f97316"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        width="150"
        x="180"
        y="32"
      />
      <circle cx="202" cy="54" fill="#fff7ed" r="10" />
      <circle cx="202" cy="54" fill="#f97316" r="4" />
      <rect fill="#1e293b" height="7" rx="3.5" width="82" x="220" y="47" />
      <rect fill="#94a3b8" height="5" rx="2.5" width="54" x="220" y="60" />
      <rect
        fill="#ffffff"
        height="56"
        rx="12"
        stroke="#3b82f6"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        width="300"
        x="30"
        y="112"
      />
      <rect
        fill="#eff6ff"
        height="20"
        rx="6"
        stroke="#3b82f6"
        strokeWidth="1.5"
        width="24"
        x="48"
        y="130"
      />
      <path
        d="M 55 140 L 59 144 L 66 136"
        fill="none"
        stroke="#3b82f6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect fill="#1e293b" height="7" rx="3.5" width="120" x="84" y="131" />
      <rect fill="#e2e8f0" height="5" rx="2.5" width="180" x="84" y="144" />
      <rect fill="#00a099" height="5" rx="2.5" width="126" x="84" y="144" />
      <circle cx="305" cy="140" fill="#ecfccb" r="10" />
      <circle cx="305" cy="140" fill="#84cc16" r="4" />
    </svg>
  );
}

function AiPromptOutput({ activePrompt }) {
  if (activePrompt === "followups") {
    return (
      <>
        <p className="font-semibold text-slate-900">
          You have 6 follow-up tasks scheduled for today:
        </p>
        <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200/70 bg-blue-50/60 p-3.5">
            <div className="font-semibold text-slate-900">
              Meridian Logistics
            </div>
            <div className="mt-0.5 text-xs font-medium text-blue-700">
              Confirm Q3 freight volume • 3:00 PM
            </div>
          </div>
          <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/60 p-3.5">
            <div className="font-semibold text-slate-900">Beacon Hardware</div>
            <div className="mt-0.5 text-xs font-medium text-indigo-700">
              Send updated quote • 4:30 PM
            </div>
          </div>
        </div>
        <p className="pt-2 text-xs font-medium text-[#00a099]">
          All reminders synced to team calendar.
        </p>
      </>
    );
  }

  if (activePrompt === "invoice") {
    return (
      <>
        <p className="font-semibold text-slate-900">
          Drafted INV-2026-0849 from approved Order #ORD-912:
        </p>
        <div className="mt-1 rounded-xl border border-indigo-200/70 bg-indigo-50/60 p-3.5">
          <div className="font-semibold text-slate-900">
            Meridian Logistics Ltd. — ₹6,400.00
          </div>
          <div className="mt-0.5 text-xs font-medium text-indigo-700">
            Net 15 • Includes 4 line items &amp; ACH payment link
          </div>
        </div>
        <p className="pt-2 text-xs font-medium text-[#00a099]">
          Click to review and send to accounts@meridian.io.
        </p>
      </>
    );
  }

  if (activePrompt === "summary") {
    return (
      <>
        <p className="font-semibold text-slate-900">
          Meridian Logistics Ltd. — 90-Day Snapshot:
        </p>
        <div className="mt-1 space-y-1 rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-3.5">
          <div className="text-xs text-slate-800">
            • 12 completed orders totaling ₹48,900
          </div>
          <div className="text-xs text-slate-800">
            • 100% on-time payment record (avg. 9 days)
          </div>
          <div className="text-xs text-slate-800">
            • Last call: Requested Q3 rate card for 12 routes
          </div>
        </div>
        <p className="pt-2 text-xs font-medium text-emerald-700">
          Account health: Strong • Expansion opportunity.
        </p>
      </>
    );
  }

  return (
    <>
      <p className="font-semibold text-slate-900">
        Queued 4 accounts with invoices &gt; 15 days past due:
      </p>
      <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
        <div className="rounded-xl border border-orange-200/70 bg-orange-50/60 p-3.5">
          <div className="font-semibold text-slate-900">Apex Supply Co.</div>
          <div className="mt-0.5 text-xs font-medium text-orange-700">
            ₹4,120 • 18 days overdue
          </div>
        </div>
        <div className="rounded-xl border border-rose-200/70 bg-rose-50/60 p-3.5">
          <div className="font-semibold text-slate-900">Northstar Retail</div>
          <div className="mt-0.5 text-xs font-medium text-rose-700">
            ₹2,890 • 21 days overdue
          </div>
        </div>
      </div>
      <p className="pt-2 text-xs font-medium text-[#00a099]">
        Ready to dial with polite payment reminder script.
      </p>
    </>
  );
}

export default function NiwaLandingClient() {
  const [activePrompt, setActivePrompt] = useState("overdue");
  const [activityLogged, setActivityLogged] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const revealElements = document.querySelectorAll(".reveal-on-scroll");

    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleLogActivity = () => {
    setActivityLogged(true);
    setTimeout(() => setActivityLogged(false), 1600);
  };

  const activePromptTitle =
    aiPrompts.find((p) => p.key === activePrompt)?.label ||
    "Call overdue customers";
  const mobileQueue = mobileAiQueueData[activePrompt] || mobileAiQueueData.overdue;

  return (
    <>
      {/* ==================== MOBILE VIEW (< md) ==================== */}
      <div
        id="top"
        className="flex w-full flex-col gap-10 bg-[#faf9f7] px-4 pt-20 pb-8 md:hidden"
      >
        {/* 1. Mobile Hero Section */}
        <section className="flex flex-col gap-4 pt-2">
          <h1 className="font-display text-[40px] font-bold leading-[48px] tracking-[-0.02em] text-[#1a1c1b]">
            Run your business from{" "}
            <span className="relative inline-block">
              one place.
              <svg
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-3 w-full text-[#cc4900]"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 200 12"
              >
                <path
                  d="M2 9.5C48 3.5 132 1.5 198 8.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
              </svg>
            </span>
          </h1>

          <p className="text-[16px] leading-[24px] text-[#3d4948]">
            NiWa connects customers, follow-ups, calls, orders, invoices,
            payments and daily operations—so your team always knows what happens
            next.
          </p>

          <div className="flex flex-col gap-2 pt-1">
            <a
              href="https://calendly.com/mavyakunal/business-call"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#006763] px-6 text-[14px] font-medium leading-[20px] text-white shadow-sm transition-all hover:bg-[#00837d] active:scale-[0.98]"
            >
              <span>Request a demo</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </a>
            <a
              href="#connected-workspace"
              className="flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 text-[14px] font-medium leading-[20px] text-[#1a1c1b] shadow-sm transition-all hover:bg-[#f4f3f1] active:scale-[0.98]"
            >
              Explore NiWa
            </a>
          </div>

          <a
            href="https://calendly.com/mavyakunal/business-call"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-xl bg-[#dbe1ff]/50 p-4 text-[#00174b] shadow-sm transition-colors hover:bg-[#dbe1ff]/70"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="material-symbols-outlined shrink-0 text-[#0051d5]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                event
              </span>
              <span className="truncate text-[12px] font-medium leading-[16px]">
                NiWa Live Walkthrough — Every Thursday, 2:00 PM EST
              </span>
            </div>
            <span className="shrink-0 text-[12px] font-medium leading-[16px] text-[#0051d5]">
              Register →
            </span>
          </a>

          {/* 2-column grid of 8 colourful rounded-square app module tiles */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {mobileModuleTiles.map((tile) => (
              <div
                key={tile.label}
                className={`flex items-center gap-2 rounded-xl p-4 shadow-sm transition-transform active:scale-[0.98] ${tile.tileClass}`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tile.iconBoxClass}`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {tile.icon}
                  </span>
                </div>
                <span className="truncate text-[14px] font-medium leading-[20px]">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Mobile Connected Workspace Section */}
        <section
          className="flex flex-col gap-4"
          id="connected-workspace"
        >
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-medium uppercase tracking-wider leading-[16px] text-[#006763]">
              Connected Workspace
            </span>
            <h2 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.01em] text-[#1a1c1b]">
              Everything connected. Nothing missed.
            </h2>
            <p className="text-[14px] leading-[20px] text-[#3d4948]">
              Every customer interaction, follow-up task, AI call outcome,
              invoice, and payment lives in one unified timeline.
            </p>
          </div>

          <div className="w-full overflow-hidden rounded-xl bg-white p-2 shadow-sm">
            <ConnectedWorkflowGraphic className="h-auto w-full rounded-lg" />
          </div>

          {/* Meridian Logistics Ltd. workspace card */}
          <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#006763] text-[18px] font-medium text-white">
                  ML
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="font-display truncate text-[18px] font-medium leading-[24px] text-[#1a1c1b]">
                    Meridian Logistics Ltd.
                  </span>
                  <div className="mt-0.5 flex items-center gap-1">
                    <span className="rounded-full bg-[#7ff6ed]/50 px-2 py-0.5 text-[12px] font-medium leading-[16px] text-[#00201e]">
                      Active Account
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f4f3f1] p-2">
              <div className="flex flex-col">
                <span className="text-[12px] leading-[16px] text-[#3d4948]">
                  Open Balance
                </span>
                <span className="font-display text-[18px] font-medium leading-[24px] text-[#1a1c1b]">
                  ₹14,250.00
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogActivity}
                className="flex min-h-[44px] items-center gap-1 rounded-xl bg-[#006763] px-4 text-[12px] font-medium leading-[16px] text-white transition-all hover:bg-[#00837d] active:scale-[0.97]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {activityLogged ? "check" : "add_circle"}
                </span>
                <span>{activityLogged ? "Logged" : "Log Activity"}</span>
              </button>
            </div>

            {/* Vertical stack of 4 colourful status cards */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-xl bg-[#dbe1ff]/40 p-4 text-[#00174b]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="material-symbols-outlined shrink-0 text-[#0051d5]">
                    event_available
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] font-medium leading-[20px]">
                      Follow-up Task
                    </span>
                    <span className="truncate text-[12px] leading-[16px] text-[#003ea8]">
                      Confirm Q3 freight schedule
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#0051d5] px-2 py-1 text-[12px] font-medium leading-[16px] text-white">
                  Due Today
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#ffdbce]/50 p-4 text-[#370e00]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="material-symbols-outlined shrink-0 text-[#cc4900]">
                    phone_in_talk
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] font-medium leading-[20px]">
                      AI Call Outcome
                    </span>
                    <span className="truncate text-[12px] leading-[16px] text-[#7f2b00]">
                      Confirmed delivery window
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#cc4900] px-2 py-1 text-[12px] font-medium leading-[16px] text-[#fffbff]">
                  Completed
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#7ff6ed]/40 p-4 text-[#00201e]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="material-symbols-outlined shrink-0 text-[#006763]">
                    description
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] font-medium leading-[20px]">
                      Invoice Status
                    </span>
                    <span className="truncate text-[12px] leading-[16px] text-[#00504c]">
                      INV-2048 • ₹6,400.00
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#006763] px-2 py-1 text-[12px] font-medium leading-[16px] text-white">
                  Sent
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#efeeec] p-4 text-[#1a1c1b]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="material-symbols-outlined shrink-0 text-[#00837d]">
                    account_balance_wallet
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] font-medium leading-[20px]">
                      Payment Status
                    </span>
                    <span className="truncate text-[12px] leading-[16px] text-[#3d4948]">
                      ACH Transfer • Friday
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#00837d] px-2 py-1 text-[12px] font-medium leading-[16px] text-[#f3fffd]">
                  Scheduled
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Mobile Daily Operations Section */}
        <section className="flex flex-col gap-4" id="mobile-operations">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-medium uppercase tracking-wider leading-[16px] text-[#cc4900]">
              Daily Operations
            </span>
            <h2 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.01em] text-[#1a1c1b]">
              Built for the work your business does every day.
            </h2>
            <p className="text-[14px] leading-[20px] text-[#3d4948]">
              Replace scattered spreadsheets and disconnected tools with modular
              workflows that work together out of the box.
            </p>
          </div>

          <div className="w-full overflow-hidden rounded-xl bg-white p-2 shadow-sm">
            <ModularOperationsGraphic className="h-auto w-full rounded-lg" />
          </div>

          {/* Single-column stack of 6 colourful module cards */}
          <div className="flex flex-col gap-2">
            {mobileDailyOperationCards.map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconBoxClass}`}
                >
                  <span className="material-symbols-outlined">{card.icon}</span>
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-display text-[18px] font-medium leading-[24px] text-[#1a1c1b]">
                    {card.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-[#3d4948]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Mobile Practical AI Section */}
        <section className="flex flex-col gap-4" id="mobile-ai">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-medium uppercase tracking-wider leading-[16px] text-[#0051d5]">
              Practical AI
            </span>
            <h2 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.01em] text-[#1a1c1b]">
              AI that helps get work done.
            </h2>
            <p className="text-[14px] leading-[20px] text-[#3d4948]">
              Ask NiWa in plain language to handle repetitive operational tasks,
              surface urgent follow-ups, or summarize entire customer histories.
            </p>
          </div>

          {/* Action pills */}
          <div className="flex flex-wrap gap-2">
            {aiPrompts.map((prompt) => {
              const isActive = activePrompt === prompt.key;
              return (
                <button
                  key={prompt.key}
                  type="button"
                  onClick={() => setActivePrompt(prompt.key)}
                  className={`min-h-[44px] rounded-full px-4 text-[12px] font-medium leading-[16px] shadow-sm transition-all ${
                    isActive
                      ? "bg-[#006763] text-white"
                      : "bg-white text-[#1a1c1b] hover:bg-[#f4f3f1]"
                  }`}
                >
                  {prompt.label}
                </button>
              );
            })}
          </div>

          {/* AI Queue preview card */}
          <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7ff6ed]/50 text-[#00201e]">
                  <span className="material-symbols-outlined text-[20px]">
                    auto_awesome
                  </span>
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="font-display truncate text-[18px] font-medium leading-[24px] text-[#1a1c1b]">
                    {mobileQueue.title}
                  </span>
                  <span className="text-[12px] leading-[16px] text-[#3d4948]">
                    {mobileQueue.subtitle}
                  </span>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#7ff6ed]/40 px-2 py-1 text-[12px] font-medium leading-[16px] text-[#00201e]">
                Ready
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {mobileQueue.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl bg-[#ffdbce]/40 p-4 text-[#370e00]"
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] font-medium leading-[20px]">
                      {item.name}
                    </span>
                    <span className="text-[12px] leading-[16px] text-[#7f2b00]">
                      {item.meta}
                    </span>
                  </div>
                  <span className="font-display shrink-0 text-[18px] font-medium leading-[24px] text-[#a33900]">
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Mobile Ecosystem Section */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-medium uppercase tracking-wider leading-[16px] text-[#006763]">
              Ecosystem
            </span>
            <h2 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.01em] text-[#1a1c1b]">
              Connect your existing tools.
            </h2>
            <p className="text-[14px] leading-[20px] text-[#3d4948]">
              NiWa syncs seamlessly with the software your team already relies
              on—no rip-and-replace required.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {mobileIntegrations.map((tool) => (
              <div
                key={tool.label}
                className="flex flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${tool.iconBoxClass}`}
                >
                  <span className="material-symbols-outlined">{tool.icon}</span>
                </div>
                <span className="text-[14px] font-medium leading-[20px] text-[#1a1c1b]">
                  {tool.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Mobile Final CTA Banner */}
        <section
          className="flex flex-col gap-4 rounded-xl bg-[#006763] p-6 text-white shadow-md"
          id="mobile-cta"
        >
          <h2 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.01em] text-white">
            See your business in one place.
          </h2>
          <p className="text-[14px] leading-[20px] text-[#f3fffd]">
            Get a personalized walkthrough of NiWa tailored to your team&apos;s
            daily workflows, customers, and operations.
          </p>
          <a
            href="https://calendly.com/mavyakunal/business-call"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-6 text-[14px] font-medium leading-[20px] text-[#006763] shadow-sm transition-all hover:bg-[#f4f3f1] active:scale-[0.98]"
          >
            <span>Request a demo</span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </a>
        </section>
      </div>

      {/* ==================== DESKTOP VIEW (md+) ==================== */}
      <div className="hidden w-full flex-col md:flex">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#faf9f7] pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <div className="hero-enter mb-8 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-gradient-to-r from-teal-50 via-blue-50 to-orange-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#00a099] to-orange-500" />
              <span>All-in-one Business Operations System</span>
            </div>

            <h1 className="hero-enter hero-delay-1 font-display mx-auto mb-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-[54px] sm:leading-[62px]">
              Run your business from{" "}
              <span className="relative inline-block px-2">
                <span className="relative z-10">one place.</span>
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 z-0 h-5 w-full text-orange-400/80"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 220 20"
                >
                  <path
                    d="M4 13C55 5 155 3 216 12"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="10"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-enter hero-delay-2 mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-600">
              NiWa connects customers, follow-ups, calls, orders, invoices,
              payments and daily operations—so your team always knows what
              happens next.
            </p>

            <div className="hero-enter hero-delay-3 mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#cta"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00a099] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#00a099]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00827c] hover:shadow-lg hover:shadow-[#00a099]/30 sm:w-auto"
              >
                <span>Request a demo</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
              <a
                href="#workspace"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/40 hover:shadow-md sm:w-auto"
              >
                <span>Explore NiWa</span>
              </a>
            </div>

            <div className="hero-enter hero-delay-4 inline-flex items-center gap-3 rounded-full border border-slate-200/80 bg-white px-5 py-2.5 text-xs text-slate-600 shadow-sm sm:text-sm">
              <span className="material-symbols-outlined text-[18px] text-[#00a099]">
                calendar_month
              </span>
              <span>
                <strong className="font-semibold text-slate-900">
                  NiWa Live Walkthrough
                </strong>{" "}
                — Every Thursday, 2:00 PM EST
              </span>
              <a
                href="#cta"
                className="ml-1 inline-flex items-center gap-1 font-semibold text-[#00a099] hover:underline"
              >
                Register{" "}
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* CURVED SECTION DIVIDER & APP ICON GRID */}
        <section className="relative bg-slate-50 pt-8 pb-24" id="modules">
          <div className="pointer-events-none absolute top-0 right-0 left-0 -translate-y-[98%] overflow-hidden leading-none">
            <svg
              aria-hidden="true"
              className="relative block h-12 w-full text-slate-50 sm:h-20"
              preserveAspectRatio="none"
              viewBox="0 0 1440 80"
            >
              <path
                d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-7">
              {moduleGridItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{ transitionDelay: item.delay }}
                  className={`reveal-on-scroll is-visible group flex flex-col items-center rounded-2xl border bg-white p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${item.cardClass}`}
                >
                  <div
                    className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border shadow-sm transition-transform duration-200 group-hover:scale-105 ${item.iconBoxClass}`}
                  >
                    <span
                      className="material-symbols-outlined text-[28px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {item.icon}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-slate-800">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* WORKSPACE PREVIEW */}
        <section className="bg-white py-24" id="workspace">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-on-scroll is-visible mx-auto mb-10 max-w-2xl text-center">
              <span className="text-xs font-bold tracking-wider text-[#00a099] uppercase">
                Connected Workspace
              </span>
              <h2 className="font-display mt-2 mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Everything connected. Nothing missed.
              </h2>
              <p className="text-lg text-slate-600">
                Every customer interaction, follow-up task, AI call outcome,
                invoice, and payment lives in one unified timeline.
              </p>
            </div>

            {/* Connected Workflow Vector Graphic */}
            <div className="reveal-on-scroll is-visible mb-12 flex justify-center">
              <ConnectedWorkflowGraphic />
            </div>

            {/* Software UI Preview Card */}
            <div className="reveal-on-scroll is-visible rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl sm:p-8">
              <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200/60 bg-slate-50 p-5 pb-6 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                  <div className="font-display flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#00a099] to-teal-700 text-lg font-bold text-white shadow-sm">
                    ML
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Meridian Logistics Ltd.
                      </h3>
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        Active Account
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Account Owner: Elena Rostova • Last contact: 2 hours ago
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Open Balance</div>
                    <div className="font-display text-lg font-bold text-slate-900">
                      ₹14,250.00
                    </div>
                  </div>
                  <button
                    type="button"
                    className="rounded-lg bg-[#00a099] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00827c]"
                  >
                    Log Activity
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col justify-between rounded-xl border border-slate-200/70 bg-slate-50/70 p-5 transition-colors hover:border-blue-200">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                        <span className="material-symbols-outlined text-[16px]">
                          event_repeat
                        </span>
                        Follow-up Task
                      </span>
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                        Due Today
                      </span>
                    </div>
                    <p className="mb-1 text-sm font-semibold text-slate-900">
                      Confirm Q3 freight volume
                    </p>
                    <p className="text-xs text-slate-600">
                      Assigned to Marcus Vance • 3:00 PM
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-200/60 pt-3 text-xs text-slate-600">
                    <span className="material-symbols-outlined text-[16px] text-blue-600">
                      check_circle
                    </span>
                    <span>Auto-reminder armed</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-200/70 bg-slate-50/70 p-5 transition-colors hover:border-orange-200">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600">
                        <span className="material-symbols-outlined text-[16px]">
                          call
                        </span>
                        AI Call Outcome
                      </span>
                      <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-700">
                        Completed
                      </span>
                    </div>
                    <p className="mb-1 text-sm font-semibold text-slate-900">
                      Renewal check-in call
                    </p>
                    <p className="text-xs text-slate-600">
                      Client requested updated rate card for 12 routes.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-200/60 pt-3 text-xs text-slate-600">
                    <span className="material-symbols-outlined text-[16px] text-orange-600">
                      graphic_eq
                    </span>
                    <span>Transcript &amp; summary saved</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-200/70 bg-slate-50/70 p-5 transition-colors hover:border-indigo-200">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                        <span className="material-symbols-outlined text-[16px]">
                          receipt_long
                        </span>
                        Invoice Status
                      </span>
                      <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                        Sent
                      </span>
                    </div>
                    <p className="mb-1 text-sm font-semibold text-slate-900">
                      INV-2026-0842
                    </p>
                    <p className="text-xs text-slate-600">
                      Amount: ₹14,250.00 • Net 15
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-200/60 pt-3 text-xs text-slate-600">
                    <span className="material-symbols-outlined text-[16px] text-indigo-600">
                      visibility
                    </span>
                    <span>Viewed by client 1h ago</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-200/70 bg-slate-50/70 p-5 transition-colors hover:border-teal-200">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                        <span className="material-symbols-outlined text-[16px]">
                          payments
                        </span>
                        Payment Status
                      </span>
                      <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
                        Scheduled
                      </span>
                    </div>
                    <p className="mb-1 text-sm font-semibold text-slate-900">
                      ACH Auto-Pay Pending
                    </p>
                    <p className="text-xs text-slate-600">
                      Expected settlement: Oct 24
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-200/60 pt-3 text-xs text-slate-600">
                    <span className="material-symbols-outlined text-[16px] text-teal-600">
                      sync
                    </span>
                    <span>Reconciles automatically</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DAILY OPERATIONS MODULES */}
        <section className="bg-slate-50 py-24" id="operations">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-on-scroll is-visible mb-14 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-bold tracking-wider text-[#00a099] uppercase">
                  Daily Operations
                </span>
                <h2 className="font-display mt-2 mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                  Built for the work your business does every day.
                </h2>
                <p className="text-lg text-slate-600">
                  Replace scattered spreadsheets and disconnected tools with
                  modular workflows that work together out of the box.
                </p>
              </div>

              <div className="shrink-0">
                <ModularOperationsGraphic />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dailyOperationCards.map((card) => (
                <div
                  key={card.title}
                  style={{ transitionDelay: card.delay }}
                  className={`reveal-on-scroll is-visible group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${card.cardHoverClass}`}
                >
                  <div
                    className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${card.iconBoxClass}`}
                  >
                    <span className="material-symbols-outlined text-[24px]">
                      {card.icon}
                    </span>
                  </div>
                  <h3 className="font-display mb-2 text-lg font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRACTICAL AI & INTEGRATIONS */}
        <section className="bg-white py-24" id="ai-actions">
          <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
            <div className="reveal-on-scroll is-visible grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-wider text-orange-600 uppercase">
                  Practical AI
                </span>
                <h2 className="font-display mt-2 mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                  AI that helps get work done.
                </h2>
                <p className="mb-8 text-lg text-slate-600">
                  Ask NiWa in plain language to handle repetitive operational
                  tasks, surface urgent follow-ups, or summarize entire customer
                  histories.
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {aiPrompts.map((prompt) => {
                    const isActive = activePrompt === prompt.key;
                    return (
                      <button
                        key={prompt.key}
                        type="button"
                        onClick={() => setActivePrompt(prompt.key)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-[#00a099] text-white shadow-sm"
                            : `bg-slate-100 text-slate-700 ${prompt.hoverClass}`
                        }`}
                      >
                        {prompt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg sm:p-8">
                  <div className="mb-5 flex items-center gap-3 rounded-xl border border-teal-100 bg-gradient-to-r from-teal-50 to-blue-50 px-4 py-3 pb-3">
                    <span className="material-symbols-outlined text-[20px] text-[#00a099]">
                      auto_awesome
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {activePromptTitle}
                    </span>
                  </div>
                  <div className="space-y-3 text-sm text-slate-600">
                    <AiPromptOutput activePrompt={activePrompt} />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="reveal-on-scroll is-visible rounded-2xl border border-slate-200/70 bg-slate-50 p-8 text-center sm:p-12"
              id="integrations"
            >
              <span className="text-xs font-bold tracking-wider text-[#00a099] uppercase">
                Ecosystem
              </span>
              <h2 className="font-display mt-2 mb-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                Connect your existing tools.
              </h2>
              <p className="mx-auto mb-10 max-w-xl text-lg text-slate-600">
                NiWa syncs seamlessly with the software your team already relies
                on—no rip-and-replace required.
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {integrations.map((tool) => (
                  <div
                    key={tool.label}
                    className={`group flex flex-col items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${tool.cardHoverClass}`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${tool.iconBoxClass}`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        {tool.icon}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {tool.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          className="bg-gradient-to-br from-[#00a099] to-[#007a74] py-24 text-white"
          id="cta"
        >
          <div className="reveal-on-scroll is-visible mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display mb-5 text-4xl font-bold text-white sm:text-5xl">
              See your business in one place.
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-lg text-teal-50">
              Get a personalized walkthrough of NiWa tailored to your team&apos;s
              daily workflows, customers, and operations.
            </p>
            <a
              href="https://calendly.com/mavyakunal/business-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-teal-800 shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-50 hover:shadow-2xl"
            >
              <span>Request a demo</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
