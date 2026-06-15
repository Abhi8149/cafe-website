"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function StoryPage() {

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="w-full pb-24">
      {/* Hero Section */}
      <section className="w-full h-[500px] md:h-[614px] relative overflow-hidden mb-16 md:mb-24">
        <div className="absolute inset-0 bg-[#221810]/40 z-10"></div>
        <img
          alt="monsoonal Indian coffee plantation canopy"
          className="w-full h-full object-cover object-center filter sepia-[0.3]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxhFCxcK1vh97k_RlIyEs11EdIyPO-u4pvlujzSvF2ULqqWHVbCDOoIi5FatoNs8WtNqSG6g5Vsjg5J-JF3V_EW05kO4FxbqO6A9EF2wB5vUSxa64IeZ1UbSBpn3JSWO3iR99F-t3KclMHRntWWMRVpBgpdmaRBHTF1G0bzGGZ3fFKXK7d1IfFaMJr5nbYgi_lFXcDjUnef4D5znjPt7uHueYh5noTf6AqOcyjTwOCF3YXNTVJTaNNU1Coe_zZn1yUPQbqOCr1lEI"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center pt-20">
          <h1 className="text-4xl md:text-6xl text-white font-display font-bold tracking-wide text-center px-4">
            Roots &amp; Rituals
          </h1>
        </div>
      </section>

      {/* Editorial Content */}
      <article className="max-w-[680px] mx-auto px-6 w-full">
        {/* Chapter III */}
        <div className="mb-16 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#C8742A] mb-6 font-semibold">
            Chapter III
          </h2>
          <p className="drop-cap text-lg leading-[1.8] text-[#2C1A18]/90 mb-8">
            It began not with a business plan, but with a memory. The distinct, earthy aroma of monsoon
            Malabar beans roasting over an open fire, mingling with the sweet, spicy notes of crushed
            green cardamom. This sensory tapestry is the inheritance of our founders, woven into the very
            fabric of Modern Heritage Cafe. We set out to create a sanctuary where the ancient art of
            Indian brewing meets the precision of contemporary coffee culture.
          </p>
          <p className="text-lg leading-[1.8] text-[#2C1A18]/90">
            For centuries, the ritual of sharing a beverage in India has been a profound act of community.
            &quot;Aao, baithte hain&quot; (Come, let&apos;s sit) is an invitation to pause the relentless march of time.
            We believe that a truly exceptional cup of filter coffee or cutting chai is not just extracted;
            it is curated, respecting the land it comes from and the hands that nurtured it.
          </p>
        </div>

        {/* Blockquote Quote */}
        <blockquote className="my-20 pl-8 md:pl-16 border-l-2 border-[#C8742A] opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
          <p className="text-2xl md:text-3xl text-[#4A2C2A] italic leading-snug font-medium">
            &ldquo;We do not merely serve coffee; we pour history into a cup, honoring the estates that have
            shaped our palate.&rdquo;
          </p>
        </blockquote>

        {/* Sourcing Terroir */}
        <div className="mb-20 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
          <h3 className="text-2xl font-bold mb-6 text-[#2C1A18] font-display">The Terroir</h3>
          <p className="text-lg leading-[1.8] text-[#2C1A18]/90">
            Our commitment to quality begins at the source. We partner directly with fourth-generation
            estates in the Nilgiri Hills and Chikmagalur. These high-altitude sanctuaries provide the
            perfect terroir—rich, loamy soil, ample shade, and distinct monsoonal shifts that impart a
            unique, complex profile to our beans. It is a slow, deliberate process, honoring the rhythm of
            nature rather than the demands of mass production.
          </p>
        </div>

        {/* Sourcing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 my-24">
          {/* Cardamom */}
          <div className="flex flex-col gap-3 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
            <div className="aspect-square overflow-hidden rounded-sm bg-[#EBE3D5] shadow-sm">
              <img
                alt="Green cardamom pods on textured linen cloth"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQb1f_AIxCxVHR4swI0sdLw3W00Cb1NztPPd4c9Xs_r0gJhPWPeJH1PG993WP-RR-cUfMdJiLnsNb9brJtecRViQkzAgbBuup8GNoc2hxgeUxkoBh-mMj7dbQhpd_zthc_0gW1GMqplvfyrK94ryLzEV4aSRUOVHbA3rx4DlwPXWQAvMWxud9wDhgnG-gHj9MzQiONIj6wZ37DdLfD8Wy9sGLSfPXR4NOwOxx6DzgmG0JfP3IxcYXqG81TE4CFkcKCtQpn9-FDDNE"
              />
            </div>
            <span className="text-sm font-semibold text-[#C8742A] tracking-wider uppercase">
              01. Green Cardamom
            </span>
          </div>

          {/* Estate Beans */}
          <div className="flex flex-col gap-3 mt-0 md:mt-12 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
            <div className="aspect-square overflow-hidden rounded-sm bg-[#EBE3D5] shadow-sm">
              <img
                alt="freshly roasted dark brown coffee beans"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4BceqMHfsUTL0yCeFwrPNUOmXTtFYCezGT2dLc0s-a9Qv0IeA4-ZbM-_O5dSpuQjSIXzaXWvwRmlF37wVUXilyd74ipMHmAM7e28I6IpK7XfrVQNdnWUNdfS-2I9w9Ia22pSiCXvAD90xyj8Ii25zyxSdmvdd5ySKxFtwSJmCFwbgtytBblKs1be_T6qd08XKkfO4Reeenk3k205luNz8nqqXcfEvdTm0Gpxzos0Q7I2QIBbVr505sDlnADjZ0U3nCni2RJhLyaU"
              />
            </div>
            <span className="text-sm font-semibold text-[#C8742A] tracking-wider uppercase">
              02. Estate Beans
            </span>
          </div>

          {/* Assam Leaves */}
          <div className="flex flex-col gap-3 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
            <div className="aspect-square overflow-hidden rounded-sm bg-[#EBE3D5] shadow-sm">
              <img
                alt="dried dark organic Assam tea leaves in ceramic bowl"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcop4pII8FFT5nQw7E1kKEwSznkWBw8cZKbmKszpsWIBXhDJxeyvlGh8ZVn2rvxNENwG1I97OJy7RJOQw1YJc_NNtrjiW7T7ZKs5APIRNJBK24MBgo2Slg0R5IYoR3asebSrJhciZwOM-rS0RLAD4hY-BNLpFXl0oNW6eylrDicLkex-C04a3CDdxgHNzlV29I-aAGgaloS95c3QUY50w5uH8SVVZzs7mW6VB1Om_hBGwjrLgt5rTzoyH6jlM1vnT7-w-1YTcwe1Y"
              />
            </div>
            <span className="text-sm font-semibold text-[#C8742A] tracking-wider uppercase">
              03. Assam Leaves
            </span>
          </div>

          {/* Jaggery */}
          <div className="flex flex-col gap-3 mt-0 md:mt-12 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
            <div className="aspect-square overflow-hidden rounded-sm bg-[#EBE3D5] shadow-sm">
              <img
                alt="blocks of raw crumbly golden jaggery sugar on paper"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA96OVFs5C4i5-7VUjKuQAZgZfyOuKTEkltyJM-PbXU56OM56Xp2xqXd-pVWyrGKxrbsOehCUWhv0uUwcvMx9eaMoMq6shqLa42iqX2_ZoQkunFYETSea2YHZkSUJW_hHRR0USKo1Hmh0_PCscaRT1OsS-JJrL3iReei62S-A1UhFYeQI1QzsA_FfA7tyXpFuR7ZzOQYazO15hA2NU8ZpjXdDQZK-fb2Fku4Xrt7jcW-3tl92lmufNXr2W0d9Kj6zT8HketISCfzKo"
              />
            </div>
            <span className="text-sm font-semibold text-[#C8742A] tracking-wider uppercase">
              04. Raw Jaggery
            </span>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-16 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
          <p className="text-lg leading-[1.8] text-[#2C1A18]/90">
            Beyond the beverage, our space is an homage to the architectural language of old Bombay cafes
            and southern courtyards. Every corner, from the reclaimed teakwood tables to the hand-painted
            signage, is designed to evoke a sense of belonging. We invite you to be part of our story, to
            sit, to sip, and to savor the heritage that flows through every cup.
          </p>
        </div>

        {/* Sourcing Bottom CTA */}
        <div className="flex justify-center mt-12 pt-12 border-t border-[#8E4D31]/20 opacity-0 translate-y-10 transition-all duration-1000 ease-out animate-on-scroll">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-[#C8742A] hover:text-[#2C1A18] font-semibold tracking-wider transition-colors uppercase text-sm group"
          >
            Experience the Menu
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </Link>
        </div>
      </article>
    </main>
  );
}
