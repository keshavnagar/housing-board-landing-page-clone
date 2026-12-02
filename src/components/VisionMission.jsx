import styles from "../assets/css/VisionMission.module.css";

function VisionMission() {
  return (
    <section className={styles.page} aria-labelledby="vision-mission-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Vision &amp; Mission</span>
        </nav>

        <h1 className={styles.pageTitle} id="vision-mission-title">
          Vision &amp; Mission
        </h1>

        <div className={styles.contentGrid}>
          <div className={styles.messageList}>
            <section className={`${styles.messageCard} ${styles.visionCard}`} aria-labelledby="vision-title">
              <h2 id="vision-title">Vision</h2>
              <p>
                To create sustainable, inclusive, and modern habitats that
                enhance the quality of life for every citizen of MP. Our vision
                is to offer well-planned, environment-friendly housing equipped
                with advanced amenities, ensuring safety, comfort, and long-term
                value. We strive to become a leading housing and infrastructure
                development organization committed to innovation, transparency,
                and community well-being.
              </p>
            </section>

            <section className={`${styles.messageCard} ${styles.missionCard}`} aria-labelledby="mission-title">
              <h2 id="mission-title">Mission</h2>
              <p>
                Our mission is to deliver accessible, affordable, and
                high-quality housing solutions for all sections of society —
                especially the economically weaker, low-income, and middle-income
                groups. We aim to promote balanced urban development through the
                creation of residential colonies, commercial complexes, public
                buildings, and essential infrastructure.
              </p>
            </section>
          </div>

          <figure className={styles.imagePanel}>
            <img
              src="/images/vision-mission-image.png"
              alt="Housing and infrastructure development in Madhya Pradesh"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default VisionMission;
