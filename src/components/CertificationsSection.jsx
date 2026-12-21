import { Award, ShieldCheck, FileCheck2, Building2, CheckCircle2 } from "lucide-react";
import { companyData } from "../data/companyData";

const iconMap = {
  Award,
  ShieldCheck,
  FileCheck2,
  Building2,
};

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-stone-200 bg-[#FAFBF9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-harvest-600">
            Compliance & Registrations
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
            Verified Food Safety & Statutory Credentials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Fully compliant with Indian food safety regulations and B2B tax frameworks for
            seamless institutional, wholesale, and interstate trade.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companyData.certifications.map((cert) => {
            const Icon = iconMap[cert.icon] || ShieldCheck;
            return (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest-50 text-forest-800">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Active
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-forest-900">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-stone-500">
                    {cert.authority}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-stone-100 pt-3">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-stone-400">
                    Registration / License No.
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-forest-900">
                    {cert.licenseNo}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
