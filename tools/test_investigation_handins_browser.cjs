/* Serve the repo on port 8765 before running. Read the actual downloaded reports. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { chromium } = require("playwright-core");
const origin = process.env.SITE_TEST_ORIGIN || "http://127.0.0.1:8765";

async function report(page, button, filename) {
  const pending = page.waitForEvent("download");
  await button.click();
  const file = await pending;
  assert.equal(file.suggestedFilename(), filename);
  return fs.readFile(await file.path(), "utf8");
}

async function recovery(page) {
  await page.goto(origin + "/science/#cells/circulatory");
  await page.locator('a[href="rally-investigation.html#recovery"]').click();
  for (const [id, value] of Object.entries({"lung-o":"Air sac → blood","muscle-o":"Blood → muscle cell","muscle-c":"Muscle cell → blood","lung-c":"Blood → air sac"})) {
    await page.locator("#" + id).selectOption(value);
  }
  await page.locator("#sample").selectOption("3");
  await page.locator("#pulse-rise").fill("98");
  await page.locator("#breath-rise").fill("7");
  await page.locator("#check-rates").click();
  assert.match(await page.locator("#rate-feedback").innerText(), /subtract the resting value/);
  await page.locator("#pulse-rise").fill("22");
  await page.locator("#check-rates").click();
  assert.match(await page.locator("#rate-feedback").innerText(), /22 beats\/min.*7 breaths\/min/);
  await page.locator("#evidence").fill("Both rates fell after the whistle.");
  await page.locator("#exit").fill("   ");
  const submit = page.locator('button[type="submit"]');
  await submit.click();
  assert.equal(await page.locator("#exit").evaluate(field => field.validity.customError), true);
  await page.locator("#exit").fill("Blood carries oxygen from lungs to muscles.");
  await page.reload();
  const work = await report(page, submit, "after-the-whistle.txt");
  assert.match(work, /\+3 min[\s\S]*\(beats\/min\)\n22[\s\S]*\(breaths\/min\)\n7/);
  assert.match(work, /Blood carries oxygen from lungs to muscles/);
}

async function corinth(page) {
  await page.goto(origin + "/social-studies/greece-trade.html");
  await page.locator('a[href="corinth-cargo.html"]').click();
  await page.locator("#first").fill("The ship crosses the gulf in two days including unloading.");
  await page.locator("#dispatch summary").click();
  await page.locator("#road-days").fill("4");
  await page.locator("#ship-days").fill("2");
  await page.locator("#check-arrival").click();
  assert.match(await page.locator("#arrival-feedback").innerText(), /add the three days/);
  await page.locator("#ship-days").fill("5");
  await page.locator("#check-arrival").click();
  assert.match(await page.locator("#arrival-feedback").innerText(), /one day late/);
  await page.locator("#revised").fill("Only the road meets the deadline.");
  const work = await report(page, page.locator('button[type="submit"]'), "corinth-cargo.txt");
  assert.match(work, /\(days\)\n4[\s\S]*\(days\)\n5/);
  assert.match(work, /Only the road meets the deadline/);
}

async function citizens(page) {
  await page.goto(origin + "/social-studies/greek-inquiry-lab.html#citizens");
  await page.locator('[data-person="1"]').first().click();
  await page.locator('[data-tab="found"]').click();
  await page.locator('[data-tab="citizens"]').click();
  assert.match(await page.locator("#content").innerText(), /1 of 8 assessed; 0 match/);
  await page.locator('[data-person="1"]').last().click();
  await page.locator('[data-key="citizen-comparison"]').fill("Theron could vote. Kephalos was a foreign resident.");
  const work = await report(page, page.locator("#download"), "ancient-greece-inquiry.txt");
  assert.match(work, /Melitta[^\n]*\nMy decision: Could not vote\nRule check: Supported/);
  assert.match(work, /Compare Theron and Kephalos[\s\S]*Kephalos was a foreign resident/);
}

(async () => {
  const browser = await chromium.launch({channel:"chrome"});
  try {
    for (const width of [390, 1280]) {
      const page = await browser.newPage({viewport:{width,height:844}});
      for (const activity of [recovery, corinth, citizens]) {
        await activity(page);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      }
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
