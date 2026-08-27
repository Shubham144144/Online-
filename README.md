# Mitti & Taar — your storefront

A plain HTML/CSS/JS storefront, no backend, built to run on GitHub Pages.

## Files

- `index.html` — the page structure. You shouldn't need to touch this often.
- `style.css` — all the visual styling.
- `products.js` — **this is the file you'll actually edit.** Every product you sell is one block in here.
- `script.js` — renders the products and handles filtering/buy clicks. No need to touch this.
- `images/` — put your product photos here.

## How checkout works (no backend needed)

There's no cart. Each product has its own **Buy now** button that opens a Razorpay Payment Link in a new tab — the buyer pays there directly, and you get notified. This is what keeps the whole site static and free to host.

### Setting up Razorpay Payment Links
1. Create a free Razorpay account at razorpay.com and complete KYC (needed before you can accept live payments).
2. In the Razorpay dashboard, go to **Payment Links → Create Payment Link**.
3. Set the amount to match one product, add the product name, and create it.
4. Copy the link it gives you (looks like `https://rzp.io/l/xxxxxxx`).
5. Paste that link into the matching product's `buyLink` field in `products.js` (replacing the `"#"`).
6. Repeat for each product. Until you do this, the Buy button will just show a small reminder message instead of failing silently.

(Instamojo and Stripe Payment Links work the same way if you'd rather use one of those.)

## Adding or editing a product

Open `products.js`. Each product looks like this:

```js
{
  id: "terracotta-vase-01",       // unique, no spaces
  name: "Hand-thrown Terracotta Vase",
  category: "Pottery",             // used for the filter chips
  price: 899,                      // number only, no ₹ symbol
  description: "One short sentence about it.",
  image: "images/product1.jpg",    // path to your photo
  badge: "Bestseller",             // optional, or leave as ""
  buyLink: "https://rzp.io/l/xxxxxxx"
}
```

To add a new product: copy one whole block (from `{` to `}`), paste it above or below an existing one, add a comma after the `}` that comes before it, and change the values.

To remove a product: delete its whole block (including the trailing comma if it's not the last one).

## Adding product photos from your phone

1. In your GitHub repo, open the `images` folder.
2. Tap **Add file → Upload files**.
3. Choose your product photos from your phone's gallery.
4. Name them to match what you put in `products.js` (e.g. `product1.jpg`), or upload with any name and update the `image` path in `products.js` to match.
5. Square photos (1:1) look best — the layout crops to a square automatically.

If a photo is missing or fails to load, the card just shows a simple placeholder icon instead of breaking.

## Uploading this whole site to GitHub Pages

1. Create a new repository on GitHub (e.g. `mitti-and-taar`).
2. Open it, tap **Add file → Upload files**, and upload `index.html`, `style.css`, `script.js`, and `products.js` at the root.
3. Create the `images` folder the same way and upload your photos into it.
4. Go to **Settings → Pages**, set the source branch to `main` (or `master`) and folder to `/root`, then save.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a few minutes.

## Before going live

- Replace the WhatsApp number in `index.html` (search for `wa.me/910000000000`) with your real number, including country code and no `+` or spaces.
- Change the site name "Mitti & Taar" throughout if you want a different name — it appears in `index.html`'s `<title>`, the header wordmark, and the footer.
- Swap every `buyLink: "#"` for a real Razorpay link before sharing the site publicly, or buyers will see a "not set up yet" message instead of a payment page.
