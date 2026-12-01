
import React, { useState } from "react";
import styles from "../assets/css/AboutSection.module.css";

const leadershipSlides = [
  {
    id: 1,
    name: "Name to be added",
    designation: "Chairperson, MPHIDB",
    image: "/images/leadership1.jpg",
  },
  {
    id: 2,
    name: "Dr. Mohan Yadav",
    designation: "Honorable Chief Minister of Madhya Pradesh",
    image: "/images/leadership2.jpg",
  },
  {
    id: 3,
    name: "Shri Kailash Vijayvargiya",
    designation: "Minister of Urban Development and Housing",
    image: "/images/leadership3.jpg",
  },
];

const objectives = [
  "Providing quality and affordable housing opportunities for all sections of society.",
  "Promoting sustainable construction and modern infrastructure development.",
  "Ensuring transparent, citizen-centric and efficient public services.",
];

const AboutSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % leadershipSlides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + leadershipSlides.length) % leadershipSlides.length
    );
  };

  const currentSlide = leadershipSlides[activeSlide];

  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.aboutContainer}>

        {/* Section Heading */}
        <div className={styles.aboutHeading}>
          <span className={styles.aboutEyebrow}>
            Welcome to MPHIDB
          </span>

          <h2>
            Building Homes, <span>Developing Madhya Pradesh</span>
          </h2>

          <p>
            Committed to planned development, quality housing
            and a better future for every citizen.
          </p>
        </div>

        {/* Main Content */}
        <div className={styles.aboutContent}>

          {/* About the Board */}
          <div className={styles.aboutText}>
            <div className={styles.aboutTitle}>
              <span className={styles.aboutTitleIcon}>⌂</span>
              <h3>About the Board</h3>
            </div>

            <p className={styles.aboutDescription}>
              The Madhya Pradesh Housing and Infrastructure
              Development Board is committed to creating
              planned residential spaces and developing
              essential infrastructure across the state.
            </p>

            <p className={styles.aboutDescription}>
              Through housing initiatives, infrastructure
              projects and public-oriented development,
              the Board works towards improving living
              standards and creating sustainable communities.
            </p>

            <div className={styles.objectivesHeading}>
              Our Key Commitments
            </div>

            <ul className={styles.objectivesList}>
              {objectives.map((objective, index) => (
                <li key={index}>
                  <span className={styles.objectiveCheck}>✓</span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>

            <a href="/about" className={styles.aboutReadMore}>
              Explore About Us <span>→</span>
            </a>
          </div>

          {/* Leadership Carousel */}
          <div className={styles.leadershipArea}>

            <div className={styles.leadershipHeader}>
              <div>
                <span className={styles.leadershipLabel}>
                  OUR LEADERSHIP
                </span>
                <h3>Guiding the Vision</h3>
              </div>

              <span className={styles.slideCounter}>
                0{activeSlide + 1} / 0{leadershipSlides.length}
              </span>
            </div>

            <div className={styles.leadershipCard}>
              <div className={styles.leaderImageWrapper}>

                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={`Portrait of ${currentSlide.name}`}
                  className={styles.leaderImage}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextElementSibling.style.display = "flex";
                  }}
                />

                <div className={styles.leaderImageFallback}>
                  <span>Official Portrait</span>
                  <small>Add leadership image</small>
                </div>

                <button
                  className={`${styles.carouselArrow} ${styles.carouselPrev}`}
                  onClick={prevSlide}
                  type="button"
                  aria-label="Previous leader"
                >
                  &#10094;
                </button>

                <button
                  className={`${styles.carouselArrow} ${styles.carouselNext}`}
                  onClick={nextSlide}
                  type="button"
                  aria-label="Next leader"
                >
                  &#10095;
                </button>
              </div>

              <div className={styles.leaderInfo} aria-live="polite">
                <span className={styles.leaderRoleLabel}>
                  OFFICIAL PROFILE
                </span>

                <h4>{currentSlide.name}</h4>
                <p>{currentSlide.designation}</p>
              </div>
            </div>

            <div className={styles.carouselIndicators}>
              {leadershipSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`${styles.carouselDot} ${
                    activeSlide === index ? styles.active : ""
                  }`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
