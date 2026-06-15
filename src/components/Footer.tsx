"use client";

// This is the footer component that appears at the very bottom of every page.
// It is a client component so that we can intercept clicks on "Visit Us" and scroll down smoothly on the home page.

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname(); // Tracks what page the user is currently on

  // If a visitor is on the Home page, clicking "Visit Us" in the footer will smoothly scroll them
  // down to the location & reservation section rather than doing a full page refresh.
  const handleVisitClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault(); // Stop the default reloading behavior
      const element = document.getElementById("find-us"); // Find the bottom section of the page
      if (element) {
        element.scrollIntoView({ behavior: "smooth" }); // Smooth slide scroll
      }
    }
  };
  return (
    <footer className="bg-[#130B05] pt-[80px] pb-[40px] px-6 md:px-12 text-[#FBF7F0] border-t border-[#3A2A1A]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[35%_20%_20%_25%] gap-[40px]">
          {/* COLUMN 1: Brand */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              className="font-logo italic text-[28px] text-[#FBF7F0] mb-4"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Modern Heritage Cafe
            </Link>
            <p
              className="font-logo italic text-[15px] text-[#FBF7F0] opacity-55 leading-[1.6] mb-8"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Specialty coffee &amp; Indian kitchen.
              <br />
              Kala Ghoda, Mumbai — since 2018.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-6">
              <a
                className="text-[#FBF7F0] opacity-45 hover:text-[#C8742A] transition-colors"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg className="w-[20px] h-[20px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                className="text-[#FBF7F0] opacity-45 hover:text-[#C8742A] transition-colors"
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <svg className="w-[20px] h-[20px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.1-1.2.9-1.2H15V1h-3.3C9.7 1 9 2.2 9 4.2V8z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Links */}
          <div className="flex flex-col gap-4">
            <h4
              className="text-xs uppercase tracking-widest text-[#C8742A] font-semibold"
              style={{ fontFamily: "var(--font-dmsans), sans-serif" }}
            >
              Explore
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#FBF7F0]/75">
              <Link href="/menu" className="hover:text-white transition-colors">
                Menu
              </Link>
              <Link href="/story" className="hover:text-white transition-colors">
                Our Story
              </Link>
              <Link
                href="/#find-us"
                onClick={handleVisitClick}
                className="hover:text-white transition-colors"
              >
                Visit Us
              </Link>
              <Link href="/events" className="hover:text-white transition-colors">
                Events
              </Link>
            </div>
          </div>

          {/* COLUMN 3: Contact */}
          <div className="flex flex-col gap-4">
            <h4
              className="text-xs uppercase tracking-widest text-[#C8742A] font-semibold"
              style={{ fontFamily: "var(--font-dmsans), sans-serif" }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#FBF7F0]/75">
              <span>+91 22 4567 8901</span>
              <span>hello@modernheritage.cafe</span>
              <span className="leading-relaxed">
                12/A Heritage Lane,
                <br />
                Kala Ghoda, Mumbai 400001
              </span>
            </div>
          </div>

          {/* COLUMN 4: Hours */}
          <div className="flex flex-col gap-4">
            <h4
              className="text-xs uppercase tracking-widest text-[#C8742A] font-semibold"
              style={{ fontFamily: "var(--font-dmsans), sans-serif" }}
            >
              Hours
            </h4>
            <div className="flex flex-col gap-1 text-sm text-[#FBF7F0]/75">
              <span className="font-semibold text-[#FBF7F0]">Mon — Fri</span>
              <span className="mb-2">8:00 AM — 10:00 PM</span>
              <span className="font-semibold text-[#FBF7F0]">Sat — Sun</span>
              <span>7:30 AM — 11:00 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-16 pt-8 border-t border-[#3A2A1A] flex flex-col sm:flex-row items-center justify-between text-xs text-[#FBF7F0]/40">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Modern Heritage Cafe. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 italic font-logo text-sm">Aao, baithte hain.</p>
        </div>
      </div>
    </footer>
  );
}
