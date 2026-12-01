
import { useRef } from "react";
import styles from "../assets/css/GovernmentPartners.module.css";
import PartnerLogo from "./PartnerLogo";

const partners = [
  {
    name: "Digital India",
    image: "/images/DigitalIndia.jpg",
  },
  {
    name: "Invest Madhya Pradesh",
    image: "/images/investInMP.jpg",
  },
  {
    name: "Ministry of Housing and Urban Affairs",
    image: "/images/MinistryOfHousing.png",
  },
  {
    name: "G20 India",
    image: "/images/g20.png",
  },
  {
    name: "Make in India",
    image: "/images/MakeInIndia.png",
  },
   {
    name: "Make in India",
    image: "/images/RARA.png",
  },
];

function GovernmentPartners() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    const amount = sliderRef.current.clientWidth * 0.7;

    sliderRef.current.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.partnersSection}>
      <div className={styles.partnersContainer}>

        <button
          className={`${styles.navButton} ${styles.prevButton}`}
          onClick={() => scroll(-1)}
          aria-label="Previous partners"
          type="button"
        >
          &#8249;
        </button>

        <div
          className={styles.partnersTrack}
          ref={sliderRef}
          aria-label="Government and institutional partners"
        >
          {partners.map((partner) => (
            <PartnerLogo
              key={partner.name}
              name={partner.name}
              image={partner.image}
            />
          ))}
        </div>

        <button
          className={`${styles.navButton} ${styles.nextButton}`}
          onClick={() => scroll(1)}
          aria-label="Next partners"
          type="button"
        >
          &#8250;
        </button>

      </div>
    </section>
  );
}

export default GovernmentPartners;
