import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import { geist } from "@/lib/fonts";
import LenisProvider from "@/components/ui/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";

// ─── Site config ──────────────────────────────────────────────────────────────
const NAME = "Harsh Agarwal";
const ROLE = "Full-Stack Engineer";
const SITE_TITLE = `${NAME} | ${ROLE}`;
const SITE_DESCRIPTION =
  "Harsh Agarwal is a full-stack engineer building websites and web apps with React, Next.js, Node.js and Shopify.";
const OG_IMAGE = "/og.png"; // 1200×630, put it in /public
const SOCIALS = [
  "https://github.com/Harsh-1924",
  "https://www.linkedin.com/in/harsh50/",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Harsh Agarwal",
    "software engineer",
    "full stack developer",
    "AI developer",
    "portfolio",
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      jobTitle: ROLE,
      url: SITE_URL,
      image: new URL("/harsh.png", SITE_URL).toString(),
      description: SITE_DESCRIPTION,
      sameAs: SOCIALS,
    },
    {
      "@type": "WebSite",
      name: SITE_TITLE,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
