import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Numbers from "@/components/Numbers";
import Logos from "@/components/Logos";
import Benefits from "@/components/Benefits";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import FeatureList from "@/components/FeatureList";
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
        <Benefits />
        <Story />
        <Testimonials />
        <FeatureList />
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
