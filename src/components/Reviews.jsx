"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import "./Reviews.css";

const DATA = [
  { name: "Samuel Atanaw", "icon-url": "/assets/user/SamuelAtanaw.png", review: "Canvashack saved me in my first English test. I was so scared i was gonna get caught cus I switched tabs to ChatGPT, but my teacher didn’t catch me. its just so amazing", date: "Aug 14, 2025", helpful: "6 people found this review to be helpful" },
  { name: "Paul Garcias", "icon-url": "/assets/user/PaulGarcias.png", review: "Worked for my classes during summer and it was great! Tested myself with canvas as well as I too, was also hesitant it wouldn't work, but it did!", date: "Aug 28, 2024", helpful: "2 people found this review to be helpful" },
  { name: "Jake Smith", "icon-url": "/assets/user/jakesmith.jpg", review: "My friend tried it on the midterm, and he got an A even when the teacher said she was checking the logs. works wonderfully!", date: "May 4, 2025", helpful: "7 people found this review to be helpful" },
  { name: "Eric Xu", "icon-url": "/assets/user/EricXu.png", review: "This works! Tried it during a small quiz, teacher checked the logs, NOTHING suspicious. I’m actually so relieved right now", date: "Dec 12, 2024", helpful: "2 people found this review to be helpful" },
  { name: "Progasti", "icon-url": "/assets/user/Progasti.png", review: "This extension is a lifesaver, what's crazy is that even though I'm in Asia and I go to an asian school/university, this still works. The developer/owner is very kind and replies very fast quickly especially on discord too. Overall, such an amazing tool to have", date: "Aug 9, 2025", helpful: "4 people found this review to be helpful" },
  { name: "Brycen South", "icon-url": "/assets/user/BrycenSouth.png", review: "This is an amazing extension and saved me paying another $600 to retake a class. It is 100% worth the money and 100% works. Blazer is also extremely helpful and also will help you 1 on 1. Thank you, review well deserved!", date: "Sep 2, 2025", helpful: "5 people found this review to be helpful" },
  { name: "Specter", "icon-url": "/assets/user/specter.webp", review: "This is perfect, it saved my a** on a test last thursday. Such a lifesaver 🙏", date: "Feb 23, 2025", helpful: "4 people found this review to be helpful" },
  { name: "Ben Blumenthal", "icon-url": "/assets/user/BenBlumenthal.png", review: "Used it on my midterm no logs, no suspicion, teacher was totally clueless. My final is after winter break and I can't wait to easily pass it, tysm", date: "Mar 12, 2025", helpful: "8 people found this review to be helpful" },
  { name: "Juan Kanor", "icon-url": "/assets/user/juankanor5561.jpg", review: "Got 90% on the exam, purposely didn’t ace it so I wouldn’t get flagged 😂.", date: "Sep 2, 2025", helpful: "5 people found this review to be helpful" },
];

// 👉 pick by 1-based numbers from the JSON (e.g., 2,4,6,7)
const MOBILE_PICK_NUMBERS = [2, 3, 5, 6];

// internal: convert to zero-based and keep only valid indices
const MOBILE_ONLY = MOBILE_PICK_NUMBERS
  .map((n) => n - 1)
  .filter((i) => Number.isInteger(i) && i >= 0 && i < DATA.length);

function Card(r, i) {
  return (
    <article className="review-card" key={`${r.name}-${i}`} id="reviews">
      <div className="review-card__left">
        <div className="avatar">
          <Image src={r["icon-url"]} alt={r.name} width={40} height={40} />
        </div>
      </div>
      <div className="review-content">
        <div className="review-con-top">
          <span className="name">{r.name}</span>
          <span className="date">{r.date}</span>
        </div>

        <div className="stars">
          <i className="fa-solid fa-star-sharp"></i>
          <i className="fa-solid fa-star-sharp"></i>
          <i className="fa-solid fa-star-sharp"></i>
          <i className="fa-solid fa-star-sharp"></i>
          <i className="fa-solid fa-star-sharp"></i>
        </div>

        <p className="review-card__text">{r.review}</p>

        <div className="review-card__helpful">
          <span>{r.helpful}</span>
          <div className="icons">
            <i className="fa-light fa-thumbs-up"></i>
            <i className="fa-light fa-thumbs-down"></i>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Reviews() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 800px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    setMounted(true);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Avoid SSR hydration mismatch
  if (!mounted) {
    return (
      <section className="reviews">
        <div className="reviews__head">
          <h2>Trusted by <span>5,000+</span> students </h2>
        </div>
      </section>
    );
  }

  const mobileIndices = MOBILE_ONLY;
  const mobileCards = mobileIndices.map((i) => Card(DATA[i], i));

  return (
    <section className="reviews">
      <div className="reviews__head">
        <h2>Trusted by <span>5,000+</span> students </h2>
      </div>

      {isMobile ? (
        <div>{mobileCards}</div>
      ) : (
        /* bottom-reviews

        <p>
          Verified <span><i className="fa-brands fa-chrome"></i>Chrome Web Store</span> reviews, view more{" "}
          <a href="https://chromewebstore.google.com/detail/canvas-hack/gfpnfbkflmiijpmfknhjbaoiippanmhh/reviews" target="_blank" rel="noreferrer">here</a>.
        </p>
        */
        <div className="reviews__grid">
          <div className="reviews__col hide-helpful">
            {DATA.map((r, i) => (i % 3 === 0 ? Card(r, i) : null))}
          </div>
          <div className="reviews__col">
            {DATA.map((r, i) => (i % 3 === 1 ? Card(r, i) : null))}
          </div>
          <div className="reviews__col hide-helpful">
            {DATA.map((r, i) => (i % 3 === 2 ? Card(r, i) : null))}
          </div>
        </div>
      )}

      <div className="bottom-reviews">
        <p>
          Verified <span><i className="fa-brands fa-chrome"></i>Chrome Web Store</span> reviews!
        </p>
      </div>
    </section>
  );
}