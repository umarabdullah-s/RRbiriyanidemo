import React from "react";
import styles from "./Footer.module.css";
import fb from "../../assets/footer/fb.png";
import insta from "../../assets/footer/insta.png";
import logo from "/public/RR_LOGO.png";

const Footer = () => {
  return (
    <footer className={styles.footer} data-aos="fade-up">
      <div className={styles.footerWrapper}>
        {/* TOP SECTION */}
        <div className={styles.footerTop}>
          {/* LEFT */}
          <div
            className={styles.footerInfo}
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <div className={styles.infoItem}>
              <p className={styles.label}>Address</p>
              <p className={styles.text}>
                41 Monroe St New York,
                <br /> NY 10002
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
              <img src={insta.src} alt="Instagram" />
              <img src={fb.src} alt="Facebook" />
            </div>
          </div>

          {/* RIGHT */}
          <div
            className={styles.footerLinks}
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <p>ABOUT</p>
            <p>MENU</p>
            <p>GALLERY</p>
            <p>REVIEWS</p>
            <p>CONTACT</p>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className={styles.footerBottom}
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <img src={logo.src} alt="logo" className={styles.logo} />
          <p className={styles.copy}>©2026 salemrrbiryaningl</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
