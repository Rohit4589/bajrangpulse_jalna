import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Send,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { companyData } from "../data/companyData";

const INITIAL_FORM = {
  name: "",
  companyName: "",
  phone: "",
  quantity: "",
  deliveryCity: "",
  notes: "",
};

export default function ContactInquiry({ selectedProduct, onProductChange }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your full name.";
    if (!formData.companyName.trim())
      newErrors.companyName = "Please enter your company or firm name.";
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter a valid phone or WhatsApp number.";
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Enter at least 10 digits for phone / WhatsApp.";
    }
    if (!selectedProduct) newErrors.productName = "Please select a product.";
    if (!formData.quantity.trim())
      newErrors.quantity = "Specify required quantity (e.g., 10 Tons or 200 Bags).";
    if (!formData.deliveryCity.trim())
      newErrors.deliveryCity = "Please enter the delivery city.";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "productName") {
      onProductChange(value);
      if (errors.productName) {
        setErrors((prev) => ({ ...prev, productName: undefined }));
      }
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const buildWhatsAppInquiryUrl = () => {
    const lines = [
      `*Bulk B2B Inquiry - ${companyData.shortName}*`,
      `Name: ${formData.name || "N/A"}`,
      `Company: ${formData.companyName || "N/A"}`,
      `Phone: ${formData.phone || "N/A"}`,
      `Product: ${selectedProduct || "General Inquiry"}`,
      `Quantity: ${formData.quantity || "N/A"}`,
      `Delivery City: ${formData.deliveryCity || "N/A"}`,
      formData.notes ? `Notes: ${formData.notes}` : null,
    ].filter(Boolean);

    return `https://wa.me/${companyData.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-harvest-600">
            Direct Factory Dispatch & Sales
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
            Request a Bulk B2B Quote
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Submit your requirement for daily mandi rate quotes, sample dispatch, or
            contract milling from our {companyData.locationShort} plant.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Address, Hours, Contact & Map */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-stone-200 bg-[#FAFBF9] p-6">
              <h3 className="font-display text-lg font-bold text-forest-900">
                Factory & Registered Office
              </h3>

              <ul className="mt-5 space-y-4 text-sm text-stone-700">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-forest-900">Plant Address</p>
                    <p className="mt-0.5 text-stone-600">{companyData.address.full}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-forest-900">Sales & Dispatch Desk</p>
                    <a
                      href={`tel:${companyData.contact.phoneRaw}`}
                      className="mt-0.5 inline-block font-medium text-forest-800 hover:underline"
                    >
                      {companyData.contact.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-forest-900">Official Email</p>
                    <a
                      href={`mailto:${companyData.contact.email}`}
                      className="mt-0.5 inline-block font-medium text-forest-800 hover:underline"
                    >
                      {companyData.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-forest-900">Operating Hours</p>
                    <p className="mt-0.5 text-stone-600">
                      {companyData.contact.officeHours}
                    </p>
                    <p className="text-xs text-stone-500">
                      {companyData.contact.dispatchHours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embedded Google Map centered on Old MIDC Jalna */}
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-xs">
              <iframe
                title="Old MIDC Jalna Factory Location Map"
                src={companyData.contact.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Bulk Quote Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-stone-200 bg-[#FAFBF9] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-forest-800">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-forest-900">
                    Bulk Quote Inquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
                    Thank you, <span className="font-semibold">{formData.name}</span>. Our
                    sales desk at {companyData.locationShort} has logged your requirement for{" "}
                    <span className="font-semibold">{selectedProduct}</span> (
                    {formData.quantity}) and will respond shortly.
                  </p>

                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Same Details on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(INITIAL_FORM);
                        onProductChange("");
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Your Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Rajesh Agarwal"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-forest-800 focus:ring-forest-800/20"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Company Name */}
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Company / Firm Name *
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g., Mahalaxmi Agro Traders"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 ${
                          errors.companyName
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-forest-800 focus:ring-forest-800/20"
                        }`}
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-forest-800 focus:ring-forest-800/20"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Product Name */}
                    <div>
                      <label
                        htmlFor="productName"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Product Name *
                      </label>
                      <select
                        id="productName"
                        name="productName"
                        value={selectedProduct}
                        onChange={handleChange}
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 ${
                          errors.productName
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-forest-800 focus:ring-forest-800/20"
                        }`}
                      >
                        <option value="">Select a pulse product...</option>
                        {companyData.products.map((product) => (
                          <option key={product.id} value={product.name}>
                            {product.name}
                          </option>
                        ))}
                        <option value="Mixed / Custom Contract Milling">
                          Mixed / Custom Contract Milling
                        </option>
                      </select>
                      {errors.productName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.productName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Quantity */}
                    <div>
                      <label
                        htmlFor="quantity"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Quantity (Tons / Bags) *
                      </label>
                      <input
                        id="quantity"
                        name="quantity"
                        type="text"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="e.g., 15 Metric Tons or 300 Bags"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 ${
                          errors.quantity
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-forest-800 focus:ring-forest-800/20"
                        }`}
                      />
                      {errors.quantity && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.quantity}
                        </p>
                      )}
                    </div>

                    {/* Delivery City */}
                    <div>
                      <label
                        htmlFor="deliveryCity"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Delivery City *
                      </label>
                      <input
                        id="deliveryCity"
                        name="deliveryCity"
                        type="text"
                        value={formData.deliveryCity}
                        onChange={handleChange}
                        placeholder="e.g., Pune, Mumbai, Hyderabad"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 ${
                          errors.deliveryCity
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-forest-800 focus:ring-forest-800/20"
                        }`}
                      />
                      {errors.deliveryCity && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.deliveryCity}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                    >
                      Packaging / Quality Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Specify bag weight (25 kg / 50 kg), private label branding, or transport preference..."
                      className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-800/20"
                    />
                  </div>

                  {/* Form Actions */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-forest-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-forest-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Bulk Inquiry
                    </button>

                    <a
                      href={buildWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-white px-5 py-3 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-50"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
