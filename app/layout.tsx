import type { Metadata } from "next";
import "./globals.css";
import "../src/index.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pulsenova-farshad.feriipass.chatgpt.site"),
  title: "PulseNova | سلامت هوشمند بدن",
  description: "نسخه آزمایشی پلتفرم فارسی پایش سلامت PulseNova",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "PulseNova | سلامت هوشمند بدن",
    description: "داشبورد فارسی و یکپارچه برای خواب، آمادگی، فعالیت و علائم حیاتی",
    siteName: "PulseNova",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "PulseNova health dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseNova | سلامت هوشمند بدن",
    description: "داشبورد فارسی و یکپارچه برای خواب، آمادگی، فعالیت و علائم حیاتی",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
