import AboutIntro from "../about/about"
import DualInfiniteMarquee from "../about/DualInfiniteMarquee"
import  CredentialsIndex from "../about/CredentialsIndex"
import NtersectionObserver from "../about/ntersectionObserver"
import SpotlightTypography from "../about/SpotlightTypography"
function page() {
  return (
    <div>
      <AboutIntro />
      <DualInfiniteMarquee />
      < CredentialsIndex />
      <NtersectionObserver />
      <SpotlightTypography />
    </div>
  )
}

export default page
