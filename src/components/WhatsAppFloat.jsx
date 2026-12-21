import { MessageCircle } from "lucide-react";
import { companyData } from "../data/companyData";

export default function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${companyData.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${companyData.shortName}, I would like to inquire about bulk dal/pulses supply.`
  )}`;

  return (
    <div className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <span className="pointer-events-none hidden rounded-lg bg-forest-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:inline-block">
        Chat on WhatsApp
      </span>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
