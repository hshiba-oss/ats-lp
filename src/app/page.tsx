import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Numbers from "@/components/Numbers";
import Logos from "@/components/Logos";
import Problems from "@/components/Problems";
import Philosophy from "@/components/Philosophy";
import Features from "@/components/Features";
import Comparison from "@/components/Comparison";
import Testimonials from "@/components/Testimonials";
import Flow from "@/components/Flow";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import HubSpotForm from "@/components/HubSpotForm";
import Security from "@/components/Security";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Numbers />
        <Logos />
        <Problems />
        <Philosophy />
        <Features />
        <Comparison />
        <Testimonials />
        <Flow />
        <FAQ />
        <CTA />
        <HubSpotForm />
        <Security />
      </main>
      <Footer />
    </>
  );
}
