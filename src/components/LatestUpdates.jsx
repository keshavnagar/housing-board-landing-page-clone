
import styles from "../assets/css/LatestUpdates.module.css";

import SectionHeading from "./SectionHeading";
import UpdateCard from "./UpdateCard";

const updatesData = [
    {
        id: 1,
        title: "Running Schemes",
        subtitle: "Explore ongoing housing initiatives",
        icon: "building-2",
        accent: "blue",
        items: [
            {
                title: "NEW Gaurav Nagar",
                date: "01 Jul 2026",
                deadline: "31 Jul 2027",
                type: "scheme",
            },
        ],
    },
    {
        id: 2,
        title: "Running Offers",
        subtitle: "Current opportunities from MPHIDB",
        icon: "landmark",
        accent: "yellow",
        items: [
            {
                title: "Atal Ashray Yojana – Kosmi Nagar, Tehsil Manpur, Betul",
                date: "22 Mar 2026",
                deadline: "20 Feb 2027",
                type: "offer",
            },
            {
                title:
                    "Opportunity to purchase Primary School and Nursery School land plots under Damayampuram, Rajnagar, Damoh",
                date: "22 Mar 2026",
                deadline: "30 Jan 2027",
                type: "offer",
            },
            {
                title: "नव निर्मित एवं अधिनिर्मित भवन बांधवगढ़ कॉलोनी",
                date: "09 Apr 2026",
                deadline: "30 Jan 2027",
                type: "offer",
            },
        ],
    },
    {
        id: 3,
        title: "Notices & Reports",
        subtitle: "Official publications and documents",
        icon: "file-text",
        accent: "slate",
        items: [
            {
                title: "Appraisal of Housing Schemes",
                type: "document",
            },
            {
                title: "Surya Nagar Baretha, Gwalior",
                type: "document",
            },
            {
                title:
                    "Report of the Board for the financial year 2021–22 presented before the Madhya Pradesh Legislative Assembly",
                type: "document",
            },
            {
                title: "The Audit Report of the Board for the financial year",
                type: "document",
            },
        ],
    },
];

function LatestUpdates() {
    return (
        <section className={styles.latestSection} id="latest-updates">
            <div className={styles.container}>
                <SectionHeading />
                <div className={styles.cardsGrid}>
                    {updatesData.map((card) => (
                        <UpdateCard
                            key={card.id}
                            {...card}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default LatestUpdates;
