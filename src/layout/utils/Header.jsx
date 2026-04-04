import React from "react";
import styles from "./Header.module.css";
import { FiPhone, FiStar } from "react-icons/fi";

const Header = () => {
  return (
    <div
      className={styles.container}
      data-aos="fade-down"
      data-aos-duration="1000"
    >
      <div className={styles.wrapper}>
        <div className={styles.num} data-aos="fade-right" data-aos-delay="200">
          <p>
            <span className={styles.icon}>
              <FiPhone />
            </span>
            +91 98765 43210
          </p>
        </div>

        <div
          className={styles.navitems}
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <p>ABOUT</p>
          <p>MENU</p>
          <p>CONTACT</p>
        </div>

        <div className={styles.rate} data-aos="fade-left" data-aos-delay="600">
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
