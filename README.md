# Zynem | زينم

Online jewelry store for Zynem, in Arabic and English. Customers choose pieces, then send the order on WhatsApp in one message.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | Colors, fonts and layout |
| `js/config.js` | Settings: WhatsApp number, Instagram, delivery fee |
| `js/products.js` | All products. Add, change or remove products here |
| `js/app.js` | Cart, languages, wishlist, WhatsApp order |
| `images/` | Product photos |

## Change settings

Open `js/config.js` and change:

- `whatsappNumber`: your number with 973, numbers only, e.g. `97333123456`
- `instagram`: your Instagram username without @
- `deliveryFee` and `freeDeliveryFrom`: in BHD

## Add a product

1. Put the photo in `images/`, e.g. `images/dana-ring.jpg` (square or 4:5 photo works best).
2. In `js/products.js`, copy one product block, change the values, and set `image: "images/dana-ring.jpg"`.
3. Test the site, then save the change to GitHub.

## Put the site online (GitHub Pages)

1. In this repository, open **Settings → Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. After about 1 minute your site is at `https://YOUR-USERNAME.github.io/zynem-store/`.

Every change saved to `main` goes online by itself.

## Test before every update

Open the site on phone and computer and check: language switch, filters, search, add to bag, total price, and the WhatsApp message.
