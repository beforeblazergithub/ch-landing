"use client";
import './Features.css';
import Image from 'next/image';
import Link from "next/link";
import { smoothLinkProps } from "../lib/scroll";

function Features() {
  return (
    <>
      <div className="main-content features" id='features'>
          <div className="how_it_works">
            <h3>Undetectable on Canvas</h3>
            <h1>Seamless tab switching, <span>invisible</span> to detection.<br/><b className='mobile-delete'>Keep ahead while no one notices a thing.</b></h1>
            <div className="works">
              <div className="works_content">
                <div className="image-container">
                  <img src="/assets/tabswitchv1.png" className="image-two" alt="" />
                  <div className="image-overlay" />
                </div>
                <div className="feature">
                  <p><b>Switch tabs unnoticed.</b> CanvasHack blocks Canvas tracking, letting you flip between tabs & windows without being flagged.</p>
                </div>
              </div>
              <div className="works_content">
                <div className="image-container">
                  <img src="/assets/image.png" className="image-one" alt="" />
                  <div className="image-overlay" />
                </div>
                <div className="feature">
                  <p><b>Smarter second attempts.</b> CanvasHack saves every attempt, remembers your top scores, and auto fills in answers.</p>
                </div>
              </div>
              <div className="works_content">
                <div className="image-container">
                  <img src="/assets/test1.png" className="image-three" alt="" />
                  <div className="image-overlay" />
                </div>
                <div className="feature">
                  <p><b>Locked in on the surface.</b> CanvasHack fakes the kiosk app, so your tests look secure while you can stay in your browser.</p>
                </div>
              </div>
            </div>
            <div className="final_content_works">
                <div className="buttons">
                  <Link {...smoothLinkProps("pricing", { offset: 88 })}>
                    <button className="download-free">
                      <i className="fa-solid fa-arrow-down-to-line" />
                      Get all features — easy setup
                    </button>
                  </Link>
                </div>
                <div className="single-review">
                  <img src="/assets/single-review.png" alt="Sebastian" />
                  <div className="review-content">
                    <h2>“Ran it on a practice test on my fake Canvas class after getting it just to be safe, and all I can say is that it just worked, nothing on the logs. Then used it on a real test, and everything went good.”</h2>
                    <h3>- Sebastian, college student</h3>
                  </div>
                </div>
              </div>
          </div>
        </div>
    </>
  );
}

export default Features;