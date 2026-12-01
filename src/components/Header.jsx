import styles from "../assets/css/Header.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { faCalendarCheck, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

function Header() {
    const [darkMode, setDarkMode] = useState(false);

    return (
        <header className={styles.header}>

            {/* Layer 1: Government Identity */}
            <div className={styles.topLayer}>
                <div className={styles.topBar}>
                    <div className={styles.govIdentity}>
                        <img
                            src="/images/madhya-pradesh-seeklogo.png"
                            alt="Madhya Pradesh Government Logo"
                            className={styles.logo}
                        />

                        <div>
                            <h2>मध्य प्रदेश शासन | GOVERNMENT OF MADHYA PRADESH</h2>
                        </div>
                    </div>

                    {/* Date and Time */}
                    <div className={styles.dateTime}>
                        Wednesday, 18 November 2026 12:13:34 PM
                    </div>

                    {/* Skip to Main Content */}
                    <div className={styles.skipControls}>

                        <a href="#main-content">  &gt;&gt;  Skip to Main Content</a>
                    </div>

                    <button className={styles.language}>
                        हिन्दी / English
                    </button>

                    <div className={styles.accessibility}>
                        <button>A+</button>
                        <button>A</button>
                        <button>A-</button>
                    </div>
                </div>
            </div>

            {/* Layer 2: Department Identity */}
            <div className={styles.middleLayer}>
                <div className={styles.departmentBar}>

                    <div className={styles.departmentIdentity}>

                        <img
                            src="/images/mpHousingBoard.png"
                            alt="Department Logo"
                            className={styles.departmentLogo}
                        />

                        <div className={styles.departmentText}>
                            <p>Madhya Pradesh</p>
                            <h3>Housing and Infrastructure Development Board</h3>
                        </div>

                    </div>
                    {/* Right Side: Hindi Tagline */}
                    <div className={styles.departmentRight}>
                        <div className={styles.departmentTagline}>
                            <p>हम मकान नहीं, "घर" बनाते हैं</p>
                        </div>
                        <div className={styles.nationalEmblem}>
                            <img
                                src="\images\Ashoka Stambh.png"
                                alt="National Emblem of India"
                            />
                        </div>
                    </div>
                </div>
            </div>


            {/* Layer 3: Navigation */}
            <div className={styles.bottomLayer}>
                <nav className={styles.navBar}>
                    <div className={styles.navLinks}>
                        <a href="/" className={styles.homeLink}>
                            <FontAwesomeIcon icon={faHouse} />
                            <span>Home</span>
                        </a>
                        <a href="/about"><span>About</span>   <FontAwesomeIcon
                            icon={faChevronDown}
                            className={styles.dropdownArrow}
                        /></a>
                        <a href="/alloteeCorner"> <span>Allotee Corner</span> <FontAwesomeIcon
                            icon={faChevronDown}
                            className={styles.dropdownArrow}
                        /> </a>
                        <a href="/EmployeeCorner"> <span>Employee Corner</span> <FontAwesomeIcon
                            icon={faChevronDown}
                            className={styles.dropdownArrow}
                        /></a>
                        <a href="/citizenCorner"> <span>Citizen Corner</span> <FontAwesomeIcon
                            icon={faChevronDown}
                            className={styles.dropdownArrow}
                        /></a>
                        <a href="/regEtender"> <span>Reg/E-Tender</span> <FontAwesomeIcon
                            icon={faChevronDown}
                            className={styles.dropdownArrow}
                        /></a>
                        <a href="/architect"> <span>Architect</span><FontAwesomeIcon
                            icon={faChevronDown}
                            className={styles.dropdownArrow}
                        /></a>
                        <a href="/bookingOpen" className={styles.bookingBtn}>
                            <FontAwesomeIcon icon={faCalendarCheck} />
                            <span>Booking Open</span>
                        </a>
                        <a href="/oldSite" className={styles.oldSiteBtn}>
                            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                            <span>Old Site</span>
                        </a>
                    </div>

                    {/* Theme Toggle */}
                    <button
                        className={styles.themeButton}
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
                        title={darkMode ? "Light Theme" : "Dark Theme"}
                    >
                        <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                    </button>

                </nav>
            </div>
        </header>
    );
}

export default Header;
