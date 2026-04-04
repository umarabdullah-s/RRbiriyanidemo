import React from 'react'
import styles from "./Gallery.module.css"
import img1 from "../../assets/gallery/img1.png"
import img2 from "../../assets/gallery/img2.png"
import img3 from "../../assets/gallery/img3.png"
import img4 from "../../assets/gallery/img4.png"
import img5 from "../../assets/gallery/img5.png"
import img6 from "../../assets/gallery/img6.png"    
import { Forum } from "next/font/google";

// ✅ move OUTSIDE component
const forum = Forum({
  subsets: ["latin"],
  weight: ["400"],
});

const Gallery = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* 🔥 TITLE */}
        <div className={styles.title} data-aos="fade-up">
          <p>GALLERY</p>
          <p className={`${forum.className}`}>EXPLORE OUR AMBIENCE</p>
        </div>

        {/* 🔥 CARDS */}
        <div className={styles.cards}>
          {/* Big Image */}
          <div className={styles.card} data-aos="fade-right">
            <img src={img1.src} />
          </div>

          {/* 2 Small Images */}
          <div
            className={`${styles.card} ${styles.active}`}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div
              className={styles.card1}
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <img src={img2.src} />
            </div>
            <div
              className={styles.card1}
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <img src={img3.src} />
            </div>
          </div>

          {/* 2 Small Images */}
          <div
            className={`${styles.card} ${styles.active}`}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div
              className={styles.card1}
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <img src={img4.src} />
            </div>
            <div
              className={styles.card1}
              data-aos="zoom-in"
              data-aos-delay="400"
            >
              <img src={img5.src} />
            </div>
          </div>

          {/* Big Image */}
          <div
            className={styles.card}
            data-aos="fade-left"
            data-aos-delay="300"
          >
            <img src={img6.src} />
          </div>
        </div>

        {/* 🔥 BUTTON */}
        <div className={styles.more} data-aos="fade-up" data-aos-delay="400">
          <p className={`${forum.className}`}>
            VIEW FULL GALLERY
          </p>
        </div>
      </div>
    </div>
  );
}

export default Gallery