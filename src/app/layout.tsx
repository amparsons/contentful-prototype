import type { Metadata } from "next";
import localFont from 'next/font/local';
import Header from '@/app/components/header/header';
import Footer from '@/app/components/footer/footer';
import { fetchFromContentful } from "@/app/libs/fetchDataContentful";
import { GetNavigationPagesResponse } from "@/app/types";
import "./globals.css";

export const revalidate = 60;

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

const materialIconicFont = localFont({
  src: [
    {
      path: '/fonts/material-design-iconic-font.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-material-iconic',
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

const GET_NAVIGATION = `
  query {
    pageCollection(where: { slug_not: "home" }) {
      items {
        sys {
          id
        }
        title
        slug
      }
    }
  }
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const navigationData = await fetchFromContentful<GetNavigationPagesResponse>(GET_NAVIGATION);

  return (
    <html lang="en">
      <body className={`${gilroy.variable} ${materialIconicFont.variable}`}>
        <Header logo="Company name" navigationEntries={navigationData.pageCollection.items ?? []}></Header>
        <main>
          {children}
        </main>
        <Footer logo="Company name" navigationEntries={navigationData.pageCollection.items ?? []}></Footer>
      </body>
    </html>
  );
}
