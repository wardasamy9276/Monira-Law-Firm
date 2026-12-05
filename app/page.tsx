import Hero from "./(website)/home/Hero"
import AboutSection from "./(website)/home/AboutSection"
import ServicesSection from "./(website)/home/ServicesSection"
import  CasesSection from "./(website)/home//CasesSection"
import TestimonialsSection from "./(website)/home/TestimonialsSection"
import LegalJourney from "./(website)/home/LegalJourney"
import ProfileSpotlight from "./(website)/home/ProfileSpotlight"
import OfficeIntroBanner from "./(website)/home/OfficeIntroBanner"
import  SpotlightTypography  from "./(website)/about/SpotlightTypography"
export default function Home() {
  return (
<>
< Hero />
<AboutSection />
<ServicesSection />

<CasesSection  />
<TestimonialsSection />
<OfficeIntroBanner />
<LegalJourney />
<ProfileSpotlight />
 <SpotlightTypography />
</>
  );
}
