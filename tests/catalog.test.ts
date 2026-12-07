import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import content from '../src/data/catalog.json';
import manifest from '../src/data/optimized-images.json';
import { parseCatalog } from '../src/lib/catalog-schema';
import { formatMAD } from '../src/lib/prices';
import SurfPackages from '../src/components/sections/SurfPackages';
import RoomGallery from '../src/components/sections/RoomGallery';

const images = Object.keys(manifest);
const copy = () => structuredClone(content);

test('catalogue rejects duplicate IDs, missing translations and unknown fields', () => {
  assert.equal(parseCatalog(copy(), images).rooms[0].id, 'room-1');
  const duplicate = copy();
  duplicate.rooms[1].id = duplicate.rooms[0].id;
  assert.throws(() => parseCatalog(duplicate, images), /unique/);
  const untranslated = copy();
  untranslated.packages[0].name.fr = '';
  assert.throws(() => parseCatalog(untranslated, images));
  assert.throws(() => parseCatalog({ ...copy(), unknown: true }, images));
});
test('catalogue rejects missing photos, descriptions and invalid prices or capacities', () => {
  const missingPhoto = copy();
  missingPhoto.rooms[0].images = ['missing-photo'];
  assert.throws(() => parseCatalog(missingPhoto, images), /descriptions/);
  assert.throws(() => parseCatalog(copy(), images.filter(image => image !== 'double-bed-bedroom-illustration')), /Optimized image is missing/);
  for (const priceMAD of [-1, Infinity, NaN, 123.456]) {
    const value = copy();
    Object.assign(value.packages[0], { priceMAD });
    assert.throws(() => parseCatalog(value, images));
  }
  for (const capacity of [0, -1, 1.5]) {
    const value = copy();
    Object.assign(value.rooms[0], { capacity });
    assert.throws(() => parseCatalog(value, images));
  }
  const missingBasis = copy();
  Object.assign(missingBasis.rooms[0], { priceMAD: 500 });
  assert.throws(() => parseCatalog(missingBasis, images), /price basis/);
});
test('approved programme prices, units and inclusions render in both languages without exchange conversion', () => {
  const value = copy();
  Object.assign(value.packages[0], {
    approved: true, priceMAD: 1234.5,
    priceDetails: { en: 'Test price basis per person', fr: 'Base de tarif de test par personne' },
    duration: { en: 'Test duration', fr: 'Durée de test' },
    inclusions: [{ en: 'Test inclusion', fr: 'Prestation de test' }],
  });
  const catalogue = parseCatalog(value, images);
  for (const lang of ['en', 'fr'] as const) {
    const html = renderToStaticMarkup(createElement(SurfPackages, { lang, programmes: catalogue.packages }));
    assert.ok(html.includes(formatMAD(1234.5, lang)));
    assert.ok(html.includes(catalogue.packages[0].priceDetails![lang]));
    assert.ok(html.includes(catalogue.packages[0].duration![lang]));
    assert.ok(html.includes(catalogue.packages[0].inclusions[0][lang]));
    assert.ok(html.includes('package=first-wave'));
  }
});
test('unapproved programme prices and inclusions stay out of rendered page content', () => {
  const value = copy();
  Object.assign(value.packages[0], {
    priceMAD: 9876.5, priceDetails: { en: 'Draft price basis', fr: 'Base de tarif provisoire' },
    duration: { en: 'Draft duration', fr: 'Durée provisoire' },
    inclusions: [{ en: 'Draft inclusion', fr: 'Prestation provisoire' }],
  });
  const catalogue = parseCatalog(value, images);
  for (const lang of ['en', 'fr'] as const) {
    const html = renderToStaticMarkup(createElement(SurfPackages, { lang, programmes: catalogue.packages }));
    assert.ok(!html.includes('9,876.50'));
    assert.ok(!html.includes('Draft price basis'));
    assert.ok(!html.includes('Base de tarif provisoire'));
    assert.ok(!html.includes(catalogue.packages[0].duration![lang]));
    assert.ok(!html.includes(catalogue.packages[0].inclusions[0][lang]));
  }
});
test('room photo descriptions distinguish illustrative and owner-approved photographs', () => {
  for (const lang of ['en', 'fr'] as const) {
    const catalogue = parseCatalog(copy(), images);
    const props = { lang, name: 'Test gallery', images: ['double-bed-bedroom-illustration'], photographs: catalogue.photos };
    const illustrative = renderToStaticMarkup(createElement(RoomGallery, props));
    assert.ok(illustrative.includes(catalogue.photos['double-bed-bedroom-illustration'].alt[lang]));
    const disclaimer = lang === 'fr' ? 'pas la chambre réelle' : 'not the actual room';
    assert.ok(illustrative.includes(disclaimer));
    catalogue.photos['double-bed-bedroom-illustration'].illustrative = false;
    const approved = renderToStaticMarkup(createElement(RoomGallery, props));
    assert.ok(approved.includes(catalogue.photos['double-bed-bedroom-illustration'].alt[lang]));
    assert.ok(!approved.includes(disclaimer));
  }
});
