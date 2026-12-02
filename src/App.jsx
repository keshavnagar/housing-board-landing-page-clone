import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import NotificationBar from "./components/NotificationBar";
import AboutSection from "./components/About";
import ProjectShowcase from "./components/ProjectShowcase"
import LatestUpdates from "./components/LatestUpdates";
import GovernmentPartners from "./components/GovernmentPartners";
import Footer from "./components/Footer";
import EnquiryWidget from "./components/EnquiryWidget";
import VisionMission from "./components/VisionMission";

function App() {
  const isVisionMissionPage =
    window.location.pathname === "/about/vision-mission";

  return (
    <>
      <Header />
      <main>
        {isVisionMissionPage ? (
          <VisionMission />
        ) : (
          <>
            <HeroCarousel />
            <NotificationBar />
            <AboutSection />
            <ProjectShowcase />
            <LatestUpdates />
            <GovernmentPartners />
          </>
        )}
        <Footer logoSrc="/images/mpHousingBoard.png" totalVisits="1090" todayVisits="9" />
        <EnquiryWidget />
      </main>
    </>
  );
}

export default App;