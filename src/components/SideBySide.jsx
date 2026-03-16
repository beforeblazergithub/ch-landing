"use client";
import './SideBySide.css';
import Image from 'next/image';
import Link from "next/link";
import { smoothLinkProps } from "../lib/scroll";

function SideBySide() {
  return (
    <div className="wrapper">
      <div className="buttons">
          <Link {...smoothLinkProps("pricing", { offset: 88 })} /*href="https://chromewebstore.google.com/detail/canvas-hack/gfpnfbkflmiijpmfknhjbaoiippanmhh" target="_blank"*/>
            <button className="download-free">
              <i className="fa-solid fa-cart-shopping"></i>
              Get Started Now
            </button>
          </Link>
          <Link {...smoothLinkProps("demo", { offset: 88 })} >
            <button className="demo-btn">Learn more<i className="fa-regular fa-arrow-down"></i></button>
          </Link>
        </div>
      <div className="container">
        <div className="card">
          <div className="session-tabs">
            <span className="tab active">Attempt 1</span>
            <span className="tab">Attempt 2</span>
          </div>
          <div className="card-header">
            <h3>Action Log:</h3>
            <div className="logo-sbs before">
              <i className="fa-solid fa-thumbs-down"></i>
              CanvasHack Off
            </div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:01</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Session started</div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:03</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Viewed question: <Link href="#">#1</Link></div>
          </div>
          <div className="log-entry entry-warning">
            <div className="timestamp">00:03</div>
            <i className="fas fa-exclamation-triangle status-icon"></i>
            <div className="entry-text">
              Left quiz tab
              <span className="tooltip-container">
                <i className="fas fa-info-circle info-icon"></i>
                <div className="tooltip">Student cheated by switching tabs or windows.</div>
              </span>
            </div>
          </div>
          <div className="log-entry entry-resume">
            <div className="timestamp">00:06</div>
            <i className="fas fa-check status-icon"></i>
            <div className="entry-text">Returned to quiz</div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:09</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Answered question: <Link href="#">#1</Link></div>
          </div>

          <div className="log-entry  mobile-sensitive">
            <div className="timestamp">00:12</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Viewed question: <Link href="#">#2</Link></div>
          </div>
          <div className="log-entry entry-warning">
            <div className="timestamp">00:14</div>
            <i className="fas fa-exclamation-triangle status-icon"></i>
            <div className="entry-text">
              Left quiz tab
              <span className="tooltip-container">
                <i className="fas fa-info-circle info-icon"></i>
                <div className="tooltip">Student cheated by switching tabs or windows.</div>
              </span>
            </div>
          </div>
          <div className="log-entry entry-resume mobile-sensitive">
            <div className="timestamp">00:17</div>
            <i className="fas fa-check status-icon"></i>
            <div className="entry-text">Returned to quiz</div>
          </div>
        </div>

        <div className="arrow"><i className="fas fa-arrow-right"></i></div>

        <div className="card">
          <div className="session-tabs">
            <span className="tab">Attempt 1</span>
            <span className="tab active">Attempt 2</span>
          </div>
          <div className="card-header">
            <h3>Action Log:</h3>
            <div className="logo-sbs after">
              <i className="fa-solid fa-thumbs-up"></i>
              CanvasHack On
            </div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:01</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Session started</div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:03</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Viewed question: <Link href="#">#1</Link></div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:09</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Answered question: <Link href="#">#1</Link></div>
          </div>

          <div className="log-entry">
            <div className="timestamp">00:12</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Viewed question: <Link href="#">#2</Link></div>
          </div>
          <div className="log-entry">
            <div className="timestamp">00:16</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Answered question: <Link href="#">#2</Link></div>
          </div>

          <div className="log-entry">
            <div className="timestamp">00:18</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Viewed question: <Link href="#">#3</Link></div>
          </div>
          <div className="log-entry mobile-sensitive">
            <div className="timestamp">00:32</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Answered question: <Link href="#">#3</Link></div>
          </div>
          <div className="log-entry mobile-sensitive">
            <div className="timestamp">00:38</div>
            <i className="far fa-circle status-icon"></i>
            <div className="entry-text">Viewed question: <Link href="#">#4</Link></div>
          </div>
        </div>
      </div>
      <div className="label-container">
        <div className="label">* Teacher logs: cheating <span className="red-lab">without</span> CanvasHack vs. cheating <span className="green-lab">with</span> CanvasHack.</div>
      </div>
    </div>
  );
}

export default SideBySide;