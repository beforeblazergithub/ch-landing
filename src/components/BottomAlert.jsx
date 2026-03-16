"use client";
import './BottomAlert.css';
import Image from 'next/image';
import Link from "next/link";
import { smoothLinkProps } from "../lib/scroll";

function BottomAlert() {
  return (
    <>
      <div className="bottomAlert">
        <div className="ba">
          <div className="ba-content">
            <h1>Ready to get started?</h1>
            <p>Move between tabs, open your notes, and stay fully protected. CanvasHack has you covered the whole test.</p>
            <div className="flex-button">
              <Link {...smoothLinkProps("pricing", { offset: 88 })}>
                <button className="get-canvashack">Get started<i className="fa-solid fa-chevron-right"></i></button>
              </Link>
            </div>
          </div>
          <div className="ba-image">
            <img src='/assets/menu-1.png' alt="Bottom Alert Image"/>
          </div>
        </div>
      </div>
    </>
  );
}

export default BottomAlert;