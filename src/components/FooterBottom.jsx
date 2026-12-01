import styles from "../assets/css/Footer.module.css"

function FooterBottom() {
  return (
    <div className={styles.footerBottom}>
      <p>
        © {new Date().getFullYear()} Madhya Pradesh Housing
        and Infrastructure Development Board.
        All Rights Reserved.
      </p>

      <p>
        Designed and Developed by{" "}
        <strong>MPSeDC (COE)</strong>
      </p>
    </div>
  );
}

export default FooterBottom;
