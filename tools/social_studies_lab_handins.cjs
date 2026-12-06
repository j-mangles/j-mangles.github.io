const assert = require("node:assert/strict");
const fs = require("node:fs/promises");

async function textFile(page, button, filename) {
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  assert.equal(download.suggestedFilename(), filename);
  return fs.readFile(await download.path(), "utf8");
}

module.exports = async function socialStudiesLabHandins(page, origin) {
  await page.goto(origin + "/social-studies/#greece-l5");
  await page.locator('#sheet a[href="greek-inquiry-lab.html#ostracism"]').click();
  const observation = page.getByLabel("Choose the statement that is an observation");
  await observation.selectOption("inf");
  await observation.selectOption("obs");
  await page.getByLabel("Choose the conclusion best supported by the evidence").selectOption("careful");
  await page.getByLabel("Select a possible hypothesis").selectOption("helped");
  await page.getByLabel("Rate how strongly the evidence supports the hypothesis").selectOption("limited");
  const nextEvidence = page.locator('[data-key="well-next-evidence"]');
  await nextEvidence.fill("Both explanations fit repeated handwriting. An account of how people got a ballot could help.");
  await page.locator('[data-tab="citizens"]').click();
  await page.locator('[data-tab="ostracism"]').click();
  assert.equal(await observation.inputValue(), "obs");
  assert.match(await page.locator("#content").innerText(), /Yes\. That statement describes/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  const greek = await textFile(page, page.locator("#download"), "ancient-greece-inquiry.txt");
  assert.match(greek, /Choose the statement that is an observation\n190 pieces/);
  assert.match(greek, /conclusion best supported by the evidence\nThe group is unusual/);
  assert.match(greek, /possible hypothesis\nSome voters may have received help/);
  assert.match(greek, /supports the hypothesis\nLimited:/);
  assert.match(greek, /What new evidence would help you tell them apart\?\nBoth explanations/);
  assert.doesNotMatch(greek, /well-observation-choice|One powerful politician/);

  await page.goto(origin + "/social-studies/#mesopotamia-l4a");
  await page.locator('#sheet a[href="sargon-source-lab.html"]').click();
  const download = page.locator("[data-download]");
  await download.click();
  assert.match(await page.locator("[data-download-status]").innerText(), /Record a choice/);
  await page.locator("#preferred-account").selectOption("king-list");
  await page.locator("#account-reason").fill("The list gives a role but was compiled later.");
  await page.locator('[data-claim][data-id="stele"]').selectOption("claim");
  await page.locator('[data-empire][data-id="drought"]').selectOption("pressure");
  await page.locator("#stele-reading").fill("The king is larger. His size suggests power but cannot establish divine approval.");
  await page.locator("#advice-tool").selectOption("governors");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  const sargon = await textFile(page, download, "sargon-evidence-report.txt");
  assert.match(sargon, /Which account would you start with\?\nThe Sumerian King List/);
  assert.match(sargon, /stele proves[^\n]+\nA source’s claim/);
  assert.match(sargon, /long drought[^\n]+\nA pressure or limit/);
  assert.match(sargon, /The king is larger/);
  assert.match(sargon, /Loyal governors/);
  assert.match(sargon, /\[Unanswered\]/);

  await page.goto(origin + "/social-studies/#mesopotamia-l4b");
  await page.locator('#sheet a[href="hammurabi-court-lab.html"]').click();
  const courtDownload = page.locator("[data-download]");
  await courtDownload.click();
  assert.match(await page.locator("[data-download-status]").innerText(), /two sources/);
  await page.locator("#predict-a").fill("I would ask for witnesses.");
  await page.locator('[name=position][value=order]').check();
  await page.locator('[name=evidence][value=law1]').check();
  await page.locator('[name=evidence][value=prologue]').check();
  await page.locator("[data-build-argument]").click();
  await courtDownload.click();
  assert.match(await page.locator("[data-download-status]").innerText(), /Explain how/);
  await page.locator("#explain").fill("The penalty could discourage unproved accusations.");
  await page.locator("#challenge").fill("The prologue promises protection, but the penalty gives little room for error.");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  const court = await textFile(page, courtDownload, "hammurabi-court-argument.txt");
  assert.match(court, /more concerned with order/);
  assert.match(court, /Law 1 · the unproved accusation/);
  assert.match(court, /prologue promises protection/);
  assert.match(court, /Case A · The unproved accusation\nMy prediction: I would ask for witnesses/);
};
