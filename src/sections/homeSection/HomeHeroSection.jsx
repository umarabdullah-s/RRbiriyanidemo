import React from "react";
import styles from "./HomeHeroSection.module.css";
import img from "../../../public/RR_LOGO.png";
import { FiClock, FiMapPin } from "react-icons/fi";

const HomeHeroSection = () => {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className={styles.hero} data-aos="fade-up">
            <div className={styles.image} data-aos="zoom-in">
              <img src={img.src} alt="img" />
            </div>

            <div className={styles.herotext}>
              <p
                className={styles.para1}
                data-aos="fade-up"
                data-aos-delay="200"
              >
                SALAM RR <br /> BIRYANI
              </p>
            </div>

            <div className={styles.heropara}>
              <p
                className={styles.para2}
                data-aos="fade-up"
                data-aos-delay="400"
              >
                we deliver satisfaction, quality, and unforgettable taste.
              </p>
            </div>

            <div
              className={styles.herobtn}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <p className={styles.contact}>CONTACT</p>
              <p className={styles.menu}>VIEW MENU</p>
            </div>
          </div>

          {/* <div
          className={styles.infocard}
          data-aos="fade-left"
          data-aos-delay="800"
        >
          <div className={styles.infoitem}>
            <span className={styles.icon}>
              <FiClock />
            </span>
            <div>
              <p>Monday - Sunday</p>
              <p>9:00 AM - 8:00 PM</p>
            </div>
          </div>

          <div className={styles.infoitem}>
            <span className={styles.icon}>
              <FiMapPin />
            </span>
            <div>
              <p>36 Market St,</p>
              <p>New York, NY 10002</p>
            </div>
          </div>
        </div> */}
        </div>
      </div>
      <div className={styles.container1}>
        <div className={styles.wrapper1}>
          <div
            className={styles.infocard}
            data-aos="fade-left"
            data-aos-delay="800"
          >
            <div className={styles.infoitem}>
              <span className={styles.icon}>
                <FiClock />
              </span>
              <div>
                <p>Monday - Sunday</p>
                <p>9:00 AM - 8:00 PM</p>
              </div>
            </div>

            <div className={styles.infoitem}>
              <span className={styles.icon}>
                <FiMapPin />
              </span>
              <div>
                <p>36 Market St,</p>
                <p>New York, NY 10002</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeHeroSection;
