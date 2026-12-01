import styles from "../assets/css/LatestUpdates.module.css";;

function UpdateItem({ item }) {
  const isDocument = item.type === "document";

  return (
    <div className={styles.updateItem}>
      <div className={styles.itemTop}>
        <span className={styles.itemType}>
          {isDocument ? "DOCUMENT" : item.type.toUpperCase()}
        </span>

        {isDocument && (
          <span className={styles.pdfBadge}>
            PDF
          </span>
        )}
      </div>

      <h4>{item.title}</h4>

      {!isDocument && (
        <div className={styles.itemDates}>
          <span>
            <span className={styles.dateLabel}>Start:</span>{" "}
            {item.date}
          </span>

          <span>
            <span className={styles.dateLabel}>End:</span>{" "}
            {item.deadline}
          </span>
        </div>
      )}

      <div className={styles.itemAction}>
        <span>
          {isDocument ? "Document available" : "Scheme details"}
        </span>
        <span aria-hidden="true">↗</span>
      </div>
    </div>
  );
}

export default UpdateItem;
