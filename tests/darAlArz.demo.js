import test from 'node:test';
import assert from 'node:assert/strict';
import { restaurantConfig } from '../src/config/restaurant.js';
import { categories } from '../src/data/categories.js';
import { isRestaurantOpen } from '../src/utils/openingHours.js';

test('opening hours evaluate in Asia/Beirut and handle midnight closing', () => {
  // Note: December in Beirut is UTC+2 (EET).
  // Monday 2026-12-07 10:00 UTC = 12:00 PM Beirut (open)
  assert.equal(
    isRestaurantOpen(
      new Date('2026-12-07T10:00:00Z'),
      restaurantConfig.openingHours,
      'Asia/Beirut'
    ),
    true
  );

  // Monday 2026-12-07 21:00 UTC = 11:00 PM Beirut (closed at 23:00)
  assert.equal(
    isRestaurantOpen(
      new Date('2026-12-07T21:00:00Z'),
      restaurantConfig.openingHours,
      'Asia/Beirut'
    ),
    false
  );

  // Friday 2026-12-11 21:30 UTC = 11:30 PM Beirut (still open until 12:00 AM midnight!)
  assert.equal(
    isRestaurantOpen(
      new Date('2026-12-11T21:30:00Z'),
      restaurantConfig.openingHours,
      'Asia/Beirut'
    ),
    true
  );

  // Saturday 2026-12-12 22:00 UTC = 12:00 AM midnight Beirut (closed)
  assert.equal(
    isRestaurantOpen(
      new Date('2026-12-12T22:00:00Z'),
      restaurantConfig.openingHours,
      'Asia/Beirut'
    ),
    false
  );
});

test('Dar Al Arz retains its demo catalog, options, photos, and featured offer', async () => {
  const { createServer } = await import('vite');
  const { createElement } = await import('react');
  const { renderToString } = await import('react-dom/server');
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const { menuItems } = await vite.ssrLoadModule('/src/data/menu.js');
    assert.equal(categories.length, 8);
    assert.equal(menuItems.length, 28);
    assert.equal(new Set(menuItems.map((item) => item.image)).size, menuItems.length);
    for (const item of menuItems) assert.match(item.image, /\.webp$/);

    const mixedGrill = menuItems.find((item) => item.id === 'mixed-grill');
    assert.deepEqual(mixedGrill.portions.map((portion) => portion.priceCents), [1600, 2200]);
    assert.equal(mixedGrill.extras.length, 3);
    const familyFeast = menuItems.find((item) => item.id === 'lebanese-family-feast');
    assert.equal(familyFeast.isSpecialOffer, true);
    assert.equal(familyFeast.priceCents, 3500);

    const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
    const html = renderToString(createElement(App));
    for (const text of ['Dar Al Arz', 'Mixed Grill', 'Lebanese Family Feast', 'Zahle, Lebanon']) {
      assert.ok(html.includes(text), text);
    }
  } finally {
    await vite.close();
  }
});
