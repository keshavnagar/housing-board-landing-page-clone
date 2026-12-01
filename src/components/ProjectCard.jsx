import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "../assets/css/ProjectCard.module.css";

const ProjectCard = ({ project }) => {
  const statusClass = {
    Complete: styles.complete,
    Upcoming: styles.upcoming,
    "In Process": styles.inProcess,
  };

  return (
    <article className={styles.projectCard}>

      <div className={styles.imageWrapper}>
        <img
          src={project.image}
          alt={project.name}
          className={styles.projectImage}
          loading="lazy"
        />

        <span
          className={`${styles.statusBadge} ${
            statusClass[project.status] || ""
          }`}
        >
          {project.status}
        </span>
      </div>

      <div className={styles.projectInfo}>
        <h3 className={styles.projectName}>
          {project.name}
        </h3>

        <div className={styles.projectLocation}>
          <FontAwesomeIcon
            icon={faLocationDot}
            className={styles.locationIcon}
          />

          <span>{project.district}, Madhya Pradesh</span>
        </div>
      </div>

    </article>
  );
};

export default ProjectCard;
