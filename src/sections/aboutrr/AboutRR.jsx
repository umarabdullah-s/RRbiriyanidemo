import React from 'react'
import styles from "./AboutRR.module.css"
import img from "../../assets/RRabout/owner.png"; 
import { Forum } from "next/font/google";  
const forum = Forum({
  subsets: ["latin"],
  weight: ["400"],
});

const AboutRR = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* 🔥 LEFT CONTENT */}
        <div className={styles.left} data-aos="fade-right">
          <p className={styles.title1} data-aos="fade-up">
            ABOUT SALEM RR NGL
          </p>

          <p
            className={`${styles.title2} ${forum.className}`}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            CREATING A NEW WORLD <br /> OF FLAVORS
          </p>

          <div
            className={styles.title3}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p>
              We are passionate biryani makers dedicated to serving authentic
              flavors through traditional firewood cooking and premium,
              antibiotic-free ingredients.
            </p>

            <p>
              Our mission is to preserve the authentic tradition of firewood
              biryani by using the finest ingredients, fresh-cut meat, and our
              signature masala blend to deliver unmatched taste, quality, and
              satisfaction in every meal.
            </p>

            <p>
              Our vision is to be recognized as the leading destination for
              authentic biryani lovers, promoting traditional cooking methods
              and superior quality ingredients while expanding our legacy of
              flavor
            </p>
          </div>
        </div>

        {/* 🔥 RIGHT IMAGE */}
        <div className={styles.right} data-aos="fade-left" data-aos-delay="300">
          <img src={img.src} alt="about" />
        </div>
      </div>
    </div>
  );
}

export default AboutRR