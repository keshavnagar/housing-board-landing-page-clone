
import { useState, useEffect } from "react";
import styles from "../assets/css/HeroCarousel.module.css";

const slides = [
    {
        heading: "Best Place To Find Apartments",
        description:
            "Strategically located commercial properties supporting business growth with clear approvals, reliable infrastructure, and long-term value.",
        image:
            "images/Apartment.png",
        category: "DISCOVER YOUR NEXT HOME",
    },
    {
        heading: "Best Place To Find Commercial",
        description:
            "Affordable government-approved housing schemes with transparent policies, secure processes, and citizen-friendly services designed for every family.",
        image:
            "images/commercial-building.png",
        category: "BUILT FOR BUSINESS GROWTH",
    },
    {
        heading: "Best Place To Find Residential Areas",
        description:
            "Affordable government-approved housing schemes with transparent policies, secure processes, and citizen-friendly services designed for every family.",
        image:
            "images/ResidentialArea.png",
        category: "A BETTER PLACE TO LIVE",
    },
];

const HeroCarousel = () => {

    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) =>
            (prev + 1) % slides.length
        );
    };

    const prevSlide = () => {
        setCurrentSlide((prev) =>
            (prev - 1 + slides.length) % slides.length
        );
    };

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className={styles.heroSection}>

            {slides.map((slide, index) => (

                <div
                    key={index}
                    className={`${styles.heroSlide} ${
                        currentSlide === index
                            ? styles.activeSlide
                            : ""
                    }`}
                    style={{
                        backgroundImage: `url(${slide.image})`,
                    }}
                    aria-hidden={currentSlide !== index}
                >

                    <div className={styles.overlay}></div>

                    <div className={styles.heroContent}>

                        <div className={styles.heroText}>

                            <span className={styles.heroCategory}>
                                <span className={styles.categoryLine}></span>
                                {slide.category}
                            </span>

                            <h1 key={`heading-${currentSlide}`}>
                                {slide.heading}
                            </h1>

                            <p key={`description-${currentSlide}`}>
                                {slide.description}
                            </p>

                            <div className={styles.heroActions}>

                                <a href="/properties" className={styles.primaryBtn}>
                                    Explore Properties
                                    <span>↗</span>
                                </a>

                                <a href="/about" className={styles.secondaryBtn}>
                                    Know More
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            ))}

            {/* Carousel Controls */}

            <div className={styles.carouselControls}>

                <div className={styles.slideCounter}>
                    <span>
                        0{currentSlide + 1}
                    </span>
                    <div className={styles.counterLine}></div>
                    <span className={styles.totalSlides}>
                        0{slides.length}
                    </span>
                </div>

                <div className={styles.slideDots}>
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={
                                currentSlide === index
                                    ? styles.activeDot
                                    : styles.dot
                            }
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={
                                currentSlide === index ? "true" : undefined
                            }
                        />
                    ))}
                </div>

                <div className={styles.arrowControls}>

                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous slide"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            focusable="false"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next slide"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            focusable="false"
                        >
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>

                </div>

            </div>

        </section>
    );
};

export default HeroCarousel;
