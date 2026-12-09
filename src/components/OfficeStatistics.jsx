import styles from "../assets/css/OfficeStatistics.module.css";
import { officeStatistics } from "../data/regionalOfficeData";

function OfficeStatistics() {
  return (
    <section className={styles.section} aria-labelledby="office-statistics-title">
      <div className={styles.sectionHeading}>
        <p>OFFICE NETWORK</p>
        <h2 id="office-statistics-title" lang="hi">प्रशासनिक कार्यालय</h2>
      </div>
      <div className={styles.statisticsGrid}>
        {officeStatistics.map((statistic) => (
          <article className={styles.card} key={statistic.label}>
            <h3 lang="hi">{statistic.label}</h3>
            <p className={styles.value}>{statistic.value}</p>
            <p className={styles.detail}>({statistic.detail})</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default OfficeStatistics;
