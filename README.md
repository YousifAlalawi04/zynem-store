# Zynem | زينم

Website for Zynem fine jewelry and diamonds (@zynem_bh), in Arabic and English. Customers browse by cut, design their own ring, book a private appointment, and send orders on WhatsApp.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | Colors, fonts and layout |
| `js/config.js` | Settings: WhatsApp number, Instagram, delivery fee |
| `js/products.js` | All products. Add, change or remove products here |
| `add-product.html` | Helper page that writes the code for a new product |
| `js/app.js` | Cart, languages, wishlist, WhatsApp order |
| `images/` | Product photos |

## Change settings

Open `js/config.js` and change:

- `whatsappNumber`: your number with 973, numbers only, e.g. `97333123456`
- `instagram`: your Instagram username without @
- `deliveryFee` and `freeDeliveryFrom`: in BHD

## Add a product (by hand, with a photo)

1. Open `add-product.html` in your browser (double-click it).
2. Fill the form and choose the photo. Leave price empty for "Price on request".
3. Put the photo in the `images` folder with the name the page shows.
4. Press **Copy code**, open `js/products.js`, and paste on a new line just before the last line `];`
5. Save, open `index.html` to check it, then upload the change to GitHub.

Photos: square or 4:5, about 1200 px wide, JPG. To remove the sample products, delete their blocks in `js/products.js` and set `showSampleNote: false` in `js/config.js`.

## Put the site online (GitHub Pages)

1. In this repository, open **Settings → Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. After about 1 minute your site is at `https://YOUR-USERNAME.github.io/zynem-store/`.

Every change saved to `main` goes online by itself.

## Test before every update

Open the site on phone and computer and check: language switch, filters, search, add to bag, total price, and the WhatsApp message.
