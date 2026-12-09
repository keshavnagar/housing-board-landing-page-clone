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
import Leadership from "./components/Leadership";
import Profile from "./components/Profile";
import Activities from "./components/Activities";
import Management from "./components/Management";
import Achievements from "./components/Achievements";
import RegionalOffice from "./components/RegionalOffice";

function App() {
  const currentPath = window.location.pathname;
  const isActivitiesPage = currentPath === "/about/activities";
  const isProfilePage = currentPath === "/about/profile";
  const isVisionMissionPage = currentPath === "/about/vision-mission";
  const isLeadershipPage = currentPath === "/leadership";
  const isManagementPage = currentPath === "/about/management";
  const isAchievementsPage = currentPath === "/about/achievements";
  const isRegionalOfficePage = currentPath === "/about/office-map";

  return (
    <>
      <Header />
      <main>
        {isActivitiesPage ? (
          <Activities />
        ) : isProfilePage ? (
          <Profile />
        ) : isLeadershipPage ? (
          <Leadership />
        ) : isVisionMissionPage ? (
          <VisionMission />
        ) : isManagementPage ? (
          <Management />
        ) : isAchievementsPage ? (
          <Achievements />
        ) : isRegionalOfficePage ? (
          <RegionalOffice />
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