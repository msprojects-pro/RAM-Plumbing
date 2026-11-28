import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#002244] text-white"
    >
      {/* Background architectural photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src="/src/assets/images/hero_modern_bathroom_heating_1795887245715.jpg"
          alt="Modern luxury bathroom renovation with walk-in shower and sleek heating towel rail"
          className="w-full h-full object-cover object-center"
          fallbackTitle="R.A.M Plumbing & Heating Solutions"
        />
        {/* Measured multi-stop dark navy scrim ensuring >= 4.5:1 contrast across the frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06182B]/95 via-[#003366]/85 to-[#003366]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#06182B]/80 via-transparent to-[#06182B]/30"
        />
      </div>

      {/* Main hero content */}
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-medium text-[#9CD3F8] tracking-wide mb-4">
            {BUSINESS_INFO.sector}
            <span aria-hidden="true" className="mx-2 text-[#F97316]">
              ·
            </span>
            {BUSINESS_INFO.location}
          </p>

          <h1
            className="font-display font-bold tracking-tight text-white leading-[1.08] mb-5"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
              textWrap: 'balance',
            }}
          >
            Quality Plumbing &amp; Heating Services You Can Trust
          </h1>

          <p className="text-lg sm:text-xl text-[#E3EFF8] font-normal leading-relaxed max-w-2xl mb-8">
            24/7 Emergency Call-outs
            <span aria-hidden="true" className="mx-2.5 text-[#F97316]">
              •
            </span>
            Belfast &amp; Surrounding Areas
          </p>

          {/* Direct phone readout */}
          <div className="mb-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-sm font-medium text-[#B8D7EE]">
              24/7 Emergency &amp; Enquiries:
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-display text-2xl sm:text-3xl font-bold text-[#F97316] hover:text-white transition-colors duration-150 tabular-nums tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#F97316] hover:bg-[#EA580C] text-[#0A1F33] font-display font-bold text-base transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Call Emergency</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-md border-2 border-[#0077C8] bg-[#00284D]/75 hover:bg-[#0077C8] text-white font-display font-semibold text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom hero architectural proof strip */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-white tabular-nums">
              24/7 Dispatch
            </p>
            <p className="text-sm text-[#B8D7EE]">Always open for emergency call-outs</p>
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-[#F97316] tabular-nums">
              100% Recommend
            </p>
            <p className="text-sm text-[#B8D7EE]">Based on 6 verified client reviews</p>
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-white">
              Oil Fired Boilers
            </p>
            <p className="text-sm text-[#B8D7EE]">Full installations, servicing &amp; repairs</p>
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-bold text-white">
              Newtownabbey &amp; Belfast
            </p>
            <p className="text-sm text-[#B8D7EE]">Domestic &amp; commercial coverage</p>
          </div>
        </div>
      </div>
    </section>
  );
}
