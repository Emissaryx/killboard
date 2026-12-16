const assert = require('node:assert/strict');
const { withGearPreviewBrowser } = require('./gear-preview-browser.cjs');
const baseUrl = process.env.GEAR_PREVIEW_BASE_URL ?? 'http://127.0.0.1:4292';
const fixtureId = (slot, index) => '900000' + slot.slice(-1) + index;
const name = '1st place Archmage, Ranked Group Season 2';
withGearPreviewBrowser(async (browser) => {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (request) => {
    if (request.url().includes('/graphql')) errors.push(request.url());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) {
      if (
        r.status() === 404 &&
        r.url().startsWith('https://assets.warol.net/live/art/figures/decals/')
      )
        console.log('Decal 404', r.url());
      else errors.push(r.url());
    }
  });
  // The live catalogue has no Trophy 2–5 items. Only the Fixture search is intercepted.
  let fixture, connection;
  let nextRequest = 0;
  await page.route('**/graphql*', async (route) => {
    const start = Math.max(Date.now(), nextRequest);
    nextRequest = start + 300;
    await new Promise((resolve) => setTimeout(resolve, start - Date.now()));
    const request = route.request();
    const op = request.method() === 'POST' ? request.postDataJSON() : null;
    if (
      op?.operationName === 'SearchGearPreviewItems' &&
      op.variables.where.name?.contains === 'Fixture'
    ) {
      const slot = op.variables.where.slot.in[0];
      const row = {
        ...fixture,
        slot,
        name: 'Fixture eligible',
        id: fixtureId(slot, 1),
      };
      const nodes = [
        row,
        {
          ...row,
          name: 'Fixture unrestricted',
          id: fixtureId(slot, 2),
          careerRestriction: [],
        },
        {
          ...row,
          name: 'Fixture wrong slot',
          id: fixtureId(slot, 3),
          slot: 'TROPHY1',
        },
        {
          ...row,
          name: 'Fixture wrong career',
          id: fixtureId(slot, 4),
          careerRestriction: ['MAGUS'],
        },
        {
          ...row,
          name: 'Fixture wrong race',
          id: fixtureId(slot, 5),
          raceRestriction: ['DWARF'],
        },
      ];
      await route.fulfill({
        json: { data: { items: { ...connection, nodes } } },
      });
      return;
    }
    await route.continue();
  });
  await page.goto(
    baseUrl + '/character/645193/gear-preview#gearpreview=animate=0',
    { waitUntil: 'domcontentloaded' },
  );
  await page.locator('#gear-career').selectOption('ARCHMAGE');
  await page
    .locator('.gear-preview__looks-panel[data-career="ARCHMAGE"]')
    .waitFor();
  const search = page.locator('#gear-item-search');
  const results = page.locator('.gear-preview__result strong');
  for (const i of [1, 2, 3, 4, 5]) {
    const slot = 'TROPHY' + i;
    const button = page
      .locator('.gear-preview__slot-select[aria-label^="Trophy ' + i + ':"]')
      .first();
    await button.click();
    const change = page.getByRole('button', {
      name: 'Change equipped item',
      exact: true,
    });
    if (await change.count()) await change.click();
    const pending = page.waitForResponse(
      (r) =>
        r.url().includes('/graphql') &&
        r.request().postData()?.includes('SearchGearPreviewItems') &&
        r.request().postData()?.includes(name),
    );
    await search.fill(name);
    const response = await pending;
    const { variables } = response.request().postDataJSON();
    assert.equal(variables.career, 'ARCHMAGE');
    assert.deepEqual(variables.where.slot.in, [slot]);
    const payload = await response.json();
    assert.ok(!payload.errors?.length);
    if (i === 1) {
      connection = payload.data.items;
      fixture = payload.data.items.nodes.find((x) => x.id === '303157');
      assert.equal(fixture.slot, 'TROPHY1');
      assert.deepEqual(fixture.careerRestriction, ['ARCHMAGE']);
      await page
        .locator('.gear-preview__result')
        .getByText(name, { exact: true })
        .waitFor();
      await page.keyboard.press('Escape');
      continue;
    }
    assert.deepEqual(payload.data.items.nodes, []);
    await page
      .getByText('No matching items usable by this career.', { exact: true })
      .waitFor();
    assert.equal(await results.count(), 0);
    await search.fill('Fixture');
    await results.filter({ hasText: 'Fixture eligible' }).waitFor();
    assert.deepEqual((await results.allTextContents()).sort(), [
      'Fixture eligible',
      'Fixture unrestricted',
    ]);
    await results.filter({ hasText: 'Fixture eligible' }).click();
    await page.waitForFunction(
      ([slot, id]) =>
        new URLSearchParams(location.hash.replace(/^#gearpreview=/, '')).get(
          'item_' + slot,
        ) === id,
      [slot, fixtureId(slot, 1)],
    );
    assert.match(await button.getAttribute('aria-label'), /Fixture eligible/);
    console.log(
      slot,
      'live exact-slot negative passed, simulated eligibility, equip and share passed',
    );
  }
  assert.deepEqual(errors, []);
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
