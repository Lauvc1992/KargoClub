import { Benefits } from "@/components/Benefits";
import { BoxAndFaq } from "@/components/BoxAndFaq";
import { ProductOffer } from "@/components/ProductOffer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MobileCta } from "@/components/MobileCta";
import { OrderProvider } from "@/components/OrderContext";

export default function Home() {
  return (
    <OrderProvider>
      <Header />
      <main>
        <Hero />
        <ProductOffer />
        <Benefits />
        <BoxAndFaq />
      </main>
      <Footer />
      <MobileCta />
    </OrderProvider>
  );
}
