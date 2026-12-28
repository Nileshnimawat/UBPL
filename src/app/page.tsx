import ImageCarousel from "../../components/Home/ImageCarousel";
import AirtelHighlight from "../../components/Home/AirtelHighlight";
import WhoWeAre from "../../components/Home/WhoWeAre";
import WhatWeDo from "../../components/Home/WhatWeDo";
import WhyChooseUs from "../../components/Home/WhyChooseUs";
import MilestoneTimeline from "../../components/Home/MilestoneTimeline";
import ClientsSection from "../../components/Home/ClientsSection";
import ContactsSection from "../../components/Home/ContactsSection";

export default function Home() {
  return (
    <>
      <ImageCarousel />
      <AirtelHighlight />
      <WhoWeAre />
      <WhyChooseUs />
      <WhatWeDo />
      <MilestoneTimeline />
      <ClientsSection />
      <ContactsSection />
    </>
  );
}
