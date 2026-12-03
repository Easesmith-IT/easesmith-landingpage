import NiwaLandingClient from "@/components/niwa/niwa-landing-client";

const pageUrl = "https://www.easesmith.com/products/niwa";
const ogImage = "https://www.easesmith.com/products/niwa/niwa-logo.png";

export const metadata = {
  title: "NiWa | All-in-One Business Operations System",
  description:
    "Run your business from one place. NiWa connects customers, follow-ups, AI calls, orders, invoices, payments, and daily operations—for growing teams across sales, service, and operations.",
  keywords: [
    "NiWa",
    "NiWa by Easesmith",
    "business operations system",
    "all-in-one business software",
    "customer management",
    "sales follow-ups",
    "AI calling",
    "orders and invoices",
    "payment tracking",
    "team operations",
  ],
  alternates: {
    canonical: pageUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "NiWa — Run Your Business From One Place",
    description:
      "Connect customers, follow-ups, AI calls, orders, invoices, payments, and daily operations in one unified workspace. Works with your existing tools—no rip-and-replace.",
    url: pageUrl,
    siteName: "Easesmith",
    images: [
      {
        url: ogImage,
        width: 512,
        height: 512,
        alt: "NiWa — All-in-One Business Operations System by Easesmith",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NiWa — Run Your Business From One Place",
    description:
      "Connect customers, follow-ups, AI calls, orders, invoices, payments, and daily operations in one unified workspace.",
    images: [
      {
        url: ogImage,
        alt: "NiWa — All-in-One Business Operations System by Easesmith",
      },
    ],
  },
};

const niwaSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NiWa",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  brand: {
    "@type": "Brand",
    name: "NiWa",
  },
  creator: {
    "@type": "Organization",
    name: "Easesmith",
    url: "https://www.easesmith.com",
  },
  description:
    "NiWa is an all-in-one business operations system that connects customers, follow-ups, AI calls, orders, invoices, payments, and daily team operations in one unified workspace.",
  featureList: [
    "Customer Management",
    "Sales Follow-ups",
    "AI Calling",
    "Orders & Invoices",
    "Payment Tracking",
    "Team Operations",
  ],
  url: pageUrl,
  image: ogImage,
};

export default function NiwaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(niwaSchema) }}
      />
      <NiwaLandingClient />
    </>
  );
}
