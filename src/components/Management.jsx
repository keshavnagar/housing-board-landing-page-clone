import styles from "../assets/css/Management.module.css";
import {
  administrativeEstablishment,
  executiveRoles,
  establishmentStats,
  governanceComposition,
  historyMilestones,
  singleOfficerPosts,
} from "../data/managementData";

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className={styles.sectionHeading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className={styles.sectionDescription}>{description}</p>}
    </div>
  );
}

function Management() {
  return (
    <section className={styles.page} aria-labelledby="management-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Management</span>
        </nav>

        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Governance • Leadership • Office network</p>
            <h1 id="management-title">Management &amp; Administration</h1>
            <div className={styles.acts}>
              <span>Established framework</span>
              <strong>1950 <i aria-hidden="true">/</i> 1972</strong>
            </div>
          </div>
          <figure className={styles.heroImage}>
            <img
              src="/images/Modern Housing Development Showcase-3.png"
              alt="A modern housing development in Madhya Pradesh"
            />
            <figcaption>Housing and infrastructure development across Madhya Pradesh</figcaption>
          </figure>
        </header>

        <aside className={styles.historyBanner} aria-label="Board history">
          <div className={styles.historyIntro}>
            <img
              className={styles.historyGovLogo}
              src="/images/MP Gov Logo.png"
              alt="Government of Madhya Pradesh logo"
            />
            <h2>Built on a public housing mandate</h2>
          </div>
          <p>
            Madhya Pradesh Housing and Infrastructure Development Board was formed under the Madhya Pradesh Housing Board Act 1972, replacing the earlier Act of 1950.
          </p>
        </aside>

        <section className={styles.section} aria-labelledby="governance-title">
          <SectionHeading
            eyebrow="Accountable by design"
            title="Board Governance"
            description="The Board of Governors brings together government, legislative and non-official representation."
            id="governance-title"
          />
          <div className={styles.governanceDiagram}>
            <div className={styles.governanceChair}>
              <span className={styles.cardIcon} aria-hidden="true">01</span>
              <div>
                <p>Board of Governors</p>
                <h3>Chairman</h3>
                <span>Appointed by the Government</span>
              </div>
            </div>
            <div className={styles.governanceConnector} aria-hidden="true" />
            <div className={styles.governanceGrid}>
              {governanceComposition.map((member) => (
                <article className={styles.governanceCard} key={member.title}>
                  {member.count && <strong className={styles.memberCount}>{member.count}</strong>}
                  <h3>{member.title}</h3>
                  <p>{member.description}</p>
                </article>
              ))}
            </div>
            <p className={styles.diagramNote}>
              The number of departmental and agency representatives is not specified here.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="executive-title">
          <SectionHeading
            eyebrow="Executive leadership"
            title="Executive Board"
            id="executive-title"
          />
          <div className={styles.executiveGrid}>
            {executiveRoles.map(({ role, officialName }) => (
              <article className={styles.executiveCard} key={role}>
                <div className={styles.executiveInfo}>
                  <h3>{officialName}</h3>
                  <p>{role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="strength-title">
          <SectionHeading
            eyebrow="People & presence"
            title="Administrative Strength"
            description="The establishment and office counts provided for the Board."
            id="strength-title"
          />
          <div className={styles.statsGrid}>
            {establishmentStats.map((stat) => (
              <article className={styles.statCard} key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
          <div className={styles.officerPanel}>
            <div>
              <p className={styles.eyebrow}>Specialist leadership</p>
              <h3>Single officer posts</h3>
            </div>
            <ul className={styles.officerList}>
              {singleOfficerPosts.map((post) => <li key={post}>{post}</li>)}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="framework-title">
          <SectionHeading
            eyebrow="Organization at a glance"
            title="Administrative Framework"
            description="Office locations and administrative responsibilities across the Board."
            id="framework-title"
          />
          <div className={styles.frameworkGrid}>
            {administrativeEstablishment.map((item, index) => (
              <details className={styles.frameworkItem} key={item.title}>
                <summary>
                  <span className={styles.frameworkIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.frameworkTitle}>{item.title}</span>
                  <span className={styles.expandIcon} aria-hidden="true">+</span>
                </summary>
                <p>{item.detail}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.timelineSection} aria-labelledby="timeline-title">
          <SectionHeading
            eyebrow="A legislative timeline"
            title="Institutional History"
            description="Two Acts mark the evolution of the Board's statutory framework."
            id="timeline-title"
          />
          <div className={styles.timeline}>
            {historyMilestones.map((milestone) => (
              <article className={styles.timelineItem} key={milestone.year}>
                <span className={styles.timelineYear}>{milestone.year}</span>
                <div className={styles.timelineCard}>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default Management;
