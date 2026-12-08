import styles from "../assets/css/Achievements.module.css";

const landAchievements = [
  {
    category: "Economically Weaker Section (EWS)",
    value: "75,750",
    image: "/images/land_ews.webp",
  },
  {
    category: "Lower Income Group (LIG)",
    value: "38,999",
    image: "/images/land_lig.jpg",
  },
  {
    category: "Middle Income Group (MIG)",
    value: "32,048",
    image: "/images/land_mig.jpg",
  },
  {
    category: "Higher Income Group (HIG)",
    value: "19,131",
    image: "/images/land_hig.webp",
  },
];

const housingAchievements = [
  {
    category: "Economically Weaker Section (EWS)",
    value: "74,532",
    image: "/images/housing_ews.webp",
  },
  {
    category: "Lower Income Group (LIG)",
    value: "57,417",
    image: "/images/housing_lig.webp",
  },
  {
    category: "Middle Income Group (MIG)",
    value: "40,282",
    image: "/images/housing_mig.webp",
  },
  {
    category: "Higher Income Group (HIG)",
    value: "16,428",
    image: "/images/housing_hig.webp",
  },
];

const yearlyProgress = [
  { year: "2025–2026", housing: "855", land: "713" },
  { year: "2023–2024", housing: "981", land: "830" },
  { year: "2022–2023", housing: "428", land: "674" },
  { year: "2021–2022", housing: "589", land: "564" },
];

function AchievementCard({ achievement, type }) {
  return (
    <article className={styles.achievementCard}>
      <div className={styles.imageFrame}>
        <img
          src={achievement.image}
          alt={`${achievement.category} ${type === "plots" ? "plots developed" : "houses constructed"}`}
          loading="lazy"
        />
      </div>
      <div className={styles.cardContent}>
        <p className={styles.cardValue}>{achievement.value}</p>
        <h3>{achievement.category}</h3>
      </div>
    </article>
  );
}

function AchievementSection({ id, title, description, items, total, type }) {
  return (
    <section className={styles.achievementSection} aria-labelledby={id}>
      <header className={styles.sectionHeading}>
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
      </header>

      <div className={styles.achievementGrid}>
        {items.map((achievement) => (
          <AchievementCard
            key={achievement.category}
            achievement={achievement}
            type={type}
          />
        ))}
      </div>

      <p className={styles.total}>
        <span>Total</span>
        <strong>{total}</strong>
      </p>
    </section>
  );
}

function Achievements() {
  return (
    <section className={styles.page} aria-labelledby="achievements-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Achievements</span>
        </nav>

        <header className={styles.pageIntroduction}>
          <h1 id="achievements-title">Our Achievements</h1>
        </header>

        <AchievementSection
          id="land-achievements-title"
          title="Land Development Achievements"
          description="1,65,928 plots have also been developed by the Board."
          items={landAchievements}
          total="1,65,928"
          type="plots"
        />

        <AchievementSection
          id="housing-achievements-title"
          title="Housing Construction Achievements"
          description="Since its formation till March 31, 2026, the Board has constructed 1,88,659 houses for various categories."
          items={housingAchievements}
          total="1,88,659"
          type="houses"
        />

        <section className={styles.progressSection} aria-labelledby="progress-title">
          <header className={styles.sectionHeading}>
            <h2 id="progress-title">Year-wise Development Progress</h2>
            <p>Progress reported for the following financial years.</p>
          </header>

          <ol className={styles.timeline}>
            {yearlyProgress.map((progress) => (
              <li className={styles.milestone} key={progress.year}>
                <article className={styles.milestoneCard}>
                  <h3>{progress.year}</h3>
                  <dl className={styles.metrics}>
                    <div className={styles.housingMetric}>
                      <dt>Housing Construction</dt>
                      <dd>{progress.housing}</dd>
                    </div>
                    <div className={styles.landMetric}>
                      <dt>Land Development</dt>
                      <dd>{progress.land}</dd>
                    </div>
                  </dl>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}

export default Achievements;
