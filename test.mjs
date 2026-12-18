import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  await Promise.all(
    [320, 390, 430, 1280].map(async (width) => {
      const p = await browser.newPage({
        isMobile: width < 500,
        hasTouch: true,
        viewport: { width, height: width === 320 ? 568 : 844 },
      });
      p.setDefaultTimeout(4500);
      p.on("pageerror", console.error);
      await p.goto(process.argv[2] || "http://localhost:8791");
      const click = (a) => p.tap(`[data-act="${a}"]`),
        snap = async (page) => {
          await p.waitForSelector(`[data-page=${page}]`);
          await p.waitForTimeout(350);
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          );
          await p.screenshot({ path: `/tmp/aw-${width}-${page}.png` });
        };
      await snap("home");
      await click("help");
      await p.tap("dialog h2");
      const modal = p.locator("dialog[open]");
      assert.equal(await modal.count(), 1);
      if (width < 500) await p.touchscreen.tap(10, 10);
      else await p.mouse.click(10, 10);
      await modal.waitFor({ state: "hidden" });
      await click("help");
      await p.keyboard.press("Escape");
      await modal.waitFor({ state: "hidden" });
      await click("store:0");
      await snap("paste");
      assert.equal(
        await p.getAttribute("footer a", "href"),
        "https://x.com/igmarinelli",
      );
      await p.evaluate(() => {
        const dt = new DataTransfer();
        dt.items.add(
          new File(["Pasta\nCorn"], "list.txt", { type: "text/plain" }),
        );
        document
          .querySelector("textarea")
          .dispatchEvent(
            new DragEvent("drop", { dataTransfer: dt, cancelable: true }),
          );
      });
      await p.waitForFunction(
        () => document.querySelector("#total").textContent === "2 items",
      );
      await p.fill("textarea", "");
      await click("sample");
      await click("calculate");
      await snap("ready");
      await click("start");
      await snap("shop");
      const here = await p.innerText("main h1");
      await click("list");
      assert.equal(await p.innerText('article [data-act="tick:0"] .qty'), "3×");
      await p.tap('article button[data-act="tick:2"]');
      await click("close");
      assert.equal(await p.innerText("main h1"), here);
      await p.reload();
      await p.waitForSelector(".items");
      for (let i = 0; i < 12; i++) {
        if (await p.locator(".finish").count()) break;
        while (await p.locator(".items .item:not(.checked)").count())
          await p.tap(".items .item:not(.checked) button");
        await click("next");
      }
      await snap("finish");
      await click("new");
      await click("store:3");
      await p.fill(
        "textarea",
        "3x banana,2 kg chicken breast,spinach x2,Mystery",
      );
      await click("calculate");
      await click("assign");
      await click("start");
      await click("list");
      assert.deepEqual(
        (await p.locator("article .qty").allTextContents()).sort(),
        ["2 kg", "2×", "3×"],
      );
      console.log(width, "passed");
    }),
  );
} finally {
  await browser.close();
}
