import type { Metadata } from "next";
import localFont from 'next/font/local';
import 'material-design-iconic-font/dist/css/material-design-iconic-font.min.css';
import "./globals.css";

// inject custom font during SSR to avoid layout shift
const gilroy = localFont({
  src: [
    {
      path: '/fonts/gilroy-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '/fonts/gilroy-heavy-webfont.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-gilroy',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Annemarie Parsons Freelance Frontend Developer",
  description: "Freelancer collaborating with digital agencies to translate designs in to functional UI components.",
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-96x96.png',
    apple: '/apple-touch-icon.png',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={gilroy.variable}>
        {children}
      </body>
    </html>
  );
}
