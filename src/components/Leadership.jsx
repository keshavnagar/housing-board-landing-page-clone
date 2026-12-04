import styles from "../assets/css/Leadership.module.css";

const featuredLeader = {
  name: "Dr. Mohan Yadav",
  designation: "Hon'ble Chief Minister of Madhya Pradesh",
  image: "/images/leadership2.jpg",
};

const leadershipProfiles = [
  {
    designation: "Urban Development and Housing Minister",
    name: "Shri Kailash Vijayvargiya",
    image: "/images/leadership3.jpg",
    imageAlt: "Portrait of Shri Kailash Vijayvargiya",
  },
  {
    designation: "Chairman, MP Housing and Infrastructure Development Board",
    name: "Shri Om Jain",
    image: "/images/leadership1.jpg",
    imageAlt: "Official leadership portrait; profile details to be confirmed",
  },
  {
    designation: "Commissioner, MP Housing and Infrastructure Development Board",
    name: "Shri Gautam Singh (IAS)",
    image: "/images/CommImage.jpeg",
    imageAlt: "",
  },
];

function ProfilePortrait({ image, imageAlt, name }) {
  if (!image) {
    return (
      <div className={styles.portraitPlaceholder} role="img" aria-label={`${name} portrait not available`}>
        <span>Official portrait</span>
        <small>To be provided</small>
      </div>
    );
  }

  return <img className={styles.portrait} src={image} alt={imageAlt} loading="lazy" />;
}

function LeadershipProfile({ profile }) {
  return (
    <article className={styles.profileCard}>
      <div className={styles.profilePortrait}>
        <ProfilePortrait
          image={profile.image}
          imageAlt={profile.imageAlt}
          name={profile.designation}
        />
      </div>
      <div className={styles.profileInfo}>
        <h3>{profile.name}</h3>
        <p>{profile.designation}</p>
      </div>
    </article>
  );
}

function Leadership() {
  return (
    <section className={styles.page} aria-labelledby="leadership-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Leadership</span>
        </nav>

        <header className={styles.pageIntroduction}>
          <div>
            <p className={styles.hindiTitle} lang="hi">नेतृत्व</p>
            <h1 className={styles.pageTitle} id="leadership-title">Leadership</h1>
          </div>
          <p className={styles.introductionText}>
            Leadership guides the Board&apos;s housing and infrastructure
            development initiatives, with a commitment to institutional
            responsibility, transparency and public service.
          </p>
        </header>

        <section className={styles.overview} aria-labelledby="leadership-overview-title">
          <div className={styles.overviewPortrait}>
            <ProfilePortrait
              image={featuredLeader.image}
              imageAlt={`Portrait of ${featuredLeader.name}`}
              name={featuredLeader.designation}
            />
          </div>
          <div className={styles.overviewContent}>
            <p className={styles.sectionEyebrow}>Institutional leadership</p>
            <h2 id="leadership-overview-title">{featuredLeader.name}</h2>
            <p className={styles.featuredDesignation}>{featuredLeader.designation}</p>
            <p className={styles.overviewDescription}>
              The Board works to support planned housing and infrastructure
              development across Madhya Pradesh, guided by public priorities
              and accountable governance.
            </p>
          </div>
        </section>

        <section className={styles.profilesSection} aria-labelledby="profiles-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Leadership profiles</p>
              <h2 id="profiles-title">Leadership &amp; Administration</h2>
            </div>
          </div>

          <div className={styles.profileGrid}>
            {leadershipProfiles.map((profile) => (
              <LeadershipProfile key={profile.designation} profile={profile} />
            ))}
          </div>
        </section>

        <aside className={styles.closingMessage} aria-label="Institutional commitment">
          <h2>Leadership in public service</h2>
          <p>
            Responsible leadership strengthens transparent administration and
            helps the Board serve communities through housing and infrastructure
            development.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Leadership;
