'use client';
import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import './Faq.css';
import Link from "next/link";

const columns = [
  [
    {
      q: "Does it bypass Canvas quiz logs?",
      a: "Yes — once installed, Canvas can’t detect tab switching, split screen, or background activity. Everything appears completely normal."
    },
    {
      q: "Will Canvas still detect me cheating?",
      a: "No — the CanvasHack blocks all tracking, including tab leaves and split-screen monitoring."
    },
    {
      q: "Do I need to pay?",
      a: "Yes — it’s available as an affordable monthly plan or a one-time lifetime purchase, with ongoing updates and dedicated support."
    },
  ],
  [
    {
      q: "Does it work on all Canvas domains?",
      a: "Yes — the extension works across every Canvas page, not just Instructure-hosted ones."
    },
    {
      q: "Is this extension trustworthy?",
      a: "Yes. With 2k+ users and months of use across schools, we’ve had zero reports of detection or issues."
    },
    {
      q: "What if my school blocks the extension?",
      a: "We provide alternate hidden versions on request. Just open a ticket in support."
    },
  ],
  [
    {
      q: "Can it give me answers directly?",
      a: "Not yet — but you can safely switch tabs to search, copy, or use tools like GPT without being flagged."
    },
    {
      q: "What is the Save feature?",
      a: "It saves correct answers across quiz attempts, letting you instantly re-select them later."
    },
    {
      q: "What is your refund policy?",
      a: "CanvasHack is guaranteed to work. But, if you’d still like a refund, contact support within 7 days. Your satisfaction comes first!"
    },
  ],
];

export default function Faq() {
  // desktop default: open 1st of col1, 2nd of col2, 3rd of col3
  const desktopDefault = [
    0,
    columns[1][1] ? 1 : 0,
    columns[2][2] ? 2 : Math.max(0, columns[2].length - 1),
  ];

  const [openIndexes, setOpenIndexes] = useState(desktopDefault);
  const [mobileMode, setMobileMode] = useState(false);

  // hydrate flag for correct height calc
  const [hydrated, setHydrated] = useState(false);
  useLayoutEffect(() => setHydrated(true), []);

  // Watch screen size: mobile vs desktop
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');

    const apply = () => {
      if (mq.matches) {
        setMobileMode(true);
        setOpenIndexes([0, -1, -1]); // only first open on mobile init
      } else {
        setMobileMode(false);
        setOpenIndexes(desktopDefault);
      }
    };

    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const answerRefs = useRef(columns.map(() => []));
  const [closingKeys, setClosingKeys] = useState(() => new Set());
  const keyOf = (c, i) => `${c}:${i}`;

  const toggle = (colIdx, idx) => {
    setOpenIndexes(prev => {
      const wasOpen = prev[colIdx] === idx;

      if (wasOpen) {
        // closing the same one
        const k = keyOf(colIdx, idx);
        setClosingKeys(s => {
          const n = new Set(s);
          n.add(k);
          return n;
        });
        setTimeout(() => {
          setClosingKeys(s => {
            const n = new Set(s);
            n.delete(k);
            return n;
          });
        }, 300);
        return prev.map((open, c) => (c === colIdx ? -1 : open));
      } else {
        if (mobileMode) {
          // mobile: close all others, only one open total
          const newIndexes = [-1, -1, -1];
          newIndexes[colIdx] = idx;
          return newIndexes;
        } else {
          // desktop: one per column
          return prev.map((open, c) => (c === colIdx ? idx : open));
        }
      }
    });
  };

  return (
    <div className="faq-section" id='faq'>
      <section className="faq-wrap">
        <h2 className="faq-title">Frequently asked questions</h2>

        <div className="faq-columns">
          {columns.map((col, colIdx) => (
            <div className="faq-col" key={colIdx}>
              {col.map((item, idx) => {
                const open = openIndexes[colIdx] === idx;
                const k = keyOf(colIdx, idx);
                const isClosing = closingKeys.has(k);
                const refEl = answerRefs.current[colIdx][idx];
                const expandedHeight = refEl?.scrollHeight ?? 0;

                return (
                  <div
                    key={idx}
                    className={`faq-item${open ? ' open' : ''}${isClosing ? ' closing' : ''}`}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggle(colIdx, idx)}
                      aria-expanded={open}
                    >
                      <i className={`fa-solid ${open ? 'fa-minus' : 'fa-plus'}`} />
                      <span>{item.q}</span>
                    </button>

                    <div
                      className="faq-answer"
                      ref={(el) => (answerRefs.current[colIdx][idx] = el)}
                      style={{
                        maxHeight: open
                          ? (hydrated ? `${expandedHeight}px` : '9999px')
                          : '0px',
                        overflow: 'hidden',
                        transition: 'max-height 300ms ease',
                      }}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="faq-footer">
          <p>
            More questions? Check out our discord{' '}
            <Link href="https://discord.gg/CtpHA6XC2u" target="_blank" rel="noopener noreferrer">here</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}