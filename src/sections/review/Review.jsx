import React from 'react'
import styles from "./Review.module.css"
import { Forum } from "next/font/google";

// ✅ move OUTSIDE component
const forum = Forum({
  subsets: ["latin"],
  weight: ["400"],
});
const Review = () => {
    const reviewsData = [
      {
        id: 1,
        text: "I've been to many sushi restaurants, but Oishi stands out for its quality and creativity. The Omakase experience was unforgettable. Each piece of sushi was a delight, and the chef's explanations added a special touch.",
        name: "Michael T.",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        id: 2,
        text: "Oishi never disappoints. The variety on the menu is impressive, and everything I've tried has been delicious. The staff is friendly and attentive, making every visit enjoyable. The spicy tuna roll is a must-try!",
        name: "Emily R.",
        img: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        id: 3,
        text: "The ambiance at Oishi is fantastic. It's cozy, modern, and the perfect place for a date night or a casual dinner with friends. The dragon roll is my absolute favorite. Service is always top-notch.",
        name: "Jane A.",
        img: "https://randomuser.me/api/portraits/women/68.jpg",
      },
      {
        id: 4,
        text: "Oishi has the best sushi in town! The fish is always incredibly fresh, and the presentation is stunning. The chefs are true artists. I can't get enough of their sashimi platter. Highly recommend!",
        name: "Mark S.",
        img: "https://randomuser.me/api/portraits/men/75.jpg",
      },
    ];
 return (
   <div className={styles.container}>
     <div className={styles.wrapper}>
       {/* 🔥 TITLE */}
       <div className={styles.title} data-aos="fade-up">
         <p>REVIEWS</p>
         <p className={`${forum.className}`}>OUR CUSTOMERS LOVE US</p>
       </div>

       {/* 🔥 CARDS */}
       <div className={styles.cards}>
         {reviewsData.map((review, index) => (
           <div
             key={review.id}
             className={styles.card}
             data-aos="fade-up"
             data-aos-delay={index * 150} /* 🔥 automatic stagger */
           >
             <p className={styles.text}>"{review.text}"</p>

             <div className={styles.user}>
               <img src={review.img} alt={review.name} />
               <span>{review.name}</span>
             </div>
           </div>
         ))}
       </div>

       {/* 🔥 BUTTON */}
       <div className={styles.more} data-aos="fade-up" data-aos-delay="500">
         <p className={`${forum.className}`}>
           READ MORE REVIEWS
         </p>
       </div>
     </div>
   </div>
 );
}

export default Review