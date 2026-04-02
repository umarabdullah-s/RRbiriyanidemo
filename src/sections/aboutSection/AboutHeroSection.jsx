import React from "react";
import styles from "@/sections/aboutSection/AboutHeroSection.module.css";
import aboutimage from "@/assets/images/aboutHeroSection/image.png";
import Image from "next/image";

const AboutHeroSection = () => {
  return (
    <div className={styles.aboutSection}>
      <div className={styles.aboutmain}>
        
        {/* LEFT SIDE */}
        <div className={styles.leftabout}>
          <div className={styles.heading}>
            <h3>ABOUT SALEM RR NGL</h3>
          </div>

          <div className={styles.subhead}>
            <h1>
             CREATING NEW WORLD OF FLAVOURS
            </h1>
          </div>

          <div className={styles.para}>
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
              flavor.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.rightabout}>
          <div className={styles.aboutimage}>
            <Image
              src={aboutimage}
              alt="about image"
              fill
              className={styles.img}
              priority
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutHeroSection;