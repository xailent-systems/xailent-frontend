import { PageLayout } from "../layout/PageLayout";
import { Hero } from "../sections/Hero";
import { Philosophy } from "../sections/Philosophy";
import { Capabilities } from "../sections/Capabilities";
import { OperatingModel } from "../sections/OperatingModel";
import { Contact } from "../sections/Contact";

export default function App() {
  return (
    <PageLayout>
      <Hero />
      <Philosophy />
      <Capabilities />
      <OperatingModel />
      <Contact />
    </PageLayout>
  );
}