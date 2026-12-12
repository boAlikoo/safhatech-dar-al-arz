# Customize the Smart QR Menu

Paths in this guide are relative to `Source-Code/`. Duplicate the project for each client so the Dar Al Arz reference stays available. Keep each client copy in its own deployment.

| Safe to edit for a client | What belongs there |
| --- | --- |
| `src/config/restaurant.js` | Identity, logo, hero photo, contacts, timezone, hours, and demo mode |
| `src/config/theme.js` | Color palette and font families |
| `src/config/currency.js` and `src/config/features.js` | Default currency, exchange rate, and package settings |
| `src/data/categories.js` and `src/data/menu.js` | Categories, dish descriptions, prices, images, portions, extras, and promotions |
| `src/data/translations.js` | English and Arabic interface labels, including WhatsApp buttons and notices |
| `src/assets/images/`, `public/favicon.svg`, and `index.html` | Photo and logo files, favicon, page metadata, and font imports |

`src/App.jsx`, `src/main.jsx`, `src/index.css`, `src/components/`, `src/hooks/`, and `src/utils/` implement the app. Routine client changes use the files in the table. Keep the shared tests so each client copy can validate its own data.

## 1. Restaurant identity, logo, and contact details

Add the client's logo and hero photo to `src/assets/images/`. Update the corresponding fields in `src/config/restaurant.js`. This is an excerpt from the config object.

```js
id: 'olive-table',
name: { en: 'Olive Table', ar: 'مائدة الزيتون' },
tagline: { en: 'Seasonal kitchen', ar: 'مطبخ موسمي' },
description: { en: 'A seasonal neighborhood kitchen.', ar: 'مطبخ موسمي في الحي.' },
location: { en: 'Beirut, Lebanon', ar: 'بيروت، لبنان' },
logo: new URL('../assets/images/olive-mark.svg', import.meta.url).href,
heroImage: new URL('../assets/images/olive-terrace.webp', import.meta.url).href,
contact: {
  whatsappNumber: '',
  phoneNumber: '',
  instagramUrl: '',
  googleMapsUrl: '',
},
```

Choose a unique lowercase ID with hyphens. Keep it stable for that client. It identifies the saved cart, language, and currency on the visitor's browser. For the existing Dar Al Arz deployment, keep `dar-al-arz` so the app can restore the older keys into its current storage. An empty current cart takes precedence over an older saved cart.

Use a square or compact logo mark, as the header pairs it with the restaurant name and the mark also appears in the hero. The image file controls the mark's own colors. Use verified values for published contacts. Leave unavailable fields blank.

## 2. Colors and fonts

In `src/config/theme.js`, change the values for the existing palette keys. For example, update `forest` for primary surfaces and `gold` for highlights. Update matching hover, border, and text colors for the full palette.

```js
// Excerpt from themeConfig
colors: {
  forest: '#21342B',
  gold: '#CFB37D',
  ivory: '#FAF4E8',
  charcoal: '#28231E',
  // Keep the rest of the existing palette keys.
},
typography: {
  display: '"Cormorant Garamond", Georgia, serif',
  sans: '"DM Sans", system-ui, sans-serif',
  arabic: '"Readex Pro", system-ui, sans-serif',
},
```

If you change font families, update the stylesheet import in `index.html` so the browser loads them. Preview both languages and check that text remains readable over photos and buttons.

## 3. Opening hours

Set `timezone` and `openingHours` in `src/config/restaurant.js`. Enter daily rules once. The menu uses them for both the displayed hours and the live status and groups consecutive days with identical hours.

```js
timezone: 'Asia/Beirut',
openingHours: {
  timezoneLabel: { en: 'Beirut time', ar: 'بتوقيت بيروت' },
  rulesByDay: {
    1: { openHour: 8, openMinute: 30, closeHour: 16 }, // Monday
    2: { openHour: 8, openMinute: 30, closeHour: 16 }, // Tuesday
    5: { openHour: 17, closeHour: 24 }, // Friday until midnight
    6: { openHour: 17, closeHour: 1, closeMinute: 30 }, // Saturday until Sunday at 1:30 AM
  },
},
```

Day keys run from `0` for Sunday to `6` for Saturday. Omit days that are closed. Unspecified minutes default to zero. Use `24:00` for midnight. A closing time earlier than opening time carries into the following day.

## 4. Categories, dishes, and photos

In `src/data/categories.js` add categories to the `categories` array. Use unique IDs and the order you want visitors to see. Choose icon names from the existing categories.

```js
{ id: 'bowls', icon: 'Salad', name: { en: 'Bowls', ar: 'الأطباق' } }
```

In `src/data/menu.js` import the photo at the top and add the dish to `menuItems`. Use a unique dish ID and the category's exact ID. Store USD prices as integer cents. For example, `1250` means $12.50.

```js
import harvestImage from '../assets/images/harvest-bowl.webp';

// Entry in menuItems
{
  id: 'harvest-bowl',
  categoryId: 'bowls',
  name: { en: 'Harvest Bowl', ar: 'طبق الحصاد' },
  description: { en: 'Roasted vegetables and grains.', ar: 'خضار مشوية وحبوب.' },
  priceCents: 1250,
  image: harvestImage,
  imageAlt: { en: 'Grain bowl with roasted vegetables', ar: 'طبق حبوب بالخضار المشوية' },
  isPopular: true,
}
```

Use optimized WebP images, centered for a 4:3 crop. Use a wider photo for the special offer. Keep dish and option IDs stable when updating names or prices so saved carts can still resolve them.

## 5. Portions, extras, and promotions

For a dish with sizes, replace its `priceCents` field with `portions`. The first portion determines the starting price on the menu and in the cart. Each portion price is the full price for that size. Extras add to the selected price.

```js
portions: [
  { id: 'regular', label: { en: 'Regular', ar: 'عادي' }, priceCents: 1250 },
  { id: 'large', label: { en: 'Large', ar: 'كبير' }, priceCents: 1600 },
],
extras: [
  { id: 'avocado', label: { en: 'Avocado', ar: 'أفوكادو' }, priceCents: 200 },
],
```

In the example, a large bowl with avocado costs $18.00. Omit `portions` and `extras` when a dish needs neither. Use `isPopular: true` for dishes in the popular row and `isSpecialOffer: true` for the single featured offer. Use the dish's name, description, image, and prices to define the offer. The Smart package displays these sections.

## 6. Currency and WhatsApp ordering

In `src/config/currency.js`, set `defaultCurrency` to `'USD'` or `'LBP'`. Set `lbpRate` to the agreed number of Lebanese pounds per US dollar. For example, `90000` makes $12.50 equal to 1,125,000 LBP. All catalog prices remain in USD cents.

For the portfolio copy, use `isDemo: true` and leave the WhatsApp number blank. **Order via WhatsApp** opens an on-page sample with a copy action. For a live client, set `isDemo: false` and fill in the client's verified `contact.whatsappNumber` using international digits with the country code. With Smart ordering enabled, **Send Order via WhatsApp** opens the prefilled draft and the guest sends it. Verify the recipient, items, notes, and total locally before handover.

In `src/config/features.js`, choose the package.

```js
export const activePackage = 'smart';
```

- `'basic'` includes the bilingual menu, categories, currency, and restaurant information.
- `'smart'` adds search, featured content, dish customization, cart, and WhatsApp ordering.

## 7. English and Arabic interface text

Edit `src/data/translations.js` to change buttons, headings, and notices. Keep both language objects in sync. Restaurant and menu descriptions are in the corresponding bilingual config and data fields. If a client needs different wording inside the WhatsApp draft itself, edit the text in `src/utils/whatsapp.js` and keep the order fields intact.

```js
// In translations.en.cart
orderViaWhatsApp: 'Order via WhatsApp',

// In translations.ar.cart
orderViaWhatsApp: 'اطلب عبر واتساب',
```

## 8. Favicon and metadata

Replace `public/favicon.svg` with the client's favicon. If you use another file name or format, update the icon link in `index.html`. Update the title, description, and Open Graph fields there so preview cards and search engines show the client's restaurant.

```html
<title>Olive Table | Menu</title>
<meta name="description" content="Explore the Olive Table seasonal menu." />
<meta property="og:title" content="Olive Table | Menu" />
<meta property="og:description" content="Explore the Olive Table seasonal menu." />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

## 9. Client handover checks

1. Run `npm ci`, `npm test`, `npm run lint`, and `npm run build`.
2. Run `npm run dev` or `npm run preview` and review the menu at mobile and desktop widths in both languages.
3. Check photos, category links, hours, currency conversion, cart totals, and the WhatsApp draft. Reload with an item in the cart to verify it restores.
4. Use `npm run test:demo` when verifying the original Dar Al Arz catalog. Use `npm test` for a client copy.
