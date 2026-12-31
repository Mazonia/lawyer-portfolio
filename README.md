# Lawyer portfolio

A static one-page site. There is no build step, no tracking and no third-party request. Serve the folder with any web server (`python -m http.server`) and open it.

## Before it goes live

The lawyer, matters, history and contact details are samples. Replace all of them.

- Name, history and contact details: `index.html`
- Matters, practice areas and checklists: the two lists at the top of `js/site.js`
- Email address: `EMAIL` in `js/site.js` and the contact section of `index.html`
- Portrait: `img/portrait.webp` (hero, 825 by 1100, transparent background, grayscale) and `img/passport.webp` (About, 700 by 840). The current ones show a computer-generated man, not a real person
- Remove the sample notices (under the matters, in the contact section and in the footer) and the `noindex` line in `index.html`
- Update the web address and preview picture (`og:` lines in `index.html`, `img/share.jpg`)

## Rules for lawyers' websites in Ghana

The General Legal Council adopted guidelines on 5 July 2013. They ask a website to give the lawyer's full name, location and postal address, telephone, email, passport picture, history and practice areas. They bar words such as "best" and "expert", statements about success rate, and criticism of other lawyers. Clients may be named only with their approval.

The copy was written with those points in mind. The guidelines were made under the 1969 conduct rules (L.I. 613), and L.I. 2423 followed in 2020, so the lawyer should confirm the current position with the Council, including whether describing past matters is acceptable.

## Artwork

The tape, knot, seal and bows are drawn in `js/site.js`. The background drawings are in `img/doodles`, and their strength is the `--faint` value in `css/site.css`. The leather and paper grain are generated images.

## Security

- Scripts, styles and fonts load only from the site itself (Content Security Policy).
- `_headers` works on Netlify and Cloudflare Pages. On another host, set the same headers there. GitHub Pages cannot set them.
- The contact form does not send or store anything. It opens the visitor's own email app. A form that posts to a server would need validation, rate limits and spam protection.

## Search engines

The page asks search engines to stay away (`noindex`), because the lawyer is a sample. A real site should remove that line and add a `sitemap.xml` and structured data of the type `Attorney`, filled in with the facts on the page.

## Licence

MIT. See [LICENSE](LICENSE). See [CONTRIBUTING.md](CONTRIBUTING.md) for how to work on it and [SECURITY.md](SECURITY.md) for what protects it and how to report a fault.
