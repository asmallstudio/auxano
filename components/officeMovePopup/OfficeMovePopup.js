import React from "react";

import styles from "./officeMovePopup.module.scss";

// Last day the popup shows (visitor's local time).
const LAST_DAY = "2027-03-31";
// Change v1 to v2 to show the popup again to people who already closed it.
const STORAGE_KEY = "officeMovePopupDismissed-v1";
const DELAY_MS = 1000;

function wasDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch (e) {
    return false;
  }
}

export default function OfficeMovePopup({ siteData }) {
  const dialogRef = React.useRef(null);
  const { line1, line2, city, state, zipcode } = siteData.companyInfo.address;

  React.useEffect(() => {
    if (new Date() > new Date(`${LAST_DAY}T23:59:59`) || wasDismissed()) return;

    const timer = setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  const close = () => dialogRef.current.close();

  // Runs for every way of closing, including the Escape key.
  function rememberDismissal() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch (e) {
      // Storage unavailable: the popup will show again next visit.
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.popup}
      aria-labelledby="office-move-title"
      onClose={rememberDismissal}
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
