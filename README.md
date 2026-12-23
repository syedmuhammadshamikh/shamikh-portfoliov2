# Shamikh ul Amin — Portfolio

A responsive React and Vite portfolio based on the supplied résumé and project information. It uses a plum, violet, and coral palette, with a dimensional developer-inspired hero and original conceptual project illustrations. These illustrations are not screenshots of the products. No project-specific live or repository URLs have been provided, so none are assumed.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Run `npm run build` for a production build. To serve the built site and contact API together, run `npm start`.

Portfolio content is in `src/data.js` and `src/App.jsx`. The downloadable résumé is in `public/Shamikh-ul-Amin-Resume.pdf`.

## Contact form setup

The form sends messages through Gmail to `smshamikhulamin@gmail.com`; visitors do not need an email application. To enable it:

1. Enable 2-Step Verification for that Google account and create a [Google app password](https://support.google.com/accounts/answer/185833). App passwords may be unavailable for some accounts.
2. Copy `.env.example` to `.env` and set `GMAIL_APP_PASSWORD` to the app password. Keep this file private and never put the password in frontend code.
3. During development, run `npm run dev`; the contact API starts with Vite. Restart the command after changing `.env`.
4. For production, deploy to Vercel as described below, or run `npm run build` and `npm start` on a host that supports a persistent Node.js server with `GMAIL_APP_PASSWORD` set in its environment. A static-only host or `npm run preview` cannot deliver messages.

### Deploy to Vercel

1. Upload the project source, including `api` and `server`, to GitHub and connect the repository to Vercel. Never upload `.env` or any file containing your app password; `.gitignore` protects these files when using Git, but not when manually uploading files through GitHub's website. Do not upload `node_modules` or `dist`.
2. In your Vercel project, open **Environment Variables** and add `GMAIL_APP_PASSWORD` with your Gmail app password and `NODEJS_HELPERS` with the value `0`. Enable both for Production and any Preview environments where the form should work. Do not prefix either variable with `VITE_`.
3. Deploy the updated source. After changing environment variables, redeploy so the new deployment picks them up. Send a test message using the deployed site.

Vercel runs `api/contact.js` as a serverless function. The per-IP rate limit is local to each function instance and is not shared across instances.

The endpoint limits requests per IP. If the server is behind trusted reverse proxies, set `TRUST_PROXY_HOPS` to the correct number for that deployment; do not enable it without knowing the proxy configuration. Run `npm test` for local API tests. Successful submission means Gmail's mail server accepted the message; delivery to the inbox is subject to Gmail filtering.

The theme toggle follows the system preference until a visitor chooses a theme, then remembers that choice in local storage. Navigation highlights the section currently in view. Desktop sections are designed to fill one viewport, with the ticker inside the hero and content centered below the fixed header. On desktop with a mouse or trackpad, one wheel gesture moves between sections, with the outgoing section receding as the next slides over it. Sections taller than the viewport scroll normally and receive intermediate stops, so nothing is clipped. The dot navigation provides direct access to each chapter. Touch, keyboard, form controls, and nested scrollable areas retain their usual scrolling behavior. Sections and project images also have scroll-driven reveals. The site respects reduced-motion preferences and uses CSS-based 3D-inspired illustrations rather than a continuously rendered WebGL scene to keep the experience lightweight. Chapter scrolling, scroll-linked animations, and smooth scrolling are disabled for reduced motion.

The project showcase expands into a wider horizontal gallery when explored. Use the previous/next buttons, the focused gallery's arrow keys, a trackpad, or swipe on touch devices. The counter and highlighted panel show the current project. Project descriptions and technologies are visible on each panel, and “Back to overview” returns to the introduction.
