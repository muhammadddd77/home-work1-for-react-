import Header from "@/components/Header";
import ServicesHero from "../../services/ServicesHero";
import ServicesPackages from "@/services/ServicesPackages ";
import ServicesBooking from "@/services/ServicesBooking";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#080808]">
      <Header />
      <ServicesHero />
      <ServicesPackages/>
      <ServicesBooking/>
      <Footer/>
    </main>
  );
}