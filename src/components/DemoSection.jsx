"use client";
import "./DemoSection.css";
import Link from "next/link";
import { smoothLinkProps } from "../lib/scroll";

export default function DemoSection() {
    return (
        <section className="chs-demo" id="demo">
            <header className="chs-demo__head">
                <header className="chs-demo__head">
                    <p className="chs-demo__eyebrow">
                        <span className="chs-tag">PROOF!</span>
                        Live demo — Verified on real exams
                    </p>

                    <h2 className="chs-demo__title">
                        See CanvasHack in Action on <span>REAL</span> Tests
                    </h2>

                    <p className="chs-demo__sub">
                        Watch how the tool leaves zero suspicious logs in Canvas's quiz history, fooling every teacher. Glide between tabs, split screens & more. Stay totally invisible to proctors!
                    </p>
                </header>
            </header>

            <div className="chs-demo__card">
                <div className="chs-demo__frame">
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/IX1TamSlnj8?rel=0&modestbranding=1&autohide=1&showinfo=0"
                        title="CanvasHack Demo"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                    <div className="chs-demo__frameGlow" aria-hidden />
                </div>

                <div className="chs-chip">
                    If you're still skeptical, join the {" "}
                    <Link
                        href="https://discord.gg/CtpHA6XC2u"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chs-chip__link"
                        aria-label="Join the CanvasHack Discord for a 1-on-1 demo (opens in a new tab)"
                    >
                        Discord
                        <i className="fa-solid fa-arrow-up-right-from-square" />
                    </Link>
                     for a 1-on-1 demo
                    .
                </div>
            </div>
        </section>
    );
}