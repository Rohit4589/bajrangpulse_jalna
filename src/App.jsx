import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductCatalog from "./components/ProductCatalog";
import InfrastructureGallery from "./components/InfrastructureGallery";
import BrochureBanner from "./components/BrochureBanner";
import CertificationsSection from "./components/CertificationsSection";
import ContactInquiry from "./components/ContactInquiry";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Footer from "./components/Footer";

export function App() {
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleSelectProduct = (productName) => {
    setSelectedProduct(productName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#1A241E]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductCatalog onSelectProduct={handleSelectProduct} />
        <InfrastructureGallery />
        <BrochureBanner />
        <CertificationsSection />
        <ContactInquiry
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
