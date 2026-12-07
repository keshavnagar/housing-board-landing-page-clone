import styles from "../assets/css/Profile.module.css";

const achievements = [
  "One of the few housing boards in the country that does not receive government funding.",
  "Projects are financed through market acceptance and internal cross-subsidies.",
  "A strong track record in a competitive market alongside private builders.",
  "A commitment to excellent architecture, quality buildings and construction.",
  "Renowned architects including Charles Correa, Anant Raje, B.V. Doshi and Kanvinde have contributed to the state's development.",
  "Modern architecture has enriched the urban landscape and drawn public interest.",
  "The Board continues to shape a modern urban environment through innovative housing solutions.",
];

function Profile() {
  return (
    <section className={styles.page} aria-labelledby="profile-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/about">About</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Profile</span>
        </nav>

        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.titleLine}>
              <img src="/images/MP Gov Logo.png" alt="" className={styles.boardEmblem} />
              <h1 id="profile-title">
                Madhya Pradesh:
                <span>The Heart of India</span>
              </h1>
            </div>
            <p>
              Madhya Pradesh, from a geographical standpoint, is not only the
              heart of India but also one of its largest states. Bhopal, Indore,
              Gwalior and Jabalpur are major cities, rapidly developing and
              progressing towards modernization, with growing demand for
              housing and urban infrastructure.
            </p>
            <p>
              Rich in natural resources and cultural heritage, the state is a
              significant hub for tourism and investment. With improving
              connectivity and expanding urban services, Madhya Pradesh
              continues to emerge as a promising destination for sustainable
              development and economic growth.
            </p>
          </div>

          <figure className={styles.heroImage}>
            <img
              src="/images/Profile Page Image.png"
              alt="A collage of Madhya Pradesh's historic temples, architecture and wildlife"
            />
            <figcaption>Heritage, nature and progress — Madhya Pradesh</figcaption>
          </figure>
        </header>

        <section className={styles.developmentCard} aria-labelledby="development-title">
          <div className={styles.cardHeading}>
            <span className={styles.headingMark} aria-hidden="true" />
            <h2 id="development-title">Social and Commercial Development</h2>
          </div>
          <p>
            The Madhya Pradesh government is dedicated to developing and
            constructing housing, colonies and commercial complexes for all
            sections of society. The Board aims to provide transparent and
            ethical solutions, with fair pricing and customer-focused homes,
            plots and commercial spaces. The intellectual capabilities of its
            employees are the real strength of the organization.
          </p>
        </section>

        <section className={styles.urbanSection} aria-labelledby="urban-title">
          <div className={styles.sectionTitle}>
            <span>Building thriving communities</span>
            <h2 id="urban-title">Housing Activities in the Urban Formal Sector</h2>
          </div>
          <p className={styles.urbanDescription}>
            In the urban formal sector, 50% of all housing activities are
            carried out by private individuals rather than the government or
            private builders. This presents a unique opportunity for
            intervention. The Madhya Pradesh Housing Board is the largest
            builder and creator of real assets in the state. It contributes
            around 6,000 buildings and 10,000 plots annually. Since its
            establishment 43 years ago, the Board has allocated over 20 billion
            rupees for housing and construction, including support for
            economically weaker sections and people without financial
            advantages. In recent years, the Board&apos;s turnover has increased
            significantly, with expected turnover for the current year of over
            550 crore rupees.
          </p>

          <div className={styles.impactStats} aria-label="Housing Board impact">
            <div className={styles.stat}>
              <strong>6,000</strong>
              <span>buildings annually</span>
            </div>
            <div className={styles.stat}>
              <strong>10,000</strong>
              <span>plots annually</span>
            </div>
            <div className={styles.stat}>
              <strong>43 years</strong>
              <span>of building communities</span>
            </div>
            <div className={styles.stat}>
              <strong>₹550 Cr+</strong>
              <span>expected annual turnover</span>
            </div>
          </div>
        </section>

        <section className={styles.achievements} aria-labelledby="achievements-title">
          <div className={styles.achievementsHeading}>
            <span className={styles.achievementsIcon} aria-hidden="true">✦</span>
            <div>
              <span className={styles.sectionEyebrow}>A legacy of purposeful growth</span>
              <h2 id="achievements-title">Achievements of the Organization</h2>
            </div>
          </div>
          <ul>
            {achievements.map((achievement) => (
              <li key={achievement}>
                <span aria-hidden="true">✓</span>
                <p>{achievement}</p>
              </li>
            ))}
          </ul>
        </section>

        <aside className={styles.closingNote}>
          <span className={styles.closingRule} aria-hidden="true" />
          <p>
            Madhya Pradesh recognizes the importance of urban development,
            quality housing and thoughtful construction. The Housing Board
            plays a vital role in the state&apos;s progress — creating innovative
            solutions and helping shape a modern urban environment.
          </p>
          <span className={styles.closingSeal} aria-hidden="true">MP</span>
        </aside>
      </div>
    </section>
  );
}

export default Profile;
