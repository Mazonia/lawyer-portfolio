# Security

## Reporting a fault

Report a fault privately through [GitHub security advisories](https://github.com/Mazonia/lawyer-portfolio/security/advisories/new). Say what you did, what happened, which version or commit you used, and how serious you think it is. Please give time for a fix before writing about it in public. Leave out real passwords, keys and personal details.

Only the latest commit on the default branch is kept up to date.

## What is in place

- A static page: no server, no accounts, no cookies and no tracking.
- The content security policy allows only the site's own files.
- The contact form sends nothing by itself. It opens the visitor's own email app.

## Known limits

- GitHub Pages cannot send security headers. `Strict-Transport-Security`, `X-Content-Type-Options`, `frame-ancestors` and `Permissions-Policy` need a host or CDN that can set them, such as Cloudflare. The same place is where floods of traffic have to be stopped.

## Left to whoever runs it

- A form that posts to a server needs validation, rate limits and spam protection on that server.
- Replace the samples and have the lawyer confirm the text before a real site goes live.
