import styles from "../assets/css/RegionalOffice.module.css";
import LeadershipProfiles from "./LeadershipProfiles";
import OfficeStatistics from "./OfficeStatistics";
import RegionalDistrictMap from "./RegionalDistrictMap";
import RegionalOfficeLegend from "./RegionalOfficeLegend";

function RegionalOffice() {
  return (
    <section className={styles.page} aria-labelledby="regional-office-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Office Map</span>
        </nav>

        <header className={styles.pageHeading}>
          <p className={styles.eyebrow}>Madhya Pradesh Housing and Infrastructure Development Board</p>
          <h1 id="regional-office-title" lang="hi">मध्य प्रदेश में मंडल की मौजूदगी</h1>
          <p className={styles.subtitle}>
            Regional Presence of Madhya Pradesh Housing and Infrastructure Development Board.
          </p>
        </header>

        <section className={styles.mapSection} aria-labelledby="district-map-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionLabel}>DISTRICT-WISE PRESENCE</p>
              <h2 id="district-map-title">Madhya Pradesh District Map</h2>
            </div>
          </div>
          <div className={styles.mapLayout}>
            <div className={styles.mapColumn}>
              <RegionalDistrictMap />
              <p className={styles.mapNote}>
                District colors follow the supplied reference graphic; administrative jurisdiction
                should be confirmed against the Board&apos;s current official orders.
              </p>
            </div>
            <RegionalOfficeLegend />
          </div>
        </section>

        <OfficeStatistics />
        <LeadershipProfiles />
      </div>
    </section>
  );
}

export default RegionalOffice;
