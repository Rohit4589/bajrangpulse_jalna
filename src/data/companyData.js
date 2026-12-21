/**
 * Centralized B2B Industrial Showcase Configuration
 * -------------------------------------------------
 * Edit this file to customize the website for any Dal Mill & Agro Processing
 * or Jalna MIDC industrial client. All components read from this single source.
 */

export const companyData = {
  // Basic Company Identity
  name: "Bajrang Pulses & Agro Products Pvt. Ltd.",
  shortName: "Bajrang Pulses",
  tagline: "Automated Sortex & Unpolished Dal Millers",
  industry: "Dal Mill & Agro Processing",
  establishedYear: 2007,
  monthlyCapacity: "1,500+ MT",
  locationShort: "Old MIDC, Jalna",
  address: {
    plot: "Plot No. C-1 & C-2, Old MIDC",
    city: "Jalna",
    state: "Maharashtra",
    pincode: "431203",
    country: "India",
    full: "Plot No. C-1 & C-2, Old MIDC, Jalna, Maharashtra 431203, India",
  },

  // Contact & Communication
  contact: {
    phoneDisplay: "+91 98230 12345",
    phoneRaw: "+919823012345",
    whatsappNumber: "919823012345", // Country code + number without '+' or spaces
    email: "sales@bajrangpulses.com",
    officeHours: "Mon – Sat: 9:00 AM – 7:00 PM IST",
    dispatchHours: "24/7 Bulk Dispatch & Weighbridge Operations",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Old+MIDC+Jalna+Maharashtra+431203&output=embed",
  },

  // Legal & Compliance Identifiers (Footer & Certifications)
  legal: {
    gstin: "27AABCB1234F1Z5",
    cin: "U15311MH2007PTC170492",
    fssai: "11521048000219",
    udyam: "UDYAM-MH-18-0004821",
    iso: "ISO 9001:2015 (Cert. No. QMS-2024-8841)",
  },

  // Navigation Links
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Infrastructure", href: "#infrastructure" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],

  // Hero Section
  hero: {
    badge: "Old MIDC, Jalna • Direct Factory Supply",
    headline: "Precision-Milled Pulses & Sortex Dal for Bulk B2B Procurement",
    subheadline:
      "Manufacturing Export-Grade Tur, Moong, Urad, and Chana Dal at Plot No. C-1 & C-2, Old MIDC, Jalna. Engineered for consistent grain size, low moisture, and reliable pan-India dispatch.",
    image: "/images/hero-facility.jpg",
    imageAlt: "Bajrang Pulses automated dal mill facility at Old MIDC Jalna",
    brochureUrl: "/Bajrang-Pulses-Company-Profile.pdf",
    brochureFilename: "Bajrang-Pulses-Company-Profile.pdf",
  },

  // 4-Column Trust Strip
  trustStrip: [
    {
      id: "established",
      label: "Established",
      value: "Est. 2007",
      subtext: "19+ Years Milling Heritage",
      icon: "Calendar",
    },
    {
      id: "certification",
      label: "Quality Assurance",
      value: "FSSAI & ISO 9001",
      subtext: "Certified Food Safety",
      icon: "ShieldCheck",
    },
    {
      id: "capacity",
      label: "Production Capacity",
      value: "1,500+ MT/Month",
      subtext: "Automated Buhler & Sortex Line",
      icon: "Factory",
    },
    {
      id: "reach",
      label: "Supply Network",
      value: "Pan-India Supply",
      subtext: "Direct Mill-to-Godown Dispatch",
      icon: "Truck",
    },
  ],

  // Product Categories for Filtering
  productCategories: ["All", "Tur Dal", "Moong Dal", "Urad Dal", "Chana Dal"],

  // Product Catalog with Technical Specifications
  products: [
    {
      id: "tur-unpolished",
      name: "Tur Dal (Pigeon Pea) – Unpolished",
      category: "Tur Dal",
      grade: "Unpolished / Natural",
      moisture: "Max 10.5%",
      purity: "99.5% Sortex Cleaned",
      packaging: "25 kg / 50 kg PP Woven Bags",
      shelfLife: "9 Months (Dry Storage)",
      moq: "5 Metric Tons",
      origin: "Marathwada & Vidarbha Belt",
      description:
        "Naturally milled without oil or water polish, preserving authentic aroma, protein content, and fast cooking properties for institutional & retail packers.",
    },
    {
      id: "tur-sortex-gold",
      name: "Tur Dal (Fatka / Bold) – Sortex Gold",
      category: "Tur Dal",
      grade: "Sortex Cleaned / Silky",
      moisture: "Max 10.0%",
      purity: "99.8% Optical Sortex",
      packaging: "25 kg / 50 kg BOPP & PP Bags",
      shelfLife: "12 Months",
      moq: "5 Metric Tons",
      origin: "Jalna Selected Crop",
      description:
        "Uniform bold-grain split pigeon peas processed through multi-stage optical color sorters for zero foreign matter and consistent golden-yellow appearance.",
    },
    {
      id: "moong-split-yellow",
      name: "Moong Dal (Yellow Split) – Sortex",
      category: "Moong Dal",
      grade: "Sortex Cleaned",
      moisture: "Max 10.0%",
      purity: "99.8% Machine Cleaned",
      packaging: "25 kg / 50 kg PP Bags",
      shelfLife: "9 Months",
      moq: "3 Metric Tons",
      origin: "Maharashtra & Rajasthan",
      description:
        "Husked and split green gram with uniform bright yellow granules, ideal for wholesale distributors, FMCG private labels, and catering supply chains.",
    },
    {
      id: "moong-chilka",
      name: "Moong Chilka (Split Green) – Natural",
      category: "Moong Dal",
      grade: "Unpolished",
      moisture: "Max 10.5%",
      purity: "99.5% Sortex Cleaned",
      packaging: "30 kg / 50 kg PP Bags",
      shelfLife: "9 Months",
      moq: "3 Metric Tons",
      origin: "Jalna & Beed Region",
      description:
        "High-fiber split green moong retaining its natural outer skin, graded for uniform size and free from stones, dust, or immature grains.",
    },
    {
      id: "urad-gota-polished",
      name: "Urad Dal (Split White / Gota) – Polished",
      category: "Urad Dal",
      grade: "Polished / Export Grade",
      moisture: "Max 10.0%",
      purity: "99.8% Optical Sortex",
      packaging: "25 kg / 50 kg PP Bags",
      shelfLife: "12 Months",
      moq: "5 Metric Tons",
      origin: "Madhya Pradesh & Maharashtra",
      description:
        "Bright ivory-white dehusked black gram engineered for high batter fermentation volume—preferred by South Indian food processors and bulk wholesalers.",
    },
    {
      id: "urad-chilka",
      name: "Urad Dal (Black Split) – Sortex",
      category: "Urad Dal",
      grade: "Sortex Cleaned",
      moisture: "Max 10.5%",
      purity: "99.6% Machine Cleaned",
      packaging: "30 kg / 50 kg PP Bags",
      shelfLife: "10 Months",
      moq: "5 Metric Tons",
      origin: "Central India Crop",
      description:
        "Clean, evenly split black gram with intact skin, zero broken percentage tolerance under 1.5%, and strict moisture verification before dispatch.",
    },
    {
      id: "chana-dal-bold",
      name: "Chana Dal (Bengal Gram) – Bold Grade",
      category: "Chana Dal",
      grade: "Sortex Cleaned",
      moisture: "Max 10.0%",
      purity: "99.8% Optical Sortex",
      packaging: "25 kg / 50 kg PP Bags",
      shelfLife: "12 Months",
      moq: "5 Metric Tons",
      origin: "Marathwada & MP",
      description:
        "Thick, uniform split chickpea kernels with sweet nutty flavor—widely supplied to namkeen manufacturers, besan mills, and APMC mandi wholesalers.",
    },
    {
      id: "chana-dal-unpolished",
      name: "Chana Dal – Unpolished Milling Grade",
      category: "Chana Dal",
      grade: "Unpolished",
      moisture: "Max 10.5%",
      purity: "99.5% Cleaned",
      packaging: "50 kg PP Bags",
      shelfLife: "10 Months",
      moq: "10 Metric Tons",
      origin: "Maharashtra",
      description:
        "Zero-additive natural chana dal tailored for besan grinding units and institutional tenders requiring raw, unadulterated pulse specifications.",
    },
  ],

  // Infrastructure & Machinery Gallery
  infrastructure: [
    {
      id: "sortex-unit",
      title: "Optical Sortex Color-Sorting Line",
      caption:
        "High-speed CCD camera sorters removing discolored grains, stones, and foreign particles to achieve 99.8% purity.",
      tag: "Machinery",
      image: "/images/infra-sortex.jpg",
    },
    {
      id: "milling-floor",
      title: "Automated Milling & De-husking Floor",
      caption:
        "Closed-loop pneumatic milling lines delivering 50+ MT daily output with minimal grain breakage.",
      tag: "Production",
      image: "/images/hero-facility.jpg",
    },
    {
      id: "warehouse-storage",
      title: "Palletized Hygienic Warehouse",
      caption:
        "25,000 sq. ft. pest-controlled godown with raised wooden pallets for 25 kg & 50 kg PP bag inventory.",
      tag: "Storage",
      image: "/images/infra-warehouse.jpg",
    },
    {
      id: "quality-lab",
      title: "In-House Quality & Moisture Lab",
      caption:
        "Every lot undergoes digital moisture testing, sieve grading, and visual inspection prior to bagging.",
      tag: "Quality Control",
      image: "/images/infra-lab.jpg",
    },
    {
      id: "dispatch-bay",
      title: "Dedicated Loading & Weighbridge Bay",
      caption:
        "On-site electronic weighbridge and covered loading docks enabling rapid pan-India truck turnaround.",
      tag: "Logistics",
      image: "/images/infra-dispatch.jpg",
    },
  ],

  // Certifications & Compliance
  certifications: [
    {
      id: "fssai",
      name: "FSSAI Central License",
      authority: "Food Safety and Standards Authority of India",
      licenseNo: "11521048000219",
      description:
        "Compliant with Indian food safety, hygiene, and packaging standards for pulse milling and bulk distribution.",
      icon: "Award",
    },
    {
      id: "iso",
      name: "ISO 9001:2015 Certified",
      authority: "Quality Management System",
      licenseNo: "QMS-2024-8841",
      description:
        "Standardized batch traceability, grain grading protocols, and continuous process quality audits.",
      icon: "ShieldCheck",
    },
    {
      id: "gst",
      name: "GST Verified Entity",
      authority: "Goods & Services Tax Network",
      licenseNo: "27AABCB1234F1Z5",
      description:
        "Registered B2B manufacturer issuing compliant tax invoices and e-Way bills for seamless interstate trade.",
      icon: "FileCheck2",
    },
    {
      id: "udyam",
      name: "Udyam / MSME Registered",
      authority: "Ministry of Micro, Small & Medium Enterprises",
      licenseNo: "UDYAM-MH-18-0004821",
      description:
        "Recognized agro-processing manufacturing enterprise eligible for institutional and government procurement tenders.",
      icon: "Building2",
    },
  ],
};
