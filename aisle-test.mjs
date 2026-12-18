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
    "fresh corn,2 cans of corn,Salmon,Pasta — aisle 7,3x bananas,Whole milk,Frozen corn",
  );
  await click("calculate");
  await click("start");
  await click("overview");
  await click("address");
  await p.fill("#branch input", "Whole Foods on Main St");
  await click("saveBranch");
  await click("list");
  await click("change:1");
  await p.fill("#aisle", "7");
  await click("confirm");
  await p.waitForTimeout(400);
  await p.screenshot({ path: "/tmp/aw-WholeFoods.png" });
  await click("overview");
  await click("jump:107");
  assert.equal(await p.locator(".items .item").count(), 2);
  await p.reload();
  assert.equal(await p.innerText("main h1"), "Aisle 7");
  assert.deepEqual(
    await p.evaluate(() => {
      trip.items = parse("can corn,fresh corn,frozen corn");
      loadAisles();
      return trip.items.map(stop);
    }),
    [107, 3, 7],
  );
  console.log("verified");
} finally {
  await b.close();
}
