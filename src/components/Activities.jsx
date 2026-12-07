import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faHandshake,
  faHelmetSafety,
  faHouse,
  faHouseMedical,
  faLandmark,
  faLeaf,
  faPeopleGroup,
  faRoad,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import styles from "../assets/css/Activities.module.css";

const activities = [
  {
    text: "Housing for all sections of society, including construction of colonies and commercial complexes.",
    icon: faHouse,
  },
  {
    text: 'Housing for weaker and lower income groups under the "Atal Aashray Yojana".',
    icon: faPeopleGroup,
  },
  {
    text: "Infrastructure development across urban and rural areas.",
    icon: faRoad,
  },
  { text: "Joint development projects.", icon: faHandshake },
  {
    text: "Resettlement and rehabilitation of earthquake-affected individuals.",
    icon: faShieldHalved,
  },
  {
    text: "Project execution on BOT basis (e.g., Seoni Bypass).",
    icon: faHelmetSafety,
  },
  {
    text: "Promotion of environment-friendly construction materials and advanced technology centers.",
    icon: faLeaf,
  },
  {
    text: "Construction works under deposit activities for Central and State Government departments and agencies.",
    icon: faLandmark,
  },
  {
    text: "Construction of office buildings, community halls, and public utility structures.",
    icon: faBuilding,
  },
  {
    text: "Construction of hospital, hostel, and institutional buildings.",
    icon: faHouseMedical,
  },
];

function Activities() {
  return (
    <section className={styles.page} aria-labelledby="activities-title">
      <div className={styles.container}>
        <header className={styles.pageHeading}>
          <div className={styles.brandMark} aria-hidden="true">
            <FontAwesomeIcon icon={faHouse} />
            <span />
          </div>
          <div className={styles.titleCopy}>
            <h1 id="activities-title">
              Our <span>Activities</span>
            </h1>
            <p>Building Better Tomorrow for Madhya Pradesh</p>
          </div>
        </header>

        <div className={styles.contentGrid}>
          <section className={styles.activityPanel} aria-label="Our activities">
            <ul className={styles.activityList}>
              {activities.map(({ text, icon }) => (
                <li key={text}>
                  <span className={styles.activityIcon} aria-hidden="true">
                    <FontAwesomeIcon icon={icon} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </section>

          <aside className={styles.projectGallery} aria-label="Madhya Pradesh Housing Board projects">
            <div className={styles.galleryBackdrop} aria-hidden="true">
              <img className={styles.cityscape} src="/images/act1.png" alt="" />
              <img className={styles.stateMap} src="/images/act2.png" alt="" />
              <img className={styles.temple} src="/images/act3.png" alt="" />
            </div>
            <div className={styles.photoCollage}>
              <figure className={`${styles.projectPhoto} ${styles.housingPhoto}`}>
                <img
                  src="/images/act6.png"
                  alt="Housing Board residential apartments and landscaped community grounds"
                />
              </figure>
              <figure className={`${styles.projectPhoto} ${styles.roadPhoto}`}>
                <img src="/images/act4.png" alt="A highway through Madhya Pradesh countryside" />
              </figure>
              <figure className={`${styles.projectPhoto} ${styles.buildingPhoto}`}>
                <img
                  src="/images/act5.png"
                  alt="Modern institutional building with landscaped grounds"
                />
              </figure>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Activities;
