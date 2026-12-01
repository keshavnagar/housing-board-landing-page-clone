import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";
import styles from "../assets/css/Footer.module.css"
const quickLinks = [
  "Right to Information",
  "Contact Us",
  "Board Inclusion Decision",
  "Acts and Policies",
  "Board Form",
  "Board Order and Circular",
  "Application for Mobile Number Updation",
];

const pages = [
  "Terms of Use",
  "Acceptance of Terms",
  "Privacy Policy",
  "Disclaimer and Policies",
  "Hyperlinking Policy",
  "Policy Changes",
  "Careers",
];

function Footer({
  logoSrc,
  totalVisits = "—",
  todayVisits = "—",
}) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerMain}>
          <FooterBrand
            logoSrc={logoSrc}
            totalVisits={totalVisits}
            todayVisits={todayVisits}
          />

          <div className={styles.footerNavigation}>
            <FooterLinks
              title="Quick Links"
              links={quickLinks}
            />

            <FooterLinks
              title="Important Pages"
              links={pages}
            />
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
}

export default Footer;
