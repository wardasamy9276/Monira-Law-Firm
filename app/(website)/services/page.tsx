import ServicesHero from "./ServicesHero"
import ServiceRows from "./ServiceRows"
import ServiceFinder from "./ServiceFinder"
import StickyStackingCards from "./StickyStackingCards"
import SpotlightTypography  from "../about/SpotlightTypography"

function page() {
  return (
    <div>
      <ServicesHero />
      <ServiceRows />
      <ServiceFinder />
      <StickyStackingCards />
            <SpotlightTypography />
      
    </div>
  )
}

export default page
