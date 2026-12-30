import React from "react";

import styles from "./officeMovePopup.module.scss";

// Last day the popup shows (visitor's local time).
const LAST_DAY = "2027-03-31";
const DELAY_MS = 1000;

// Lives in _app.js, so it shows each time the site is loaded, but not again
// while a visitor moves between pages.
export default function OfficeMovePopup({ siteData }) {
  const dialogRef = React.useRef(null);
  const { line1, line2, city, state, zipcode } = siteData.companyInfo.address;

  React.useEffect(() => {
    if (new Date() > new Date(`${LAST_DAY}T23:59:59`)) return;

    const timer = setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  const close = () => dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      className={styles.popup}
      aria-labelledby="office-move-title"
      onClick={(e) => {
        // The content fills the dialog, so this is a click on the backdrop.
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.close}
          onClick={close}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 id="office-move-title">Our New Office Location</h2>
        <p>
          Auxano Advisors has relocated to a new office in downtown Bellevue. We
          are pleased to share our new address:
        </p>
        <address className={styles.address}>
          City Center Bellevue
          <br />
          {line1}, {line2}
          <br />
          {city}, {state} {zipcode}
        </address>
        <p>Our phone and email addresses remain unchanged.</p>
        <p>We look forward to welcoming you to our City Center location!</p>
        <p className={styles.signature}>Auxano Advisors</p>
      </div>
    </dialog>
  );
}
