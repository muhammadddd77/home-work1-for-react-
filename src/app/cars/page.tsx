import Header from "@/components/Header";
import CarsHero from "@/cars/CarsHero";
import CarsGallery from "@/cars/CarsGallery";
import Footer from "@/components/Footer";

export default function CarsPage() {
  return (
    <>
      <Header />
      <CarsHero />
      <CarsGallery />
      <Footer />
    </>
  );
}