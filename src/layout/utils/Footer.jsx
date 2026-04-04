import React from "react";
import styles from "./Footer.module.css";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import logo from "/public/RR_LOGO.png";

const Footer = () => {
  return (
    <footer
      className={styles.footer}
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-easing="ease-in-out"
    >
      <div className={styles.footerWrapper}>
        {/* 🔥 TOP SECTION */}
        <div className={styles.footerTop}>
          {/* LEFT */}
          <div
            className={styles.footerInfo}
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="1000"
            data-aos-easing="ease-in-out"
          >
            <div className={styles.infoItem}>
              <p className={styles.label}>Address</p>
              <p className={styles.text}>
                Kattayanvillai,
                <br /> Nagarcoil,
                <br /> Tamil Nadu 629003
              </p>
            </div>

            <div className={styles.infoItem}>
              <p className={styles.label}>Phone Number</p>
              <p className={styles.text}>(917)-244-9324</p>
            </div>

            <div className={styles.infoItem}>
              <p className={styles.label}>Restaurant Hours</p>
              <p className={styles.text}>
                Monday - Sunday:
                <br /> 11:00am - 10:00pm
              </p>
            </div>

            <div className={styles.infoItem}>
              <p className={styles.label}>Email</p>
              <p className={styles.text}>Ivan.Qui7@gmail.com</p>
            </div>

            <div className={styles.socialIcons}>
              <FiInstagram className={styles.socialIcon} />
              <FiFacebook className={styles.socialIcon} />
            </div>
          </div>

          {/* RIGHT */}
          <div
            className={styles.footerLinks}
            data-aos="fade-down"
            data-aos-delay="200"
            data-aos-duration="1000"
            data-aos-easing="ease-in-out"
          >
            <p>ABOUT</p>
            <p>MENU</p>
            <p>GALLERY</p>
            <p>REVIEWS</p>
            <p>CONTACT</p>
          </div>
        </div>

        {/* 🔥 BOTTOM */}
        <div
          className={styles.footerBottom}
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-duration="1000"
          data-aos-easing="ease-in-out"
        >
          <img src={logo.src} alt="logo" className={styles.logo} />
          <p className={styles.copy}>©2026 salemrrbiryaningl</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
