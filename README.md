# Large Gym — scroll-film hero site

A single pinned 900vh hero. Scrolling scrubs a 6-second camera film (decoded frame-exact in a worker), with hanging signs, a wall slogan, a glass zone card, three membership cards and two overview slides laid over it.

- **Live:** https://abdulrahman-pro.github.io/gym/
- **Admin:** https://abdulrahman-pro.github.io/gym/admin.html (PIN `2026`, not linked, noindex)

## Files

```
index.html     the whole site: HTML, CSS, JS and both fonts inline (base64)
data.js        every string and contact detail — the admin exports this file
admin.html     dashboard shell
admin.js       dashboard logic
admin.css      dashboard styles
plate.webp     poster frame, shown until the film decodes
athletes.webp  2x2 athlete sheet for the membership cards
film.mp4       1920x1080, 25 fps, 6.16 s, 154 frames — never re-encoded
```

## Facts on the page

| Item | Value | Source |
| --- | --- | --- |
| Name | صالة رياضية كبيرة / Large Gym (literal translation) | Google Maps listing |
| Address | Teraat El Gabal St, Monshiyet El Sedr, Hadayek El Qobba, Cairo 4381774 | Google Maps |
| Phone | +20 10 1406 6689 | Google Maps |
| Rating | 4.0 from 75 reviews | Google Maps |
| Hours, prices | **not published anywhere** — the site never states them; every CTA calls the gym | — |

The Google listing itself is named literally "صالة رياضية كبيرة" and is unclaimed. If the real trading name differs, change `brand.l1` / `brand.l2` in `data.js` (or in the admin).

## Editing

1. Open `admin.html`, unlock with the PIN, edit, **Save**.
2. **Download data.js**.
3. Replace `data.js` in this repo (pencil icon → paste → commit).

Edits save to the browser only until `data.js` is uploaded — GitHub Pages is static, there is no server to receive them.

## Film decoding

The worker demuxes the mp4 with mp4box.js (jsDelivr) and decodes every frame with WebCodecs `VideoDecoder` into JPEG blobs; the page keeps an LRU of 36 bitmaps and blends adjacent frames. If `VideoDecoder` is unavailable the poster stays up and nothing breaks.
