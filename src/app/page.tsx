import { HeroSection } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PlacesToVisit } from "@/components/places/places-to-visit";
import { ThemesSection } from "@/components/home/theme";
import { SpeakersSection } from "@/components/home/speaker";
import { ProgrammeSection } from "@/components/home/programme";
import { ImportantDatesSection } from "@/components/home/important-dates";
import { VenueContactSection } from "@/components/home/venue-contact";
import { ContactSection } from "@/components/home/contact";
import "./postponement-notice.css";

const Home = () => (
  <div className="flex min-h-screen flex-col bg-canvas">
    <SiteHeader />
    <main className="flex-1">
      <HeroSection />
      <section
        aria-labelledby="postponement-notice-title"
        className="postponement-notice"
      >
        <div className="postponement-card">
          <div className="postponement-header">
            <span className="postponement-badge">Symposium postponement</span>
            <h2
              id="postponement-notice-title"
              className="postponement-heading"
            >
              With sincere regret
            </h2>
          </div>
          <div className="postponement-message">
            <p>
              Dear Participants,
            </p>
            <p>
              Due to certain unavoidable technical circumstances, the symposium
              has been postponed to{" "}
              <strong className="postponement-date">
                23–24 January 2027
              </strong>.
            </p>
            <p>
              We regret any inconvenience this may cause and sincerely appreciate
              your understanding and cooperation.
            </p>
          </div>
        </div>
      </section>
      <AboutSection />
      <ThemesSection />
      <SpeakersSection />
      <ProgrammeSection />
      <ImportantDatesSection />
      <VenueContactSection />
      <PlacesToVisit />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
);

export default Home;
