/* =========================================================
   手绘涂鸦个人站 · 交互
   ========================================================= */
(() => {
  "use strict";

  document.documentElement.classList.replace("no-js", "js");

  const SITE = window.SITE || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = "") =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const YEAR = new Date().getFullYear();

  /* ---------------------------------------------------------
     手绘小图标
     --------------------------------------------------------- */
  const DOODLES = {
    star: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m24 4.5 5.5 13.2 14.2 1.2-10.8 9.3 3.3 13.9L24 34.9l-12.2 7.2 3.3-13.9L4.3 18.9l14.2-1.2Z"/><path d="m24 8.5 3.8 9.4" opacity=".45"/></svg>`,
    sparkle: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 4c1.4 10.6 4.9 15.6 16 17-11.1 1.4-14.6 6.4-16 17-1.4-10.6-4.9-15.6-16-17 11.1-1.4 14.6-6.4 16-17Z"/></svg>`,
    spiral: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M25 25c-1-5 5-9 10-6 5 4 3 12-3 16-7 5-17 2-21-5-4-8 2-18 11-21 10-3 21 3 24 14"/></svg>`,
    arrow: `<svg viewBox="0 0 58 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 37c12 4 24 1 32-8 4-5 7-11 8-19"/><path d="m35 13 9-4 3 10"/></svg>`,
    "arrow-down": `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 5c-2 13-2 25 1 37"/><path d="M14 32c4 4 7 7 11 10 4-4 8-8 11-12"/></svg>`,
    bolt: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M28 3 11 27h11l-4 18 19-25H26l2-17Z"/></svg>`,
    cloud: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 35h23c6 0 9-4 9-9s-4-9-10-8c-1-7-7-11-13-9-5 2-8 6-8 11-5-1-9 2-9 7 0 4 3 8 8 8Z"/></svg>`,
    heart: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 41S6 30 6 17c0-7 8-11 13-6l5 5 5-5c5-5 13-1 13 6 0 13-18 24-18 24Z"/></svg>`,
    flower: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M24 8c5-6 12-2 10 5 7-2 10 5 5 9 6 5 1 11-5 9 0 7-8 8-10 2-5 5-11 0-8-6-7-1-7-8-1-10-3-6 4-11 9-9Z"/><circle cx="24" cy="24" r="4.5"/><path d="M24 30v13m0-8c-3-4-6-4-8-3m8 1c3-4 6-4 8-3"/></svg>`,
    sun: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="24" cy="24" r="9"/><path d="M24 3v6m0 30v6M3 24h6m30 0h6M9 9l4 4m22 22 4 4M39 9l-4 4M13 35l-4 4"/></svg>`,
    squiggle: `<svg viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 22c7-17 12 10 19-3s11 12 18-1 10 8 21 1"/></svg>`,
    camera: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="15" width="29" height="22" rx="4"/><path d="m33 23 11-7v17l-11-7"/><circle cx="15" cy="26" r="4"/><path d="M4 8h17l6 7"/></svg>`,
    gamepad: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 16h18c6 0 9 5 10 12 1 8-5 12-10 7l-3-4H18l-3 4c-5 5-11 1-10-7 1-7 4-12 10-12Z"/><path d="M14 21v9m-4.5-4.5h9"/><circle cx="33" cy="23" r="1.5" fill="currentColor"/><circle cx="37" cy="27" r="1.5" fill="currentColor"/></svg>`,
    eye: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 25c6-9 12-13 20-13s14 4 20 13c-6 9-12 12-20 12S10 34 4 25Z"/><circle cx="24" cy="25" r="6"/><path d="m9 10 4 5m22-5-4 5"/></svg>`,
    clover: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M24 24C10 24 8 15 13 10c5-5 11 0 11 9 0-9 6-14 11-9 5 5 3 14-11 14 14 0 16 9 11 14-5 5-11 0-11-9 0 9-6 14-11 9-5-5-3-14 11-14Z"/><path d="M24 29c0 6-1 10-4 14"/></svg>`,
    music: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 34V11l20-5v23"/><ellipse cx="12" cy="35" rx="6.5" ry="4.5" transform="rotate(-18 12 35)"/><ellipse cx="32" cy="30" rx="6.5" ry="4.5" transform="rotate(-18 32 30)"/></svg>`
  };

  const ICONS = {
    video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="14" rx="3"/><path d="m8 2.5 3 3.5m5-3.5-3 3.5M9 11l4.5 2.4L9 15.8Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
    game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 8h9c3 0 4.2 2.6 4.5 6 .3 3.5-2.4 5.4-4.8 3l-1.3-1.7H9.1L7.8 17c-2.4 2.4-5.1.5-4.8-3C3.3 10.6 4.5 8 7.5 8Z"/><path d="M7 11v4m-2-2h4"/><circle cx="16.5" cy="11.3" r=".8" fill="currentColor"/><circle cx="18" cy="13.8" r=".8" fill="currentColor"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>`
  };

  const PLAY_ICON = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M18 14.5c0-2 2.2-3.2 3.9-2.1l15 10.1c1.6 1 1.6 3.4 0 4.4l-15 10.1c-1.7 1.1-3.9-.1-3.9-2.1Z" fill="currentColor"/></svg>`;

  const ARROW_UP_RIGHT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>`;

  /* ---------------------------------------------------------
     手绘封面
     --------------------------------------------------------- */
  function safePalette(palette) {
    const fallback = ["#2B2B2B", "#4A4A4A", "#F7F1E1", "#E4573D"];
    return fallback.map((color, index) => {
      const value = Array.isArray(palette) ? palette[index] : "";
      return typeof value === "string" && /^#[\da-f]{3,8}$/i.test(value) ? value : color;
    });
  }

  function frame(inner, p) {
    return `<svg class="art-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 75h480M0 150h480M0 225h480M120 0v300M240 0v300M360 0v300" stroke="${p[2]}" stroke-width="1" opacity=".07"/>
      ${inner}
      <path d="M20 34V20h14M446 20h14v14M20 266v14h14M460 266v14h-14" stroke="${p[2]}" stroke-width="2" fill="none" opacity=".45"/>
    </svg>`;
  }

  const ART = {
    fire(p) {
      const [bg0, , ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M239 246c-47 1-82-29-80-69 2-31 27-48 38-75 5-13 7-25 5-39 20 12 37 30 43 52 5 17 4 31 0 44 17-7 27-20 31-38 17 17 27 39 25 62-3 37-27 62-62 63Z" fill="${accent}" stroke="${ink}" stroke-width="4"/>
          <path d="M238 221c-23 1-39-14-36-34 2-13 13-22 19-41 12 11 20 23 19 36 8-3 13-9 17-17 8 12 11 26 8 38-4 13-14 18-27 18Z" fill="${bg0}" stroke="${ink}" stroke-width="3"/>
          <circle cx="323" cy="101" r="5" fill="${accent}" stroke="${ink}" stroke-width="2"/>
          <circle cx="345" cy="139" r="3" fill="${ink}"/>
          <circle cx="142" cy="105" r="4" fill="${accent}" stroke="${ink}" stroke-width="2"/>
          <path d="m330 74 9 9m17 24 11 3m-230 49 12-5" stroke="${ink}" stroke-width="3" fill="none"/>
          <path d="M120 255c38-8 69 5 103 0s67-9 138 0" fill="none" stroke="${ink}" stroke-width="3"/>
        </g>`,
        p
      );
    },
    portal(p) {
      const [, , ink, accent] = p;
      return frame(
        `<g fill="none" stroke-linecap="round">
          <ellipse cx="240" cy="150" rx="136" ry="84" transform="rotate(-12 240 150)" stroke="${ink}" stroke-width="2" stroke-dasharray="5 11" opacity=".3"/>
          <ellipse cx="240" cy="150" rx="118" ry="72" transform="rotate(-12 240 150)" stroke="${ink}" stroke-width="4"/>
          <ellipse cx="240" cy="150" rx="96" ry="59" transform="rotate(-12 240 150)" stroke="${accent}" stroke-width="6" opacity=".92"/>
          <ellipse cx="240" cy="150" rx="70" ry="43" transform="rotate(-12 240 150)" stroke="${ink}" stroke-width="3"/>
          <path d="M240 150c-19-28-7-51 17-48 24 3 33 26 17 39-13 10-29 2-28-11 1-10 12-15 20-9" stroke="${ink}" stroke-width="4"/>
          <circle cx="240" cy="150" r="6" fill="${accent}" stroke="none"/>
          <path d="M90 67c1-9 4-13 12-14M383 222c8 1 12 4 14 12M367 58l2 8m4 4 8 2M91 234l8-2m4-4 2-8" stroke="${accent}" stroke-width="3"/>
          <circle cx="121" cy="216" r="4" fill="${ink}" stroke="none"/>
          <circle cx="349" cy="90" r="3" fill="${ink}" stroke="none"/>
        </g>`,
        p
      );
    },
    rain(p) {
      const [, , ink, accent] = p;
      const drops = [
        [148, 158, 139, 183],
        [184, 147, 175, 174],
        [220, 161, 211, 190],
        [256, 145, 247, 173],
        [292, 158, 283, 187],
        [328, 149, 319, 177]
      ]
        .map(
          ([x1, y1, x2, y2]) =>
            `<path d="M${x1} ${y1}l${x2 - x1} ${y2 - y1}" stroke="${accent}" stroke-width="4" opacity=".9"/>`
        )
        .join("");
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M142 118c0-22 18-40 40-40 8 0 15 2 21 7 8-19 26-31 47-31 29 0 52 23 54 51 14 2 25 15 25 30H116c0-7 3-12 9-15 5-2 11-2 17-2Z" fill="${accent}" fill-opacity=".15" stroke="${ink}" stroke-width="4"/>
          ${drops}
          <path d="M390 247V105c0-12-8-19-20-19h-14" stroke="${ink}" stroke-width="4"/>
          <path d="M348 68h32l8 19h-48Z" fill="${accent}" stroke="${ink}" stroke-width="3"/>
          <circle cx="360" cy="91" r="34" fill="${accent}" opacity=".12"/>
          <ellipse cx="238" cy="258" rx="122" ry="16" fill="${accent}" fill-opacity=".12" stroke="${ink}" stroke-width="3"/>
          <path d="M165 257c18-8 43-8 60 0m54 0c16-7 37-7 52 0" stroke="${accent}" stroke-width="2.5"/>
          <path d="M137 236c9-4 17-4 24 0" stroke="${ink}" stroke-width="2.5"/>
        </g>`,
        p
      );
    },
    ink(p) {
      const [bg0, , ink, accent] = p;
      return frame(
        `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M245 57c64 2 106 38 108 83 2 47-39 82-98 86-55 4-103-25-111-66-8-44 29-81 88-92 11-2 22-3 33-3" stroke="${ink}" stroke-width="18" opacity=".92"/>
          <path d="M246 67c55 3 91 34 93 73 2 39-33 68-84 72" stroke="${bg0}" stroke-width="2.5" opacity=".22"/>
          <g fill="${ink}" stroke="none">
            <circle cx="169" cy="99" r="5"/><circle cx="319" cy="81" r="3.5"/>
            <circle cx="337" cy="214" r="6"/><circle cx="137" cy="193" r="4"/>
            <circle cx="294" cy="239" r="2.5"/><circle cx="154" cy="133" r="2"/>
          </g>
          <path d="M262 218v24c0 5 6 5 6 0v-15M205 222v13" stroke="${ink}" stroke-width="5"/>
          <g transform="translate(347 181) rotate(7)">
            <rect width="42" height="42" rx="2" fill="${accent}" stroke="${ink}" stroke-width="2"/>
            <path d="M10 12h22M10 20h22M10 28h14" stroke="${p[2]}" stroke-width="2.5"/>
          </g>
        </g>`,
        p
      );
    },
    ocean(p) {
      const [bg0, , ink, accent] = p;
      return frame(
        `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M0 218c40-15 70 15 110 0s70 15 110 0 70 15 110 0 70 15 150 0" stroke="${accent}" stroke-width="3" opacity=".7"/>
          <path d="M0 244c40-12 70 12 110 0s70 12 110 0 70 12 110 0 70 12 150 0" stroke="${accent}" stroke-width="2" opacity=".45"/>
          <g transform="translate(240 142) rotate(-7)">
            <rect x="-78" y="-48" width="156" height="96" rx="5" fill="${p[2]}" stroke="${bg0}" stroke-width="4"/>
            <path d="M-78-44 0 8 78-44M-78 44 0-6 78 44" stroke="${bg0}" stroke-width="3.5"/>
            <circle cx="57" cy="-27" r="10" fill="${accent}" stroke="${bg0}" stroke-width="2"/>
            <path d="M-47 26c19-8 45-8 66 0" stroke="${bg0}" stroke-width="2.5" opacity=".45"/>
          </g>
          <g stroke="${ink}" stroke-width="2.5">
            <circle cx="369" cy="78" r="7"/><circle cx="394" cy="53" r="4"/><circle cx="343" cy="45" r="3"/>
            <circle cx="119" cy="86" r="4"/><circle cx="101" cy="126" r="2.5"/>
          </g>
          <path d="M347 252c16-6 29-4 40 5m-296-5c13-4 24-2 33 5" stroke="${ink}" stroke-width="2.5"/>
        </g>`,
        p
      );
    },
    candy(p) {
      const [bg0, bg1, ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M371 74c-27-3-47 14-49 37-2 22 13 39 37 41-18-12-23-27-15-42 8-14 21-22 39-23-4-7-8-11-12-13Z" fill="${accent}" stroke="${ink}" stroke-width="3"/>
          <path d="M103 101c13-19 26-21 37-4 11-17 24-15 37 4-15-3-25 5-37 19-12-14-22-22-37-19Z" fill="${ink}"/>
          <path d="M321 195c10-15 20-17 29-3 9-14 19-12 29 3-12-2-19 4-29 15-10-11-17-17-29-15Z" fill="${ink}" opacity=".7"/>
          <g transform="translate(232 158) rotate(-11)">
            <rect x="-42" y="-23" width="84" height="46" rx="20" fill="${accent}" stroke="${ink}" stroke-width="4"/>
            <path d="m-42-2-27-18c-4-2-7 0-7 5v28c0 5 3 7 7 5l27-16M42-2l27-18c4-2 7 0 7 5v28c0 5-3 7-7 5L42-2" fill="${bg1}" stroke="${ink}" stroke-width="3.5"/>
            <path d="M-18-18c7 11 7 25 0 36M18-18c-7 11-7 25 0 36" stroke="${bg0}" stroke-width="2.5" opacity=".35"/>
          </g>
          <g transform="translate(145 195) rotate(14)">
            <rect x="-24" y="-14" width="48" height="28" rx="12" fill="${bg1}" stroke="${ink}" stroke-width="3"/>
            <path d="m-24-2-16-11v26l16-8M24-2l16-11v26L24 2" fill="${accent}" stroke="${ink}" stroke-width="2.5"/>
          </g>
          <g fill="${accent}" stroke="${ink}" stroke-width="2">
            <path d="m152 65 2 6 6 1-5 4 2 7-5-4-6 4 2-7-5-4 7-1Z"/>
            <path d="m330 117 2 5 5 1-4 3 2 6-5-3-4 3 1-6-4-3 6-1Z"/>
            <circle cx="293" cy="67" r="3.5"/>
          </g>
        </g>`,
        p
      );
    },
    paper(p) {
      const [bg0, bg1, ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round">
          <g transform="rotate(-7 240 150)">
            <path d="M164 48h128l48 48v156H164Z" fill="${ink}" stroke="${bg0}" stroke-width="4"/>
            <path d="M292 48v48h48" fill="${accent}" stroke="${bg0}" stroke-width="4"/>
            <path d="M180 191c13-8 25-8 37 0M255 191c12-8 24-8 36 0" stroke="${bg0}" stroke-width="5"/>
            <path d="M211 217c20 16 40 15 58-2" stroke="${bg0}" stroke-width="4"/>
            <circle cx="197" cy="169" r="4" fill="${bg0}"/>
            <circle cx="272" cy="169" r="4" fill="${bg0}"/>
            <path d="M184 165c7-7 16-8 24-2M248 163c8-6 17-5 24 2" stroke="${bg0}" stroke-width="2.5" opacity=".5"/>
            <path d="M189 233c-2 15-8 23-15 31m88-31c2 15 8 23 15 31M172 266h-14m116 0h14" stroke="${bg0}" stroke-width="4"/>
            <path d="M217 106h57M217 120h37" stroke="${bg0}" stroke-width="3" opacity=".38"/>
            <circle cx="196" cy="205" r="8" fill="${accent}" opacity=".45"/>
            <circle cx="290" cy="205" r="8" fill="${accent}" opacity=".45"/>
          </g>
          <path d="M118 72c1-10 4-14 14-15M361 232c10 1 14 5 15 14M358 75l2 8m4 4 8 2" stroke="${accent}" stroke-width="3" fill="none"/>
        </g>`,
        p
      );
    },
    mail(p) {
      const [bg0, bg1, ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M64 221c58 4 92-16 116-62 22-41 65-61 134-52" stroke="${accent}" stroke-width="2.5" stroke-dasharray="4 10" opacity=".65"/>
          <path d="m306 98 12-3 2 12" stroke="${accent}" stroke-width="3"/>
          <g transform="translate(240 155) rotate(-8)">
            <path d="M-78-38c-37-33-66-33-89-10 25 1 44 11 58 30-23-2-38 4-46 19 24-2 44 4 61 18" fill="${ink}" stroke="${bg0}" stroke-width="3.5"/>
            <path d="M78-38c37-33 66-33 89-10-25 1-44 11-58 30 23-2 38 4 46 19-24-2-44 4-61 18" fill="${ink}" stroke="${bg0}" stroke-width="3.5"/>
            <rect x="-76" y="-45" width="152" height="94" rx="5" fill="${ink}" stroke="${bg0}" stroke-width="4"/>
            <path d="M-76-41 0 8 76-41M-76 45 0-4 76 45" stroke="${bg0}" stroke-width="3.5"/>
            <circle cx="55" cy="-24" r="10" fill="${accent}" stroke="${bg0}" stroke-width="2"/>
            <path d="M-48 26c20-7 44-7 63 0" stroke="${bg0}" stroke-width="2.5" opacity=".4"/>
          </g>
          <g fill="${accent}">
            <path d="m113 82 2 7 7 1-6 4 2 8-6-4-7 4 2-8-6-4 8-1Z"/>
            <circle cx="133" cy="55" r="3"/>
            <circle cx="403" cy="159" r="4"/>
            <path d="m382 209 2 5 5 1-4 3 1 5-4-3-5 3 1-5-4-3 6-1Z"/>
          </g>
        </g>`,
        p
      );
    },
    store(p) {
      const [bg0, bg1, ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round">
          <circle cx="381" cy="66" r="25" fill="${ink}" stroke="${bg0}" stroke-width="3"/>
          <circle cx="372" cy="59" r="4" fill="${bg0}" opacity=".25"/>
          <circle cx="389" cy="75" r="6" fill="${bg0}" opacity=".2"/>
          <rect x="108" y="129" width="264" height="128" fill="${ink}" stroke="${bg0}" stroke-width="4"/>
          <path d="M98 130 111 88h258l13 42Z" fill="${accent}" stroke="${bg0}" stroke-width="4"/>
          <path d="M134 89h29l-4 41h-31Zm58 0h29l-4 41h-31Zm58 0h29l-4 41h-31Zm58 0h30l-3 41h-32Z" fill="${bg0}" opacity=".22"/>
          <rect x="151" y="156" width="102" height="48" rx="2" fill="${bg1}" stroke="${bg0}" stroke-width="3"/>
          <path d="M162 167h79M162 179h50" stroke="${ink}" stroke-width="3" opacity=".55"/>
          <rect x="292" y="170" width="54" height="87" rx="2" fill="${bg0}" stroke="${bg1}" stroke-width="3"/>
          <circle cx="334" cy="215" r="3" fill="${accent}"/>
          <rect x="164" y="221" width="78" height="12" fill="${accent}" opacity=".7"/>
          <path d="M122 257h244" stroke="${bg0}" stroke-width="4"/>
          <path d="M353 46l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="${accent}"/>
          <path d="M74 202c1-9 4-13 13-14M75 232l2 7m3 3 7 2" stroke="${accent}" stroke-width="3" fill="none"/>
        </g>`,
        p
      );
    },
    bubble(p) {
      const [bg0, bg1, ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round">
          <circle cx="207" cy="142" r="88" fill="${accent}" fill-opacity=".15" stroke="${ink}" stroke-width="4"/>
          <circle cx="207" cy="142" r="88" fill="none" stroke="${bg1}" stroke-width="2" opacity=".5"/>
          <path d="M153 94c13-17 31-26 51-29" stroke="${ink}" stroke-width="4" opacity=".7"/>
          <circle cx="310" cy="185" r="62" fill="${ink}" fill-opacity=".09" stroke="${ink}" stroke-width="3"/>
          <path d="M276 151c9-12 21-18 35-21" stroke="${ink}" stroke-width="3" opacity=".55"/>
          <circle cx="352" cy="101" r="23" fill="${accent}" fill-opacity=".18" stroke="${ink}" stroke-width="3"/>
          <circle cx="111" cy="204" r="16" fill="none" stroke="${ink}" stroke-width="2.5" opacity=".5"/>
          <path d="M0 258c44-16 80 13 121 0s80 13 120 0 80 13 120 0 76 13 119 0" fill="none" stroke="${accent}" stroke-width="3"/>
          <path d="M372 52l2 7 7 2-7 2-2 7-2-7-7-2 7-2ZM95 91l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="${accent}"/>
          <path d="M94 127c1-10 4-14 14-15" stroke="${accent}" stroke-width="3" fill="none"/>
        </g>`,
        p
      );
    },
    star(p) {
      const [, , ink, accent] = p;
      return frame(
        `<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M247 52c3 31 16 48 49 53-33 6-46 23-49 55-4-32-17-49-50-55 33-5 46-22 50-53Z" fill="${accent}" fill-opacity=".55" stroke="${ink}" stroke-width="4"/>
          <circle cx="151" cy="93" r="5" fill="${ink}"/>
          <circle cx="340" cy="200" r="4" fill="${ink}"/>
          <path d="M110 210c31-8 61 6 92 0M302 80l9 3m-4 4 4 9" stroke="${ink}" stroke-width="3" fill="none"/>
        </g>`,
        p
      );
    }
  };

  function artSVG(kind, palette) {
    const p = safePalette(palette);
    const draw = ART[kind] || ART.star;
    return `<div class="generated-art" style="--art-a:${p[0]};--art-b:${p[1]};--art-ink:${p[2]};--art-accent:${p[3]}">${draw(p)}</div>`;
  }

  function mediaFor(item) {
    if (item.cover) {
      return `<img src="${esc(item.cover)}" alt="" loading="lazy">`;
    }
    return artSVG(item.art, item.palette);
  }

  /* ---------------------------------------------------------
     内容绑定
     --------------------------------------------------------- */
  function bindSiteText() {
    $$("[data-site]").forEach((el) => {
      const key = el.dataset.site;
      if (SITE[key] !== undefined && SITE[key] !== null) {
        el.textContent = SITE[key];
      }
    });

    $$("[data-year]").forEach((el) => {
      el.textContent = String(YEAR);
    });

    const about = $("#aboutText");
    if (about && Array.isArray(SITE.about)) {
      about.innerHTML = SITE.about.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("");
    }

    const tools = $("#toolTags");
    if (tools && Array.isArray(SITE.tools)) {
      tools.innerHTML = SITE.tools
        .map(
          (tool, index) =>
            `<li style="--tilt:${index % 2 === 0 ? "-1.4deg" : "1.2deg"}">${esc(tool)}</li>`
        )
        .join("");
    }

    const emailLink = $("#emailLink");
    if (emailLink && SITE.email) {
      emailLink.href = `mailto:${SITE.email}`;
      emailLink.textContent = SITE.email;
    } else if (emailLink) {
      emailLink.removeAttribute("href");
      emailLink.textContent = "邮箱还没填";
    }

    const copyButton = $("[data-copy-email]");
    if (copyButton) copyButton.hidden = !SITE.email;

    const mailTo = $("#mailTo");
    if (mailTo && SITE.email) {
      mailTo.href = `mailto:${SITE.email}?subject=嗨，看到了你的网站`;
    }
  }

  function socialMarkup(social) {
    const icon = ICONS[social.icon] || ICONS.link;
    const content = `<span class="social-pill__icon" aria-hidden="true">${icon}</span><span>${esc(
      social.short || social.label
    )}</span><span class="social-pill__arrow" aria-hidden="true">${social.url ? ARROW_UP_RIGHT : "✎"}</span>`;

    if (social.url) {
      return `<a class="social-pill" href="${esc(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(
        social.label
      )}（新标签页打开）">${content}</a>`;
    }
    return `<button class="social-pill" type="button" data-empty-social="${esc(
      social.label
    )}">${content}</button>`;
  }

  function renderSocials() {
    if (!Array.isArray(SITE.socials)) return;
    $$("[data-socials]").forEach((container) => {
      container.innerHTML = SITE.socials.map(socialMarkup).join("");
    });
  }

  function renderDoodles() {
    $$("[data-doodle]").forEach((el) => {
      const drawing = DOODLES[el.dataset.doodle];
      if (!drawing) return;
      el.innerHTML = drawing;
      el.setAttribute("aria-hidden", "true");
    });
  }

  function setupEmailCopy() {
    $$("[data-copy-email]").forEach((button) => {
      const original = button.textContent;
      button.addEventListener("click", async () => {
        const email = SITE.email || "";
        if (!email) return;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
          } else {
            const textarea = document.createElement("textarea");
            textarea.value = email;
            textarea.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            textarea.remove();
          }
          button.textContent = "复制好了 ✓";
          showToast("邮箱已经装进口袋，欢迎来信。");
          window.setTimeout(() => {
            button.textContent = original;
          }, 1800);
        } catch {
          showToast(`复制失败，邮箱是 ${email}`);
        }
      });
    });
  }

  /* ---------------------------------------------------------
     提示条
     --------------------------------------------------------- */
  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-show"), 3200);
  }

  /* ---------------------------------------------------------
     进场动画
     --------------------------------------------------------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;

  if ("IntersectionObserver" in window && !reduceMotion) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px" }
    );
  }

  function watchReveals(root = document) {
    $$("[data-reveal]", root).forEach((el) => {
      if (el.classList.contains("is-in")) return;
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add("is-in");
      }
    });
  }

  /* ---------------------------------------------------------
     空状态占位卡（数据还没填时使用）
     --------------------------------------------------------- */
  function placeholderCard(index, label, hint, extraClass = "") {
    return `<article class="ghost-card${extraClass}" data-reveal style="--tilt:${
      index % 2 === 0 ? "-.5deg" : ".5deg"
    };--delay:${(index % 2) * 80}ms">
      <div class="ghost-card__media">
        <span class="ghost-card__num" aria-hidden="true">0${index + 1}</span>
        <span class="ghost-card__plus" aria-hidden="true">+</span>
      </div>
      <div class="ghost-card__body">
        <p class="ghost-card__kicker">EMPTY SLOT</p>
        <h2 class="ghost-card__title">${esc(label)}</h2>
        <p class="ghost-card__hint">${esc(hint)}</p>
      </div>
    </article>`;
  }

  /* ---------------------------------------------------------
     作品页
     --------------------------------------------------------- */
  function renderWorks() {
    const grid = $("#worksGrid");
    if (!grid) return;

    const works = Array.isArray(SITE.works) ? SITE.works : [];
    const filters = $("#workFilters");
    const toolbar = $(".works-toolbar");
    const count = $("#workCount");
    const empty = $("#worksEmpty");

    // 还没有作品：显示占位卡，隐藏筛选条
    if (works.length === 0) {
      if (toolbar) toolbar.hidden = true;
      if (empty) empty.hidden = true;
      grid.classList.add("is-empty");
      grid.innerHTML = [
        placeholderCard(0, "第一个作品位", "视频、封面、GitHub 仓库和 B 站链接都先空着。"),
        placeholderCard(1, "第二个作品位", "有作品了，往 js/config.js 的 works 里加一项。")
      ].join("");
      watchReveals(grid);
      return;
    }

    let activeCategory = "全部";

    if (filters) {
      const categories = ["全部", ...new Set(works.map((work) => work.category).filter(Boolean))];
      filters.innerHTML = categories
        .map(
          (category, index) =>
            `<button class="filter${index === 0 ? " is-active" : ""}" type="button" data-filter="${esc(
              category
            )}" aria-pressed="${index === 0}">${esc(category)}${
              category !== "全部" ? `<span>${works.filter((work) => work.category === category).length}</span>` : ""
            }</button>`
        )
        .join("");
    }

    grid.innerHTML = works
      .map((work, index) => {
        const tags = (work.tags || [])
          .map((tag) => `<li>${esc(tag)}</li>`)
          .join("");
        return `<article class="work-card" data-reveal data-category="${esc(
          work.category || ""
        )}" style="--tilt:${index % 2 === 0 ? "-.55deg" : ".5deg"};--delay:${(index % 2) * 80}ms">
          <button class="work-media" type="button" data-work="${index}" aria-label="查看作品：${esc(
            work.title
          )}">
            ${mediaFor(work)}
            <span class="work-play" aria-hidden="true">${PLAY_ICON}</span>
            ${work.duration ? `<span class="work-duration">${esc(work.duration)}</span>` : ""}
            <span class="tape tape--top" aria-hidden="true"></span>
          </button>
          <div class="work-body">
            <div class="work-meta">
              <span class="work-category">${esc(work.category || "特效")}</span>
              <span class="work-year">${esc(work.year || "")}</span>
            </div>
            <h2 class="work-title">${esc(work.title)}<em>${esc(work.en || "")}</em></h2>
            <p class="work-desc">${esc(work.desc || "")}</p>
            ${tags ? `<ul class="tags">${tags}</ul>` : ""}
          </div>
        </article>`;
      })
      .join("");

    const updateCount = () => {
      if (!count) return;
      const visible = works.filter(
        (work) => activeCategory === "全部" || work.category === activeCategory
      ).length;
      count.textContent = `共 ${visible} 支`;
    };

    const applyFilter = (category) => {
      activeCategory = category;
      let shown = 0;
      $$(".work-card", grid).forEach((card) => {
        const match = category === "全部" || card.dataset.category === category;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
      updateCount();
    };

    if (filters) {
      filters.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;
        $$(".filter", filters).forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        applyFilter(button.dataset.filter);
      });
    }

    if (empty) empty.hidden = works.length !== 0;
    updateCount();
    watchReveals(grid);

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-work]");
      if (!button) return;
      openWork(works[Number(button.dataset.work)], button);
    });
  }

  function openWork(work, opener) {
    const dialog = $("#workDialog");
    if (!dialog || !work) return;

    const media = $("#dialogMedia");
    const title = $("#dialogTitle");
    const meta = $("#dialogMeta");
    const desc = $("#dialogDesc");
    const tags = $("#dialogTags");
    const links = $("#dialogLinks");

    let mediaHTML = "";
    let biliLink = "";
    const biliId = String(work.bilibili || "").match(/BV[\w]+/i)?.[0] || "";
    if (biliId) biliLink = `https://www.bilibili.com/video/${biliId}`;

    if (work.video) {
      mediaHTML = `<video src="${esc(work.video)}" controls playsinline preload="metadata"${
        work.cover ? ` poster="${esc(work.cover)}"` : ""
      }></video>`;
    } else if (biliId) {
      mediaHTML = `<iframe src="https://player.bilibili.com/player.html?bvid=${esc(
        biliId
      )}&page=1&high_quality=1&autoplay=0" title="${esc(
        work.title
      )} 视频" allowfullscreen scrolling="no" frameborder="0"></iframe>`;
    } else if (work.cover) {
      mediaHTML = `<div class="dialog-cover"><img src="${esc(work.cover)}" alt="${esc(
        work.title
      )} 的封面"><span class="dialog-placeholder">视频还没放上来</span></div>`;
    } else {
      mediaHTML = `<div class="dialog-cover">${artSVG(
        work.art,
        work.palette
      )}<span class="dialog-placeholder">视频还没放上来</span></div>`;
    }

    media.innerHTML = mediaHTML;
    title.textContent = work.title || "未命名作品";
    meta.textContent = [work.category, work.year, work.duration].filter(Boolean).join(" · ");
    desc.textContent = work.desc || "";
    tags.innerHTML = (work.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join("");

    const externalLink = work.link || "";
    const githubLink = work.github || "";
    const linkItems = [];
    if (githubLink) {
      linkItems.push({ href: githubLink, label: "GitHub 仓库", icon: ICONS.github, primary: true });
    }
    if (biliLink) {
      linkItems.push({ href: biliLink, label: "去 B 站看", icon: ICONS.video });
    }
    if (externalLink) {
      linkItems.push({ href: externalLink, label: "更多细节", icon: ICONS.link });
    }

    if (links) {
      links.innerHTML = linkItems
        .map(
          (item) =>
            `<a class="dialog-link${item.primary ? " dialog-link--primary" : ""}" href="${esc(
              item.href
            )}" target="_blank" rel="noopener noreferrer"><span class="dialog-link__icon" aria-hidden="true">${
              item.icon
            }</span>${esc(item.label)}<span aria-hidden="true">↗</span></a>`
        )
        .join("");
      links.hidden = linkItems.length === 0;
    }

    if (dialog.open) dialog.close();
    dialog.showModal();
    document.body.classList.add("modal-open");
    $("#dialogClose")?.focus();

    const onClose = () => {
      media.innerHTML = "";
      document.body.classList.remove("modal-open");
      dialog.removeEventListener("close", onClose);
      if (opener && typeof opener.focus === "function") opener.focus();
    };
    dialog.addEventListener("close", onClose);
  }

  function setupDialog() {
    const dialog = $("#workDialog");
    if (!dialog) return;
    $("#dialogClose")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  /* ---------------------------------------------------------
     游戏页
     --------------------------------------------------------- */
  function renderGames() {
    const grid = $("#gamesGrid");
    if (!grid) return;

    const games = Array.isArray(SITE.games) ? SITE.games : [];
    const count = $("#gameCount");
    const meta = $(".arcade-meta");

    // 还没有游戏：显示占位卡
    if (games.length === 0) {
      if (meta) meta.hidden = true;
      if (count) count.textContent = "";
      grid.classList.add("is-empty");
      grid.innerHTML = placeholderCard(
        0,
        "第一台游戏机",
        "游戏介绍和试玩链接先空着，做好了往 js/config.js 的 games 里加一项。",
        " ghost-card--wide"
      );
      watchReveals(grid);
      return;
    }

    grid.innerHTML = games
      .map((game, index) => {
        const featured = index === 0;
        const tags = (game.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join("");
        const isPlayable = game.status !== "wip";
        let action = "";

        if (!isPlayable) {
          action = `<button class="btn btn--small" type="button" disabled>正在施工中</button>`;
        } else if (game.url) {
          action = `<a class="btn btn--small btn--primary" href="${esc(
            game.url
          )}" target="_blank" rel="noopener noreferrer">开始游戏<span class="btn__arrow" aria-hidden="true">${ARROW_UP_RIGHT}</span></a>`;
        } else {
          action = `<button class="btn btn--small" type="button" data-empty-game="${esc(
            game.title
          )}">先占个位 ✎</button>`;
        }

        if (game.github) {
          action += `<a class="btn btn--small btn--ghost" href="${esc(
            game.github
          )}" target="_blank" rel="noopener noreferrer">源码<span class="btn__arrow" aria-hidden="true">${ARROW_UP_RIGHT}</span></a>`;
        }

        return `<article class="game-card${featured ? " is-featured" : ""}" data-reveal style="--tilt:${
          index % 2 === 0 ? "-.45deg" : ".45deg"
        };--delay:${(index % 2) * 80}ms">
          <div class="game-media">
            ${mediaFor(game)}
            <span class="game-index" aria-hidden="true">0${index + 1}</span>
            <span class="game-status ${isPlayable ? "is-playable" : "is-wip"}">${
              isPlayable ? "可以玩" : "制作中"
            }</span>
            <span class="tape tape--top" aria-hidden="true"></span>
          </div>
          <div class="game-body">
            <p class="game-kicker">GAME 0${index + 1} <span>·</span> ${esc(game.platform || "")}</p>
            <h2 class="game-title">${esc(game.title)}<em>${esc(game.en || "")}</em></h2>
            <p class="game-desc">${esc(game.desc || "")}</p>
            ${tags ? `<ul class="tags">${tags}</ul>` : ""}
            <div class="game-actions">
              ${action}
              <span class="game-year">${esc(game.year || "")}</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    if (games.length > 1 && (games.length - 1) % 2 === 1) {
      grid.insertAdjacentHTML(
        "beforeend",
        `<article class="game-card game-card--soon" data-reveal style="--tilt:.55deg;--delay:80ms">
          <div class="soon-inner">
            <span class="doodle soon-doodle" aria-hidden="true">${DOODLES.gamepad}</span>
            <p class="game-kicker">NEXT MACHINE <span>·</span> SOON</p>
            <h2 class="game-title">下一台机器<br>正在组装中</h2>
            <p class="game-desc">有新游戏时，它会自己亮起来。</p>
            <span class="soon-tag">敬请期待 ✎</span>
          </div>
        </article>`
      );
    }

    if (count) {
      const playable = games.filter((game) => game.status !== "wip").length;
      count.textContent = `共 ${games.length} 台 · ${playable} 台可玩`;
    }

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-empty-game]");
      if (!button) return;
      showToast(`「${button.dataset.emptyGame}」还没上架，先逛逛别的吧～`);
    });

    watchReveals(grid);
  }

  /* ---------------------------------------------------------
     成长时间线（第四页）
     --------------------------------------------------------- */
  function renderTimeline() {
    const list = $("#timelineList");
    if (!list) return;

    const items = Array.isArray(SITE.timeline) ? SITE.timeline : [];

    if (items.length === 0) {
      list.classList.add("is-empty");
      list.innerHTML = `<li class="tl-item tl-item--ghost" data-reveal>
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-card tl-card--ghost">
          <p class="tl-card__year">YYYY</p>
          <h3 class="tl-card__title">第一笔还空着</h3>
          <p class="tl-card__desc">往 js/config.js 的 timeline 里加一条，这里就会长出一个节点。</p>
        </div>
      </li>`;
      watchReveals(list);
      return;
    }

    list.innerHTML = items
      .map((item, index) => {
        const cover = item.cover
          ? `<img class="tl-card__cover" src="${esc(item.cover)}" alt="" loading="lazy">`
          : "";
        const link = item.link
          ? `<a class="tl-card__link" href="${esc(
              item.link
            )}" target="_blank" rel="noopener noreferrer">${esc(
              item.linkLabel || "看看相关的东西"
            )}<span aria-hidden="true">↗</span></a>`
          : "";
        return `<li class="tl-item" data-reveal style="--delay:${(index % 3) * 80}ms">
          <span class="tl-dot" aria-hidden="true"></span>
          <div class="tl-card" style="--tilt:${index % 2 === 0 ? "-.4deg" : ".4deg"}">
            <p class="tl-card__year">${esc(item.year || "")}${
              item.tag ? `<span>${esc(item.tag)}</span>` : ""
            }</p>
            <h3 class="tl-card__title">${esc(item.title || "")}</h3>
            <p class="tl-card__desc">${esc(item.desc || "")}</p>
            ${cover}
            ${link}
          </div>
        </li>`;
      })
      .join("");

    watchReveals(list);
  }

  /* ---------------------------------------------------------
     简历按钮
     --------------------------------------------------------- */
  function setupResume() {
    const link = $("#resumeLink");
    if (!link) return;
    if (SITE.resume) {
      link.href = SITE.resume;
      link.removeAttribute("data-coming-soon");
      link.setAttribute("download", "");
      const label = link.querySelector("[data-resume-label]");
      if (label) label.textContent = "下载简历 PDF";
    }
  }

  /* ---------------------------------------------------------
     全局小交互
     --------------------------------------------------------- */
  function setupGlobalClicks() {
    document.addEventListener("click", (event) => {
      const social = event.target.closest("[data-empty-social]");
      if (social) {
        showToast(`${social.dataset.emptySocial} 的链接还没贴上来，稍后再来～`);
        return;
      }

      const deadLink = event.target.closest("[data-coming-soon]");
      if (deadLink) {
        event.preventDefault();
        showToast(deadLink.dataset.comingSoon || "这个入口还在画，马上就好～");
      }
    });
  }

  function setupNavHint() {
    $$(".site-nav a").forEach((link) => {
      if (link.getAttribute("aria-current") === "page") {
        link.setAttribute("aria-label", `${link.textContent.trim()}（当前页）`);
      }
    });
  }

  /* ---------------------------------------------------------
     启动
     --------------------------------------------------------- */
  renderDoodles();
  bindSiteText();
  renderSocials();
  renderWorks();
  renderGames();
  renderTimeline();
  setupDialog();
  setupEmailCopy();
  setupResume();
  setupGlobalClicks();
  setupNavHint();

  watchReveals(document);

  // 页面底部年份
  $$("[data-current-year]").forEach((el) => {
    el.textContent = String(YEAR);
  });
})();
