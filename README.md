# Smart QR Menu

A static restaurant menu built with React, JavaScript, Vite, Tailwind CSS, and Lucide React. The reference menu is Dar Al Arz, a fictional Lebanese restaurant concept by Safhatech.

## Run locally

Use Node.js 22 LTS or later. Run these commands from this directory.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. On Windows, Vite keeps its project-specific dependency cache in the user's temp directory to avoid dependency-cache rename errors inside the Desktop workspace. To refresh the cache, use `npm run dev -- --force`.

## Design and motion

Dar Al Arz has its own look on top of the shared Smart QR Menu engine: a Zahle mountain-house printed menu. The hero shows the name in both languages over the terrace photo, with the opening hours printed on an engraved double-rule card. The category bar uses underline tabs, sections are numbered with their name in both languages, dish prices sit on dotted leaders, the popular dishes form a numbered rail, and dishes fade in as you scroll. The styles live in `src/darAlArz.css` and the reveal hook in `src/hooks/useScrollReveal.js`. Config, data, cart, ordering and utils are unchanged from the master. All motion is turned off when the visitor prefers reduced motion.

## Verify and build

```sh
npm test
npm run lint
npm run build
npm run preview
```

`npm test` checks shared behavior and validates the configured catalog. For the original Dar Al Arz menu, also run `npm run test:demo` to verify its specific dishes, prices, photography, and hours.

## Customize a client copy

Follow the [Customization Guide](./CUSTOMIZATION_GUIDE.md). It covers identity, logo, theme, hours, menu data, prices, contact details, checkout, translations, favicon, and metadata.

- `src/config/` holds restaurant settings, theme, currency, and feature presets.
- `src/data/` holds catalog data and interface translations.
- `src/assets/images/` holds the logo and photography.
- `src/components/`, `src/hooks/`, and `src/utils/` implement the application.
- `public/` holds the favicon. `tests/` holds the general and demo suites.

## Static hosting

`npm run build` writes the static site to `dist/`. The application requires no environment variables or server. Serve any published client copy over HTTPS so clipboard access works on supported browsers. Use a separate deployment per restaurant and keep its configured ID stable so existing carts and preferences can be restored.

The example photography consists of six reused dish photos, 22 dish photos generated with the built-in ImageGen tool, and the terrace hero. The photos are served as WebP assets.

<details>
<summary>Phase 2 image prompts</summary>

The built-in ImageGen tool used this prompt for each new dish photo.

```text
Photorealistic editorial food photograph for an upscale Lebanese restaurant menu: {dish}. Landscape, centered main subject with room to crop to 4:3. Warm natural side light, rustic cream ceramics, muted warm background, believable ingredients and textures. No text or branding.
```

- `moutabal` — smoky eggplant tahini dip, pomegranate
- `labneh` — strained yogurt dip, olive oil, dried mint and olives
- `warak-enab` — Lebanese rolled vine leaves stuffed with rice
- `batata-harra` — crispy diced potatoes coriander chili
- `meat-sambousek` — fried Lebanese half-moon beef pastries
- `tabbouleh` — finely chopped parsley-dominant Lebanese tabbouleh, diced tomato and fine bulgur
- `rocca-salad` — arugula, red onion, cherry tomatoes and walnuts
- `mixed-grill` — Lebanese shish tawook, kafta and lamb skewers with charred vegetables
- `shish-tawook` — charcoal grilled chicken breast cubes on skewers with toum
- `grilled-kafta` — elongated Lebanese minced beef and lamb parsley skewers
- `kafta-with-rice` — kafta over vermicelli rice with toasted almonds
- `lebanese-family-feast` — wide sharing platter with mixed charcoal grills, fries and flatbread, surrounded by bowls of hummus, tabbouleh and toum
- `tawook-sandwich` — toasted pita wraps showcasing grilled chicken cubes, pickles, fries and toum
- `kafta-sandwich` — cut Lebanese pita wrap with grilled minced kafta, sumac onions, tomatoes and parsley
- `chicken-shawarma` — Lebanese toasted wraps with thin roasted chicken strips and pickles
- `knafeh` — Lebanese semolina knafeh, melted Akkawi, crisp golden top and pistachios
- `baklava` — golden layered phyllo pistachio and walnut baklava
- `ashta-with-honey` — Lebanese clotted cream with blossom honey and crushed pistachios
- `fresh-lemonade` — chilled fresh pale lemon juice with mint
- `ayran` — chilled frothy white salty yogurt drink, dried mint
- `lebanese-coffee` — dark Lebanese coffee in small white finjan with brass rakweh
- `soft-drink` — unbranded sparkling dark cola over ice with lime

</details>

## Vercel import

Import this GitHub repository as a Vite project. The repository root already contains the app.

- Framework Preset — Vite
- Root Directory — repository root
- Install Command — `npm ci`
- Build Command — `npm run build`
- Output Directory — `dist`
- Node.js — 22.x or later
- Environment Variables — none required
