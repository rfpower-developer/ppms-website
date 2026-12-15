import { Header } from "@/components/Header";
import { Journey } from "@/components/eye/Journey";
import { JourneyCopy } from "@/components/sections/JourneyCopy";
import { DoctorSection, SecuritySection, Footer } from "@/components/sections/Daylight";
import { Features } from "@/components/sections/Features";
import { DemoCta } from "@/components/sections/DemoCta";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <span id="top" />
        <Journey>
          <JourneyCopy />
        </Journey>
        <DoctorSection />
        <Features />
        <SecuritySection />
        <DemoCta />
      </main>
      <Footer />
      <Reveal />
      <JsonLd />
    </>
  );
}
