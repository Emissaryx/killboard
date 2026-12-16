const assert = require('node:assert/strict');
const { withGearPreviewBrowser } = require('./gear-preview-browser.cjs');

const baseUrl = process.env.GEAR_PREVIEW_BASE_URL ?? 'http://127.0.0.1:4192';
const pageErrors = [];
const consoleErrors = [];
const knownConsoleErrors = [];
const failedRequests = [];
const failedResponses = [];
const knownDecal = (url) =>
  /^https:\/\/assets\.warol\.net\/live\/art\/figures\/decals\/(?:emm_base_beard_[bd]\/specular|emm_base_head_e_01\/specular|emm_base_hacc_02\/tint|emm_base_hacc_eyepatch_01\/(?:specular|tint))\//.test(
    url,
  );

withGearPreviewBrowser(async (browser) => {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  let nextRequest = 0;
  await page.route('**/graphql*', async (route) => {
    const start = Math.max(Date.now(), nextRequest);
    nextRequest = start + 300;
    await new Promise((resolve) => setTimeout(resolve, start - Date.now()));
    await route.continue();
  });
  // Confirm excluded items reached the client, so a missing API row cannot pass as filtering.
  const batches = [];
  page.on('response', (response) => {
    if (
      response.url().includes('/graphql') &&
      response.request().method() === 'POST' &&
      response.request().postDataJSON().operationName === 'GetGearPreviewItems'
    ) {
      batches.push(response);
    }
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const text = message.text();
    if (/Accessing element\.ref was removed (?:from|in) React 19/.test(text))
      knownConsoleErrors.push(text);
    else consoleErrors.push(text);
  });
  page.on('requestfailed', (request) =>
    failedRequests.push({
      url: request.url(),
      error: request.failure()?.errorText,
    }),
  );
  page.on('response', (response) => {
    if (response.status() >= 400)
      failedResponses.push({ status: response.status(), url: response.url() });
  });
  await page.addInitScript(() => {
    window.__sameLookDownloads = [];
    const nativeClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      if (this.hasAttribute('download') && this.href.startsWith('blob:')) {
        const name = this.download;
        fetch(this.href)
          .then((response) => response.text())
          .then((text) => window.__sameLookDownloads.push({ name, text }));
        return;
      }
      return nativeClick.call(this);
    };
  });
  await page.goto(
    `${baseUrl}/character/645193/gear-preview#gearpreview=animate=0`,
    {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    },
  );
  await page
    .locator(
      '.gear-preview__scene-viewport [data-renderer="wartool"][data-renderer-model]',
    )
    .waitFor({ state: 'visible', timeout: 60000 });
  await page
    .getByRole('button', { name: /^Helm: Sovereign Casque of the Savior\./ })
    .waitFor({ state: 'visible', timeout: 60000 });
  try {
    await page
      .getByRole('button', { name: 'Same look', exact: true })
      .click({ timeout: 30000 });
  } catch (error) {
    console.log(
      JSON.stringify(
        {
          route: page.url(),
          buttons: await page.locator('button').allTextContents(),
          pageText: (await page.locator('body').innerText()).slice(0, 1200),
        },
        null,
        2,
      ),
    );
    throw error;
  }
  const dialog = page.getByRole('dialog', { name: 'Same look' });
  await dialog.waitFor({ state: 'visible', timeout: 30000 });
  await dialog
    .getByRole('heading', { name: /Helm ·/ })
    .waitFor({ state: 'visible', timeout: 90000 });
  const helmet = page.locator('section[data-match-kind][data-slot="HELM"]');
  await helmet
    .getByText('Sovereign Casque of the Savior', { exact: true })
    .waitFor({ state: 'visible', timeout: 60000 });
  await dialog
    .getByText('Finding matching items…', { exact: true })
    .waitFor({ state: 'hidden', timeout: 90000 });
  assert.equal(
    await dialog.getByRole('status').count(),
    0,
    'Incomplete Same Look response',
  );
  const items = new Map();
  for (const response of batches) {
    const payload = await response.json();
    assert.ok(!payload.errors?.length, JSON.stringify(payload.errors));
    for (const item of payload.data.items.nodes) items.set(item.id, item);
  }
  const knight = 'KNIGHT_OF_THE_BLAZING_SUN';
  assert.deepEqual(items.get('435207')?.careerRestriction, ['MAGUS']);
  assert.deepEqual(items.get('435127')?.careerRestriction, ['ARCHMAGE']);
  assert.deepEqual(items.get('1765')?.careerRestriction, [knight]);
  assert.deepEqual(items.get('460415')?.careerRestriction, []);
  const sections = await dialog
    .locator('section[data-match-kind]')
    .evaluateAll((nodes) =>
      nodes.map((section) => ({
        slot: section.dataset.slot,
        title: section.querySelector('h3').innerText.trim(),
        appearance: section.querySelector('p')?.innerText,
        rows: Array.from(section.querySelectorAll('li'), (li) => ({
          name: li.querySelector('strong').innerText.trim(),
          worn: li.classList.contains('gear-preview__same-look-worn'),
          links: Array.from(li.querySelectorAll('nav a'), (a) => [
            a.innerText.trim(),
            a.href,
          ]),
          id: li
            .querySelector('a[href*="killboard.returnofreckoning.com/item/"]')
            .href.split('/')
            .pop(),
        })),
      })),
    );
  const alternatives = (slot) =>
    sections
      .find((section) => section.slot === slot)
      .rows.slice(1)
      .map((row) => row.id);
  assert.deepEqual(alternatives('HELM'), []);
  assert.ok(alternatives('BODY').includes('1765'));
  assert.ok(alternatives('MAIN_HAND').includes('460415'));
  const expected = ['Same look · Knight of the Blazing Sun'];
  for (const { title, appearance, rows, slot } of sections) {
    const [worn, ...others] = rows;
    assert.ok(worn.worn);
    assert.ok(
      title.endsWith(
        ' · ' +
          others.length +
          ' other ' +
          (others.length === 1 ? 'item' : 'items') +
          ' with this look',
      ),
      title,
    );
    expected.push(
      '',
      title,
      (appearance ? appearance + ' · ' : '') +
        'Worn: ' +
        worn.name +
        ' (item ' +
        worn.id +
        ')',
    );
    assert.ok(others.every((row) => !row.worn));
    assert.equal(new Set(others.map((row) => row.id)).size, others.length);
    for (const { id, name, links, worn } of rows) {
      assert.deepEqual(links, [
        ['Item Finder', 'https://maartenson.net/ror_item_finder.html?id=' + id],
        ['Killboard', 'https://killboard.returnofreckoning.com/item/' + id],
      ]);
      if (worn) continue;
      const item = items.get(id);
      assert.equal(item.name, name);
      assert.ok(
        !item.careerRestriction.length ||
          item.careerRestriction.includes(knight),
        id,
      );
      assert.ok(
        item.slot === slot ||
          (['MAIN_HAND', 'OFF_HAND'].includes(slot) &&
            item.slot === 'EITHER_HAND'),
        id,
      );
      expected.push(
        name +
          ' · ' +
          (item.itemSet?.name ?? 'Uncategorized') +
          ' · item ' +
          id +
          ' · ' +
          links[1][1],
      );
    }
  }
  await dialog.getByRole('button', { name: 'Download text' }).click();
  await page.waitForFunction(
    () => window.__sameLookDownloads.length > 0,
    undefined,
    { timeout: 30000 },
  );
  const downloaded = await page.evaluate(() => window.__sameLookDownloads[0]);
  if (
    !downloaded.name.startsWith('ror-same-look-knight_of_the_blazing_sun-') ||
    !downloaded.text.includes('Same look · Knight of the Blazing Sun') ||
    !downloaded.text.includes('Sovereign Casque of the Savior') ||
    !downloaded.text.includes('killboard.returnofreckoning.com/item/')
  ) {
    throw new Error(
      `Same-look text download has unexpected content: ${JSON.stringify(downloaded)}`,
    );
  }
  assert.deepEqual(downloaded.text.split(/\r?\n/), [...expected, '']);
  assert.doesNotMatch(downloaded.text, /\b(?:435207|435127)\b/);
  const responsiveWidths = [];
  for (const viewport of [
    { width: 900, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    responsiveWidths.push(
      await dialog.evaluate((element) => ({
        viewport: innerWidth,
        dialog: Math.round(element.getBoundingClientRect().width),
        contentWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
      })),
    );
  }
  const dialogOpened = await dialog.isVisible();
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden', timeout: 5000 });
  const focusReturned = await page
    .getByRole('button', { name: 'Same look', exact: true })
    .evaluate((button) => document.activeElement === button);
  const unexpectedFailedResponses = failedResponses.filter(
    (r) => r.status !== 404 || !knownDecal(r.url),
  );
  let remaining404s = failedResponses.length - unexpectedFailedResponses.length;
  const unexpectedConsoleErrors = consoleErrors.filter((message) => {
    if (
      remaining404s &&
      message.includes(
        'Failed to load resource: the server responded with a status of 404',
      )
    ) {
      remaining404s--;
      knownConsoleErrors.push(message);
      return false;
    }
    return true;
  });
  const result = {
    route: page.url(),
    activeRenderer: await page
      .locator('.gear-preview__scene-viewport [data-renderer-model]')
      .getAttribute('data-renderer'),
    sameLookDialog: dialogOpened,
    escapeClosesDialog: !(await dialog.isVisible()),
    focusReturned,
    counts: Object.fromEntries(
      sections.map((s) => [s.slot, s.rows.length - 1]),
    ),
    exportMatches: true,
    responsiveWidths,
    pageErrors,
    consoleErrors,
    knownConsoleErrors,
    failedRequests,
    failedResponses,
    unexpectedConsoleErrors,
    unexpectedFailedResponses,
  };
  console.log(JSON.stringify(result, null, 2));
  if (
    result.activeRenderer !== 'wartool' ||
    !result.sameLookDialog ||
    pageErrors.length ||
    unexpectedConsoleErrors.length ||
    failedRequests.length ||
    unexpectedFailedResponses.length ||
    responsiveWidths.some(
      (size) =>
        size.dialog > size.viewport || size.contentWidth > size.clientWidth,
    ) ||
    !result.escapeClosesDialog ||
    !result.focusReturned
  ) {
    process.exitCode = 2;
  }
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
