import styles from "../assets/css/LeadershipProfiles.module.css";
import { leadershipProfiles } from "../data/regionalOfficeData";

function LeadershipProfiles() {
  return (
    <section className={styles.section} aria-labelledby="regional-leadership-title">
      <div className={styles.sectionHeading}>
        <p>LEADERSHIP</p>
        <h2 id="regional-leadership-title" lang="hi">नेतृत्व</h2>
      </div>
      <div className={styles.profileGrid}>
        {leadershipProfiles.map((profile) => (
          <article className={styles.profile} key={profile.name}>
            <div className={styles.portrait}>
              <img src={profile.image} alt={profile.imageAlt} loading="lazy" />
            </div>
            <div className={styles.profileDetails}>
              <h3>{profile.name}</h3>
              <p lang="hi">{profile.designation}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LeadershipProfiles;
