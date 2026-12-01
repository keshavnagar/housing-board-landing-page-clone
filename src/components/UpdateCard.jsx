import styles from "../assets/css/LatestUpdates.module.css";
import UpdateItem from "./UpdateItem";

const iconSymbols = {
  "building-2": "⌂",
  landmark: "▥",
  "file-text": "▤",
};

function UpdateCard({
  title,
  subtitle,
  icon,
  accent,
  items,
}) {
  return (
    <article
      className={`${styles.updateCard} ${styles[accent]}`}
    >
      <div className={styles.cardHeader}>
        <div className={styles.cardIcon}>
          {iconSymbols[icon]}
        </div>

        <div className={styles.cardHeading}>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>

        <span className={styles.itemCount}>
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <div className={styles.cardContent}>
        {items.map((item, index) => (
          <UpdateItem
            key={`${title}-${index}`}
            item={item}
          />
        ))}
      </div>

      <div className={styles.cardFooter}>
        <button
          type="button"
          className={styles.viewMoreButton}
          disabled
        >
          View More
          <span aria-hidden="true"> →</span>
        </button>
      </div>
    </article>
  );
}

export default UpdateCard;
