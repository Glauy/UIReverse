#!/usr/bin/env node
/**
 * Full-scroll inspection helper for premium-ui-reverse.
 *
 * Usage:
 *   node scripts/audit_url.mjs <url> [--out <dir>] [--step 450] [--width 1440]
 *
 * Behavior:
 *   1. Detects if a local Chromium / chrome-headless-shell binary is available.
 *   2. If available, launches headless CDP session at <width>x900 (default 1440x900), scrolls from
 *      0% to 100% of scrollHeight in overlapping half-viewport increments (450px),
 *      triggers scroll reveals, captures viewport PNGs (if --out provided), and
 *      extracts DOM section metrics, sub-forms, typography, palette, sticky nodes,
 *      marquee integrity, broken images, and overflow diagnostics.
 *   3. If no headless browser is available, fetches raw HTML via HTTP(S) and
 *      outputs a structured [NO_BROWSER_STATIC_AUDIT] JSON summary marking
 *      dynamic scroll geometry as unknown rather than guessing.
 */

import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith("--"));
if (!url) {
  console.error("Usage: node scripts/audit_url.mjs <url> [--out <dir>] [--step 450]");
  process.exit(1);
}

const outIdx = args.indexOf("--out");
const outDir = outIdx !== -1 && args[outIdx + 1] ? path.resolve(args[outIdx + 1]) : null;
const stepIdx = args.indexOf("--step");
const stepPx = stepIdx !== -1 && args[stepIdx + 1] ? Number(args[stepIdx + 1]) || 450 : 450;
const widthIdx = args.indexOf("--width");
const vpWidth = widthIdx !== -1 && args[widthIdx + 1] ? Number(args[widthIdx + 1]) || 1440 : 1440;

const CANDIDATE_BROWSERS = [
  process.env.CHROME_PATH,
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

function findPlaywrightBinary() {
  const roots = [
    "/ms-playwright",
    "/root/.cache/ms-playwright",
    path.join(process.env.HOME || "", ".cache/ms-playwright"),
  ];
  const targets = new Set(["chrome-headless-shell", "chrome"]);
  function walk(dir, depth) {
    if (depth > 4 || !fs.existsSync(dir)) return null;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isFile() && targets.has(entry.name)) return full;
      if (entry.isDirectory()) {
        const hit = walk(full, depth + 1);
        if (hit) return hit;
      }
    }
    return null;
  }
  for (const r of roots) {
    const found = walk(r, 0);
    if (found) return found;
  }
  return null;
}

const browserBin = CANDIDATE_BROWSERS.find((p) => fs.existsSync(p)) || findPlaywrightBinary();

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function runBrowserAudit(bin) {
  const port = 9333 + Math.floor(Math.random() * 200);
  const child = spawn(
    bin,
    [
      "--headless",
      "--no-sandbox",
      "--disable-gpu",
      `--remote-debugging-port=${port}`,
      `--window-size=${vpWidth},900`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        const list = await res.json();
        const page = list.find((t) => t.type === "page");
        if (page) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch {
        // retry
      }
      await sleep(150);
    }
    if (!wsUrl) throw new Error("CDP connection timeout");

    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => {
      ws.onopen = res;
      ws.onerror = rej;
    });

    let id = 1;
    const pending = new Map();
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    };
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const cur = id++;
        pending.set(cur, { resolve, reject });
        ws.send(JSON.stringify({ id: cur, method, params }));
      });

    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", {
      width: vpWidth,
      height: 900,
      deviceScaleFactor: 1,
      mobile: vpWidth <= 600,
    });
    await send("Page.navigate", { url });
    await sleep(2200);

    const metricsRes = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `({
        title: document.title,
        scrollHeight: document.body.scrollHeight,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      })`,
    });
    const metrics = metricsRes.result.value;

    const slices = [];
    if (outDir) fs.mkdirSync(outDir, { recursive: true });

    const MOTION_SELECTOR = "[data-framer-name], [data-reveal], header, main > section, main > div, main ul, section, section h2, section article, [style*=transform], [class*=marquee], [class*=ticker], [class*=ribbon], [class*=orbit], [class*=track]";

    // 1. Capture pre-scroll baseline & time-domain idle motion at y = 0 (detects orbital wheels, marquees, ambient keyframe loops)
    const preMotionRes = await send("Runtime.evaluate", {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        const candidates = Array.from(document.querySelectorAll(${JSON.stringify(MOTION_SELECTOR)})).slice(0, 280);
        const snap0 = candidates.map((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return {
            el,
            name: el.getAttribute("data-framer-name") || el.className.toString().slice(0, 36),
            tag: el.tagName.toLowerCase(),
            text: (el.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 32),
            yDoc: Math.round(r.top + window.scrollY),
            op: cs.opacity,
            tf: cs.transform
          };
        });
        await new Promise((r) => setTimeout(r, 850));
        const idleContinuousMotion = [];
        snap0.forEach((s) => {
          const cs = getComputedStyle(s.el);
          if (cs.transform !== s.tf || cs.opacity !== s.op) {
            idleContinuousMotion.push({
              tag: s.tag,
              name: s.name || null,
              text: s.text || null,
              yDoc: s.yDoc,
              sample0: { op: Number(Number(s.op).toFixed(2)), tf: s.tf },
              sample1: { op: Number(Number(cs.opacity).toFixed(2)), tf: cs.transform }
            });
          }
        });
        const appearIds = Array.from(document.querySelectorAll("[data-framer-appear-id], [data-reveal]")).map((el) => ({
          id: el.getAttribute("data-framer-appear-id") || el.getAttribute("data-reveal"),
          name: el.getAttribute("data-framer-name") || el.className.toString().slice(0, 28),
          text: (el.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 32),
          yDoc: Math.round(el.getBoundingClientRect().top + window.scrollY)
        }));
        const waapi = document.getAnimations({ subtree: true }).slice(0, 18).map((a) => {
          const t = a.effect && a.effect.target;
          return {
            name: a.animationName || a.id || "waapi",
            state: a.playState,
            tag: t ? t.tagName.toLowerCase() : null,
            text: t && t.innerText ? t.innerText.trim().slice(0, 24) : null
          };
        });
        return {
          idleContinuousMotion: idleContinuousMotion.slice(0, 24),
          appearStaggerCount: appearIds.length,
          appearStaggers: appearIds.slice(0, 12),
          waapiActive: waapi,
          __baseline: snap0.map((s) => ({ op0: s.op, tf0: s.tf, yDoc: s.yDoc, tag: s.tag, name: s.name, text: s.text }))
        };
      })()`,
    });
    const preMotion = preMotionRes.result.value || {};

    // 1B. Active Pointer Sweep & Dwell Audit (detects pointer-following hero fluid canvases, SVG masks, spotlight/clip reveals)
    const pointerTargetSelectors = "[data-framer-name], canvas, svg mask, svg clipPath, [data-fluid-reveal], [data-hover-reveal], header, main > section:first-child *";
    await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        window.__auditPtrSnap0 = Array.from(document.querySelectorAll(${JSON.stringify(pointerTargetSelectors)})).slice(0, 180).map((el) => {
          const cs = getComputedStyle(el);
          return {
            tag: el.tagName.toLowerCase(),
            cls: el.className?.toString?.().slice(0, 36) || "",
            op: cs.opacity,
            tf: cs.transform,
            clip: cs.clipPath,
            mask: cs.maskImage || cs.webkitMaskImage || "none",
            dAttr: el.tagName.toLowerCase() === "path" ? (el.getAttribute("d") || "").slice(0, 64) : ""
          };
        });
      })()`,
    });
    const motionScreenshots = [];
    const sweepPts = [
      [Math.round(vpWidth * 0.28), 320],
      [Math.round(vpWidth * 0.42), 360],
      [Math.round(vpWidth * 0.56), 340],
      [Math.round(vpWidth * 0.68), 310],
    ];
    for (const [px, py] of sweepPts) {
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: px, y: py, buttons: 0 });
      await sleep(75);
    }
    await sleep(160);
    const ptrDeltaRes = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const els = Array.from(document.querySelectorAll(${JSON.stringify(pointerTargetSelectors)})).slice(0, 180);
        const snap0 = window.__auditPtrSnap0 || [];
        const hoverReactiveSample = [];
        let hoverReactiveCount = 0;
        els.forEach((el, i) => {
          const prev = snap0[i];
          if (!prev) return;
          const cs = getComputedStyle(el);
          const curClip = cs.clipPath;
          const curMask = cs.maskImage || cs.webkitMaskImage || "none";
          const curD = el.tagName.toLowerCase() === "path" ? (el.getAttribute("d") || "").slice(0, 64) : "";
          if (cs.opacity !== prev.op || cs.transform !== prev.tf || curClip !== prev.clip || curMask !== prev.mask || curD !== prev.dAttr) {
            hoverReactiveCount++;
            if (hoverReactiveSample.length < 10) {
              hoverReactiveSample.push({
                tag: prev.tag,
                cls: prev.cls || null,
                changed: [
                  cs.opacity !== prev.op ? "opacity" : null,
                  cs.transform !== prev.tf ? "transform" : null,
                  curClip !== prev.clip ? "clipPath" : null,
                  curMask !== prev.mask ? "maskImage" : null,
                  curD !== prev.dAttr ? "svgPath" : null
                ].filter(Boolean)
              });
            }
          }
        });
        const heroCanvases = Array.from(document.querySelectorAll("canvas"))
          .map((c) => {
            const r = c.getBoundingClientRect();
            return {
              width: Math.round(r.width),
              height: Math.round(r.height),
              yDoc: Math.round(r.top + window.scrollY),
              cls: c.className?.toString?.().slice(0, 36) || null
            };
          })
          .filter((c) => c.width > 120 && c.height > 120);
        return { hoverReactiveCount, hoverReactiveSample, heroCanvases };
      })()`,
    });
    const pointerRevealAudit = ptrDeltaRes.result.value || { hoverReactiveCount: 0, hoverReactiveSample: [], heroCanvases: [] };
    if (outDir && vpWidth >= 900 && (pointerRevealAudit.heroCanvases.length > 0 || pointerRevealAudit.hoverReactiveCount > 0)) {
      const sweepShot = await send("Page.captureScreenshot", { format: "png" });
      const sweepFile = path.join(outDir, "motion-hover-sweep.png");
      fs.writeFileSync(sweepFile, Buffer.from(sweepShot.data, "base64"));
      motionScreenshots.push(sweepFile);
      await sleep(1750);
      const holdShot = await send("Page.captureScreenshot", { format: "png" });
      const holdFile = path.join(outDir, "motion-hover-hold.png");
      fs.writeFileSync(holdFile, Buffer.from(holdShot.data, "base64"));
      motionScreenshots.push(holdFile);
    }

    const scrollReactiveMap = new Map();

    let idx = 0;
    for (let y = 0; y < metrics.scrollHeight; y += stepPx) {
      await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${y})` });
      await sleep(450);
      // Sample mid-scroll reactive transform/opacity deltas & mid-page idle tickers
      const deltaRes = await send("Runtime.evaluate", {
        returnByValue: true,
        expression: `(() => {
          const candidates = Array.from(document.querySelectorAll(${JSON.stringify(MOTION_SELECTOR)})).slice(0, 280);
          return candidates.map((el, i) => {
            const cs = getComputedStyle(el);
            return { i, op: cs.opacity, tf: cs.transform };
          });
        })()`,
      });
      const curList = deltaRes.result.value || [];
      (preMotion.__baseline || []).forEach((b, i) => {
        const cur = curList[i];
        if (!cur) return;
        if (cur.op !== b.op0 || cur.tf !== b.tf0) {
          if (!scrollReactiveMap.has(i)) {
            scrollReactiveMap.set(i, {
              tag: b.tag,
              name: b.name || null,
              text: b.text || null,
              yDoc: b.yDoc,
              atY0: { op: Number(Number(b.op0).toFixed(2)), tf: b.tf0 },
              samples: []
            });
          }
          const rec = scrollReactiveMap.get(i);
          if (rec.samples.length < 3) {
            rec.samples.push({ y, op: Number(Number(cur.op).toFixed(2)), tf: cur.tf });
          }
        }
      });

      if (outDir) {
        const shot = await send("Page.captureScreenshot", { format: "png" });
        const file = path.join(outDir, `slice-${String(idx).padStart(2, "0")}-y${y}.png`);
        fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
        slices.push(file);
      }
      idx++;
    }

    // 1C. Direct Manipulation / Drag Physics Probe (inspects target + descendant tiles + captures visual before/after on desktop)
    const dragTargetsRes = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const cands = Array.from(document.querySelectorAll("*")).filter((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          if (r.width < 28 || r.height < 28) return false;
          return cs.cursor === "grab" || cs.cursor === "grabbing" || cs.touchAction === "none" || el.hasAttribute("data-draggable");
        });
        window.__auditDragEls = cands.slice(0, 12);
        return cands.slice(0, 12).map((el, i) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return {
            i,
            tag: el.tagName.toLowerCase(),
            cls: el.className?.toString?.().slice(0, 36) || null,
            yDoc: Math.round(r.top + window.scrollY),
            cursor: cs.cursor,
            touchAction: cs.touchAction
          };
        });
      })()`,
    });
    const dragCandidates = dragTargetsRes.result.value || [];
    const dragVerified = [];
    for (let dc = 0; dc < Math.min(2, dragCandidates.length); dc++) {
      const boxRes = await send("Runtime.evaluate", {
        returnByValue: true,
        expression: `(() => {
          const el = (window.__auditDragEls || [])[${dc}];
          if (!el) return null;
          el.scrollIntoView({ block: "center", behavior: "instant" });
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const kids = Array.from(el.querySelectorAll("*")).slice(0, 10).map((k) => getComputedStyle(k).transform);
          return {
            cx: Math.round(r.left + r.width / 2),
            cy: Math.round(r.top + r.height / 2),
            tf0: cs.transform,
            left0: cs.left,
            top0: cs.top,
            kids0: kids
          };
        })()`,
      });
      await sleep(220);
      const box = boxRes.result.value;
      if (box && box.cx > 0 && box.cy > 0) {
        if (outDir && vpWidth >= 900 && dc === 0) {
          const beforeShot = await send("Page.captureScreenshot", { format: "png" });
          const beforeFile = path.join(outDir, "motion-drag-before.png");
          fs.writeFileSync(beforeFile, Buffer.from(beforeShot.data, "base64"));
          motionScreenshots.push(beforeFile);
        }
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.cx, y: box.cy });
        await send("Input.dispatchMouseEvent", { type: "mousePressed", x: box.cx, y: box.cy, button: "left", clickCount: 1 });
        await sleep(60);
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.cx + 150, y: box.cy + 45, button: "left", buttons: 1 });
        await sleep(160);
        if (outDir && vpWidth >= 900 && dc === 0) {
          const afterShot = await send("Page.captureScreenshot", { format: "png" });
          const afterFile = path.join(outDir, "motion-drag-after.png");
          fs.writeFileSync(afterFile, Buffer.from(afterShot.data, "base64"));
          motionScreenshots.push(afterFile);
        }
        const midRes = await send("Runtime.evaluate", {
          returnByValue: true,
          expression: `(() => {
            const el = (window.__auditDragEls || [])[${dc}];
            if (!el) return null;
            const cs = getComputedStyle(el);
            const kids1 = Array.from(el.querySelectorAll("*")).slice(0, 10).map((k) => getComputedStyle(k).transform);
            return { tf1: cs.transform, left1: cs.left, top1: cs.top, kids1 };
          })()`,
        });
        await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: box.cx + 150, y: box.cy + 45, button: "left", clickCount: 1 });
        const mid = midRes.result.value;
        const kidChanged = mid && (mid.kids1 || []).some((t, idx) => t !== (box.kids0 || [])[idx]);
        if (mid && (mid.tf1 !== box.tf0 || mid.left1 !== box.left0 || mid.top1 !== box.top0 || kidChanged)) {
          dragVerified.push({
            cls: dragCandidates[dc].cls,
            tfBefore: box.tf0,
            tfAfterDrag: mid.tf1,
            descendantTransformDelta: Boolean(kidChanged)
          });
        }
      }
    }

    // Reset to top cleanly (reload or scroll top) for clean DOM summary
    await send("Runtime.evaluate", { expression: `window.scrollTo(0, 0)` });
    await sleep(250);

    const domRes = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const bodyStyle = getComputedStyle(document.body);
        const h1 = document.querySelector("h1");
        const h1Style = h1 ? getComputedStyle(h1) : null;
        const h1Rect = h1 ? h1.getBoundingClientRect() : null;
        const header = document.querySelector("header, nav");
        const footer = document.querySelector("footer");

        const brokenImgs = Array.from(document.querySelectorAll("img"))
          .filter((img) => {
            const r = img.getBoundingClientRect();
            return (r.width > 0 || r.height > 0 || img.getAttribute("src")) && (!img.complete || img.naturalWidth === 0);
          })
          .map((img) => ({ src: img.getAttribute("src"), alt: img.alt || null }));

        const stickyNodes = [];
        const stickyAncestorClipViolations = [];
        const stickyParentMap = new Map();
        Array.from(document.querySelectorAll("*"))
          .filter((n) => getComputedStyle(n).position === "sticky")
          .slice(0, 16)
          .forEach((n) => {
            const r = n.getBoundingClientRect();
            const parent = n.parentElement;
            const pr = parent ? parent.getBoundingClientRect() : null;
            let groupId = null;
            if (parent) {
              if (!stickyParentMap.has(parent)) {
                stickyParentMap.set(parent, {
                  id: stickyParentMap.size + 1,
                  tag: parent.tagName.toLowerCase(),
                  name: parent.getAttribute("data-framer-name") || parent.className.toString().slice(0, 32) || null,
                  parentHeight: pr ? Math.round(pr.height) : 0,
                  stickyChildren: []
                });
              }
              const g = stickyParentMap.get(parent);
              groupId = g.id;
              g.stickyChildren.push((n.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 24));
            }
            stickyNodes.push({
              tag: n.tagName.toLowerCase(),
              name: n.getAttribute("data-framer-name") || n.className.toString().slice(0, 28) || null,
              text: (n.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 36),
              topStyle: getComputedStyle(n).top,
              zIndex: getComputedStyle(n).zIndex,
              height: Math.round(r.height),
              parentHeight: pr ? Math.round(pr.height) : 0,
              parentGroupId: groupId,
              travelPx: pr ? Math.max(0, Math.round(pr.height - r.height)) : 0,
              yDoc: Math.round(r.top + window.scrollY)
            });
            let p = n.parentElement;
            while (p && p !== document.documentElement) {
              const pcs = getComputedStyle(p);
              if ([pcs.overflow, pcs.overflowX, pcs.overflowY].includes("hidden")) {
                stickyAncestorClipViolations.push({
                  stickyText: (n.innerText || "").trim().slice(0, 24),
                  ancestorTag: p.tagName.toLowerCase(),
                  ancestorClass: p.className.toString().slice(0, 32),
                  overflow: pcs.overflow + " / x:" + pcs.overflowX + " / y:" + pcs.overflowY
                });
              }
              p = p.parentElement;
            }
          });
        const stickyDeckGroups = Array.from(stickyParentMap.values()).filter((g) => g.stickyChildren.length >= 2);

        const marqueeIntegrity = Array.from(document.querySelectorAll("[class*=marquee], [class*=ticker], [class*=ribbon], [class*=track], ul[data-framer-name], div[data-framer-name*=Marquee], div[data-framer-name*=Ticker]"))
          .filter((el) => {
            const cs = getComputedStyle(el);
            return el.children.length >= 2 && (cs.animationName !== "none" || (el.parentElement && ["hidden", "clip"].includes(getComputedStyle(el.parentElement).overflow)));
          })
          .slice(0, 12)
          .map((el) => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            const pcs = el.parentElement ? getComputedStyle(el.parentElement) : null;
            const txt = (el.innerText || "").trim().replace(/\\s+/g, " ");
            const hasDingbatFallback = /[✦✧★✸❋✴]/u.test(txt);
            const hasOuterMask = pcs && pcs.maskImage && pcs.maskImage !== "none";
            return {
              tag: el.tagName.toLowerCase(),
              className: el.className.toString().slice(0, 40) || null,
              childrenCount: el.children.length,
              trackWidth: Math.round(r.width),
              viewportWidth: window.innerWidth,
              animationName: cs.animationName,
              singleGroupVoidRisk: cs.animationName !== "none" && r.width < window.innerWidth * 1.8,
              rawDingbatChars: hasDingbatFallback,
              outerMaskFadeWarning: Boolean(hasOuterMask),
              yDoc: Math.round(r.top + window.scrollY),
              sampleText: txt.slice(0, 52)
            };
          });

        const blocks = Array.from(document.querySelectorAll("header, main > section, main > div, body > section, footer"))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.height >= 48 && r.width >= 200;
          })
          .slice(0, 32)
          .map((el, i) => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            const headings = Array.from(el.querySelectorAll("h1,h2,h3")).map((h) => h.innerText.trim().replace(/\\s+/g, " ").slice(0, 60));
            const stickyCount = Array.from(el.querySelectorAll("*")).filter((n) => getComputedStyle(n).position === "sticky").length;
            const imgCount = el.querySelectorAll("img").length;
            const svgCount = el.querySelectorAll("svg").length;
            const forms = el.querySelectorAll("form, input, textarea").length;
            const dividers = el.querySelectorAll("hr").length;
            return {
              index: i + 1,
              tag: el.tagName.toLowerCase(),
              className: el.className.toString().slice(0, 32) || null,
              top: Math.round(r.top + window.scrollY),
              height: Math.round(r.height),
              bg: cs.backgroundColor,
              position: cs.position,
              stickyChildren: stickyCount,
              imgCount,
              svgCount,
              forms,
              dividers,
              headings: headings.slice(0, 4)
            };
          });
        const h2Nodes = Array.from(document.querySelectorAll("h2")).filter((n) => n.getBoundingClientRect().width > 0);
        const h2Sample = h2Nodes.slice(0, 6).map((n) => {
          const cs = getComputedStyle(n);
          return {
            text: (n.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 32),
            fontSize: cs.fontSize,
            fontWeight: cs.fontWeight,
            lineHeight: cs.lineHeight
          };
        });
        const h3Nodes = Array.from(document.querySelectorAll("h3")).filter((n) => n.getBoundingClientRect().width > 0);
        const h3Sample = h3Nodes.slice(0, 4).map((n) => {
          const cs = getComputedStyle(n);
          return {
            text: (n.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 32),
            fontSize: cs.fontSize,
            fontWeight: cs.fontWeight
          };
        });
        const frostedSamples = Array.from(document.querySelectorAll("*"))
          .filter((n) => {
            const cs = getComputedStyle(n);
            return cs.backdropFilter && cs.backdropFilter !== "none" && n.getBoundingClientRect().width > 60;
          })
          .slice(0, 6)
          .map((n) => {
            const cs = getComputedStyle(n);
            return { bg: cs.backgroundColor, blur: cs.backdropFilter, radius: cs.borderRadius };
          });
        const outerFrames = Array.from(document.querySelectorAll("section, footer, [data-framer-name]"))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            const s = getComputedStyle(el);
            return r.width >= 1150 && r.height >= 260 && (parseFloat(s.paddingTop) >= 80 || parseFloat(s.paddingBottom) >= 80 || r.left >= 28);
          })
          .slice(0, 12)
          .map((el) => {
            const r = el.getBoundingClientRect();
            const s = getComputedStyle(el);
            return {
              name: el.getAttribute("data-framer-name") || el.className.toString().slice(0, 28) || el.tagName.toLowerCase(),
              w: Math.round(r.width),
              x: Math.round(r.left),
              h: Math.round(r.height),
              pad: s.padding
            };
          });
        return {
          mode: "live_browser_full_scroll",
          url: location.href,
          title: document.title,
          scrollHeight: document.body.scrollHeight,
          scrollWidth: document.documentElement.scrollWidth,
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          aspectRatioHeightToWidth: Number((document.body.scrollHeight / 1440).toFixed(2)),
          brokenImages: { count: brokenImgs.length, samples: brokenImgs.slice(0, 6) },
          stickyAncestorClipViolations,
          bodyBg: bodyStyle.backgroundColor,
          bodyColor: bodyStyle.color,
          bodyFont: bodyStyle.fontFamily,
          bodySize: bodyStyle.fontSize,
          h1Text: h1 ? h1.innerText.trim().slice(0, 80) : null,
          h1Font: h1Style ? h1Style.fontFamily : null,
          h1Size: h1Style ? h1Style.fontSize : null,
          h1Weight: h1Style ? h1Style.fontWeight : null,
          h1BleedRatio: h1Rect ? Number((h1Rect.width / window.innerWidth).toFixed(2)) : null,
          spatialScale: {
            h2Sample,
            h3Sample,
            frostedSamples,
            outerFrames
          },
          headerHeight: header ? Math.round(header.getBoundingClientRect().height) : null,
          footerHeight: footer ? Math.round(footer.getBoundingClientRect().height) : null,
          stickyNodes,
          stickyDeckGroups,
          marqueeIntegrity,
          scriptSources: Array.from(document.querySelectorAll("script[src]")).map((s) => s.src).slice(0, 24),
          sections: blocks
        };
      })()`,
    });

    ws.close();
    const { __baseline, ...cleanPreMotion } = preMotion;
    const motionAudit = {
      ...cleanPreMotion,
      pointerRevealAudit,
      dragAudit: {
        dragCandidateCount: dragCandidates.length,
        draggableVerifiedCount: dragVerified.length,
        dragCandidates: dragCandidates.slice(0, 8),
        dragVerified
      },
      scrollReactiveCount: scrollReactiveMap.size,
      scrollReactiveSample: Array.from(scrollReactiveMap.values()).slice(0, 28)
    };
    const report = { ...domRes.result.value, motionAudit, screenshots: slices, motionScreenshots };
    if (outDir) {
      fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify(report, null, 2));
    }
    console.log(JSON.stringify(report, null, 2));
  } finally {
    child.kill("SIGKILL");
  }
}

async function runStaticAudit() {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; UIReverseAudit/1.0)" },
  });
  const html = await res.text();
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const headings = [...html.matchAll(/<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => ({
    tag: m[1].toLowerCase(),
    text: strip(m[2]).slice(0, 100),
  }));
  const colors = [...new Set(html.match(/#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)/g) || [])].slice(0, 30);
  const fonts = [...new Set([...html.matchAll(/font-family:\s*([^;}"']+)/gi)].map((m) => m[1].trim()))].slice(0, 15);
  const imgSrcs = [...new Set([...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1]))].slice(0, 40);

  const report = {
    mode: "NO_BROWSER_STATIC_AUDIT",
    warning: "Headless browser unavailable in environment. Scroll reveals, sticky states, exact coordinates, and computed styles are marked unknown; inspect extracted headings/DOM carefully and verify visually when rendered.",
    url,
    httpStatus: res.status,
    title: titleMatch ? strip(titleMatch[1]) : null,
    htmlBytes: html.length,
    headings,
    observedColorsSample: colors,
    observedFontsSample: fonts,
    imageCount: imgSrcs.length,
    sampleImages: imgSrcs.slice(0, 15),
  };
  if (outDir) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify(report, null, 2));
  }
  console.log(JSON.stringify(report, null, 2));
}

if (browserBin) {
  runBrowserAudit(browserBin).catch((err) => {
    console.error("Browser audit failed, falling back to static audit:", err.message);
    return runStaticAudit();
  });
} else {
  runStaticAudit().catch((err) => {
    console.error("Static audit failed:", err.message);
    process.exit(1);
  });
}
