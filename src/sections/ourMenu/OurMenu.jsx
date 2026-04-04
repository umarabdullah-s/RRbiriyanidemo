import React from 'react'
import styles from "./OurMenu.module.css"
import img1 from "../../assets/ourMenu/img11.png"
import img2 from "../../assets/ourMenu/img22.png"
import img3 from "../../assets/ourMenu/img33.png"
import img4 from "../../assets/ourMenu/img44.png"
import { Forum } from "next/font/google";

// ✅ move OUTSIDE component
const forum = Forum({
  subsets: ["latin"],
  weight: ["400"],
});

const OurMenu = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* 🔥 TITLE */}
        <div className={styles.title} data-aos="fade-up">
          <p>OUR MENU</p>
          <p className={`${forum.className}`}>EXPLORE THE DELICIOUSNESS</p>
        </div>

        {/* 🔥 CARDS */}
        <div className={styles.cards}>
          <div className={styles.card} data-aos="zoom-in" data-aos-delay="100">
            <div className={styles.img}>
              <img src={img1.src} alt="img" />
            </div>
            <div className={styles.paradiv}>
              <p className={styles.name}>SPICY TUNA ROLL</p>
              <p className={styles.desc}>
                A simple and elegant roll with raw tuna at the center.
              </p>
            </div>
          </div>

          <div className={styles.card} data-aos="zoom-in" data-aos-delay="200">
            <div className={styles.img}>
              <img src={img2.src} alt="img" />
            </div>
            <div className={styles.paradiv}>
              <p className={styles.name}>CALIFORNIA ROLL</p>
              <p className={styles.desc}>
                A simple and elegant roll with raw tuna at the center.
              </p>
            </div>
          </div>

          <div className={styles.card} data-aos="zoom-in" data-aos-delay="300">
            <div className={styles.img}>
              <img src={img3.src} alt="img" />
            </div>
            <div className={styles.paradiv}>
              <p className={styles.name}>EEL ROLL</p>
              <p className={styles.desc}>
                A simple and elegant roll with raw tuna at the center.
              </p>
            </div>
          </div>

          <div className={styles.card} data-aos="zoom-in" data-aos-delay="400">
            <div className={styles.img}>
              <img src={img4.src} alt="img" />
            </div>
            <div className={styles.paradiv}>
              <p className={styles.name}>YELLOWTAIL</p>
              <p className={styles.desc}>
                A simple and elegant roll with raw tuna at the center.
              </p>
            </div>
          </div>
        </div>

        {/* 🔥 BUTTON */}
        <div className={styles.more} data-aos="fade-up" data-aos-delay="400">
          <p className={`${forum.className}`}>VIEW FULL MENU</p>
        </div>
      </div>
    </div>
  );
}

export default OurMenu