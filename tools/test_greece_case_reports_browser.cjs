/* Serve the repository on port 8765 before running. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { chromium } = require("playwright-core");
const origin = process.env.SITE_TEST_ORIGIN || "http://127.0.0.1:8765";

async function openLab(page, lesson, path) {
  await page.goto(origin + "/social-studies/#greece-" + lesson);
  await page.locator('#sheet a[href="' + path + '"]').click();
}
async function report(page, button, name) {
  const [file] = await Promise.all([page.waitForEvent("download"), button.click()]);
  assert.equal(file.suggestedFilename(), name);
  return fs.readFile(await file.path(), "utf8");
}
async function snapshot(page, name) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  if (process.env.SITE_SCREENSHOT_DIR) {
    await page.screenshot({path:process.env.SITE_SCREENSHOT_DIR + "/" + name + "-" + page.viewportSize().width + ".png",fullPage:true});
  }
}
async function well(page) {
  await openLab(page, "l5", "greek-inquiry-lab.html#ostracism");
  assert.match(await page.locator("#content").innerText(), /191 inscribed pottery pieces.*190 name Themistocles/);
  const source = page.getByRole("link", {name:/Read the original excavation report/});
  assert.match(await source.getAttribute("href"), /146626\.pdf#page=68$/);
  assert.equal(await source.getAttribute("target"), "_blank");
  await snapshot(page, "well");
}
async function troy(page) {
  await openLab(page, "l2", "greece-troy-casefile.html");
  const button = page.locator("#download");
  await button.click();
  assert.match(await page.locator("#handin").innerText(), /Classify all three/);
  assert.equal(await page.evaluate(() => document.activeElement.id), "c1");
  for (const [id, value] of Object.entries({c1:"supported",c2:"not",c3:"contradicted"})) {
    await page.locator("#" + id).selectOption(value);
  }
  await page.locator("#response").fill("   ");
  await button.click();
  assert.match(await page.locator("#handin").innerText(), /Write your verdict/);
  await page.locator("#check").click();
  assert.match(await page.locator("#feedback").innerText(), /3 of 3/);
  await page.locator("#response").fill("The layers show a settlement. The treasure's date does not prove a wooden horse.");
  await page.reload();
  assert.equal(await page.locator("#c2").inputValue(), "not");
  const text = await report(page, button, "troy-evidence-verdict.txt");
  assert.match(text, /a wooden horse was used to capture Troy\.\nNot proven by this evidence/i);
  assert.match(text, /Schliemann’s gold treasure[^\n]+\nContradicted by the dating/);
  assert.match(text, /The layers show a settlement/);
  await snapshot(page, "troy");
  await page.locator("#clear").click();
  await page.reload();
  assert.equal(await page.locator("#response").inputValue(), "");
  assert.equal(await page.locator("#c2").inputValue(), "");
}
async function sparta(page) {
  await openLab(page, "l4", "greece-sparta-lives.html");
  const button = page.locator("#build");
  await button.click();
  assert.match(await page.locator("#result").innerText(), /Choose a group/);
  await page.locator("#group").selectOption("perioikos");
  assert.match(await page.locator("#profile").innerText(), /traded and produced goods/);
  await page.locator("#benefit").fill("The perioikoi were free and traded goods.");
  await page.locator("#cost").fill(" ");
  await button.click();
  assert.match(await page.locator("#result").innerText(), /Answer both/);
  await page.locator("#cost").fill("Helots had fewer choices because their farm labour was compelled.");
  await page.locator("#q1").selectOption("helots");
  await page.reload();
  assert.match(await page.locator("#profile").innerText(), /Perioikos/);
  assert.equal(await page.locator("#q1").inputValue(), "helots");
  const text = await report(page, button, "sparta-perspective-comparison.txt");
  assert.match(text, /Whose life are you examining\?\nPerioikos · free non-citizen/);
  assert.match(text, /Use one detail from its profile\.\nThe perioikoi were free/);
  assert.match(text, /and how do you know\?\nHelots had fewer choices/);
  await snapshot(page, "sparta");
  await page.locator("#clear").click();
  await page.reload();
  assert.equal(await page.locator("#group").inputValue(), "");
  assert.match(await page.locator("#profile").innerText(), /Start with one group/);
}
(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ?
    {executablePath:process.env.CHROMIUM_PATH} : {channel:"chrome"});
  try {
    for (const [width,height] of [[390,844],[1280,900]]) {
      const page = await browser.newPage({viewport:{width,height}});
      await well(page);
      await troy(page);
      await sparta(page);
      await page.close();
    }
    console.log("Mystery in the Well source and Troy and Sparta hand-ins passed at phone and desktop widths.");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
