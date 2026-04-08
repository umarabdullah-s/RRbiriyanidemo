"use client";

import React, { useState } from "react";
import styles from "./Header.module.css";
import { FiPhone, FiStar, FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* LEFT - PHONE */}
        <div className={styles.num}>
          <p>
            <span className={styles.icon}>
              <FiPhone />
            </span>
            +91 98765 43210
          </p>
        </div>

        {/* CENTER NAV (DESKTOP) */}
        <div className={styles.navitems}>
          <p>ABOUT</p>
          <p>MENU</p>
          <p>CONTACT</p>
        </div>

        {/* RIGHT */}
        <div className={styles.rightSection}>
          {/* RATE (HIDE IN MOBILE) */}
          <div className={styles.rate}>
            <p>
              <span className={styles.icon}>
                <FiStar />
              </span>
              Rate Us
            </p>
          </div>

          {/* HAMBURGER (MOBILE ONLY) */}
          <div className={styles.menuIcon} onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      <div className={`${styles.mobileMenu} ${open ? styles.show : ""}`}>
        <p>ABOUT</p>
        <p>MENU</p>
        <p>CONTACT</p>

        {/* ADD THIS */}
        <p className={styles.mobileRate}>
          <span className={styles.icon}>
            <FiStar />
          </span>
          Rate Us
        </p>
      </div>
    </div>
  );
};

export default Header;
