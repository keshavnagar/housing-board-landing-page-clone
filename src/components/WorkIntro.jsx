import styles from "../assets/css/WorkIntro.module.css";

const WorkIntro = () => {
  return (
    <div className={styles.workIntro}>
      <span className={styles.sectionTag}>
        How We Work
      </span>

      <h2 className={styles.sectionTitle}>
        What We Do
      </h2>

      <div className={styles.titleAccent}></div>

      <p className={styles.sectionDescription}>
        MPHIDB plays an important role in the development of
        housing, commercial spaces and public infrastructure
        across Madhya Pradesh. The Board also undertakes
        construction projects for various government departments,
        supporting planned development through its technical
        expertise and implementation capabilities.
      </p>
    </div>
  );
};

export default WorkIntro;
