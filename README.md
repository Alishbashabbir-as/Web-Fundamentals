## E-Commerce Website — Web Fundamentals

A small, static e-commerce website built using the fundamentals of web programming:
HTML, CSS and JavaScript. This project is a learning / demo site that shows product pages,
cart flows, authentication pages (mock), and contact/utility pages — all implemented
with vanilla front-end technologies (no frameworks or build tools).

### What this is
- Purpose: learning exercise and demonstration of core web technologies (HTML/CSS/JS).
- Implementation: static files only (no backend). Product data and interactions are
  handled with client-side JavaScript.

### Highlights / Features
- Product listing and detail layouts
- Cart page with client-side interactions
- Login / reset password / forget-password mock pages
- Contact / About pages and basic form handling
- Responsive-friendly CSS (works best on desktop/tablet; may need tweaks for small screens)

### Project structure
Files and folders at the repository root:

- `html/` — all HTML pages. Open `html/home.html` to start exploring the site.
- `css/` — stylesheet files used by the pages (main styles and per-page styles).
- `js/` — client-side JavaScript for forms and interactions.
- `img/` — images used across the site (product images, headers, icons, backgrounds).

Example important files:
- `html/home.html` — home / landing page
- `html/product_all.html` — product listing
- `html/cart.html` — shopping cart
- `html/login.html`, `html/reset_pass.html`, `html/forget_pass.html` — auth pages
- `css/style.css` (and `l.style.css`, `product_all.css`, etc.) — site styles
- `js/l.script.js`, `js/contactus.js` — client scripts

> Note: This is a static project — product data is not persisted and pages are not backed
> by a server-side database. The cart and auth pages are for UI/demo purposes only.

### How to run (quick)

1. Open the `html` files directly in your browser using File → Open, or double-click a page. For example, open `html/home.html`.

2. (Optional) Serve the project with a tiny HTTP server to enable fetch/XHR or avoid local-file restrictions.

   In a command prompt (cmd.exe) from the project root run:

   ```bat
   cd "D:\SunUni Stuffs\Programming Projects\Web Fundamentals"
   python -m http.server 8000
   ```

   Then open http://localhost:8000/html/home.html in your browser.

3. If you don't have Python available, you can use any static file server or an editor with Live Server support.

### Development notes
- Paths
  - The HTML pages reference CSS/JS and images with relative paths under `../` or the project root. Keep the folder layout when editing.

- Adding products
  - Product images live in `img/`. Update `product_all.html` and any JS that builds product lists when you add new items.

- Styling
  - Most global styles are in `css/style.css`. Per-page overrides live in the other CSS files.

- JavaScript
  - Scripts are in `js/`. Small utilities and form handlers are plain ES5/ES6 — no bundler is used.

### Test / Smoke checks
- Open `html/home.html` and navigate to product listing and cart pages.
- Confirm that images load and that clicking cart buttons updates the UI (client-side only).

### Improvements / Next steps (ideas)
- Make the layout fully responsive for small mobile widths.
- Replace mock auth/cart with a simple backend (Node/Express or Firebase) to persist data.
- Add unit / integration tests for JS logic.
- Use a build step (npm + bundler) to enable modern tooling and easier asset workflow.

### Contributing
Feel free to open issues or PRs. Keep changes limited to static assets and document any new files in this `README.md`.

### License
This project is provided for learning purposes. You can reuse the code and assets for learning and demos — add a license file if you plan to redistribute.

---


