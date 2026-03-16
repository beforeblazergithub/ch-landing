"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import "./Navbar.css";
import Link from "next/link";
import { smoothLinkProps } from "../lib/scroll";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const preventScroll = (e) => {
      e.preventDefault();
    };

    if (mobileOpen) {
      // disable all scroll gestures
      window.addEventListener("wheel", preventScroll, { passive: false });
      window.addEventListener("touchmove", preventScroll, { passive: false });
    } else {
      // re-enable scroll
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    }

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className={mobileOpen ? "open" : ""}>
        <div className="left">
          <Link href="/">
            <img
              src="/assets/logo_text.png"
              alt="Site Logo"
              className="site_logo"
              draggable="false"
            />
          </Link>
        </div>

        {/* Desktop links */}
        <div className="list">
          <Link {...smoothLinkProps("features", { offset: 95 })}><h2>Features</h2></Link>
          <Link {...smoothLinkProps("demo", { offset: 95 })}><h2>Demo</h2></Link>
          <Link {...smoothLinkProps("reviews", { offset: 240 })}><h2>Reviews</h2></Link>
        </div>

        <div className="right">
          <Link href="https://server.canvashack.com/manage" target="_blank">
            <button className="dashboard">Dashboard</button>
          </Link>
          <Link href="https://chromewebstore.google.com/detail/canvas-hack/gfpnfbkflmiijpmfknhjbaoiippanmhh" target="_blank">
            <button className="install">
              <i className="fa-solid fa-right-to-bracket" />
              Install
            </button>
          </Link>
        </div>

        {/* burger icon */}
        <svg
          id="mobile-menu"
          onClick={() => setMobileOpen((o) => !o)}
          className="-mr-1.5 shrink-0"
          width="24" height="24" viewBox="0 0 24 24" fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3.99902 7.71436H19.999" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.99902 16.2856H19.999" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Mobile menu */}
        <div
          className="mobile-menu-container"
          aria-hidden={!mobileOpen}
          onClick={(e) => {
            // close if a link or button inside is clicked
            if (e.target.closest("a, button")) setMobileOpen(false);
          }}
        >
          <div className="list">
            <Link {...smoothLinkProps("features", { offset: 95 })}><h2>Features</h2></Link>
            <Link {...smoothLinkProps("pricing", { offset: 95 })}><h2>Pricing</h2></Link>
            <Link {...smoothLinkProps("demo", { offset: 95 })}><h2>Demo</h2></Link>
            <Link {...smoothLinkProps("reviews", { offset: 240 })}><h2>Reviews</h2></Link>
            <div className="right">
              <Link href="https://server.canvashack.com/manage" target="_blank">
                <button className="dashboard">Dashboard</button>
              </Link>
              <Link href="https://chromewebstore.google.com/detail/canvas-hack/gfpnfbkflmiijpmfknhjbaoiippanmhh" target="_blank">
                <button className="install">
                  <i className="fa-solid fa-right-to-bracket" />
                  Install
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-backdrop ${mobileOpen ? "show" : ""}`}
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
      />
    </>
  );
}