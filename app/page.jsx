import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewLaunches from "@/components/NewLaunches";
import ForSale from "@/components/ForSale";
import Calculators from "@/components/Calculators";
import Guide from "@/components/Guide";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <NewLaunches />
      <ForSale />
      <Calculators />
      <Guide />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}