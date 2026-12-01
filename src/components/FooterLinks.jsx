import styles from "../assets/css/Footer.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

function FooterLinks({ title, links }) {
  return (
    <div className={styles.footerLinkColumn}>
      <h4>{title}</h4>

      <span className={styles.headingAccent}></span>

      <ul>
        {links.map((link) => (
          <li key={link}>
            <a href="#">
              <FontAwesomeIcon
                icon={faChevronRight}
                className={styles.linkArrow}
              />
              <span>{link}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterLinks;
