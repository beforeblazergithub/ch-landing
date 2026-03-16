// Header.jsx
"use client";
import "./Header.css";
import SideBySide from './SideBySide';
import Features from './Features';
import Pricing from "./Pricing";
import Reviews from "./Reviews";
import Image from 'next/image';
import DemoSection from "./DemoSection";
import Link from "next/link";

const Header = () => {
  return (
    <div className="header-wrapper">
      <div className="header">
          <h3 className="pill">
            <span>NEW</span>
            Trusted by 5,000+ students!
          </h3>
        <div className="slogan slogan--desktop">
          <h2>
            Switch tabs in <span className="red">Canvas</span> exams<br />
            without leaving a <span className="cut">trace</span>
          </h2>
        </div>

        <div className="slogan slogan--mobile">
          <h2>
            Switch tabs in<br />
            <span className="red">Canvas</span> exams without <br />
            leaving a <span className="cut">trace</span>
          </h2>
        </div>
        <div className="description">
          <h5>CanvasHack is an undetectable browser extension that hides all sneaky actions from Canvas, leaving no suspicious logs during exams.</h5>
        </div>

        <SideBySide />

        <Reviews />

        <DemoSection />

        <Features />

        <Pricing />
      </div>
    </div>
  );
};

export default Header;
