"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Menu lists for interactive "Today's Picks"
const MENU_DATA = {
  "Chai & Coffee": [
    { name: "Filter Kaapi", desc: "Traditional South Indian brew with chicory and frothed milk.", price: "₹180" },
    { name: "Cutting Chai", desc: "Strong, ginger-infused Bombay style tea served in a small glass.", price: "₹120" },
    { name: "Pistachio Latte", desc: "Espresso with steamed milk and house-made pistachio cream.", price: "₹320" },
    { name: "Masala Hot Chocolate", desc: "Rich dark chocolate with a hint of cinnamon and cardamom.", price: "₹280" },
    { name: "Rose Cardamom Tea", desc: "Delicate black tea infused with dried rose petals and spice.", price: "₹240" },
    { name: "Espresso Tonic", desc: "Double shot over ice with premium tonic and citrus zest.", price: "₹260" },
  ],
  "Cold Drinks": [
    { name: "Iced Rose Latte", desc: "Espresso over milk, infused with distilled rose water and topped with dried petals.", price: "₹290" },
    { name: "Nimbu Soda", desc: "Classic fresh lime soda. Choose sweet, salted, or mixed with a dash of chaat masala.", price: "₹180" },
    { name: "Cold Brew Tonic", desc: "18-hour steeped Chikmagalur cold brew cut with premium Indian tonic water.", price: "₹310" },
  ],
  "Bites": [
    { name: "Bun Maska", desc: "Soft Iranian-style bun, sliced and generously slathered with sweet butter.", price: "₹120" },
    { name: "Keema Pao", desc: "Spiced minced mutton cooked slow, served with butter-toasted pao and pickled onions.", price: "₹380" },
    { name: "Saffron Pistachio Cake", desc: "A dense, eggless tea cake infused with real saffron threads and crushed pistachios.", price: "₹260" },
  ],
  "Specials": [
    { name: "The Heritage Tasting Flight", desc: "A curated board featuring miniature portions of our Filter Coffee, Kashmiri Kahwa, and Masala Chai. Served with a slice of Saffron Cake.", price: "₹550" },
  ],
};

type TabName = keyof typeof MENU_DATA;

export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabName>("Chai & Coffee");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalDate, setModalDate] = useState("");
  const [modalGuests, setModalGuests] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const todayStr = new Date().toISOString().split("T")[0];
    setMinDate(todayStr);
  }, []);

  // Reservation state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2 People",
    date: "",
    time: "",
    requests: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReserveClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("find-us");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate booking API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      let displayDate = formData.date;
      try {
        const dateObj = new Date(formData.date);
        displayDate = dateObj.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        });
      } catch (err) {
        // Fallback
      }

      setModalDate(`${displayDate} at ${formData.time}`);
      setModalGuests(formData.guests);
      setShowSuccessModal(true);
      
      // Clear form data
      setFormData({
        name: "",
        email: "",
        phone: "",
        guests: "2 People",
        date: "",
        time: "",
        requests: "",
      });
    }, 1200);
  };

  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Premium Indian specialty cafe interior"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1qVPpWDAbwHnaCsFel2UkdpY39wLfWc0VyhhPNQSaB-fWMB8MyZDJbqNZEAzU7DzDcraHp73ZbzJwe0AsoW3-8oVzQWDef06G3KyPLH2zgXc1XafcSmK6RvSGDeV7ykNMindwJ6Jw5jO2sIIqWVDOh6LWS6PlqTmAI9fd05cauAZPsRZ5CLnA-nbUVBimqLIz7IYNaWV7mun1f2B6mMbuDBGjDaNFtSwoyjb6wHWSLLlAq84miQBLHB4aFtdAMYCopRQx3vHpAz0"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, rgba(30,18,8,0.72) 0%, transparent 100%)",
            }}
          ></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full px-6 md:px-[8%] max-w-[700px] flex flex-col items-start pt-20">
          <div className="flex flex-col items-start gap-4 mb-6">
            <div className="w-8 h-[1px] bg-[#C8742A]"></div>
            <span className="font-nav text-[11px] uppercase tracking-[0.15em] text-[#C8742A] font-semibold">
              Specialty Coffee &amp; Indian Kitchen
            </span>
          </div>
          <h1
            className="font-logo font-[300] text-[56px] md:text-[74px] text-[#FBF7F0] leading-[1.1] tracking-[-0.01em] mb-6"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Slow down.
            <br />
            Sip something real.
          </h1>
          <p
            className="font-logo italic text-[22px] text-[#FBF7F0] opacity-75 mb-10"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Filter coffee, masala chai, and a corner to call your own.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/menu"
              className="bg-[#C8742A] text-[#FBF7F0] font-nav text-[11px] uppercase tracking-[0.08em] h-[44px] px-[28px] rounded-[2px] font-semibold hover:opacity-90 transition-opacity flex items-center"
            >
              Explore Our Menu
            </Link>
            <Link
              href="#find-us"
              onClick={handleReserveClick}
              className="bg-transparent border-[1.5px] border-[#FBF7F0] text-[#FBF7F0] font-nav text-[11px] uppercase tracking-[0.08em] h-[44px] px-[28px] rounded-[2px] font-semibold hover:bg-[#FBF7F0] hover:text-[#1e1208] transition-all flex items-center"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-10 hidden md:flex flex-col items-center gap-4 z-10">
          <span
            className="font-nav text-[10px] tracking-[0.2em] text-white uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Scroll
          </span>
          <div className="w-[1px] h-12 bg-white opacity-40"></div>
        </div>
      </section>

      {/* Introduction Quote */}
      <section className="bg-[#EDE4D8] py-[64px] px-6">
        <div className="max-w-[760px] mx-auto flex flex-col items-center text-center">
          <div className="w-[48px] h-[1px] bg-[#C8742A] mb-2"></div>
          <h2
            className="font-logo italic text-[30px] text-[#2D1F14] leading-[1.4] mb-6"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            More than coffee — a ritual, a pause, a reason to return.
          </h2>
          <p className="font-nav text-[15px] text-[#7A6651] max-w-[560px] leading-relaxed">
            We opened our doors with one belief: that a great cup of filter coffee, made with care, is
            always worth sitting still for. Pull up a chair.
          </p>
        </div>
      </section>

      {/* Made with Intention Section */}
      <section className="bg-[#FBF7F0] py-[120px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16 text-start">
            <span className="font-nav text-[11px] uppercase tracking-[0.12em] text-[#C8742A] block mb-4 font-semibold">
              What we do best
            </span>
            <h2 className="text-primary text-[44px] font-display font-semibold leading-tight mb-4">
              Made with intention.
            </h2>
            <p className="font-nav text-[15px] text-[#7A6651]">
              Every cup, every bite — rooted in craft, served with warmth.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[28px]">
            {/* Card 1: Our Brews */}
            <div className="bg-white border border-[#E8DDD0] rounded-[14px] overflow-hidden transition-all hover:border-[#C8742A] group">
              <div className="aspect-[3/2] w-full relative overflow-hidden">
                <img
                  alt="South Indian filter coffee"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuANw-zcGnIR47KjpD47QuazqWMqD8Nfh3Z2ecpbB9bnhu2CQvftJcRt-Y-VPYXNfqAL6Tilij3IsLTmLEWtVrqesjtl0ZANVLeRtUItRGKR6wdJ1cJ7ybSoGBWcFhlgeYPseSyR-Pq72ua27jQJOk0hoJjQ2dmRe6zyViOFPpi6wDpqOAcrx-75IRwJtIdHmzerDctYalwomxphRcWAYU6aANmvos-khWcUhDSs_vDCXnfTEvBZPrSaLkUvFkEn_q4F2GoGAJleByo"
                />
              </div>
              <div className="p-6">
                <span className="font-nav text-[10px] uppercase tracking-[0.1em] text-[#C8742A] block mb-3 font-semibold">
                  Coffee &amp; Chai
                </span>
                <h3 className="text-primary text-[26px] font-display mb-3 font-semibold">
                  The cup that starts your day.
                </h3>
                <p className="font-nav text-[14px] text-[#7A6651] leading-relaxed mb-6">
                  From filter kaapi to cutting chai, pistachio latte to cold coffee — brewed slow, served right.
                </p>
                <Link
                  className="font-nav text-[13px] text-[#C8742A] hover:opacity-80 transition-opacity font-semibold"
                  href="/menu#chai-coffee"
                >
                  See all brews →
                </Link>
              </div>
            </div>

            {/* Card 2: Indian Kitchen */}
            <div className="bg-white border border-[#E8DDD0] rounded-[14px] overflow-hidden transition-all hover:border-[#C8742A] group">
              <div className="aspect-[3/2] w-full relative overflow-hidden">
                <img
                  alt="Bun maska"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOhLp2wAauoCkZ-jDUX4nONTTJqkgIGX6El5YzMSsc1afYIluOB5TJfyDmt9zgSeRfszRxm8Z2R6SBLsy3DdNGwjuHAWw4gbdDsKnh0-K7RRLLGQCIGSfYF4PfHm-k4s74ge0ycDGBM8i9aaArf1UfLQlcey2xbx7hjzEc_RVrcqyQN-Hcg8W6gXLHh9YuScqPT6EMd7U56k8j2u44cGfN5dYMqucKGlI-flOUohrHxt_PajHgNCRtU5zxNnLBBOGIMddFGXbBfFQ"
                />
              </div>
              <div className="p-6">
                <span className="font-nav text-[10px] uppercase tracking-[0.1em] text-[#C8742A] block mb-3 font-semibold">
                  Kitchen
                </span>
                <h3 className="text-primary text-[26px] font-display mb-3 font-semibold">
                  Slow food, made from scratch.
                </h3>
                <p className="font-nav text-[14px] text-[#7A6651] leading-relaxed mb-6">
                  Bun maska, samosa chaat, egg bhurji toast, mawa cake — comfort food that tastes like someone actually cared.
                </p>
                <Link
                  className="font-nav text-[13px] text-[#C8742A] hover:opacity-80 transition-opacity font-semibold"
                  href="/menu#bites"
                >
                  See the food menu →
                </Link>
              </div>
            </div>

            {/* Card 3: Seasonal Specials */}
            <div className="bg-white border border-[#E8DDD0] rounded-[14px] overflow-hidden transition-all hover:border-[#C8742A] group">
              <div className="aspect-[3/2] w-full relative overflow-hidden">
                <img
                  alt="Saffron latte"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbC4FCp8ZVKbAZRaep_hpMCZCq_qrVnj4nCM6BWuLt1r7vMk7MUOAR3lfY1e-bMnCpU3RUX81fSvWtj6zxGJ9ORaGKOnSCUDFsPToQotnJKJpVlZCggQnVJnKqpu3M7M72yxOuFVaweXKTLHtGL1iXkJjsw2lMEFpp3cBj3LYOvEHCTGdAK2YDHgW63OrMbXtj4et-KWiA3ioDWuFwlbDWADNveUmlGn5iP08-dQexXGEJkuICRmxFeeRJtar0jtkGq9sUSHPUZ5g"
                />
              </div>
              <div className="p-6">
                <span className="font-nav text-[10px] uppercase tracking-[0.1em] text-[#C8742A] block mb-3 font-semibold">
                  Seasonal
                </span>
                <h3 className="text-primary text-[26px] font-display mb-3 font-semibold">
                  The menu changes. The love doesn&apos;t.
                </h3>
                <p className="font-nav text-[14px] text-[#7A6651] leading-relaxed mb-6">
                  Saffron lattes in winter, raw mango coolers in summer, masala hot chocolate in the monsoon. Come back for every season.
                </p>
                <Link
                  className="font-nav text-[13px] text-[#C8742A] hover:opacity-80 transition-opacity font-semibold"
                  href="/menu#specials"
                >
                  See this season&apos;s picks →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 1: The Story */}
      <section className="relative py-24 max-w-[1200px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row items-start gap-10 md:gap-20">
          <div className="w-full md:w-1/2 p-8 md:p-10 border border-[#8E4D31] bg-[#EBE3D5] relative z-10 md:mt-24">
            <h2 className="text-[#8E4D31] text-sm font-semibold uppercase tracking-widest mb-6">Chapter 1</h2>
            <h3 className="text-primary text-4xl font-display font-bold mb-8">The Story</h3>
            <p className="text-[#2C1A18] text-base leading-relaxed drop-cap font-body">
              Our roots, sourcing, and philosophy are treated like a high-end editorial magazine, elevating
              chai, filter coffee, and artisanal bites into a sophisticated narrative. Every cup poured is
              a testament to the generations of planters in the Nilgiris and the bustling streets of Bombay
              where time slows down for a cutting chai.
            </p>
          </div>
          <div className="w-full md:w-1/2 relative h-[500px] md:h-[650px]">
            <img
              alt="Cozy elegant cafe interior with warm lighting"
              className="absolute inset-0 w-[95%] h-[80%] object-cover ml-auto top-0 rounded-sm shadow-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs_qhc2kmJv0KEo0tCjdU9oDB7erSf3Pa_Oi9Eb3jCneRjbShryUQl9yImKdFKOp0nJIPiPy81U20RVEsL8wZBpLgWa1IX1O68D8riBt8Pwpvh0eBH6XcDyr5EmeajbfCr7hTRh2yM5zZ5ySRp2sn-hjByDcYOjEujE8ilbN475UX2eYvbzD9ys3aPJzf6SakiDWhgCGe9fvRxPSEa8qjdNvb3sZ7Xq2_g4_HYySmdCfqKV6xF-mFxclB6dapcMWoAK9dkSRdb74w"
            />
            <img
              alt="Close up of coffee beans and spices"
              className="absolute bottom-4 left-0 w-[60%] h-[45%] object-cover border-4 border-[#F5F0E6] shadow-xl rounded-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYS9cPdPcGmfPA4zbI19_GrEqRVSLV7-6BB3MdT-A2KgX4ApkagLBjpnbd4cuyeC2YbX64U5lbVfRxugzA8O8wfImIT8bQFKyznEpGTpOxJruu7XtFjpCizS_Jwc7n42QPNW3jN-8yBkLNVCUpS5zX9ZJtdFMKTzUWioRbXU7iYJ7uQ8p0nEGSo8kiTRQFtTHzruykxd869NpAyGj6w6pIfo2LewXJsB9tXPFy3rVngSgW_4AjJwDhcZJyeXJ6u8v0ib4u6SpZouc"
            />
          </div>
        </div>
      </section>

      {/* Polaroid Offerings Grid */}
      <section className="py-24 max-w-[1200px] mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <span className="text-[#8E4D31] text-sm font-semibold uppercase tracking-widest mb-4 block">Offerings</span>
          <h3 className="text-primary text-4xl font-display font-bold">A Taste of Heritage</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Item 1 */}
          <div className="flex flex-col border border-[#4A2C2A] p-4 bg-[#F5F0E6] hover:bg-[#EBE3D5] transition-colors group">
            <div className="aspect-[4/5] w-full relative overflow-hidden mb-6 bg-stone-200">
              <img
                alt="Madras Filter Coffee"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkUKBXfzHJ4nkMRh3VvgbaYPkmHNzvFccXcklbKBR5l8td7pdnVG5bhkDrKSQF2T4r7ahtXXuho9iwne-X8idFUcSuOmdADIU6x9yxT_7RhOp9mEIy5zIszf2V8lxR5fHHKNOMSv6rIvR4XrggxrY53b9JQa-UrEN7FYmO6ZXybE-HOssdtwBmR7H8aLnFHtbqkoS0c5a4S_rVdw9ZLI3WZRmbOo8L_pjlqWaJQHSDuv1nSCgkJ-hSVd8_7MBTI74WNOaZS92F0h8"
              />
            </div>
            <h4 className="text-accent text-xl font-display font-bold mb-2">Filter Coffee</h4>
            <p className="text-[#8E4D31] text-sm font-body italic">Authentic Madras Pour</p>
          </div>
          {/* Item 2 */}
          <div className="flex flex-col border border-[#4A2C2A] p-4 bg-[#F5F0E6] hover:bg-[#EBE3D5] transition-colors group md:mt-12">
            <div className="aspect-[4/5] w-full relative overflow-hidden mb-6 bg-stone-200">
              <img
                alt="Bun Maska"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ1DySNSx5rHJxLGi0FgHignBqB_SJgov3TfWavWiDGxtUM5uVRe7pzVyfCRH_MJPI-ox3j2JczjHdcM6LK7fOiuc6EHvkYPcNRH8cRojU3zHSiyA5UpbONKEjChzMPmNeEMQQKfP5OhBfwM4x3vAzEb4dlVCFDsOHgSpFleuP7Rx-Lf5M0kAPlVJCwSA6w18gXT_h5QUoad84PM_oad-jHqvLi_KIezy7PljjZdXnFb5v-E3OTagg9A4j8P1suGfPV8885sROnOc"
              />
            </div>
            <h4 className="text-accent text-xl font-display font-bold mb-2">Bun Maska</h4>
            <p className="text-[#8E4D31] text-sm font-body italic">Soft Bun, Creamy Butter</p>
          </div>
          {/* Item 3 */}
          <div className="flex flex-col border border-[#4A2C2A] p-4 bg-[#F5F0E6] hover:bg-[#EBE3D5] transition-colors group">
            <div className="aspect-[4/5] w-full relative overflow-hidden mb-6 bg-stone-200">
              <img
                alt="Cutting Chai"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt4kJKq_ezzcwqnm1NdNfjC05kpcgUj9xUxaJVWyD4ObH74eUmexvYPokaKmy5JgBdfdhcSFhhWNeCqnQ7SewDZwW4yH5U6ZSX26Tkq6iPuHZ60hXZcF9yJ4KbgOfimjZf0a4bOkUNnrmfpmYC0PZkSxMPU4fXIw3apweiDdf0XY8NSokj5G6FRNPDrtU0ybl402LY6zEoiYNF8x7kjf0RHxEBLSrdMmMDq2DWXfMG3Z2t9DOi9HyYdtcSe1WvLC_An-GzEpkMs5c"
              />
            </div>
            <h4 className="text-accent text-xl font-display font-bold mb-2">Cutting Chai</h4>
            <p className="text-[#8E4D31] text-sm font-body italic">Bombay&apos;s Classic Brew</p>
          </div>
        </div>
      </section>

      {/* Today's Picks Section */}
      <section className="bg-[#1E1208] py-[120px] px-6 text-[#FBF7F0]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <span className="font-nav text-[11px] uppercase tracking-[0.15em] text-[#C8742A] block mb-4 font-semibold">
              TASTE SOMETHING NEW
            </span>
            <h2 className="font-logo text-[40px] md:text-[52px] text-[#FBF7F0] leading-tight mb-4" style={{ fontFamily: "var(--font-cormorant), serif" }}>
              Today&apos;s picks.
            </h2>
            <p className="font-nav text-[15px] text-[#FBF7F0] opacity-60 max-w-[560px] mx-auto">
              A curated selection of our favorites, prepared fresh every morning.
            </p>
          </div>

          {/* Interactive Tab Selector */}
          <div className="flex justify-center gap-6 md:gap-10 mb-16 relative border-b border-[#3A2A1A] overflow-x-auto pb-0 hide-scrollbar">
            {(Object.keys(MENU_DATA) as TabName[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-nav text-[13px] pb-4 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab
                    ? "text-white border-b-[2px] border-[#C8742A] font-bold"
                    : "text-[#FBF7F0] opacity-55 hover:opacity-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Menu Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12 items-start">
            {/* Left Column: Menu Items */}
            <div className="flex flex-col gap-8">
              {MENU_DATA[activeTab].map((item, idx) => (
                <div key={idx} className="border-b border-[#3A2A1A] pb-4 flex justify-between items-start group">
                  <div className="max-w-[80%]">
                    <h4 className="font-nav font-semibold text-[15px] text-[#FBF7F0] mb-1 group-hover:text-[#C8742A] transition-colors">
                      {item.name}
                    </h4>
                    <p className="font-nav text-[13px] text-[#FBF7F0] opacity-50">{item.desc}</p>
                  </div>
                  <span className="font-nav text-[#C8742A] text-[15px] font-bold shrink-0">{item.price}</span>
                </div>
              ))}
            </div>

            {/* Right Column: Featured Images */}
            <div className="flex flex-col gap-8">
              <div className="aspect-[4/5] w-full overflow-hidden bg-stone-900 rounded-sm">
                <img
                  alt="Featured Coffee"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLvMlY31NHA2caLKRZ_xXQMkwacmiIAI0ZFXhbZLL4i7tArKVhGBFM4EbJck6CKj31zKUw73RKxxS6toij3IXMWGJmX3wc6NkfEj_G8v8mbYyuffj7EAkA9iSlzbo_MQYXTX3WdVz3N0J6yjZ23Eir4ujEZITInU3dXUeDSuu2ljUjC3PtwZsTBwR3oHO5VrA9v0JuhyEZ8ZMazXtqXOkDrvNfggHpnac0ToSCFb_mqujAHIUTUNc2omQA"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square overflow-hidden bg-stone-900 rounded-sm">
                  <img
                    alt="Bites Preview"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida/AP1WRLsgoyxCaEBj12hFMRfA-SqOCiGXPOzzVWQ-jceQUwMU4EEob1vw9usd0Ko41-69vD2DgqtXMx2dCVQBuXjc0bGOEW8xlZ9k4STPxXylx0EYE3_uquySufkQcmbPcpNLIuZbz9Ecj0AygJtrwZ8T3KcU6FJM-HT22iqz1wqXW2u44O3zUL-3Bw8jCiE5UXa93ObGqRaTSwYs2VtyvlcW1o1-o9hpsgsOEtYuQ25IoGN56vCfEnCybgvb3xQ"
                  />
                </div>
                <div className="aspect-square overflow-hidden bg-stone-900 rounded-sm">
                  <img
                    alt="Specials Preview"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida/AP1WRLt3YmvZ6_z4lvPqF4FVH92L6_JraaezyBClP2IuG-SH3S9yyvLDtP7YsgpAmCB1vmfugA_dJ5yRaXmzltYHC6W6ZeUnILEX8Ms2x7nNh_KLtW1-OrxiNeXwi6ajZv1lNYY_hwkPGToejLnvqKPOwTbRizf-5bFqVvVPyCD4jBF6tzHC0wthxqSwNCGvWQ6awZiWvTS8ZMgoyQXp_RN-3tVCq5cQuXjr7K6hv98H1PwWa3UU7kOaQBklpw"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-20 text-center">
            <Link
              href="/menu"
              className="bg-transparent border border-[#FBF7F0]/40 text-[#FBF7F0] font-nav text-[12px] uppercase tracking-widest px-10 py-4 rounded-sm hover:border-[#C8742A] hover:text-[#C8742A] transition-all inline-block font-semibold"
            >
              See Full Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* Step Inside Mosaic Section */}
      <section className="bg-[#FBF7F0] py-[120px] px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-[40px] h-[1px] bg-[#C8742A] mb-4"></div>
            <h2
              className="font-logo italic text-[38px] text-[#2D1F14] mb-2"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Step inside.
            </h2>
            <p className="font-nav text-[13px] text-[#7A6651] tracking-wide">
              Every corner is designed to make you want to stay longer.
            </p>
          </div>

          {/* Photo Mosaic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-10 gap-[10px] mb-12">
            {/* Column 1: Tall Image (50% width) */}
            <div className="md:col-span-5 relative group overflow-hidden rounded-[12px] bg-stone-200">
              <img
                alt="Cafe Interior"
                className="w-full h-full object-cover aspect-[3/4] md:aspect-auto"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzhf8z7H222YJRA8Qr-q8pZl1DTs_TV2j_8UFso1-WNkLmDu8npIiSXUs2c-dC6d6fZKlpEB07zBRz8a3ov6iNjr_sUEgU0mmiNqJFhVylCYNIym3FLHHwJ7wLJf6EL_cUa-wlquOMn6cM6w8dBD8ea8airri0YqApAECVSvmeevFNirQ-_Z2GO4t2c-73FuPBzbXrj3VsQ5Qum8mx2wS_K25KASi3yIkduQdjS7S1otrMbOSXHknBK5BVEwxqNJJLMpsCP5Nak7A"
              />
              <div className="absolute inset-0 bg-[#C8742A] opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300"></div>
            </div>

            {/* Column 2: Stacked (30% width) */}
            <div className="md:col-span-3 flex flex-col gap-[10px]">
              <div className="relative group overflow-hidden rounded-[12px] aspect-[3/2] bg-stone-200">
                <img
                  alt="Barista Hands"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTANF3tlkjkuOC_2V6J3Y6UxIgicw1Llmx9aZ5bOpiZbC2CrZcsdFhynXGkNipYiV6pkxVNsA98Y9ut_mKpresHFEusoSfZ_qP9HstP-K-2003UDBLj29odX71XaZCZfEqtMzRrWpedR78xxnwagQ5IqL-1KqAVFQ5-VTEBOD_hAPtNxvNQ3ryPGGOZRFdi18TA_Y7qDDAv2IYpJIomDc-h962P4LOB6KwqNgwFlWnj3wkKIvW9jGVcr2MG-WMYw8kDUdZuv-SSto"
                />
                <div className="absolute inset-0 bg-[#C8742A] opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300"></div>
              </div>
              <div className="relative group overflow-hidden rounded-[12px] aspect-square bg-stone-200">
                <img
                  alt="Latte Art"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX-fEU4IE1-2y83Op_UDfXZcxyrj7ThgEGHoZ2dkT6wnkk5MJUL9kAmY-skRGLzYx50idEyBUCwrZIUi_WQXzi6tpioWGgmmXchnDffsMchuLP3KvgNxmnpF_OCK53s6I7eH6lVUqeFCkAru5N2BOiswK9dVc21UzsSqa6-33pbz_NX_UXStcDAs68KQNftK9AP8GpX_Asu5lAdvEc0kyok-rQKvrESVuo5TVqd2FGmROprUWZlkEOlAItPymL4uy97YisjHWNZrU"
                />
                <div className="absolute inset-0 bg-[#C8742A] opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300"></div>
              </div>
            </div>

            {/* Column 3: Stacked (20% width) */}
            <div className="md:col-span-2 flex flex-col gap-[10px]">
              <div className="relative group overflow-hidden rounded-[12px] aspect-[2/3] bg-stone-200">
                <img
                  alt="Masala Chai"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuArwz2sIuHyIoCZnCKPjCR1yXSiR5FzL-fwjt_F-GLwjhXilrX-0xu5dYFLMfr1_IFSN3zB9wX8iEppbbvoBv-sDVH1-xCvH6xlbaE9j9el1n2wiB0w9P6LKi_-F6mA608zXSlpYf0zU31KhoQXWIF-z9q3LYwpb5m3NjdKNBu_9GNCiXjbnc0UMfsDlPlDRVoH61dkAZVzc_QbVZwc_u2fEHNgQnBBTIA9VB-sdpvmOdsEPIJjpJG8nQomgUotqGofQYfcUKII1CE"
                />
                <div className="absolute inset-0 bg-[#C8742A] opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300"></div>
              </div>
              <div className="relative group overflow-hidden rounded-[12px] aspect-[3/2] bg-stone-200">
                <img
                  alt="Bun Maska"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9IO9OCP6xAOIRY_TO7qBliONyhUeNhl8JWDx9UWTxysRawVbqDgOtaWkLs37Kjngm692Pt1M3PHQXxzfhQhx6WH5MHqimdjNIY4mKoKucFeqrYwK1sDdvWSI8_UIyAWVjQud1vNdRRoxI1_iByBkm3RiOzdQrnTMHU4Hm_AE06aVO7SoSJ_cuWB2KmRqgZHG32bh4zwjXJlqr1IZjrrSM5FGN3RcHNFW7Y31JajoaB8RkaurxGIj8xDuKGVnjDwY5VWws3V4C7jo"
                />
                <div className="absolute inset-0 bg-[#C8742A] opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300"></div>
              </div>
            </div>
          </div>

          {/* Caption */}
          <div className="flex items-center justify-center gap-2 text-[#7A6651] font-nav text-[13px]">
            <span className="material-symbols-outlined text-[#C8742A] text-base">location_on</span>
            <span>Find us at 12/A Heritage Lane — Kala Ghoda, Mumbai</span>
          </div>
        </div>
      </section>

      {/* Our Story Summary Section */}
      <section className="bg-[#EDE4D8] py-[120px] px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Image */}
            <div className="flex flex-col gap-4">
              <div className="w-full overflow-hidden rounded-[14px] shadow-sm bg-stone-200">
                <img
                  alt="Head barista holding a clay kulhad cup"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM5LCTJT3WB8QJdqJehoatmgzwIFk6QeYj2na7x7OK20HTY7ouSt_EPy6KyN14L88jYEKAi04-yfSygO-4COY2SmmRL1pMa585EoOZEAFHkytAOi2XNZBZBFUUu9B_yrNpuBd5ktcxwPqChAaxqAg81DBN_VJxvqWZlyPCW37umOC5BPT3Nwhxj0g-maBK6NgLbda1U7KBcDlFS01XmzCuYOtUHFFcvEFWLYB2x80PaRV0Ej9tCKpOJf7tgnSiFqtO_Haf1GKROls"
                />
              </div>
              <p className="font-nav italic text-[12px] text-[#7A6651]">
                Founded in Mumbai, 2018 — built on one cup at a time.
              </p>
            </div>

            {/* Right Column: Content */}
            <div className="flex flex-col">
              <span className="font-nav text-[11px] uppercase tracking-[0.12em] text-[#C8742A] font-semibold">
                OUR STORY
              </span>
              <h2 className="font-logo text-[36px] md:text-[42px] text-[#2D1F14] leading-[1.2] mt-3 mb-8">
                Born from a love of chai, coffee, and conversation.
              </h2>
              <div className="flex flex-col gap-6 max-w-[480px] font-nav text-[15.5px] text-[#2D1F14] leading-[1.75]">
                <p>
                  We started small. A rented space, a second-hand espresso machine, and an obsession with
                  getting filter coffee right. Our first week, we served 40 cups. Today, some of those faces
                  are still regulars.
                </p>
                <p>
                  Our menu has always reflected who we are — rooted in India. Bun maska next to a
                  single-origin pour over. Masala chai beside a pistachio latte. No identity crisis, just
                  good food and honest coffee.
                </p>
                <p>
                  We&apos;re not trying to be the biggest. We&apos;re trying to be the one you miss when you travel,
                  and run back to when you return.
                </p>
              </div>

              {/* Value Rows */}
              <div className="mt-12 flex flex-col">
                <div className="py-4 border-y border-[#D5C9BA] flex items-center gap-4">
                  <span className="material-symbols-outlined text-[#C8742A] text-[20px]">coffee_bean</span>
                  <span className="font-nav text-[14px] text-[#2D1F14]">
                    Single-origin beans, sourced from Indian estates — Coorg, Chikmagalur, and Araku Valley.
                  </span>
                </div>
                <div className="py-4 border-b border-[#D5C9BA] flex items-center gap-4">
                  <span className="material-symbols-outlined text-[#C8742A] text-[20px]">eco</span>
                  <span className="font-nav text-[14px] text-[#2D1F14]">
                    A kitchen menu that changes with Indian seasons — because what grows should be what we serve.
                  </span>
                </div>
                <div className="py-4 border-b border-[#D5C9BA] flex items-center gap-4">
                  <span className="material-symbols-outlined text-[#C8742A] text-[20px]">handshake</span>
                  <span className="font-nav text-[14px] text-[#2D1F14]">
                    A space made for people who need to breathe — not just order and leave.
                  </span>
                </div>
              </div>

              {/* CTA */}
              <Link
                className="mt-8 font-nav text-[13px] text-[#C8742A] uppercase tracking-widest hover:opacity-80 transition-opacity font-semibold inline-block"
                href="/story"
              >
                Read our full story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation & Location Section */}
      <section id="find-us" className="bg-[#1E1208] py-[120px] px-6 text-[#FBF7F0]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-start">
            {/* LEFT COLUMN: Location & Hours */}
            <div className="flex flex-col">
              <span className="font-nav text-[11px] uppercase tracking-[0.12em] text-[#C8742A] mb-4 font-semibold">
                COME FIND US
              </span>
              <h2 className="font-logo text-[40px] md:text-[44px] text-[#FBF7F0] leading-[1.15] mb-10" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                A table is always waiting.
              </h2>
              <div className="flex flex-col gap-4 mb-12 text-[#FBF7F0]/80">
                <div className="flex items-center gap-3 font-nav text-[15px]">
                  <span className="material-symbols-outlined text-[#C8742A] text-[20px]">location_on</span>
                  <span>12/A Heritage Lane, Kala Ghoda, Mumbai, Maharashtra 400001</span>
                </div>
                <div className="flex items-center gap-3 font-nav text-[15px]">
                  <span className="material-symbols-outlined text-[#C8742A] text-[20px]">call</span>
                  <span>+91 22 4567 8901</span>
                </div>
                <div className="flex items-center gap-3 font-nav text-[15px]">
                  <span className="material-symbols-outlined text-[#C8742A] text-[20px]">mail</span>
                  <span>hello@modernheritage.cafe</span>
                </div>
              </div>

              <div className="flex flex-col mb-10">
                <div className="py-4 border-b border-[#3A2A1A] flex justify-between items-center border-l-2 border-[#C8742A] pl-4">
                  <div className="flex items-center gap-3">
                    <span className="font-nav text-[15px] text-white font-semibold">Monday – Friday</span>
                    <span className="bg-[#C8742A] text-[#FBF7F0] text-[10px] font-bold px-2 py-0.5 rounded-sm">
                      OPEN
                    </span>
                  </div>
                  <span className="font-nav text-[15px] text-white">8:00 AM – 10:00 PM</span>
                </div>
                <div className="py-4 border-b border-[#3A2A1A] flex justify-between items-center pl-4">
                  <span className="font-nav text-[15px] text-[#FBF7F0]/80">Saturday – Sunday</span>
                  <span className="font-nav text-[15px] text-[#FBF7F0]/80">7:30 AM – 11:00 PM</span>
                </div>
                <div className="py-4 border-b border-[#3A2A1A] flex justify-between items-center pl-4">
                  <span className="font-nav text-[15px] text-[#FBF7F0]/80">Public Holidays</span>
                  <span className="font-nav text-[15px] text-[#FBF7F0]/80">9:00 AM – 9:00 PM</span>
                </div>
              </div>

              <a
                target="_blank"
                rel="noreferrer"
                href="https://maps.google.com"
                className="inline-flex items-center w-fit font-nav text-[12px] uppercase tracking-widest text-[#FBF7F0] border border-[#FBF7F0]/40 px-8 py-3 hover:border-[#C8742A] hover:text-[#C8742A] transition-all font-semibold"
              >
                Get Directions →
              </a>
            </div>

            {/* RIGHT COLUMN: Reservation Form */}
            <div className="bg-[#2A1A0E] p-8 md:p-10 border border-[#4A3020] rounded-[12px] w-full">
              <h3 className="font-logo italic text-[26px] text-[#FBF7F0] mb-8" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                Or book your spot right here.
              </h3>
              <form onSubmit={handleReservationSubmit} className="flex flex-col gap-6 text-[#FBF7F0]">
                <div className="flex flex-col gap-2">
                  <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[48px] px-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors"
                    placeholder="Your Name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    suppressHydrationWarning
                    className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[48px] px-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[48px] px-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors"
                      placeholder="+91"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                      Party Size
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[48px] px-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors"
                    >
                      <option>1 Person</option>
                      <option>2 People</option>
                      <option>4 People</option>
                      <option>6 People</option>
                      <option>8+ People</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      min={minDate}
                      onChange={handleInputChange}
                      required
                      className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[48px] px-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                      Time
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[48px] px-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-nav text-[11px] uppercase tracking-widest text-[#C8742A] font-semibold">
                    Special Requests
                  </label>
                  <textarea
                    name="requests"
                    value={formData.requests}
                    onChange={handleInputChange}
                    className="bg-[#2a1a0e] border border-[#4a3020] rounded-[8px] h-[120px] p-4 text-[#FBF7F0] focus:outline-none focus:border-[#C8742A] transition-colors resize-none"
                    placeholder="Any allergies or special occasions?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#C8742A] text-[#FBF7F0] font-nav text-[13px] uppercase tracking-widest h-[52px] font-bold hover:bg-[#a85e20] transition-colors mt-2 rounded-[2px] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? "RESERVING..." : "RESERVE MY TABLE"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1A18]/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#F5F0E6] w-full max-w-md p-8 md:p-10 shadow-2xl relative border border-[#8E4D31] rounded-sm transform scale-100 transition-transform text-[#2C1A18]">
            <button
              className="absolute top-4 right-4 text-[#8E4D31] hover:text-[#4A2C2A] transition-colors cursor-pointer"
              onClick={() => setShowSuccessModal(false)}
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined font-bold">close</span>
            </button>
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#EBE3D5] flex items-center justify-center mb-6 text-[#4A2C2A]">
                <span className="material-symbols-outlined text-3xl font-bold">check</span>
              </div>
              <h3 className="font-display text-3xl font-bold text-[#4A2C2A] mb-2">
                Table Reserved
              </h3>
              <p className="text-[#2C1A18] mb-8 font-body">
                We look forward to hosting you. A confirmation details package has been sent to your email.
              </p>
              <div className="w-full border-t border-b border-[#8E4D31]/30 py-4 mb-8 flex justify-between text-sm">
                <div className="text-left">
                  <span className="block text-[#8E4D31] uppercase tracking-widest text-xs mb-1 font-semibold font-nav">
                    Date &amp; Time
                  </span>
                  <span className="font-semibold text-[#4A2C2A] font-display">{modalDate}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[#8E4D31] uppercase tracking-widest text-xs mb-1 font-semibold font-nav">
                    Guests
                  </span>
                  <span className="font-semibold text-[#4A2C2A] font-display">{modalGuests}</span>
                </div>
              </div>
              <button
                className="w-full py-3 bg-transparent border border-[#4A2C2A] text-[#4A2C2A] font-semibold uppercase tracking-widest text-sm hover:bg-[#EBE3D5] transition-colors cursor-pointer"
                onClick={() => setShowSuccessModal(false)}
              >
                Back to Portal
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
