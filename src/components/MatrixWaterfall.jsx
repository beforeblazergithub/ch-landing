"use client";
import { useEffect, useRef } from "react";

export default function MatrixWaterfall({
  side = "left",
  color = "#bfbfbf",         // text color (works even with very dark like #222)
  fontSize = 14,             // glyph size in px
  speed = 0.1,               // super slow is fine (0.02..2)
  gap = 4,                   // px gap between rows/cols
  tail = 8,                  // number of trailing glyphs
  charset = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*+-/<>=[]{}()"
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const colsRef = useRef([]);   // [{ x, headRow, chars: [] }]
  const dprRef = useRef(1);
  const geomRef = useRef({ rowSpan: 0, colSpan: 0, rows: 0, cols: 0, glyphW: 0 });

  // helpers
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hexToRgba = (hex) => {
    let h = (hex || "#bfbfbf").replace("#", "");
    if (h.length === 3) h = h.split("").map(c => c + c).join("");
    let a = 255;
    if (h.length === 8) { a = parseInt(h.slice(6, 8), 16); h = h.slice(0, 6); }
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return { r, g, b, a: a/255 };
  };
  const lighten = (rgb, amt = 0.6) => ({
    r: Math.round(rgb.r + (255 - rgb.r) * amt),
    g: Math.round(rgb.g + (255 - rgb.g) * amt),
    b: Math.round(rgb.b + (255 - rgb.b) * amt),
  });
  const rgb = hexToRgba(color);
  const strokeRgb = lighten(rgb, 0.6); // subtle outline for crispness on dark ink

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const setupDPR = () => { dprRef.current = Math.min(2, window.devicePixelRatio || 1); };

    const setSizeAndColumns = () => {
      const parent = canvas.parentElement;
      const footer = parent?.closest("footer");
      const cssW = canvas.clientWidth;
      const cssH = footer ? footer.clientHeight : parent.clientHeight || 300;

      const dpr = dprRef.current;
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // set font first, then measure glyph width (monospace)
      ctx.font = `${Math.round(fontSize)}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New"`;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.imageSmoothingEnabled = false;

      const glyphW = Math.ceil(ctx.measureText("0").width);
      const rowSpan = Math.round(fontSize + gap);
      const colSpan = Math.round(glyphW + gap);

      const cols = Math.max(1, Math.floor(cssW / colSpan));
      const rows = Math.max(1, Math.floor(cssH / rowSpan));

      geomRef.current = { rowSpan, colSpan, rows, cols, glyphW };

      // build columns; start heads above view for variety
      colsRef.current = Array.from({ length: cols }).map((_, i) => ({
        x: Math.round(i * colSpan),
        headRow: -Math.floor(Math.random() * rows),
        chars: []  // newest at index 0
      }));
    };

    setupDPR();
    setSizeAndColumns();

    // timing: step-based so ultra-slow looks intentional
    const spd = clamp(speed, 0.02, 2);
    // 90ms per step at 1.0 => 900ms at 0.1, etc.
    const stepMs = clamp(90 / spd, 30, 5000);

    const randChar = () => charset[Math.floor(Math.random() * charset.length)] || "0";

    // draw whole frame (no alpha trails -> always crisp)
    const drawFrame = () => {
      const { rowSpan, colSpan, rows, cols } = geomRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < cols; i++) {
        const c = colsRef.current[i];
        const x = Math.round(c.x);

        for (let k = 0; k < c.chars.length; k++) {
          const row = c.headRow - k;
          if (row < 0) continue;
          const y = row * rowSpan;
          if (y > h) break;

          const char = c.chars[k];

          // alpha falloff
          const a = clamp(1 - k / (tail + 1), 0, 1);
          const headBoost = k === 0 ? 1 : 0;

          // tiny stroke outline first (improves legibility without blur)
          ctx.lineWidth = 0.9;
          ctx.globalAlpha = Math.min(0.35 + headBoost * 0.15, 0.5) * (rgb.a ?? 1);
          ctx.strokeStyle = `rgba(${strokeRgb.r},${strokeRgb.g},${strokeRgb.b},${ctx.globalAlpha})`;
          ctx.strokeText(char, x, y);

          // then fill
          ctx.globalAlpha = (0.85 * a + headBoost * 0.15) * (rgb.a ?? 1);
          ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${ctx.globalAlpha})`;
          ctx.fillText(char, x, y);
        }
      }
    };

    let lastStep = performance.now();
    const tick = (now) => {
      if (now - lastStep >= stepMs) {
        const { rows } = geomRef.current;

        // advance one row and record chars for tail
        for (let i = 0; i < colsRef.current.length; i++) {
          const c = colsRef.current[i];
          c.headRow += 1;
          c.chars.unshift(randChar());
          if (c.chars.length > tail + 1) c.chars.pop();

          // reset when far past bottom
          if (c.headRow - tail > rows + 1) {
            c.headRow = -Math.floor(Math.random() * rows);
            c.chars.length = 0;
          }
        }
        drawFrame();
        lastStep = now;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    // initial paint
    drawFrame();
    rafRef.current = requestAnimationFrame(tick);

    // resize handling
    const ro = new ResizeObserver(() => {
      setupDPR();
      setSizeAndColumns();
      drawFrame();
    });
    ro.observe(canvas);
    const footerEl = canvas.closest("footer");
    if (footerEl) ro.observe(footerEl);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side, color, fontSize, speed, gap, tail, charset]);

  return <canvas ref={canvasRef} className={`matrix-canvas ${side}`} aria-hidden="true" />;
}
