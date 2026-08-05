# Fakhama Travel — Website

Production-ready static build. Visually and behaviorally identical to the
original single-file prototype — only the internal organization changed.

## Structure

```
index.html              Markup only — links to the assets below
css/
  fonts.css              @font-face declarations (Expo Arabic family)
  base.css                Design tokens, reset, base type, buttons, icon, logo
  header.css               Site header, nav, language/theme toggles, mobile drawer
  hero.css                  Hero bento, search widget, live route preview, family-visa fields
  services.css               Services showcase (featured + grouped bento cards)
  service-modal.css           Service detail modal
  sections.css                  Order-tracking modal, why-us, offers, testimonials, FAQ, footer
  effects.css                    Ambient background, cursor glow, splash screen, motion tweaks
js/
  i18n.js                  Arabic/English dictionary + applyLang()
  language-toggle.js        Language switch button
  theme-toggle.js            Dark/light toggle
  nav-drawer.js               Mobile nav drawer
  request-tabs.js              Request-form tab switching
  tracking-modal.js             Order tracking modal
  service-request-modal.js       Generic "Request Service" modal
  route-preview.js                Animated route preview (typewriter)
  family-visa-form.js              Family visit-visa form + WhatsApp message builder
  transport-form.js                 Ground transport form
  flight-form.js                     Flight booking form
  car-form.js                         Car rental form
  countdown.js                         Promo countdown timer
  scroll-reveal.js                      Scroll-triggered reveal animations
  visual-effects.js                      Ambient/cursor-glow/splash effects
  services-showcase.js                    Services data + hero rotation + detail modal
assets/
  fonts/    Expo Arabic (Light/Medium/Bold), extracted from the inline base64 @font-face rules
  images/   Service illustrations, de-duplicated (previously embedded twice — once in the
            static HTML cards, once again inside the JS services-data object — now a single
            file referenced from both places)
  icons/    favicon.svg, route-dashed-line.svg (decorative CSS background)
```

Scripts are loaded as classic (non-module) `<script>` tags in their original
execution order, so they share the same global scope exactly as before —
nothing about timing, closures, or shared variables (`dict`, `currentLang`,
`dark`, `hashOf`, etc.) changed.

## Notes for future work

- Elements already carry `data-admin-image="<service-key>"` attributes in the
  markup, and the JS services object is keyed the same way — this was set up
  to make it straightforward to swap in an admin-editable image source later
  (e.g. point `src`/`img` at a CMS URL instead of `assets/images/...`).
- WhatsApp message builders (`family-visa-form.js`, `transport-form.js`,
  `flight-form.js`, `car-form.js`, `services-showcase.js`) are the natural
  seam for swapping in a real backend submission endpoint later — each
  exposes a `build*WhatsAppUrl()` function that assembles the message from
  form fields.
- No build step is required; open `index.html` directly or serve the folder
  with any static file server.
