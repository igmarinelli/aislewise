import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const launchOpts = process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : { channel: "chrome" };
const browser = await chromium.launch(launchOpts);

try {
  // 1. Viewport layout & full Brazilian shopping flow across mobile and desktop widths.
  await Promise.all(
    [320, 390, 430, 1280].map(async (width) => {
      const p = await browser.newPage({
        isMobile: width < 500,
        hasTouch: true,
        viewport: { width, height: width === 320 ? 568 : 844 },
      });
      p.setDefaultTimeout(4500);
      p.on("pageerror", (err) => {
        throw err;
      });
      await p.goto(process.argv[2] || "http://localhost:8791");
      const click = (a) => p.tap(`[data-act="${a}"]`),
        assertNoOverflow = async () =>
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            `Horizontal overflow at ${width}px`,
          );

      // Switch to Brazil from US default
      await click("region:br");
      await p.waitForSelector('[data-act="store:7"]');
      await assertNoOverflow();
      assert.equal(
        await p.evaluate(() => document.documentElement.lang),
        "pt-BR",
      );
      assert.equal(await p.locator(".retailer").count(), 7);
      if (width === 390)
        await p.screenshot({ path: "/tmp/aw-br-home.png" });

      // Open Pão de Açúcar and run sample list
      await click("store:7");
      await p.waitForSelector('[data-page="paste"]');
      await assertNoOverflow();
      await click("sample");
      await p.waitForFunction(
        () => document.querySelector("#total").textContent === "14 itens",
      );
      await click("calculate");
      await p.waitForSelector('[data-page="ready"]');
      await assertNoOverflow();
      if (width === 390)
        await p.screenshot({ path: "/tmp/aw-br-ready.png" });

      // Verify Portuguese grouping for sample list
      const stopTitles = await p.evaluate(() =>
        trip.order.map((d) => title(d)),
      );
      assert.deepEqual(stopTitles, [
        "Hortifruti",
        "Padaria",
        "Açougue",
        "Massas e molhos",
        "Enlatados e conservas",
        "Arroz, feijão e grãos",
        "Limpeza e lavanderia",
        "Laticínios",
        "Congelados",
      ]);

      await click("start");
      await p.waitForSelector('[data-page="shop"]');
      await assertNoOverflow();
      assert.equal(await p.innerText("main h1"), "Hortifruti");
      if (width === 390)
        await p.screenshot({ path: "/tmp/aw-br-shop.png" });

      // Reload preserves Brazilian store and Portuguese UI
      await p.reload();
      await p.waitForSelector('[data-page="shop"]');
      assert.equal(await p.innerText("main h1"), "Hortifruti");
      assert.equal(
        await p.evaluate(() => document.documentElement.lang),
        "pt-BR",
      );

      console.log("BR viewport", width, "passed");
    }),
  );

  // 2. Portuguese parsing: accents, unaccented words, Brazilian units, decimal commas, corredor hints, atacarejo route.
  const ctx = await browser.newContext({
    locale: "pt-BR",
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(4500);
  p.on("pageerror", (err) => {
    throw err;
  });
  await p.goto(process.argv[2] || "http://localhost:8791");
  const click = (a) => p.tap(`[data-act="${a}"]`);

  // pt-BR browser auto-selects Brasil
  await p.waitForSelector('[data-act="store:9"]');
  assert.equal(
    await p.evaluate(() => document.documentElement.lang),
    "pt-BR",
  );

  // Choose Assaí (atacarejo) to verify warehouse ordering + parsing
  await click("store:9");
  await p.fill(
    "textarea",
    [
      "1,5 kg de alcatra",
      "2 latas de milho",
      "espiga de milho",
      "milho congelado",
      "feijao carioca",
      "arroz — corredor 4",
      "pao de queijo",
      "pao de queijo congelado",
      "6 latas de cerveja",
      "1 pacote de cafe",
      "sabao em po",
      "requeijao",
      "peito de peru",
      "2 macos de couve",
      "Item Misterioso",
    ].join("\n"),
  );
  await click("calculate");
  await p.waitForSelector('[data-page="assign"]');
  assert.equal(await p.locator("select").count(), 1);
  await click("assign");
  await p.waitForSelector('[data-page="ready"]');

  const parsed = await p.evaluate(() =>
    trip.items.map((x) => ({
      name: x.name,
      qty: x.qty,
      stop: title(stop(x)),
    })),
  );
  assert.deepEqual(parsed, [
    { name: "alcatra", qty: "1,5 kg", stop: "Açougue" },
    { name: "milho em lata", qty: "2 latas", stop: "Enlatados e conservas" },
    { name: "espiga de milho", qty: "", stop: "Hortifruti" },
    { name: "milho congelado", qty: "", stop: "Congelados" },
    { name: "feijao carioca", qty: "", stop: "Arroz, feijão e grãos" },
    { name: "arroz", qty: "", stop: "Corredor 4" },
    { name: "pao de queijo", qty: "", stop: "Padaria" },
    { name: "pao de queijo congelado", qty: "", stop: "Congelados" },
    { name: "cerveja", qty: "6 latas", stop: "Adega e alcoólicos" },
    { name: "cafe", qty: "1 pacote", stop: "Café e chás" },
    { name: "sabao em po", qty: "", stop: "Limpeza e lavanderia" },
    { name: "requeijao", qty: "", stop: "Laticínios" },
    { name: "peito de peru", qty: "", stop: "Frios e embutidos" },
    { name: "couve", qty: "2 macos", stop: "Hortifruti" },
    { name: "Item Misterioso", qty: "", stop: "Mercearia" },
  ]);

  // Verify Assaí (atacarejo) puts center aisles (Corredor 4, Arroz, Café, Limpeza) before rear Padaria/Frios/Açougue/Laticínios/Congelados
  const order = await p.evaluate(() => trip.order.map((d) => title(d)));
  assert.ok(order.indexOf("Hortifruti") === 0, "Hortifruti should be first");
  assert.ok(
    order.indexOf("Corredor 4") < order.indexOf("Açougue"),
    "Atacarejo should route center aisles before rear cold wall",
  );
  assert.ok(
    order.indexOf("Limpeza e lavanderia") < order.indexOf("Padaria"),
    "Atacarejo should route cleaning before rear bakery/cold perimeter",
  );
  assert.ok(
    order.indexOf("Laticínios") < order.indexOf("Congelados"),
    "Congelados should be last",
  );

  // Verify remembering a store branch and corridor in Portuguese
  await click("start");
  await click("overview");
  await click("address");
  await p.fill("#branch input", "Assaí Marginal Tietê");
  await click("saveBranch");
  await click("overview");
  await click("jump:104");
  assert.equal(await p.innerText("main h1"), "Corredor 4");

  await ctx.close();
  console.log("BR parsing & atacarejo route passed");
} finally {
  await browser.close();
}
