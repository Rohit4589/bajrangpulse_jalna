import { useState, useEffect } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { companyData } from "../data/companyData";

export default function InfrastructureGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const items = companyData.infrastructure;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, items.length]);

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section id="infrastructure" className="border-t border-stone-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-harvest-600">
            Plant & Machinery
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
            Infrastructure & Quality Control Facility
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Take a closer look at our automated milling line, optical Sortex units, hygienic
            palletized godowns, and dedicated dispatch bay at {companyData.locationShort}.
          </p>
        </div>

        {/* Structured Photo Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-[#FAFBF9] text-left transition-all hover:border-forest-700/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-stone-200 ${
                  index === 0 ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-900 shadow-xs">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-forest-900 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-display text-base font-bold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Prev / Next Navigation */}
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)
              }
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex((prev) => (prev + 1) % items.length)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full bg-stone-900">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-stone-200 bg-white px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-harvest-600">
                  {selectedItem.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-forest-900">
                  {selectedItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-stone-600">{selectedItem.caption}</p>
              </div>
              <span className="shrink-0 text-xs font-medium text-stone-500">
                {selectedIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
