import {
  ArrowRight,
  FileDown,
  Calendar,
  ShieldCheck,
  Factory,
  Truck,
  MapPin,
} from "lucide-react";
import { companyData } from "../data/companyData";

const iconMap = {
  Calendar,
  ShieldCheck,
  Factory,
  Truck,
};

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-forest-900 text-white">
      {/* Main Hero Area */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-harvest-400/30 bg-forest-800/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-harvest-400">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {companyData.hero.badge}
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {companyData.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-100/90 sm:text-lg">
              {companyData.hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-harvest-500 px-6 py-3.5 text-sm font-bold text-forest-900 shadow-sm transition-colors hover:bg-harvest-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-harvest-400 focus-visible:ring-offset-2 focus-visible:ring-offset-forest-900"
              >
                Request Bulk Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={companyData.hero.brochureUrl}
                download={companyData.hero.brochureFilename}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-400/30 bg-forest-800/60 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-emerald-300/50 hover:bg-forest-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-900"
              >
                <FileDown className="h-4 w-4 text-harvest-400" aria-hidden="true" />
                Download Company Profile
              </a>
            </div>
          </div>

          {/* Right Industrial Visual */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-emerald-700/40 bg-forest-800 shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={companyData.hero.image}
                  alt={companyData.hero.imageAlt}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="flex items-center justify-between border-t border-emerald-700/40 bg-forest-900/90 px-4 py-3 text-xs text-emerald-100">
                <span className="font-medium">{companyData.name}</span>
                <span className="rounded bg-forest-800 px-2 py-0.5 font-semibold text-harvest-400">
                  {companyData.monthlyCapacity}/Mo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Horizontal Trust Strip */}
      <div className="border-t border-emerald-800/60 bg-white text-stone-900 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-stone-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {companyData.trustStrip.map((item) => {
              const Icon = iconMap[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      {item.label}
                    </p>
                    <p className="font-display text-lg font-bold text-forest-900">
                      {item.value}
                    </p>
                    <p className="text-xs text-stone-600">{item.subtext}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
