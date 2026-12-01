
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMessage,
    faXmark,
    faPaperPlane,
    faCircleCheck,
    faBuilding,
} from "@fortawesome/free-solid-svg-icons";

import styles from "../assets/css/EnquiryWidget.module.css";

function EnquiryWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Demo only: no API call and no data storage.
        setIsSubmitted(true);
    };

    const closeForm = () => {
        setIsOpen(false);
        setIsSubmitted(false);
    };

    return (
        <div className={styles.widgetContainer}>

            {/* Floating Enquiry Button */}
            {!isOpen && (
                <button
                    type="button"
                    className={styles.floatingButton}
                    onClick={() => setIsOpen(true)}
                    aria-label="Open property enquiry form"
                    title="Property Enquiry"
                >
                    <FontAwesomeIcon icon={faMessage} />
                    <span className={styles.tooltip}>
                        Property Enquiry | संपत्ति पूछताछ
                    </span>
                </button>
            )}

            {/* Enquiry Form */}
            {isOpen && (
                <>
                    <div
                        className={styles.overlay}
                        onClick={closeForm}
                    ></div>
                    <div
                        className={styles.enquiryPanel}
                        role="dialog"
                        aria-modal="false"
                        aria-labelledby="enquiry-heading"
                    >

                        {/* Panel Header */}
                        <div className={styles.panelHeader}>
                            <div className={styles.headerInfo}>
                                <div className={styles.headerIcon}>
                                    <FontAwesomeIcon icon={faBuilding} />
                                </div>

                                <div>
                                    <h3 id="enquiry-heading">Property Enquiry</h3>
                                    <p>संपत्ति संबंधी पूछताछ</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className={styles.closeButton}
                                onClick={closeForm}
                                aria-label="Close enquiry form"
                            >
                                <FontAwesomeIcon icon={faXmark} />
                            </button>
                        </div>

                        {/* Form Content */}
                        {isSubmitted ? (

                            <div className={styles.successMessage}>
                                <div className={styles.successIcon}>
                                    <FontAwesomeIcon icon={faCircleCheck} />
                                </div>

                                <h3>Enquiry Submitted Successfully!</h3>

                                <p>
                                    Thank you for your interest in MP Housing.
                                    Your enquiry demonstration has been completed successfully.
                                </p>

                                <p className={styles.hindiMessage}>
                                    आपकी पूछताछ सफलतापूर्वक सबमिट हो गई है।
                                </p>

                                <button
                                    type="button"
                                    className={styles.submitButton}
                                    onClick={closeForm}
                                >
                                    Close
                                </button>
                            </div>

                        ) : (

                            <form
                                className={styles.enquiryForm}
                                onSubmit={handleSubmit}
                            >
                                <p className={styles.formIntro}>
                                    Have a question about our properties or projects?
                                    Fill in the details below.
                                </p>

                                {/* Personal Information */}
                                <div className={styles.sectionHeading}>
                                    Personal Information
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="fullName">
                                        Full Name <span>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        required
                                        maxLength={80}
                                        autoComplete="name"
                                    />
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="email">
                                            Email Address <span>*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="Enter email"
                                            required
                                            maxLength={120}
                                            autoComplete="email"
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="phone">
                                            Mobile Number <span>*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            placeholder="10-digit number"
                                            pattern="[6-9][0-9]{9}"
                                            title="Enter a valid 10-digit Indian mobile number"
                                            required
                                            maxLength={10}
                                            autoComplete="tel"
                                        />
                                    </div>
                                </div>

                                {/* Property Information */}
                                <div className={styles.sectionHeading}>
                                    Property Details
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="enquiryType">
                                        Enquiry Category <span>*</span>
                                    </label>
                                    <select
                                        id="enquiryType"
                                        name="enquiryType"
                                        defaultValue=""
                                        required
                                    >
                                        <option value="" disabled>
                                            Select enquiry category
                                        </option>
                                        <option value="new-allotment">
                                            New Property / Allotment
                                        </option>
                                        <option value="residential">
                                            Residential Property
                                        </option>
                                        <option value="commercial">
                                            Commercial Property
                                        </option>
                                        <option value="plot">
                                            Residential Plot
                                        </option>
                                        <option value="existing-allotment">
                                            Existing Allotment
                                        </option>
                                        <option value="payment">
                                            Payment / Installment
                                        </option>
                                        <option value="possession">
                                            Possession / Registration
                                        </option>
                                        <option value="project">
                                            Housing Project Information
                                        </option>
                                        <option value="other">
                                            Other Enquiry
                                        </option>
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="city">
                                        Preferred City <span>*</span>
                                    </label>
                                    <select
                                        id="city"
                                        name="city"
                                        defaultValue=""
                                        required
                                    >
                                        <option value="" disabled>
                                            Select preferred city
                                        </option>
                                        <option value="Bhopal">Bhopal</option>
                                        <option value="Indore">Indore</option>
                                        <option value="Ujjain">Ujjain</option>
                                        <option value="Jabalpur">Jabalpur</option>
                                        <option value="Gwalior">Gwalior</option>
                                        <option value="Dewas">Dewas</option>
                                        <option value="Sagar">Sagar</option>
                                        <option value="Satna">Satna</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="projectName">
                                        Project / Property Name
                                        <span className={styles.optional}> (Optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="projectName"
                                        name="projectName"
                                        placeholder="Enter project or property name"
                                        maxLength={120}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="message">
                                        Your Enquiry / Message <span>*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="4"
                                        placeholder="Describe your property enquiry..."
                                        required
                                        minLength={10}
                                        maxLength={1000}
                                    />
                                </div>

                                {/* Consent */}
                                <div className={styles.consentSection}>
                                    <label className={styles.consentLabel}>
                                        <input
                                            type="checkbox"
                                            name="privacyConsent"
                                            required
                                        />
                                        <span>
                                            I have read and agree to the{" "}
                                            <a href="/privacy-policy" target="_blank">
                                                Privacy Policy
                                            </a>.
                                        </span>
                                    </label>

                                    <label className={styles.consentLabel}>
                                        <input
                                            type="checkbox"
                                            name="termsConsent"
                                            required
                                        />
                                        <span>
                                            I agree to the{" "}
                                            <a href="/terms-and-conditions" target="_blank">
                                                Terms & Conditions
                                            </a>.
                                        </span>
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className={styles.submitButton}
                                >
                                    Submit Enquiry
                                    <FontAwesomeIcon icon={faPaperPlane} />
                                </button>

                                <p className={styles.formDisclaimer}>
                                    This is a demonstration form. No information
                                    will be transmitted or stored.
                                </p>

                            </form>
                        )}
                    </div>
                </>

            )}
        </div>
    );
}

export default EnquiryWidget;
