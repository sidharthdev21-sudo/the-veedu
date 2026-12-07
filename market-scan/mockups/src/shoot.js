// Renders the phone screens to PNG. Run from mockups/: node src/shoot.js
// Optional: CHROME_PATH=/path/to/chrome for a full Chrome/Chromium binary.
const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const exe = process.env.CHROME_PATH;
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const file = "file://" + path.resolve(__dirname, "screens.html");

  // Individual screens at 3x (1170 x 2532, phone resolution)
  const p = await browser.newPage({ viewport: { width: 1700, height: 1800 }, deviceScaleFactor: 3 });
  await p.goto(file + "?mode=screens");
  await p.waitForSelector("body[data-ready]");
  for (const el of await p.$$(".screen")) {
    const id = await el.getAttribute("id");
    await el.screenshot({ path: path.resolve(__dirname, "..", `${id}.png`) });
  }

  // Overview of all phones at 2x
  const g = await browser.newPage({ viewport: { width: 2100, height: 1000 }, deviceScaleFactor: 2 });
  await g.goto(file + "?mode=gallery");
  await g.waitForSelector("body[data-ready]");
  await g.screenshot({ path: path.resolve(__dirname, "..", "overview.png"), fullPage: true });
  const fonts = await g.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family));
  console.log("fonts loaded:", [...new Set(fonts)].join(", "));
  await browser.close();
})();
