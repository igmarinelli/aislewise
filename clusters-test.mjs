import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  p.setDefaultTimeout(4000);
  p.on("pageerror", console.log);
  await p.goto(process.argv[2] || "http://localhost:8791");
  const click = (id) => p.tap(`[data-act="${id}"]`);
  await click("store:2");
  await p.fill(
    "textarea",
    "dry pasta, marinara sauce, corn, black beans, frozen corn, fresh corn, milk",
  );
  await click("calculate");
  await p.waitForSelector(".trail");
  await p.waitForTimeout(400);
  await p.screenshot({ path: "/tmp/aw-clusters.png" });
  assert.deepEqual(
    await p.evaluate(() => trip.items.map((x) => title(stop(x)))),
    [
      "Pasta & sauces",
      "Pasta & sauces",
      "Canned goods",
      "Canned goods",
      "Frozen",
      "Produce",
      "Dairy",
    ],
  );
  await click("start");
  await click("tick:5");
  await click("next");
  await p.waitForTimeout(600);
  await p.screenshot({ path: "/tmp/aw-pasta.png" });
  await click("peek:16");
  await click("tick:2");
  await click("close");
  assert.equal(await p.innerText("main h1"), "Pasta & sauces");
  console.log("clusters pass");
} finally {
  await b.close();
}
