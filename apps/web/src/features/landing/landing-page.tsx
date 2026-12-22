import { EarlyAccess } from "./early-access";
import { Faq } from "./faq";
import { Features } from "./features";
import { Footer } from "./footer";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { MotionProvider } from "./motion-provider";
import { Nav } from "./nav";
import { Platforms } from "./platforms";
import { Problem } from "./problem";
import { ResearchStudio } from "./research-studio";
import { Review } from "./review";

export function LandingPage() {
  return (
    <MotionProvider>
      <div id="top">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <Problem />
          <ResearchStudio />
          <HowItWorks />
          <Features />
          <Review />
          <Platforms />
          <Faq />
          <EarlyAccess />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
