
import React from "react";
import styles from "../assets/css/NotificationBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullhorn } from "@fortawesome/free-solid-svg-icons";

const notifications = [
    {
        id: 1,
        text: "Madhya Pradesh Housing Redevelopment Policy – Latest Updates",
        date: "19 Nov 2026",
        isNew: true,
        link: "#"
    },
    {
        id: 2,
        text: "Applications invited for upcoming housing schemes",
        date: "18 Nov 2026",
        isNew: true,
        link: "#"
    },
    {
        id: 3,
        text: "Important information regarding allottee services",
        date: "15 Nov 2026",
        isNew: false,
        link: "#"
    }
];

const NotificationBar = () => {
    return (
        <section className={styles.notificationSection}>

            {/* Fixed Left Label */}
            <div className={styles.notificationLabel}>
                <span>LATEST NOTIFICATION</span>
                <FontAwesomeIcon icon={faBullhorn} />
            </div>

            {/* Moving Notification Area */}
            <div className={styles.tickerWrapper}>

                <div className={styles.tickerTrack}>

                    {[...notifications, ...notifications].map(
                        (notification, index) => (
                            <a
                                key={`${notification.id}-${index}`}
                                href={notification.link}
                                className={styles.notificationItem}
                            >
                                {notification.isNew && (
                                    <span className={styles.newBadge}>
                                        NEW
                                    </span>
                                )}

                                <span className={styles.notificationText}>
                                    {notification.text}
                                </span>

                                <span className={styles.notificationDate}>
                                    ({notification.date})
                                </span>

                                <span className={styles.separator}>|</span>
                            </a>
                        )
                    )}

                </div>
            </div>

        </section>
    );
};

export default NotificationBar;
