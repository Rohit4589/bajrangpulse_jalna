import { FileDown, FileText } from "lucide-react";
import { companyData } from "../data/companyData";

export default function BrochureBanner() {
  return (
    <section
      aria-label="Download Company Profile"
      className="bg-forest-800 py-12 text-white sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-emerald-700/60 bg-forest-900/70 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-harvest-500/15 text-harvest-400 sm:flex">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-harvest-400">
                Procurement & Tender Documentation
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                Need Our Complete Capability & Product Spec Sheet?
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-emerald-100/85">
                Download our official company profile PDF containing plant capacity, Sortex
                grading standards, FSSAI/ISO credentials, and MIDC Jalna factory details for
                internal approvals and vendor empanelment.
              </p>
            </div>
          </div>

          <a
            href={companyData.hero.brochureUrl}
            download={companyData.hero.brochureFilename}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-harvest-500 px-6 py-3.5 text-sm font-bold text-forest-900 shadow-sm transition-colors hover:bg-harvest-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-harvest-400"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Download Company Profile (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
