"use client";

import React, { useState } from "react";

export default function EventsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventType: "",
    guests: "",
    date: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      eventType: "",
      guests: "",
      date: "",
    });
    setFormSubmitted(false);
  };

  return (
    <main className="flex-grow w-full max-w-[1200px] mx-auto px-6 md:px-12 py-32 bg-[#F5F0E6]">
      {/* Header Section */}
      <div className="mb-16">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#4A2C2A] font-semibold mb-4">
          Events &amp; Gatherings
        </h1>
        <p className="text-lg text-[#8E4D31] max-w-2xl leading-relaxed">
          Join us for upcoming cultural events celebrating Indian heritage, or inquire about booking our
          space for your own private gathering.
        </p>
      </div>

      {/* Split Screen Layout */}
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
        {/* Left Side: Events List (60%) */}
        <div className="w-full lg:w-3/5 flex flex-col">
          <h2 className="font-display text-2xl text-[#4A2C2A] mb-8 border-b border-[#8E4D31]/30 pb-4 font-semibold">
            Upcoming Calendar
          </h2>
          <div className="flex flex-col">
            {/* Event 1 */}
            <div className="flex items-start gap-6 py-8 border-b border-[#8E4D31]/20 group cursor-pointer">
              <div className="flex-shrink-0 w-24">
                <p className="font-display text-2xl text-[#CC5500] font-bold leading-none">14 OCT</p>
              </div>
              <div className="flex-grow">
                <h3 className="font-display text-xl text-[#4A2C2A] font-semibold mb-2 group-hover:translate-x-1 transition-transform">
                  Ghazal &amp; Chai Night
                </h3>
                <p className="text-[#2C1A18] leading-relaxed mb-4">
                  An evening of classic ghazals performed live, paired with unlimited cutting chai and
                  artisanal bites from our evening menu.
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#8E4D31] font-semibold">
                  <span className="material-symbols-outlined text-[18px] font-bold">schedule</span>
                  <span>7:30 PM — 10:00 PM</span>
                  <span className="mx-2">|</span>
                  <span>₹850 per person</span>
                </div>
              </div>
            </div>

            {/* Event 2 */}
            <div className="flex items-start gap-6 py-8 border-b border-[#8E4D31]/20 group cursor-pointer">
              <div className="flex-shrink-0 w-24">
                <p className="font-display text-2xl text-[#CC5500] font-bold leading-none">22 OCT</p>
              </div>
              <div className="flex-grow">
                <h3 className="font-display text-xl text-[#4A2C2A] font-semibold mb-2 group-hover:translate-x-1 transition-transform">
                  Coffee Cupping Workshop
                </h3>
                <p className="text-[#2C1A18] leading-relaxed mb-4">
                  Learn the art of tasting and evaluating specialty Indian coffee with our master roaster.
                  Includes a tasting flight of three single-estate brews.
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#8E4D31] font-semibold">
                  <span className="material-symbols-outlined text-[18px] font-bold">schedule</span>
                  <span>10:00 AM — 12:30 PM</span>
                  <span className="mx-2">|</span>
                  <span>₹1200 per person</span>
                </div>
              </div>
            </div>

            {/* Event 3 */}
            <div className="flex items-start gap-6 py-8 border-b border-[#8E4D31]/20 group cursor-pointer">
              <div className="flex-shrink-0 w-24">
                <p className="font-display text-2xl text-[#CC5500] font-bold leading-none">31 OCT</p>
              </div>
              <div className="flex-grow">
                <h3 className="font-display text-xl text-[#4A2C2A] font-semibold mb-2 group-hover:translate-x-1 transition-transform">
                  Diwali Festive Feast
                </h3>
                <p className="text-[#2C1A18] leading-relaxed mb-4">
                  Celebrate the festival of lights with a curated multi-course heritage menu featuring
                  regional delicacies rarely found in the city.
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#8E4D31] font-semibold">
                  <span className="material-symbols-outlined text-[18px] font-bold">schedule</span>
                  <span>8:00 PM Onwards</span>
                  <span className="mx-2">|</span>
                  <span>Reservations Required</span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Image */}
          <div className="mt-12 h-64 w-full bg-[#EBE3D5] relative overflow-hidden rounded-sm shadow-sm">
            <img
              alt="warm invite cafe interior with coffee spread"
              className="object-cover w-full h-full opacity-80 mix-blend-multiply"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBurqg9NgGxyiZV_eI0A89JFDFjLG8JTFFZi_uRY9x0EL50pENkFfIOdB8aeAJLlgnpLkfbvfJui4KwyN7AwYZAOhfS09r_81MkH64o4_QflUbDCRLWZUVKSFZmRgoeb-QZAGW3KhmDk5hE9Ysn7qOsrSWB2qcLHYcCoP-Nh6d-kcgp2lf42r5IS1_OM7Q8xh2EYC9Bk-yk9dZEziSbOvETs2ijTNKLbMDz8vAv0bi0qA31m8L2MC62uRAa6E0evKFAxNswZaXS8Oo"
            />
          </div>
        </div>

        {/* Right Side: Booking Form (40%) */}
        <div className="w-full lg:w-2/5">
          <div className="sticky top-28 bg-[#EBE3D5] p-8 md:p-10 shadow-sm border border-[#8E4D31]/30 rounded-sm">
            <h3 className="font-display text-2xl text-[#4A2C2A] mb-2 font-semibold">Private Bookings</h3>
            <p className="text-sm text-[#8E4D31] mb-8 italic">Host your next gathering in our heritage space.</p>

            {/* Form / Success Switch */}
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-6 text-[#2C1A18]">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#4A2C2A] uppercase tracking-widest">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Ananya Sharma"
                    required
                    className="h-12 px-4 w-full text-[#2C1A18] placeholder-[#8E4D31]/50 border border-[#8E4D31] bg-[#F5F0E6] focus:border-[#CC5500] focus:outline-none focus:ring-0 rounded-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#4A2C2A] uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="ananya@example.com"
                    required
                    suppressHydrationWarning
                    className="h-12 px-4 w-full text-[#2C1A18] placeholder-[#8E4D31]/50 border border-[#8E4D31] bg-[#F5F0E6] focus:border-[#CC5500] focus:outline-none focus:ring-0 rounded-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#4A2C2A] uppercase tracking-widest">
                    Event Type
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    required
                    className="h-12 px-4 w-full text-[#2C1A18] border border-[#8E4D31] bg-[#F5F0E6] focus:border-[#CC5500] focus:outline-none focus:ring-0 rounded-none transition-colors"
                  >
                    <option value="" disabled>
                      Select an occasion
                    </option>
                    <option value="Birthday Celebration">Birthday Celebration</option>
                    <option value="Corporate Meeting">Corporate Meeting</option>
                    <option value="Creative Workshop">Creative Workshop</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#4A2C2A] uppercase tracking-widest">
                    Estimated Guests
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    min="5"
                    max="50"
                    placeholder="5 - 50"
                    required
                    className="h-12 px-4 w-full text-[#2C1A18] border border-[#8E4D31] bg-[#F5F0E6] focus:border-[#CC5500] focus:outline-none focus:ring-0 rounded-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#4A2C2A] uppercase tracking-widest">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="h-12 px-4 w-full text-[#2C1A18] border border-[#8E4D31] bg-[#F5F0E6] focus:border-[#CC5500] focus:outline-none focus:ring-0 rounded-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 bg-[#4A2C2A] text-[#FBF7F0] h-14 w-full font-semibold uppercase tracking-widest hover:bg-[#CC5500] transition-colors rounded-none disabled:opacity-50 cursor-pointer flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">sync</span>
                      Submitting...
                    </>
                  ) : (
                    "Inquire Availability"
                  )}
                </button>
              </form>
            ) : (
              <div className="bg-[#4A2C2A] text-[#FBF7F0] p-8 text-center rounded-sm animate-fadeIn">
                <span className="material-symbols-outlined text-4xl text-[#CC5500] mb-4 block font-bold">
                  mark_email_read
                </span>
                <h4 className="font-display text-2xl mb-2 font-semibold">Message Received</h4>
                <p className="text-sm leading-relaxed opacity-90 font-body">
                  Thank you for your interest. Our events coordinator will review your request and contact
                  you within 24 hours to discuss the details of your gathering.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-8 border border-[#FBF7F0] text-[#FBF7F0] px-6 py-2 text-sm uppercase tracking-widest hover:bg-[#FBF7F0] hover:text-[#4A2C2A] transition-colors cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
