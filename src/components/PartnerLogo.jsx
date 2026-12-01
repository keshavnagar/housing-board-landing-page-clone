import styles from "../assets/css/GovernmentPartners.module.css"
function PartnerLogo({ name, image }) {
  return (
    <div className={styles["partner-logo-card"]}>
      <img src={image} alt={name} loading="lazy" />
    </div>
  );
}

export default PartnerLogo;
