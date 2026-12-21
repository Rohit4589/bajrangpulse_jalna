import { Wheat } from "lucide-react";
import { companyData } from "../data/companyData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-emerald-900/20 bg-forest-900 text-emerald-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-800 text-harvest-400">
                <Wheat className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-display text-base font-bold text-white">
                {companyData.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-emerald-100/75">
              {companyData.tagline}. Supplying Sortex-cleaned and unpolished pulses to
              wholesalers, institutional buyers, and food processors across India.
            </p>
            <div className="mt-4 space-y-1 font-mono text-[11px] text-emerald-200/80">
              <p>GSTIN: {companyData.legal.gstin}</p>
              <p>CIN: {companyData.legal.cin}</p>
              <p>FSSAI: {companyData.legal.fssai}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-harvest-400">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {companyData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-emerald-100/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant Location */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-harvest-400">
              MIDC Jalna Plant
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
              {companyData.address.full}
            </p>
            <p className="mt-2 text-sm text-emerald-100/80">
              Tel:{" "}
              <a
                href={`tel:${companyData.contact.phoneRaw}`}
                className="font-medium text-white hover:underline"
              >
                {companyData.contact.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-sm text-emerald-100/80">
              Email:{" "}
              <a
                href={`mailto:${companyData.contact.email}`}
                className="font-medium text-white hover:underline"
              >
                {companyData.contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-emerald-800/60 pt-6 text-xs text-emerald-200/70 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {companyData.name}. All rights reserved.
          </p>
          <p>Built for Bulk B2B Procurement • {companyData.locationShort}</p>
        </div>
      </div>
    </footer>
  );
}
