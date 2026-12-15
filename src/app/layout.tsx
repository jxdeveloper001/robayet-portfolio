import type { Metadata } from "next";
import { Archivo, Caveat, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const display = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Handwritten accent (Roman's "Welcome to my corner" video): used for
 *  the About/Hero signature. */
const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  weight: ["600"],
  display: "swap",
});

/** Scoped strictly to .hero-mech telemetry labels so the locked new hero
 *  mechanism retains its exact visual rendering. */
const heroMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-hero-mono",
  weight: ["400"],
  display: "swap",
});

const SITE_URL = "https://robayet-info.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Md. Robayet Hossain — Robotics • Technology • Innovation",
  description:
    "Personal portfolio of Md. Robayet Hossain, a student passionate about robotics, technology, and computer science — Organizing Secretary of Gazipur Cantonment College Robotics Club (GCCRC), participant in the NWPGCL BUET Robo Carnival and the National Robotics Championship 2026.",
  keywords: [
    "Robayet",
    "Robayet Hossain",
    "Md. Robayet Hossain",
    "Md Robayet Hossain",
    "Robayet robotics",
    "Gazipur Cantonment College Robotics Club",
    "GCCRC",
    "robotics portfolio Bangladesh",
  ],
  authors: [{ name: "Md. Robayet Hossain", url: SITE_URL }],
  creator: "Md. Robayet Hossain",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "gtp5hgC__1F3HTnhTCAKiB8ADTVM_MfczI00Xw3D7V4",
  },
  openGraph: {
    title: "Md. Robayet Hossain — Robotics • Technology • Innovation",
    description:
      "Exploring Technology. Building Possibilities. Student, robotics enthusiast, and Organizing Secretary of GCCRC.",
    type: "profile",
    url: SITE_URL,
    siteName: "Md. Robayet Hossain",
    images: [
      {
        url: "/hero/hero-1b.jpg",
        alt: "Md. Robayet Hossain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Robayet Hossain — Robotics • Technology • Innovation",
    description:
      "Personal portfolio of Md. Robayet Hossain — robotics, technology, and computer science.",
    images: ["/hero/hero-1b.jpg"],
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
};

/** Person + WebSite structured data so Google understands this page is
 *  about Md. Robayet Hossain. Facts mirror src/data/site.ts only. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Md. Robayet Hossain",
      alternateName: ["Robayet Hossain", "Robayet"],
      url: SITE_URL,
      image: `${SITE_URL}/hero/hero-1b.jpg`,
      email: "robayatratul@gmail.com",
      description:
        "Student passionate about robotics, technology, and computer science. Organizing Secretary of Gazipur Cantonment College Robotics Club (GCCRC).",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "Gazipur Cantonment College",
      },
      memberOf: {
        "@type": "Organization",
        name: "Gazipur Cantonment College Robotics Club (GCCRC)",
      },
      knowsAbout: [
        "Robotics",
        "Technology",
        "Computer Science",
        "Embedded Systems",
        "Artificial Intelligence",
      ],
      sameAs: [
        "https://www.linkedin.com/in/md-robayet-hossain-013b443b5",
        "https://www.facebook.com/share/1ADkZbxRZr/",
        "https://www.instagram.com/robayet.jpg",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Md. Robayet Hossain",
      alternateName: "Robayet Hossain",
      url: SITE_URL,
      about: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Md. Robayet Hossain — Robotics • Technology • Innovation",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout(props: LayoutProps<"/">) {
  const { children } = props;
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable} ${heroMono.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
