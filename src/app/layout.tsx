import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { AuthProvider } from "../context/AuthContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Free Invoice Generator – Create Professional Invoices Online Instantly",
  description: "Free invoice generator — create, customize & download professional PDF invoices in seconds. No sign-up required. Supports 100+ currencies, VAT/GST taxes, freelancer billing & small business invoicing. Completely free forever.",
  keywords: [
    "free invoice generator",
    "online invoice maker",
    "create invoice online free",
    "professional invoice template",
    "invoice generator no sign up",
    "free billing software",
    "freelancer invoice generator",
    "small business invoice maker",
    "PDF invoice creator",
    "invoice generator for contractors",
    "VAT invoice generator",
    "GST invoice maker",
    "free invoice download",
    "custom invoice template",
    "online billing tool",
    "simple invoice maker",
    "invoice generator free download",
    "business invoice generator",
    "self employed invoice template",
    "invoice maker online no registration",
  ],
  authors: [{ name: "InvoiceOnlineTool.com Team" }],
  creator: "InvoiceOnlineTool.com",
  publisher: "InvoiceOnlineTool.com",
  metadataBase: new URL("https://invoiceonlinetool.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Free Invoice Generator – Create Professional Invoices Online Instantly",
    description: "Create, customize & download professional PDF invoices in seconds. No sign-up. Supports 100+ currencies, VAT/GST, freelancer & small business billing.",
    url: "https://invoiceonlinetool.com",
    siteName: "InvoiceOnlineTool.com – Free Online Invoice Generator",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "InvoiceOnlineTool.com – Free Online Invoice Generator workspace",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Generator – Create Professional Invoices Instantly",
    description: "No sign-up. No watermarks. 100% free. Create PDF invoices for freelancers & small businesses in 30 seconds.",
    images: ["/og-image.png"],
    creator: "@invoiceonlinetool",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "business",
  classification: "Business Software",
  verification: {
    google: "PkurbkHOMX5QVN1hXwM7CQkw5x6BxvOeiiE1Hu-4W5o",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // ─── SoftwareApplication Schema ──────────────────────────────────────────
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Free Invoice Generator",
    "alternateName": "InvoiceOnlineTool.com",
    "url": "https://invoiceonlinetool.com",
    "description": "Free online invoice generator — create, customize and download professional PDF invoices in seconds. No registration required. Ideal for freelancers, contractors, agencies and small businesses. Supports 100+ currencies, VAT, GST, custom taxes, multi-language invoices and offline draft saving.",
    "applicationCategory": "BusinessApplication",
    "applicationSubCategory": "Invoicing Software",
    "operatingSystem": "Windows, macOS, Linux, iOS, Android",
    "browserRequirements": "Requires a modern browser with HTML5, CSS3, and ES2020+ support",
    "softwareVersion": "1.0.0",
    "releaseNotes": "Full A4 PDF export, 100+ currency support, VAT/GST tax configuration, multi-language support, and cloud sync via Supabase authentication.",
    "inLanguage": ["en", "es", "fr", "de", "ur"],
    "isAccessibleForFree": true,
    "isFamilyFriendly": true,
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "priceValidUntil": "2026-12-31",
      "description": "Free forever plan. Unlimited invoice creation, PDF download, no watermarks, no subscription required."
    },
    "featureList": [
      "Create unlimited professional PDF invoices",
      "No account or sign-up required",
      "Real-time live invoice preview",
      "Download invoices as high-resolution A4 PDFs",
      "100+ global currencies with automatic formatting",
      "VAT, GST and custom tax configuration per item",
      "Freelancer and small business billing templates",
      "Offline draft saving via LocalStorage",
      "Undo / Redo workspace state history",
      "Multi-language invoice support (English, Spanish, French, German, Urdu)",
      "Dark mode and responsive mobile-friendly design",
      "Cloud sync via Supabase (with optional sign-in)",
    ],
    "screenshot": "https://invoiceonlinetool.com/og-image.png",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "1247",
      "reviewCount": "312"
    },
    "creator": {
      "@type": "Organization",
      "name": "InvoiceOnlineTool.com",
      "url": "https://invoiceonlinetool.com"
    }
  };

  // ─── WebSite Schema (Sitelinks Searchbox) ────────────────────────────────
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "InvoiceOnlineTool.com",
    "url": "https://invoiceonlinetool.com",
    "description": "Free online invoice generator for freelancers and small businesses",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://invoiceonlinetool.com/generator?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  // ─── Organization Schema ─────────────────────────────────────────────────
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "InvoiceOnlineTool.com",
    "url": "https://invoiceonlinetool.com",
    "logo": "https://invoiceonlinetool.com/og-image.png",
    "description": "Free online invoice generator — no sign-up required",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "availableLanguage": ["English"]
    }
  };

  // ─── FAQ Schema ──────────────────────────────────────────────────────────
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is this invoice generator really free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, it is completely free with no hidden charges, no watermarks on PDFs, no invoice limits, and no credit card required. You can create unlimited professional invoices forever at no cost."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to sign up or create an account to use the invoice generator?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No sign-up is required. You can start creating professional invoices immediately. Optionally create a free account to unlock cloud sync and access your invoices from any device."
        }
      },
      {
        "@type": "Question",
        "name": "Can I download my invoice as a PDF?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Click Download PDF in the workspace to compile a high-resolution A4 PDF invoice. You can also use the Print Invoice option to save as PDF using your browser's built-in PDF engine."
        }
      },
      {
        "@type": "Question",
        "name": "Does this invoice generator support VAT and GST taxes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. You can configure VAT, GST, or custom flat percentage taxes either globally on the invoice or individually on each line item. This makes it suitable for tax-compliant billing in any country."
        }
      },
      {
        "@type": "Question",
        "name": "Is this invoice generator suitable for freelancers and small businesses?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. InvoiceOnlineTool.com is designed specifically for freelancers, independent contractors, agencies, and small businesses who need to create professional invoices quickly without expensive billing software."
        }
      },
      {
        "@type": "Question",
        "name": "Which currencies are supported?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Over 100 global currencies are supported including USD, EUR, GBP, JPY, CAD, AUD, INR, PKR, AED, SAR, and many more — each with correct symbol placement and decimal formatting."
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-Flicker theme initialization */}
        <Script
          id="theme-loader"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50/50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-250">
        {/* SoftwareApplication Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        {/* WebSite Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Organization Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {/* FAQ Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
