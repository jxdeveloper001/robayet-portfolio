import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md. Robayet Hossain — Robotics • Technology • Innovation",
  description:
    "Personal portfolio of Md. Robayet Hossain, a student passionate about robotics, technology, and computer science — Organizing Secretary of Gazipur Cantonment College Robotics Club (GCCRC), participant in the NWPGCL BUET Robo Carnival and the National Robotics Championship 2026.",
  openGraph: {
    title: "Md. Robayet Hossain — Robotics • Technology • Innovation",
    description:
      "Exploring Technology. Building Possibilities. Student, robotics enthusiast, and Organizing Secretary of GCCRC.",
    type: "website",
  },
};

export default function RootLayout(props: LayoutProps<"/">) {
  const { children } = props;
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
