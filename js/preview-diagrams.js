// Original animated diagrams for the homepage project previews.
// Each builder returns { svg, render(t) } where t is the cycle position in
// [0, 1). render(1) draws the settled final state used for reduced motion.
// The drawings follow each case study's own architecture description.

import { phase, ease, mix, pointAt, SVG_NS } from "./motion.js";

const INK = "#282d27";
const SAGE = "#455c47";
const MUTED = "#62685e";
const LINE = "#6b745d";
const WASH = "#edf0e5";
const SOFT = "#e6ebdd";
const PAPER = "#fcfaf0";
const RULE = "#c9cfbf";

const FONT = `font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"`;

function build(markup, label, viewBox = "0 -4 280 183") {
  const holder = document.createElementNS(SVG_NS, "svg");
  holder.setAttribute("viewBox", viewBox);
  holder.setAttribute("class", "preview-diagram");
  holder.setAttribute("aria-hidden", "true");
  holder.setAttribute("focusable", "false");
  holder.innerHTML = markup;
  holder.dataset.label = label;
  const $ = (sel) => holder.querySelector(sel);
  const $$ = (sel) => Array.from(holder.querySelectorAll(sel));
  return { holder, $, $$ };
}

const show = (node, value) => node.setAttribute("opacity", value.toFixed(3));
const place = (node, p) => node.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);

/* ----------------------------------------------------------------------- */
/* Talks: Apple Watch → iPhone (on device) → Notion, with the ACK going back */
/* ----------------------------------------------------------------------- */
export function talksDiagram() {
  const { holder, $, $$ } = build(
    `
    <g fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4" stroke-linecap="round">
      <path id="t-send" d="M68 74 C 84 60, 96 60, 110 70"/>
      <path id="t-ack" d="M110 108 C 96 122, 82 122, 68 102"/>
      <path id="t-out" d="M168 88 C 182 78, 194 78, 206 84"/>
    </g>
    <text class="t-ack-label" x="89" y="132" text-anchor="middle" font-size="8.5" fill="${SAGE}" ${FONT} opacity="0">ACK</text>

    <g transform="translate(24 50)" stroke="${INK}" stroke-width="1.5">
      <rect x="11" y="-11" width="22" height="13" rx="3" fill="${WASH}"/>
      <rect x="11" y="50" width="22" height="13" rx="3" fill="${WASH}"/>
      <rect x="0" y="0" width="44" height="54" rx="12" fill="${PAPER}"/>
      <rect x="5" y="5" width="34" height="44" rx="8" fill="${WASH}" stroke="none"/>
      <circle class="t-rec" cx="22" cy="27" r="6" fill="${SAGE}" stroke="none"/>
      <circle class="t-rec-ring" cx="22" cy="27" r="9" fill="none" stroke="${SAGE}" stroke-width="1"/>
      <path class="t-watch-check" d="M15 27 l5 5 l9 -10" fill="none" stroke="${SAGE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    </g>
    <text x="46" y="134" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>Watch</text>

    <g transform="translate(110 34)" stroke="${INK}" stroke-width="1.5">
      <rect x="0" y="0" width="58" height="106" rx="11" fill="${PAPER}"/>
      <rect x="4.5" y="9" width="49" height="88" rx="4" fill="${WASH}" stroke="none"/>
      <rect x="22" y="3.5" width="14" height="3" rx="1.5" fill="${INK}" stroke="none"/>
      <g class="t-wave" stroke="${SAGE}" stroke-width="2" stroke-linecap="round" opacity="0">
        <line x1="14" x2="14" y1="49" y2="57"/><line x1="19" x2="19" y1="45" y2="61"/>
        <line x1="24" x2="24" y1="41" y2="65"/><line x1="29" x2="29" y1="46" y2="60"/>
        <line x1="34" x2="34" y1="43" y2="63"/><line x1="39" x2="39" y1="48" y2="58"/>
        <line x1="44" x2="44" y1="50" y2="56"/>
      </g>
      <g class="t-queue" opacity="0">
        <rect x="11" y="15" width="36" height="10" rx="5" fill="${SOFT}" stroke="none"/>
        <text x="29" y="22.6" text-anchor="middle" font-size="6.5" fill="${SAGE}" stroke="none" ${FONT}>queued</text>
      </g>
      <g class="t-lines" stroke="none" fill="${LINE}">
        <rect x="10" y="32" width="36" height="3" rx="1.5"/>
        <rect x="10" y="40" width="30" height="3" rx="1.5"/>
        <rect x="10" y="48" width="38" height="3" rx="1.5"/>
        <rect x="10" y="56" width="24" height="3" rx="1.5"/>
      </g>
      <g class="t-summary" stroke="none" opacity="0">
        <rect x="10" y="68" width="28" height="4" rx="2" fill="${INK}"/>
        <circle cx="12" cy="79" r="1.6" fill="${SAGE}"/><rect x="16" y="77.5" width="26" height="3" rx="1.5" fill="${LINE}"/>
        <circle cx="12" cy="86" r="1.6" fill="${SAGE}"/><rect x="16" y="84.5" width="20" height="3" rx="1.5" fill="${LINE}"/>
      </g>
    </g>
    <text x="139" y="156" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>iPhone · on device</text>

    <g transform="translate(206 50)" stroke="${INK}" stroke-width="1.5">
      <path d="M0 0 H40 L52 12 V70 H0 Z" fill="${PAPER}" stroke-linejoin="round"/>
      <path d="M40 0 V12 H52" fill="none" stroke-linejoin="round"/>
      <g class="t-blocks" stroke="none" fill="${LINE}">
        <rect x="8" y="18" width="26" height="4" rx="2" fill="${INK}"/>
        <rect x="8" y="29" width="34" height="3" rx="1.5"/>
        <rect x="8" y="37" width="30" height="3" rx="1.5"/>
        <rect x="8" y="45" width="36" height="3" rx="1.5"/>
      </g>
      <g class="t-done" opacity="0">
        <circle cx="44" cy="62" r="8" fill="${SAGE}" stroke="none"/>
        <path d="M40 62 l3 3 l5 -6" fill="none" stroke="${PAPER}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    <text x="232" y="134" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>Notion</text>

    <g class="t-packet" opacity="0">
      <rect x="-8" y="-5.5" width="16" height="11" rx="2.5" fill="${SAGE}"/>
      <path d="M-4.5 0 h1.5 l1.5 -3 l1.5 6 l1.5 -3 h1.5" fill="none" stroke="${PAPER}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <circle class="t-ack-dot" r="3.5" fill="${PAPER}" stroke="${SAGE}" stroke-width="1.5" opacity="0"/>
    <g class="t-page-packet" opacity="0">
      <rect x="-7" y="-5" width="14" height="10" rx="2" fill="${PAPER}" stroke="${SAGE}" stroke-width="1.25"/>
      <path d="M-4 -1.5 h8 M-4 1.5 h5" stroke="${SAGE}" stroke-width="1" stroke-linecap="round"/>
    </g>
    `,
    "Illustration of the pipeline",
  );

  const send = $("#t-send");
  const ack = $("#t-ack");
  const out = $("#t-out");
  const packet = $(".t-packet");
  const ackDot = $(".t-ack-dot");
  const pagePacket = $(".t-page-packet");
  const lines = $$(".t-lines rect");
  const blocks = $$(".t-blocks rect");

  function render(t) {
    const rec = 1 - phase(t, 0.12, 0.18);
    const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 16);
    show($(".t-rec"), rec * (0.75 + 0.25 * pulse));
    show($(".t-rec-ring"), rec * pulse * 0.8);

    const travel = ease(phase(t, 0.12, 0.32));
    show(packet, travel > 0 && travel < 1 ? 1 : 0);
    place(packet, pointAt(send, travel));

    show($(".t-wave"), phase(t, 0.3, 0.34) * (1 - phase(t, 0.5, 0.55)));
    show($(".t-queue"), phase(t, 0.31, 0.35) * (1 - phase(t, 0.6, 0.64)));

    const back = ease(phase(t, 0.36, 0.5));
    show(ackDot, back > 0 && back < 1 ? 1 : 0);
    place(ackDot, pointAt(ack, back));
    show($(".t-ack-label"), phase(t, 0.36, 0.4) * (1 - phase(t, 0.62, 0.68)));
    show($(".t-watch-check"), phase(t, 0.5, 0.54));

    lines.forEach((line, i) => show(line, phase(t, 0.52 + i * 0.03, 0.56 + i * 0.03)));
    show($(".t-summary"), phase(t, 0.66, 0.7));

    const upload = ease(phase(t, 0.72, 0.84));
    show(pagePacket, upload > 0 && upload < 1 ? 1 : 0);
    place(pagePacket, pointAt(out, upload));
    blocks.forEach((block, i) => show(block, phase(t, 0.83 + i * 0.025, 0.86 + i * 0.025)));
    show($(".t-done"), phase(t, 0.93, 0.96));
  }

  return { svg: holder, render, cycle: 5600 };
}

/* ----------------------------------------------------------------------- */
/* Devvy: three tools → one local daemon → one Discord presence               */
/* ----------------------------------------------------------------------- */
export function devvyDiagram() {
  const tools = [
    { name: "VS Code", y: 22 },
    { name: "OpenCode", y: 72 },
    { name: "Command Code", y: 122 },
  ];
  const toolMarkup = tools
    .map(
      (tool, i) => `
      <g class="d-tool" data-i="${i}" transform="translate(4 ${tool.y})">
        <rect width="98" height="30" rx="5" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
        <text x="8" y="19" font-size="9" fill="${INK}" ${FONT}>${tool.name}</text>
        <circle class="d-dot" cx="89" cy="15" r="3" fill="${SAGE}" stroke="${SAGE}" stroke-width="1.25"/>
      </g>
      <path class="d-edge" data-i="${i}" d="M102 ${tool.y + 15} C 114 ${tool.y + 15}, 112 87, 124 87" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>`,
    )
    .join("");

  const { holder, $, $$ } = build(
    `
    ${toolMarkup}
    <rect class="d-select" x="0" y="68" width="106" height="38" rx="8" fill="none" stroke="${SAGE}" stroke-width="1.75" opacity="0"/>
    <text class="d-ttl" x="53" y="65" text-anchor="middle" font-size="8" fill="${SAGE}" ${FONT} opacity="0">no heartbeat · TTL 15 s</text>

    <g transform="translate(124 62)">
      <rect width="60" height="50" rx="8" fill="${WASH}" stroke="${SAGE}" stroke-width="1.5"/>
      <text x="30" y="22" text-anchor="middle" font-size="10" fill="${INK}" ${FONT}>Devvy</text>
      <text x="30" y="35" text-anchor="middle" font-size="8" fill="${MUTED}" ${FONT}>daemon</text>
      <circle class="d-tick" cx="52" cy="8" r="3" fill="${SAGE}" opacity="0"/>
    </g>
    <path id="d-out" d="M184 87 H200" fill="none" stroke="${SAGE}" stroke-width="1.5"/>

    <g transform="translate(200 56)">
      <rect width="76" height="62" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="15" cy="18" r="7" fill="${SOFT}" stroke="${SAGE}" stroke-width="1.25"/>
      <text x="27" y="16" font-size="8.5" fill="${INK}" ${FONT}>my-project</text>
      <text class="d-state" x="27" y="27" font-size="8" fill="${SAGE}" ${FONT}>Thinking</text>
      <rect x="8" y="38" width="56" height="3" rx="1.5" fill="${RULE}"/>
      <rect x="8" y="46" width="40" height="3" rx="1.5" fill="${RULE}"/>
    </g>
    <text x="238" y="134" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>Discord</text>
    <text x="238" y="147" text-anchor="middle" font-size="8" fill="${MUTED}" ${FONT}>no prompts, code,</text>
    <text x="238" y="157" text-anchor="middle" font-size="8" fill="${MUTED}" ${FONT}>or full paths</text>

    ${tools.map((_, i) => `<circle class="d-beat" data-i="${i}" r="2.5" fill="${SAGE}" opacity="0"/>`).join("")}
    <circle class="d-send" r="3" fill="${SAGE}" opacity="0"/>
    `,
    "Illustration of the architecture",
  );

  const edges = $$(".d-edge");
  const beats = $$(".d-beat");
  const toolGroups = $$(".d-tool");
  const dots = $$(".d-dot");
  const select = $(".d-select");
  const state = $(".d-state");
  const outPath = $("#d-out");
  const sendDot = $(".d-send");

  // Scene A: all three alive; OpenCode wins on tool kind.
  // Scene B: OpenCode stops sending heartbeats, expires, Command Code wins.
  function render(t) {
    const openCodeAlive = t < 0.5;
    const expired = phase(t, 0.6, 0.66);
    const fadeIn = phase(t, 0.04, 0.1);
    const switchMove = ease(phase(t, 0.68, 0.76));
    const restart = 1 - phase(t, 0.95, 1);

    beats.forEach((beat, i) => {
      const alive = i !== 1 || openCodeAlive;
      const local = (t * 4 + i * 0.27) % 1;
      const visible = alive && local < 0.8 ? Math.sin((local / 0.8) * Math.PI) : 0;
      show(beat, visible * restart);
      place(beat, pointAt(edges[i], local / 0.8));
    });

    const chosen = t < 0.68 ? 1 : 2;
    edges.forEach((edge, i) => {
      const on = i === chosen && fadeIn > 0.5;
      edge.setAttribute("stroke", on ? SAGE : RULE);
      edge.setAttribute("stroke-width", on ? "1.75" : "1.25");
      edge.setAttribute("stroke-dasharray", on ? "none" : "3 4");
    });

    show(toolGroups[1], 1 - expired * 0.55);
    dots[1].setAttribute("fill", openCodeAlive ? SAGE : PAPER);
    show($(".d-ttl"), phase(t, 0.55, 0.6) * (1 - phase(t, 0.86, 0.9)));

    select.setAttribute("y", mix(68, 118, switchMove).toFixed(2));
    show(select, fadeIn * restart);

    const firstSend = phase(t, 0.1, 0.18);
    const secondSend = phase(t, 0.76, 0.84);
    const sending = firstSend > 0 && firstSend < 1 ? firstSend : secondSend > 0 && secondSend < 1 ? secondSend : -1;
    show(sendDot, sending >= 0 ? 1 : 0);
    if (sending >= 0) place(sendDot, pointAt(outPath, sending));
    show($(".d-tick"), (sending >= 0 ? 1 : 0) * 1);

    state.textContent = t < 0.84 ? "Thinking" : "Editing";
  }

  return { svg: holder, render, cycle: 9000, still: 0.9 };
}

/* ----------------------------------------------------------------------- */
/* Clage: a small network growing a node and a connection while the demo loads */
/* ----------------------------------------------------------------------- */
export function clageNetwork() {
  const inputs = [44, 88, 132].map((y) => ({ x: 58, y }));
  const outputs = [66, 110].map((y) => ({ x: 222, y }));
  const hidden = { x: 140, y: 64 };
  const direct = [
    [0, 0], [1, 0], [1, 1], [2, 1],
  ];
  const { holder, $, $$ } = build(
    `
    <g fill="none" stroke-linecap="round">
      ${direct
        .map(
          ([a, b], i) =>
            `<line class="c-edge" data-i="${i}" x1="${inputs[a].x}" y1="${inputs[a].y}" x2="${outputs[b].x}" y2="${outputs[b].y}" stroke="${LINE}" stroke-width="1.5"/>`,
        )
        .join("")}
      <path class="c-split-a" d="M${inputs[0].x} ${inputs[0].y} L${hidden.x} ${hidden.y}" stroke="${SAGE}" stroke-width="1.5"/>
      <path class="c-split-b" d="M${hidden.x} ${hidden.y} L${outputs[0].x} ${outputs[0].y}" stroke="${SAGE}" stroke-width="1.5"/>
      <path class="c-new" d="M${inputs[2].x} ${inputs[2].y} L${hidden.x} ${hidden.y}" stroke="${SAGE}" stroke-width="1.5" stroke-dasharray="4 3"/>
    </g>
    ${inputs.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="7" fill="${WASH}" stroke="${INK}" stroke-width="1.5"/>`).join("")}
    ${outputs.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="7" fill="${WASH}" stroke="${INK}" stroke-width="1.5"/>`).join("")}
    <circle class="c-hidden" cx="${hidden.x}" cy="${hidden.y}" r="7" fill="${SOFT}" stroke="${SAGE}" stroke-width="1.5"/>
    <circle class="c-signal" r="3" fill="${SAGE}" opacity="0"/>
    <circle class="c-signal" r="3" fill="${SAGE}" opacity="0"/>
    <text x="58" y="160" text-anchor="middle" font-size="8.5" fill="${MUTED}" ${FONT}>inputs</text>
    <text x="222" y="160" text-anchor="middle" font-size="8.5" fill="${MUTED}" ${FONT}>outputs</text>
    `,
    "Clage network",
  );

  const edges = $$(".c-edge");
  const splitA = $(".c-split-a");
  const splitB = $(".c-split-b");
  const fresh = $(".c-new");
  const hiddenNode = $(".c-hidden");
  const signals = $$(".c-signal");
  // Path lengths are measured on first render, once the SVG is in the document.
  let lengthA = 0;
  let lengthB = 0;
  let lengthN = 0;

  function render(t) {
    if (!lengthA) {
      lengthA = splitA.getTotalLength();
      lengthB = splitB.getTotalLength();
      lengthN = fresh.getTotalLength();
    }
    edges.forEach((edge, i) => show(edge, phase(t, i * 0.05, 0.12 + i * 0.05) * (i === 0 ? 1 - phase(t, 0.35, 0.42) : 1)));
    const grow = ease(phase(t, 0.38, 0.5));
    hiddenNode.setAttribute("r", (7 * grow).toFixed(2));
    show(hiddenNode, grow > 0 ? 1 : 0);
    splitA.setAttribute("stroke-dasharray", `${lengthA * grow} ${lengthA}`);
    splitB.setAttribute("stroke-dasharray", `${lengthB * grow} ${lengthB}`);
    const link = ease(phase(t, 0.58, 0.72));
    fresh.setAttribute("stroke-dasharray", link >= 1 ? "4 3" : `${lengthN * link} ${lengthN}`);
    show(fresh, link > 0 ? 1 : 0);

    signals.forEach((signal, i) => {
      const local = (t * 3 + i * 0.5) % 1;
      const onA = local < 0.5;
      const path = onA ? splitA : splitB;
      const p = pointAt(path, onA ? local * 2 : (local - 0.5) * 2);
      show(signal, grow >= 1 ? Math.sin(local * Math.PI) : 0);
      place(signal, p);
    });
  }

  // `once`: t keeps growing past 1, so the network builds once and the
  // signals keep travelling instead of the drawing resetting each cycle.
  return { svg: holder, render, cycle: 3000, once: true, still: 1.4 };
}

/* ----------------------------------------------------------------------- */
/* Nytr: the day's dining menu -> deterministic backend -> iPhone Today view  */
/* ----------------------------------------------------------------------- */
export function nytrDiagram() {
  const items = [36, 54, 72, 90, 108];
  const { holder, $, $$ } = build(
    `
    <g transform="translate(14 18)">
      <rect width="84" height="122" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <text x="10" y="17" font-size="9" fill="${INK}" ${FONT}>Dining menu</text>
      <path d="M10 24 H74" stroke="${RULE}" stroke-width="1"/>
      ${items
        .map(
          (y, i) => `<g class="n-item" opacity="0">
            <rect class="n-hl" x="5" y="${y - 7}" width="74" height="13" rx="3" fill="${SOFT}" opacity="0"/>
            <circle cx="12" cy="${y}" r="2.2" fill="${LINE}"/>
            <rect x="18" y="${y - 1.5}" width="${[44, 34, 50, 30, 40][i]}" height="3" rx="1.5" fill="${LINE}"/>
          </g>`,
        )
        .join("")}
    </g>
    <text x="56" y="160" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>Penn State dining</text>

    <path id="n-a" d="M98 66 C 108 66, 110 79, 118 79" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <path id="n-b" d="M162 79 C 170 79, 172 70, 182 70" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g transform="translate(118 62)">
      <rect width="44" height="34" rx="6" fill="${WASH}" stroke="${SAGE}" stroke-width="1.5"/>
      <text class="n-calc" x="22" y="21" text-anchor="middle" font-size="10" fill="${INK}" ${FONT}>Σ</text>
    </g>
    <text x="140" y="112" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>backend</text>

    <g transform="translate(182 14)">
      <rect width="66" height="130" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <rect x="5" y="10" width="56" height="112" rx="5" fill="${WASH}"/>
      <rect x="26" y="4" width="14" height="3" rx="1.5" fill="${INK}"/>
      <text x="11" y="25" font-size="9" fill="${INK}" ${FONT}>Today</text>
      <circle cx="33" cy="52" r="15" fill="none" stroke="${RULE}" stroke-width="4"/>
      <circle class="n-ring" cx="33" cy="52" r="15" fill="none" stroke="${SAGE}" stroke-width="4" stroke-linecap="round"
        transform="rotate(-90 33 52)" pathLength="1" stroke-dasharray="0 1"/>
      <rect x="11" y="78" width="44" height="3" rx="1.5" fill="${RULE}"/>
      <rect class="n-bar" x="11" y="78" width="0" height="3" rx="1.5" fill="${SAGE}"/>
      <rect x="11" y="86" width="44" height="3" rx="1.5" fill="${RULE}"/>
      <rect class="n-bar" x="11" y="86" width="0" height="3" rx="1.5" fill="${LINE}"/>
      <g class="n-rec" opacity="0">
        <rect x="9" y="96" width="48" height="18" rx="4" fill="${PAPER}" stroke="${SAGE}" stroke-width="1.25"/>
        <circle cx="16" cy="105" r="2.2" fill="${LINE}"/>
        <rect x="21" y="103.5" width="30" height="3" rx="1.5" fill="${LINE}"/>
      </g>
    </g>
    <text x="215" y="160" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>iPhone</text>

    <rect class="n-packet" x="-6" y="-4" width="12" height="8" rx="2" fill="${SAGE}" opacity="0"/>
    `,
    "Nytr flow",
  );
  const rows = $$(".n-item");
  const hl = $$(".n-hl");
  const pa = $("#n-a");
  const pb = $("#n-b");
  const packet = $(".n-packet");
  const bars = $$(".n-bar");
  const ring = $(".n-ring");
  const PICK = 1;

  function render(t) {
    rows.forEach((row, i) => show(row, phase(t, 0.02 + i * 0.04, 0.08 + i * 0.04)));
    hl.forEach((h, i) => show(h, i === PICK ? phase(t, 0.3, 0.36) * (1 - phase(t, 0.9, 0.96)) : 0));
    const a = ease(phase(t, 0.36, 0.48));
    const b = ease(phase(t, 0.54, 0.66));
    const moving = (a > 0 && a < 1) || (b > 0 && b < 1);
    show(packet, moving ? 1 : 0);
    if (a > 0 && a < 1) {
      const pt = pointAt(pa, a);
      packet.setAttribute("x", (pt.x - 6).toFixed(2));
      packet.setAttribute("y", (pt.y - 4).toFixed(2));
    } else if (b > 0 && b < 1) {
      const pt = pointAt(pb, b);
      packet.setAttribute("x", (pt.x - 6).toFixed(2));
      packet.setAttribute("y", (pt.y - 4).toFixed(2));
    }
    $(".n-calc").setAttribute("fill", t > 0.47 && t < 0.56 ? SAGE : INK);
    const fill = ease(phase(t, 0.66, 0.84)) * (1 - phase(t, 0.94, 1));
    ring.setAttribute("stroke-dasharray", `${(0.72 * fill).toFixed(3)} 1`);
    bars[0].setAttribute("width", (44 * 0.8 * fill).toFixed(2));
    bars[1].setAttribute("width", (44 * 0.55 * fill).toFixed(2));
    show($(".n-rec"), phase(t, 0.7, 0.76) * (1 - phase(t, 0.94, 1)));
  }

  return { svg: holder, render, cycle: 6200, still: 0.86 };
}


/* ----------------------------------------------------------------------- */
/* ScoutRAG: question -> coverage check -> fetch -> cited answer             */
/* ----------------------------------------------------------------------- */
export function scoutragDiagram() {
  const { holder, $, $$ } = build(
    `
    <g transform="translate(10 34)">
      <rect width="72" height="52" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <text x="36" y="24" text-anchor="middle" font-size="15" fill="${SAGE}" ${FONT}>?</text>
      <rect x="14" y="34" width="44" height="3" rx="1.5" fill="${LINE}"/>
      <rect x="20" y="41" width="32" height="3" rx="1.5" fill="${RULE}"/>
    </g>
    <text x="46" y="104" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>question</text>

    <path id="s-a" d="M82 60 C 94 60, 96 52, 106 52" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g transform="translate(106 28)">
      <rect width="62" height="48" rx="6" fill="${WASH}" stroke="${SAGE}" stroke-width="1.5"/>
      <text x="31" y="17" text-anchor="middle" font-size="8.5" fill="${INK}" ${FONT}>index</text>
      <rect x="10" y="25" width="42" height="4" rx="2" fill="${RULE}"/>
      <rect class="s-cover" x="10" y="25" width="0" height="4" rx="2" fill="${SAGE}"/>
      <text class="s-thin" x="31" y="42" text-anchor="middle" font-size="8" fill="${SAGE}" ${FONT} opacity="0">too thin</text>
    </g>
    <text x="137" y="94" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>coverage</text>

    <path id="s-fetch" d="M137 76 C 137 104, 112 112, 88 118" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g class="s-web" transform="translate(34 116)" opacity="0">
      <rect width="54" height="36" rx="5" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <path d="M0 10 H54" stroke="${RULE}"/>
      <circle cx="8" cy="5" r="1.8" fill="${LINE}"/><circle cx="15" cy="5" r="1.8" fill="${RULE}"/>
      <rect x="8" y="17" width="38" height="3" rx="1.5" fill="${LINE}"/>
      <rect x="8" y="24" width="28" height="3" rx="1.5" fill="${RULE}"/>
    </g>
    <text class="s-web-label" x="61" y="168" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT} opacity="0">live source</text>

    <path id="s-b" d="M168 52 C 180 52, 182 60, 194 60" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g transform="translate(194 30)">
      <rect width="76" height="72" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <g class="s-lines" fill="${LINE}">
        <rect x="10" y="14" width="48" height="3" rx="1.5"/>
        <rect x="10" y="24" width="54" height="3" rx="1.5"/>
        <rect x="10" y="34" width="40" height="3" rx="1.5"/>
      </g>
      <g class="s-cites" opacity="0">
        <circle cx="62" cy="15" r="6" fill="${SAGE}"/>
        <text x="62" y="18" text-anchor="middle" font-size="7" fill="${PAPER}" ${FONT}>1</text>
        <circle cx="62" cy="35" r="6" fill="${SAGE}"/>
        <text x="62" y="38" text-anchor="middle" font-size="7" fill="${PAPER}" ${FONT}>2</text>
      </g>
      <path class="s-check" d="M28 56 l7 7 l14 -15" fill="none" stroke="${SAGE}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    </g>
    <text x="232" y="120" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>cited answer</text>

    <rect class="s-packet" x="-6" y="-4" width="12" height="8" rx="2" fill="${SAGE}" opacity="0"/>
    `,
    "ScoutRAG flow",
  );
  const packet = $(".s-packet");
  const paths = [$("#s-a"), $("#s-fetch"), $("#s-b")];
  function render(t) {
    const cover = 0.25 + 0.75 * ease(phase(t, 0.52, 0.68));
    $(".s-cover").setAttribute("width", (42 * cover * phase(t, 0.08, 0.18)).toFixed(2));
    show($(".s-thin"), phase(t, 0.2, 0.26) * (1 - phase(t, 0.5, 0.58)));
    show($(".s-web"), phase(t, 0.34, 0.42));
    show($(".s-web-label"), phase(t, 0.34, 0.42));
    $$(".s-lines rect").forEach((line, i) => show(line, phase(t, 0.7 + i * 0.04, 0.76 + i * 0.04)));
    show($(".s-cites"), phase(t, 0.82, 0.88));
    show($(".s-check"), phase(t, 0.88, 0.94));
    const legs = [[0.02, 0.14, 0], [0.28, 0.44, 1], [0.6, 0.72, 2]];
    let moving = false;
    for (const [a, b, i] of legs) {
      const k = ease(phase(t, a, b));
      if (k > 0 && k < 1) {
        const pt = pointAt(paths[i], k);
        packet.setAttribute("x", (pt.x - 6).toFixed(2));
        packet.setAttribute("y", (pt.y - 4).toFixed(2));
        moving = true;
      }
    }
    show(packet, moving ? 1 : 0);
  }
  return { svg: holder, render, cycle: 6200, still: 0.95 };
}

/* ----------------------------------------------------------------------- */
/* Agendo: agent write -> snapshot -> undo restores rows                     */
/* ----------------------------------------------------------------------- */
export function agendoDiagram() {
  const rows = [0, 1, 2];
  const { holder, $, $$ } = build(
    `
    <g transform="translate(10 42)">
      <rect width="64" height="44" rx="7" fill="${WASH}" stroke="${SAGE}" stroke-width="1.5"/>
      <text x="32" y="20" text-anchor="middle" font-size="9.5" fill="${INK}" ${FONT}>AI agent</text>
      <text x="32" y="34" text-anchor="middle" font-size="8" fill="${MUTED}" ${FONT}>writes</text>
    </g>
    <text x="42" y="104" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>tracked</text>

    <path id="a-a" d="M74 64 H104" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g transform="translate(104 24)">
      <ellipse cx="42" cy="12" rx="42" ry="12" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <path d="M0 12 V78 C0 90, 84 90, 84 78 V12" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <path d="M0 36 C0 48, 84 48, 84 36" fill="none" stroke="${RULE}"/>
      <path d="M0 58 C0 70, 84 70, 84 58" fill="none" stroke="${RULE}"/>
      ${rows.map((i) => `<g class="a-row" transform="translate(14 ${30 + i * 20})">
        <rect width="56" height="9" rx="2" fill="${SOFT}"/>
        <rect class="a-before" x="4" y="3" width="34" height="3" rx="1.5" fill="${LINE}"/>
        <rect class="a-after" x="4" y="3" width="0" height="3" rx="1.5" fill="${SAGE}"/>
      </g>`).join("")}
    </g>
    <text x="146" y="122" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>Postgres</text>

    <g class="a-snap" transform="translate(202 30)" opacity="0">
      <rect width="66" height="48" rx="6" fill="${PAPER}" stroke="${SAGE}" stroke-width="1.5"/>
      <text x="33" y="18" text-anchor="middle" font-size="8.5" fill="${INK}" ${FONT}>snapshot</text>
      <rect x="12" y="26" width="42" height="3" rx="1.5" fill="${LINE}"/>
      <rect x="12" y="34" width="32" height="3" rx="1.5" fill="${RULE}"/>
    </g>
    <text class="a-snap-label" x="235" y="96" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT} opacity="0">before / after</text>

    <path id="a-undo" d="M228 108 C 196 148, 108 150, 76 112" fill="none" stroke="${SAGE}" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" opacity="0"/>
    <path class="a-undo-head" d="M84 104 l-9 7 l11 3" fill="none" stroke="${SAGE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    <text class="a-undo-label" x="152" y="166" text-anchor="middle" font-size="10" fill="${SAGE}" ${FONT} opacity="0">undo</text>
    <path class="a-check" d="M132 132 l8 8 l16 -17" fill="none" stroke="${SAGE}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>

    <rect class="a-packet" x="-6" y="-4" width="12" height="8" rx="2" fill="${SAGE}" opacity="0"/>
    `,
    "Agendo flow",
  );
  const packet = $(".a-packet");
  function render(t) {
    const write = ease(phase(t, 0.08, 0.22));
    const undo = ease(phase(t, 0.62, 0.82));
    const changed = write * (1 - undo);
    $$(".a-after").forEach((bar, i) => {
      bar.setAttribute("width", (44 * changed * (1 - i * 0.12)).toFixed(2));
    });
    show($(".a-snap"), phase(t, 0.28, 0.36));
    show($(".a-snap-label"), phase(t, 0.28, 0.36));
    show($("#a-undo"), phase(t, 0.56, 0.64));
    show($(".a-undo-head"), phase(t, 0.76, 0.82));
    show($(".a-undo-label"), phase(t, 0.56, 0.64) * (1 - phase(t, 0.9, 0.97)));
    show($(".a-check"), phase(t, 0.84, 0.9));
    const k = ease(phase(t, 0.02, 0.12));
    show(packet, k > 0 && k < 1 ? 1 : 0);
    if (k > 0 && k < 1) {
      const pt = pointAt($("#a-a"), k);
      packet.setAttribute("x", (pt.x - 6).toFixed(2));
      packet.setAttribute("y", (pt.y - 4).toFixed(2));
    }
  }
  return { svg: holder, render, cycle: 6200, still: 0.9 };
}

/* ----------------------------------------------------------------------- */
/* PyOpt: slow function -> LoRA rewrite -> run and score the speedup        */
/* ----------------------------------------------------------------------- */
export function pyoptDiagram() {
  const { holder, $, $$ } = build(
    `
    <g transform="translate(8 30)">
      <rect width="70" height="64" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <g fill="${LINE}">
        <rect x="10" y="12" width="42" height="3" rx="1.5"/>
        <rect x="16" y="21" width="44" height="3" rx="1.5"/>
        <rect x="16" y="30" width="34" height="3" rx="1.5"/>
        <rect x="16" y="39" width="46" height="3" rx="1.5"/>
        <rect x="10" y="48" width="30" height="3" rx="1.5"/>
      </g>
    </g>
    <text x="43" y="112" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>slow function</text>

    <path id="p-a" d="M78 62 H102" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g transform="translate(102 34)">
      <rect width="62" height="56" rx="8" fill="${WASH}" stroke="${SAGE}" stroke-width="1.5"/>
      <circle cx="20" cy="24" r="5" fill="none" stroke="${SAGE}" stroke-width="1.5"/>
      <circle cx="42" cy="24" r="5" fill="none" stroke="${SAGE}" stroke-width="1.5"/>
      <circle cx="31" cy="40" r="5" fill="${SAGE}"/>
      <path d="M24 27 L28 36 M38 27 L34 36 M25 24 H37" stroke="${SAGE}" stroke-width="1.25" fill="none"/>
      <text x="31" y="14" text-anchor="middle" font-size="8.5" fill="${INK}" ${FONT}>LoRA 4B</text>
    </g>
    <text x="133" y="108" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>rewrite</text>

    <path id="p-b" d="M164 62 H190" fill="none" stroke="${RULE}" stroke-width="1.25" stroke-dasharray="3 4"/>
    <g transform="translate(190 30)">
      <rect width="80" height="64" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <g class="p-lines" fill="${SAGE}">
        <rect x="10" y="12" width="46" height="3" rx="1.5"/>
        <rect x="16" y="23" width="38" height="3" rx="1.5"/>
        <rect x="10" y="34" width="28" height="3" rx="1.5"/>
      </g>
      <path class="p-check" d="M56 48 l6 6 l12 -13" fill="none" stroke="${SAGE}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    </g>
    <text x="230" y="112" text-anchor="middle" font-size="9.5" fill="${MUTED}" ${FONT}>run + score</text>

    <g transform="translate(43 128)">
      <text x="0" y="0" font-size="8.5" fill="${MUTED}" ${FONT}>before</text>
      <rect x="38" y="-7" width="150" height="6" rx="3" fill="${RULE}"/>
      <text x="0" y="18" font-size="8.5" fill="${SAGE}" ${FONT}>after</text>
      <rect class="p-after-bar" x="38" y="11" width="0" height="6" rx="3" fill="${SAGE}"/>
      <text class="p-speed" x="196" y="18" font-size="9.5" fill="${SAGE}" ${FONT} opacity="0">faster</text>
    </g>

    <rect class="p-packet" x="-6" y="-4" width="12" height="8" rx="2" fill="${SAGE}" opacity="0"/>
    `,
    "PyOpt flow",
  );
  const packet = $(".p-packet");
  const paths = [$("#p-a"), $("#p-b")];
  function render(t) {
    $$(".p-lines rect").forEach((line, i) => show(line, phase(t, 0.58 + i * 0.05, 0.64 + i * 0.05)));
    show($(".p-check"), phase(t, 0.76, 0.82));
    $(".p-after-bar").setAttribute("width", (52 * ease(phase(t, 0.8, 0.92))).toFixed(2));
    show($(".p-speed"), phase(t, 0.88, 0.94));
    const legs = [[0.04, 0.2, 0], [0.42, 0.56, 1]];
    let moving = false;
    for (const [a, b, i] of legs) {
      const k = ease(phase(t, a, b));
      if (k > 0 && k < 1) {
        const pt = pointAt(paths[i], k);
        packet.setAttribute("x", (pt.x - 6).toFixed(2));
        packet.setAttribute("y", (pt.y - 4).toFixed(2));
        moving = true;
      }
    }
    show(packet, moving ? 1 : 0);
  }
  return { svg: holder, render, cycle: 6200, still: 0.95 };
}

export const diagrams = { talks: talksDiagram, devvy: devvyDiagram, clage: clageNetwork, nytr: nytrDiagram, scoutrag: scoutragDiagram, agendo: agendoDiagram, pyopt: pyoptDiagram };
