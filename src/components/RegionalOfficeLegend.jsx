import styles from "../assets/css/RegionalOfficeLegend.module.css";
import { regionalOffices } from "../data/regionalOfficeData";

function RegionalOfficeLegend() {
  return (
    <aside className={styles.legend} aria-labelledby="regional-office-legend-title">
      <header className={styles.heading}>
        <h2 id="regional-office-legend-title" lang="hi">वृत्त कार्यालय</h2>
        <p>07 + 01 (इलेक्ट्रिकल्स)</p>
      </header>
      <ol className={styles.officeList}>
        {regionalOffices.map((office, index) => (
          <li className={styles.officeRow} key={office.id}>
            <span className={styles.color} style={{ backgroundColor: office.color }} aria-hidden="true" />
            <span className={styles.officeNumber}>{index + 1}.</span>
            <span lang="hi">{office.name}</span>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export default RegionalOfficeLegend;
