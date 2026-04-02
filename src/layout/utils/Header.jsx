import React from "react";
import styles from "./Header.module.css";
import { FiPhone, FiStar } from "react-icons/fi";

const Header = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.num}>
          <p>
            <span className={styles.icon}>
              <FiPhone />
            </span>
            +91 98765 43210
          </p>
        </div>

        <div className={styles.navitems}>
          <p>ABOUT</p>
          <p>MENU</p>
          <p>CONTACT</p>
        </div>

        <div className={styles.rate}>
          <p>
            <span className={styles.icon}>
              <FiStar />
            </span>
            Rate Us
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
