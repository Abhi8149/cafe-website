"use client";

// This is the top navigation bar component.
// It uses "use client" because it contains interactive features (like clicking and scrolling) that run in the user's browser.

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname(); // Remembers which page we are currently looking at
  
  // This state tracks whether the customer has scrolled down the page.
  // We use this to make the navbar background solid/translucent after scrolling so it stays readable.
  const [scrolled, setScrolled] = useState(false);
  
  // This state tracks whether the mobile overlay menu is open (on phones/tablets).
  const [menuOpen, setMenuOpen] = useState(false);

  // This effect listens to the browser's scroll action.
  // If the user scrolls down more than 50 pixels, we style the navbar differently.
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); // Clean up the listener when the page closes
  }, []);

  // This handles what happens when someone clicks "Visit Us" or "Reserve a Table".
  // If they are already on the homepage (pathname === "/"), we don't want to reload the page.
  // Instead, we prevent the default page jump and smoothly slide them down to the location/hours area.
  const handleVisitClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault(); // Stop the browser from refreshing/reloading
      const element = document.getElementById("find-us"); // Look for the 'find-us' section at the bottom
      if (element) {
        element.scrollIntoView({ behavior: "smooth" }); // Smooth slide scroll
      }
      setMenuOpen(false); // Close the mobile drawer menu if it was open
    }
  };

  // List of main pages to show in the navigation menu
  const navLinks = [
    { name: "Menu", href: "/menu" },
    { name: "Our Story", href: "/story" },
    { name: "Visit Us", href: "/#find-us" }, // Targets the 'find-us' section on the homepage
    { name: "Events", href: "/events" },
  ];

  return (
    <>
      {/* 
        This is the main desktop navbar wrapper.
        Notice how we change classes dynamically based on whether the user has 'scrolled'.
        If they scrolled, we add a light cream background, a thin bottom border, and a subtle shadow.
      */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FBF7F0]/96 border-b border-[#E8DDD0] py-4 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Section - Clicking this returns the user to the Home Page */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-4 group">
              <span
                className="font-logo italic text-[26px] text-[#2D1F14] whitespace-nowrap leading-none transition-colors"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Modern Heritage Cafe
              </span>
              <div className="hidden md:block w-12 h-[1px] bg-[#C8742A]"></div>
            </Link>
          </div>

          {/* Center Links (Shown only on larger screens like Laptops/Desktops) */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              // Highlight the active page link so the customer knows where they are
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  // If clicking "Visit Us", run our custom smooth-scroll logic
                  onClick={link.name === "Visit Us" ? handleVisitClick : undefined}
                  className={`font-nav text-[12px] uppercase tracking-wider transition-colors py-1 ${
                    isActive
                      ? "border-b-[1.5px] border-[#C8742A] text-[#2D1F14] font-semibold"
                      : "text-[#7A6651] hover:text-[#2D1F14]"
                  }`}
                  style={{ fontFamily: "var(--font-dmsans), sans-serif" }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right CTA Button (Reserve a Table - Desktop/Tablet only) */}
          <div className="hidden md:flex items-center">
            <Link
              href="/#find-us"
              onClick={handleVisitClick}
              className="bg-[#C8742A] text-[#FBF7F0] font-nav text-[11px] uppercase tracking-[0.08em] px-6 py-2.5 rounded-[2px] font-semibold hover:opacity-90 transition-opacity"
              style={{ fontFamily: "var(--font-dmsans), sans-serif" }}
            >
              Reserve a Table
            </Link>
          </div>

          {/* Mobile Menu Hamburger Button (Visible only on phone/mobile screens) */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 focus:outline-none z-[60]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {/* These lines transform into an 'X' symbol when the menu drawer is opened */}
            <span
              className={`w-6 h-[1.5px] bg-[#2D1F14] block transition-transform duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-[1.5px] bg-[#2D1F14] block transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-[1.5px] bg-[#2D1F14] block transition-transform duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay (Slides out from the right when toggled on mobile) */}
      <div
        className={`fixed inset-0 bg-[#1E1208] z-[55] flex flex-col items-center justify-center transition-transform duration-500 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white font-display italic text-4xl hover:text-[#C8742A] transition-colors"
              onClick={(e) => {
                // If it is the Visit Us link, execute smooth scroll, else just close the drawer
                if (link.name === "Visit Us") {
                  handleVisitClick(e);
                } else {
                  setMenuOpen(false);
                }
              }}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Reservation CTA button in the Mobile Menu Drawer */}
          <div className="mt-8">
            <Link
              href="/#find-us"
              className="bg-[#C8742A] text-[#FBF7F0] font-nav text-[14px] uppercase tracking-wider px-10 py-4 rounded-[2px] font-bold inline-block"
              style={{ fontFamily: "var(--font-dmsans), sans-serif" }}
              onClick={handleVisitClick}
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
