# El Zacatecano — Denton concept
Requested December 7, 2026: website for Taqueria El Zacatecano using supplied logo. Separate static concept; suitable for later WordPress implementation, no production integration.
Design: charcoal, cream, forest green, restrained red, large serif editorial type, Mexican restaurant not SaaS template. Mobile navigation, bilingual English/Spanish copy, directions, menu availability notice.
Address: 717 S Interstate 35 E, Suite 100, Denton TX 76205. Corroborated public listings https://comingsoonproject.com/project/taqueria-el-zacatecano-denton-d0a7da/ and https://dfwmoorehomes.com/blog/denton-halloween-has-outgrown-the-square-heres-the-rest-of-october-from-the-edges-of-town . Owner confirmation needed before launch. No verified phone, official menu/prices, hours, or owner story; do not invent these. No orders/payments collected.
Logo: user attachment, unchanged, cropped visually using CSS only.
Food photograph: illustrative Unsplash photo-1551504734-5ee1c4a1479b, not restaurant food. Disclosed in footer. Replace with owner's food photographs before production.
Preview destination: separate xyagms GitHub Pages concept, consistent with prior restaurant preview workflow. No client live site changes.
Launch requirements: owner-approved menu, hours, phone, real photographs, domain, production SEO/analytics as appropriate. Preview noindex.

## User correction during build
Use black and white with Mexican flag green and red; actual supplied logo must lead the front opening. Updated accordingly. Original logo retained without recoloring.

## Opening revision
User requested logo at front top and food/restaurant main picture. Moved original logo into black header and full-width food hero immediately beneath navigation, ahead of intro text on all devices. Existing illustrative photo retained; no real restaurant photo supplied.

## Softer styling
User requested less sharp/square. Added inset rounded hero image, pill buttons/navigation, rounded brand panel, softer menu card and rounded visit panel. Same black/white/green/red and logo preserved.

## Desktop restaurant direction
User felt rounded card version resembled social media/phone app. Replaced pill/card aesthetic with restrained 7–10px radii, broad full-width sections and desktop cinematic photo hero with readable dark gradient, larger editorial headline and buttons. Mobile keeps image above text.

## Background photo reference
User supplied Taco Bell mobile screenshot: wants photo as background behind heading/buttons, not separate photo/text blocks. Extended full-bleed background hero to mobile/tablet with centered bottom-overlay copy and dark gradient. Desktop background retained; logo stays above.

## No decorative symbols
User requested removal of emojis. Removed all decorative arrows and star symbols from copy/buttons, including English/Spanish toggle. Text-only labels.

## Menu supplied December 7
Both printed-menu images supplied by user, transcribed to menu.json and static HTML: numbered dishes 1–40 plus six desserts. Prices preserved, including #40 Consome $13.99 and #35 Quesadilla de Birria $15.50. Added text-only telephone link (940) 218-1957 and printed hours: Sun–Thu 9AM–10PM, Fri–Sat 9AM–11PM. Menu prints ZIP 76210 whereas public sources gave 76205: omit ZIP pending confirmation, retain street and city. Search normalizes accents; filters apply to static accessible markup. Menu source images not displayed (contain phone icon contrary to user preference). Hero stays illustrative, not substituted with low-res menu crops. No online ordering/payment implied.

## Photo-led pickup menu
User requested DoorDash-style pickup selection with menu photos. Added 40 CSS-clipped food-photo windows using the original supplied menu images (no invented dish photos), 46 Add controls including six unpictured desserts, local in-memory quantity bag, exact-cent subtotal, desktop sticky basket and mobile native dialog. Clearly labeled preview; no online order/payment submission; call restaurant for actual order. No personal information collected or persisted.

## Separate Order Online route and every-item imagery
User wants menu hidden until clicking Order Online. Landing page now has CTA links to order.html, no menu cards/basket, and home.js for language switching only. order.html has all 46 photos and order selection. Six missing dessert photos generated as illustrative images, visibly labeled. Full prompts and workspace asset filenames: assets/IMAGE-NOTES.md. Laptop sidebar from 1000px; narrow laptop uses single-column food cards beside bag. Real order submission still not connected.
