const assert = require('node:assert/strict');
const { withGearPreviewBrowser } = require('./gear-preview-browser.cjs');
const baseUrl = process.env.GEAR_PREVIEW_BASE_URL ?? 'http://127.0.0.1:4293';
const trophies = [
  ['303157', '1st place Archmage, Ranked Group Season 2'],
  ['2597', "Leper's Bell"],
  ['6271', 'Gray Ursun Claw'],
  ['12458', 'Whitefire Shard'],
  ['303076', '1st place Archmage, Ranked Solo Season 2'],
];
withGearPreviewBrowser(async (browser) => {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (request) => {
    if (
      request
        .url()
        .startsWith('https://assets.warol.net/live/art/figures/decals/')
    )
      console.log('Decal request failed', request.url());
    else errors.push([request.url(), request.failure()?.errorText]);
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
  let nextRequest = 0;
  await page.route('**/graphql*', async (route) => {
    const start = Math.max(Date.now(), nextRequest);
    nextRequest = start + 300;
    await new Promise((resolve) => setTimeout(resolve, start - Date.now()));
    await route.continue();
  });
  const url =
    baseUrl +
    '/character/645193/gear-preview#gearpreview=animate=0&career=ARCHMAGE';
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const ready = () =>
    page
      .locator('.gear-preview__looks-panel[data-career="ARCHMAGE"]')
      .waitFor();
  await ready();
  const renderer = await page
    .locator('.gear-preview__scene-viewport canvas')
    .evaluate((canvas) => {
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      const ext = gl?.getExtension('WEBGL_debug_renderer_info');
      return ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
    });
  assert.ok(
    renderer && !/swiftshader|software raster/i.test(renderer),
    'Hardware WebGL required',
  );
  console.log(renderer);
  const button = (i) =>
    page
      .locator('.gear-preview__slot-select[aria-label^="Trophy ' + i + ':"]')
      .first();
  const params = () =>
    new URLSearchParams(new URL(page.url()).hash.replace(/^#gearpreview=/, ''));
  const verifyPosition = async (i, id, name) => {
    await page.waitForFunction(
      ({ i, id, name }) => {
        const label = document
          .querySelector(
            '.gear-preview__slot-select[aria-label^="Trophy ' + i + ':"]',
          )
          ?.getAttribute('aria-label');
        return (
          label?.startsWith('Trophy ' + i + ': ' + name + '.') &&
          new URLSearchParams(location.hash.replace(/^#gearpreview=/, '')).get(
            'item_TROPHY' + i,
          ) === id
        );
      },
      { i, id, name },
    );
  };
  const search = async (name) => {
    const pending = page.waitForResponse(
      (r) =>
        r.url().includes('/graphql') &&
        r.request().method() === 'POST' &&
        r.request().postDataJSON().operationName === 'SearchGearPreviewItems' &&
        r.request().postDataJSON().variables.where.name?.contains === name,
    );
    await page.locator('#gear-item-search').fill(name);
    const response = await pending;
    const { variables } = response.request().postDataJSON();
    assert.equal(variables.career, 'ARCHMAGE');
    assert.deepEqual(variables.where.slot.in, ['TROPHY1']);
    const payload = await response.json();
    assert.ok(!payload.errors?.length);
    return payload.data.items.nodes;
  };
  for (const [index, [id, name]] of trophies.entries()) {
    const i = index + 1;
    await button(i).click();
    const change = page.getByRole('button', {
      name: 'Change equipped item',
      exact: true,
    });
    if (await change.count()) await change.click();
    if (i === 5) {
      for (const incompatible of [
        '1st place Magus, Ranked Group Season 2',
        'Grey Lady Braces',
      ]) {
        assert.deepEqual(await search(incompatible), []);
        await page
          .getByText('No matching items usable by this career.', {
            exact: true,
          })
          .waitFor();
        assert.equal(await page.locator('.gear-preview__result').count(), 0);
      }
    }
    const item = (await search(name)).find((row) => row.id === id);
    assert.equal(item.slot, 'TROPHY1');
    if (id === '303157') assert.equal(Number(item.modelId), 6481);
    assert.deepEqual(
      item.careerRestriction,
      name.startsWith('1st place') ? ['ARCHMAGE'] : [],
    );
    await page
      .locator('.gear-preview__result')
      .getByText(name, { exact: true })
      .click();
    await verifyPosition(i, id, name);
    console.log('Equipped', i, id, name);
  }
  const shared = params();
  assert.equal(shared.get('career'), 'ARCHMAGE');
  await page.waitForLoadState('networkidle');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  for (const [index, [id, name]] of trophies.entries())
    await verifyPosition(index + 1, id, name);
  console.log('All five positions restored after reload');
  // Bypass the picker with real, incompatible IDs to exercise the restore guard.
  shared.set('item_TROPHY2', '303145');
  shared.set('item_TROPHY4', '1203');
  await page.waitForLoadState('networkidle');
  await page.goto('about:blank');
  const details = page.waitForResponse(
    (r) =>
      r.url().includes('/graphql') &&
      r.request().method() === 'POST' &&
      r.request().postDataJSON().operationName === 'GetGearPreviewItems' &&
      r.request().postDataJSON().variables.ids.includes('303145'),
  );
  await page.goto(url.split('#')[0] + '#gearpreview=' + shared, {
    waitUntil: 'domcontentloaded',
  });
  const payload = await (await details).json();
  assert.ok(!payload.errors?.length);
  const source = (id) =>
    payload.data.items.nodes.find((item) => item.id === id);
  assert.equal(source('303145').slot, 'TROPHY1');
  assert.deepEqual(source('303145').careerRestriction, ['MAGUS']);
  assert.equal(source('1203').slot, 'GLOVES');
  assert.ok(source('1203').careerRestriction.includes('ARCHMAGE'));
  await ready();
  for (const i of [1, 3, 5]) await verifyPosition(i, ...trophies[i - 1]);
  for (const i of [2, 4]) {
    assert.equal(params().has('item_TROPHY' + i), false);
    assert.ok(
      (await button(i).getAttribute('aria-label')).startsWith(
        'Trophy ' + i + ': Empty.',
      ),
    );
  }
  console.log('Wrong career and non-trophy rejected in search and restoration');
  assert.deepEqual(errors, []);
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
