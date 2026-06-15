// This is the main configuration file for our website's layout.
// Think of it as the parent template that wraps around all of our individual pages.

import type { Metadata } from "next";
// We are importing custom, premium Google Fonts to give the website its signature elegant look and feel.
import { Playfair_Display, Albert_Sans, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css"; // This brings in our global styles (like website colors, spacings, etc.)
import Navbar from "@/components/Navbar"; // The navigation menu at the top of every page
import Footer from "@/components/Footer"; // The detailed info footer at the bottom of every page

// Here we define the typography styles we want to use across the site.
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const albertSans = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
});

// This sets the browser tab title and site description (great for search engines).
export const metadata: Metadata = {
  title: "Modern Heritage Cafe",
  description: "Specialty coffee & Indian kitchen. Mumbai — since 2018.",
};

// This is the core structural wrapper for our entire site.
// It loads our styles, brings in standard Google symbols (icons), and arranges the Navbar, page content, and Footer in order.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${albertSans.variable} ${cormorantGaramond.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        {/* We load Google Material Symbols so we can use modern icons like checkmarks, arrows, and phone symbols anywhere on the site. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background-light text-text-main">
        {/* Display the top menu header */}
        <Navbar />
        
        {/* Render the actual page the user is visiting (like Home, Menu, or Story) */}
        <div className="flex-1 flex flex-col">{children}</div>
        
        {/* Display the bottom footer with contact info and hours */}
        <Footer />
      </body>
    </html>
  );
}
