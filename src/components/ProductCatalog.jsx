import { useState } from "react";
import { MessageCircle, ArrowRight, PackageCheck } from "lucide-react";
import { companyData } from "../data/companyData";

export default function ProductCatalog({ onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? companyData.products
      : companyData.products.filter((p) => p.category === activeCategory);

  const getWhatsAppUrl = (productName) => {
    const text = encodeURIComponent(
      `Hello ${companyData.shortName}, I would like to request a bulk B2B quote for ${productName}.`
    );
    return `https://wa.me/${companyData.contact.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="products" className="bg-[#FAFBF9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-harvest-600">
              Bulk B2B Product Portfolio
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
              Sortex-Cleaned & Unpolished Pulses
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Processed at our {companyData.locationShort} plant with strict moisture control and
              uniform sieve grading. Available in standard 25 kg, 30 kg, and 50 kg PP woven bags.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter products by pulse type"
            className="flex flex-wrap gap-2"
          >
            {companyData.productCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "bg-forest-800 text-white shadow-sm"
                      : "border border-stone-200 bg-white text-stone-700 hover:border-forest-700/40 hover:text-forest-800"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                {/* Top Category & Grade Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-800">
                    <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {product.category}
                  </span>
                  <span className="rounded-md bg-harvest-50 px-2.5 py-1 text-xs font-semibold text-harvest-600">
                    {product.grade}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-4 font-display text-lg font-bold text-forest-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {product.description}
                </p>

                {/* Technical Specs Table */}
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-lg border border-stone-100 bg-stone-50/70 p-3.5 text-xs">
                  <div>
                    <dt className="font-medium text-stone-500">Purity</dt>
                    <dd className="mt-0.5 font-semibold text-stone-900">{product.purity}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Moisture</dt>
                    <dd className="mt-0.5 font-semibold text-stone-900">{product.moisture}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Packaging</dt>
                    <dd className="mt-0.5 font-semibold text-stone-900">{product.packaging}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Shelf Life</dt>
                    <dd className="mt-0.5 font-semibold text-stone-900">{product.shelfLife}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Min. Order (MOQ)</dt>
                    <dd className="mt-0.5 font-semibold text-forest-800">{product.moq}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Crop Origin</dt>
                    <dd className="mt-0.5 font-semibold text-stone-900">{product.origin}</dd>
                  </div>
                </dl>
              </div>

              {/* Card Action Buttons */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.name)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-forest-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
                >
                  Get Quote
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <a
                  href={getWhatsAppUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-emerald-700 hover:bg-forest-50 hover:text-forest-800"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  Inquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
