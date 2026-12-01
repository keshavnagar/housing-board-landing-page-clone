import styles from "../assets/css/LatestUpdates.module.css";

function SectionHeading() {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.headingEyebrow}>
        <span className={styles.eyebrowDot}></span>
        WHAT'S NEW
      </span>

      <h2>
        Latest Updates
        <span className={styles.headingHighlight}>.</span>
      </h2>

      <p>
        Stay informed about housing schemes, opportunities,
        notices and important announcements from MPHIDB.
      </p>
    </div>
  );
}

export default SectionHeading;
