"use client";

import React, { useEffect, useState } from "react";

const MENU_CATEGORIES = [
  { id: "chai-coffee", name: "Chai & Coffee" },
  { id: "cold-drinks", name: "Cold Drinks" },
  { id: "bites", name: "Bites" },
  { id: "specials", name: "Specials" },
];

export default function MenuPage() {
  const [activeSection, setActiveSection] = useState("chai-coffee");

  useEffect(() => {
    const sections = MENU_CATEGORIES.map((cat) => document.getElementById(cat.id));

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset for sticky headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 md:px-12 py-32">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Left Sidebar Navigation (Sticky) */}
        <aside className="w-full lg:w-[250px] shrink-0">
          {/* Mobile/Tablet Horizontal Nav */}
          <div className="lg:hidden flex overflow-x-auto border-b border-[#8E4D31]/30 pb-0 mb-8 hide-scrollbar sticky top-[72px] bg-[#F5F0E6] z-40 py-3">
            {MENU_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                onClick={(e) => handleNavClick(e, cat.id)}
                className={`flex-none px-4 py-2 text-sm font-bold uppercase tracking-wider border-b-[3px] transition-all ${
                  activeSection === cat.id
                    ? "border-[#CC5500] text-[#CC5500]"
                    : "border-transparent text-[#8E4D31] hover:text-[#2C1A18]"
                }`}
              >
                {cat.name}
              </a>
            ))}
          </div>

          {/* Desktop Vertical Nav */}
          <nav className="hidden lg:flex flex-col sticky top-28 gap-2 border-l border-[#8E4D31]/30 pl-0">
            <h3 className="font-display text-[#4A2C2A] text-2xl mb-6 pl-4 font-semibold">
              The Offerings
            </h3>
            {MENU_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                onClick={(e) => handleNavClick(e, cat.id)}
                className={`px-4 py-2.5 text-sm font-bold uppercase tracking-wider border-l-2 transition-all duration-300 ${
                  activeSection === cat.id
                    ? "border-[#CC5500] text-[#CC5500] font-bold"
                    : "border-transparent text-[#8E4D31] hover:text-[#2C1A18]"
                }`}
              >
                {cat.name}
              </a>
            ))}
          </nav>
        </aside>

        {/* Right Content Area */}
        <main className="flex-1 pb-32">
          {/* Section 1: Chai & Coffee */}
          <section id="chai-coffee" className="mb-20 scroll-mt-28">
            <h2 className="text-[#4A2C2A] text-[48px] font-display font-semibold leading-tight mb-2">
              Chai &amp; Coffee
            </h2>
            <hr className="border-t border-[#8E4D31]/30 mb-10 w-full" />
            <div className="flex flex-col gap-8">
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Madras Filter Coffee
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹250</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Brewed traditionally with chicory, served in a brass davara.
                </p>
              </div>
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Cutting Chai
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹150</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Strong, sweet, and heavily spiced with cardamom and ginger.
                </p>
              </div>

              {/* Editorial Callout */}
              <div className="bg-[#EBE3D5] p-8 my-6 border border-[#8E4D31]/30 rounded-sm">
                <p className="font-display text-[#4A2C2A] text-xl italic text-center leading-relaxed font-semibold">
                  &ldquo;Our coffee beans are handpicked from the estates of Chikmagalur, roasted weekly to
                  preserve their bold, earthy profile.&rdquo;
                </p>
              </div>

              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Kashmiri Kahwa
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹280</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Green tea infused with saffron, cinnamon, and slivered almonds.
                </p>
              </div>
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Pour Over Estate Blend
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹320</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  A delicate, floral light roast from the Nilgiri hills. Served black.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Cold Drinks */}
          <section id="cold-drinks" className="mb-20 scroll-mt-28">
            <h2 className="text-[#4A2C2A] text-[48px] font-display font-semibold leading-tight mb-2">
              Cold Drinks
            </h2>
            <hr className="border-t border-[#8E4D31]/30 mb-10 w-full" />
            <div className="flex flex-col gap-8">
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Iced Rose Latte
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹290</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Espresso over milk, infused with distilled rose water and topped with dried petals.
                </p>
              </div>
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Nimbu Soda
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹180</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Classic fresh lime soda. Choose sweet, salted, or mixed with a dash of chaat masala.
                </p>
              </div>
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Cold Brew Tonic
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹310</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  18-hour steeped Chikmagalur cold brew cut with premium Indian tonic water.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Bites */}
          <section id="bites" className="mb-20 scroll-mt-28">
            <h2 className="text-[#4A2C2A] text-[48px] font-display font-semibold leading-tight mb-2">
              Bites
            </h2>
            <hr className="border-t border-[#8E4D31]/30 mb-10 w-full" />
            <div className="flex flex-col gap-8">
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Bun Maska
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹120</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Soft Iranian-style bun, sliced and generously slathered with sweet butter.
                </p>
              </div>
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Keema Pao
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹380</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  Spiced minced mutton cooked slow, served with butter-toasted pao and pickled onions.
                </p>
              </div>

              {/* Image Block Interruption */}
              <div className="my-10 border border-[#8E4D31] p-2 bg-[#EBE3D5] rounded-sm shadow-sm">
                <img
                  alt="Cafe table spread"
                  className="w-full h-[300px] object-cover filter grayscale-[20%] sepia-[10%] rounded-sm"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALNztxOsG97OxaoKYnDUk7KXqFk28SpTM8LAbNj2A4v_X5p-ueSONrjUqBHyy6sabYy40yCDED9-kVrZZFu4KRCBswSBkCWrfI7ALwpQ5yGpPUlOoQ4fgO5s7gnwJEn3s5DT2_SGDutfn3AIEKx7TKrDke-lK-hkwJqxfLQrwceQreoMidks4LcEvl5s7qN0MLYaetKAm0RsA2KqfTjIN_uuNSq5BFarpL9eQSf78ZGD4iMb7fAtZOM_d1JYAOWCZ-7Cjs7PGf0Jg"
                />
              </div>

              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    Saffron Pistachio Cake
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹260</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  A dense, eggless tea cake infused with real saffron threads and crushed pistachios.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Specials */}
          <section id="specials" className="mb-10 scroll-mt-28">
            <h2 className="text-[#4A2C2A] text-[48px] font-display font-semibold leading-tight mb-2">
              Specials
            </h2>
            <hr className="border-t border-[#8E4D31]/30 mb-10 w-full" />
            <div className="flex flex-col gap-8">
              {/* Item */}
              <div className="menu-item group">
                <div className="menu-leader text-lg mb-1">
                  <span className="text-[#2C1A18] font-semibold group-hover:text-[#CC5500] transition-colors">
                    The Heritage Tasting Flight
                  </span>
                  <div className="menu-leader-dots"></div>
                  <span className="text-[#2C1A18] font-semibold shrink-0">₹550</span>
                </div>
                <p className="text-[#8E4D31] text-sm italic w-4/5">
                  A curated board featuring miniature portions of our Filter Coffee, Kashmiri Kahwa, and
                  Masala Chai. Served with a slice of Saffron Cake.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </main>
  );
}
