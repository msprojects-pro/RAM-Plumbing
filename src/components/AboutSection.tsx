import {
  Award,
  Building2,
  Clock,
  MapPin,
  ShieldCheck,
  ThumbsUp,
} from 'lucide-react';
import { BUSINESS_INFO, TRUST_POINTS } from '../data/business';
import { ResilientImage } from './ResilientImage';

const TRUST_ICONS = [
  ShieldCheck,
  Clock,
  Building2,
  ThumbsUp,
  MapPin,
  Award,
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-16 sm:py-24 border-b border-[#DCE6F0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Craft photography */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-lg overflow-hidden border border-[#DCE6F0] bg-[#F5F9FC] flex-1 min-h-[320px]">
              <ResilientImage
                src="/src/assets/images/plumber_precision_tools_1795887248598.jpg"
                alt="Precision brass manifold valves, copper pipework, and professional plumbing tools"
                className="w-full h-full object-cover"
                fallbackTitle="Precision Plumbing & Heating Workmanship"
              />
            </div>

            {/* Clean unboxed proof caption below photo */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[#3D5266]">
              <span className="font-semibold text-[#003366]">
                {BUSINESS_INFO.brandFull}
              </span>
              <span>{BUSINESS_INFO.ratingSummary}</span>
            </div>
          </div>

          {/* Right column: About copy + 6 trust points */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0077C8] tracking-wide mb-2">
                Why Choose Us
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F33] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Dependable Plumbing &amp; Heating Built on Straightforward Service
              </h2>
              <p className="text-base sm:text-lg text-[#3D5266] leading-relaxed mb-8">
                R.A.M Plumbing &amp; Heating Solutions provides reliable, tidy, and
                competitively priced plumbing and heating work for homes and businesses across
                Newtownabbey, Belfast, and surrounding areas. Whether you need an urgent
                middle-of-the-night leak repair, an oil-fired boiler upgrade, or a complete
                bathroom installation, every job is finished to lasting standards.
              </p>

              {/* 6 Key Trust Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mb-8">
                {TRUST_POINTS.map((point, index) => {
                  const Icon = TRUST_ICONS[index] || ShieldCheck;
                  return (
                    <div key={point.title} className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-md bg-[#F5F9FC] border border-[#DCE6F0] text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0A1F33] leading-snug mb-1">
                          {point.title}
                        </h3>
                        <p className="text-sm text-[#3D5266] leading-relaxed">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom proof bar */}
            <div className="pt-6 border-t border-[#DCE6F0] grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#003366] tabular-nums">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#3D5266]">
                  Recommend (6 reviews)
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0077C8] tabular-nums">
                  24/7
                </p>
                <p className="text-xs sm:text-sm text-[#3D5266]">
                  Always open emergencies
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0A1F33]">
                  Local
                </p>
                <p className="text-xs sm:text-sm text-[#3D5266]">
                  Newtownabbey &amp; Belfast
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
