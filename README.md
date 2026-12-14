# Shameer Tanoli — Personal Portfolio Website

A responsive personal portfolio starter built with **HTML5, CSS3, Bootstrap 5, and vanilla JavaScript**. It uses no React, Next.js, Tailwind, or backend framework.

## Run locally
1. Extract `My-Professional-Portfolio.zip`.
2. Open the `portfolio-website` folder.
3. Double-click `index.html` to open it in a modern browser.
4. An internet connection is needed for Bootstrap, Bootstrap Icons, and Google Fonts CDNs. The layout and local assets remain in the project folder.

For a local development server, open the folder in VS Code and use the Live Server extension, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Personalize before publishing
Search and replace the placeholder details in `index.html`:
- `YOUR_EMAIL@example.com`
- `Your City, Country`
- `https://your-domain.com/`
- Social profile links (`href="#"`)
- The profile photo placeholder text / image.

### Profile photo
Replace `images/profile-placeholder.svg` with your own image named `profile.jpg`, then update the two profile `<img>` references in `index.html` to `images/profile.jpg`. Use a well-lit, professional photo that you have permission to publish.

### WhatsApp number
Open `js/script.js` and update:
```js
whatsappNumber: "YOUR_WHATSAPP_NUMBER_WITH_COUNTRY_CODE"
```
Use digits only, including country code, without `+`, spaces, or dashes. Example format: `923001234567`. The button intentionally alerts until a valid number is configured.

### Portfolio projects
Edit the `projects` array near the top of `js/script.js`. Each object supports:
- `title`: project name
- `category`: `shopify`, `seo`, or `meta`
- `label`: category label shown on the card
- `description`: concise project summary
- `tools`: array of technology / tool labels
- `image`: path to screenshot
- `url`: public project or case-study URL

Six SVG project placeholders are supplied in `images/projects/`. Replace them with your own screenshots and update the matching `image` paths. Do not claim sample work, results, clients, or testimonials as genuine. Publish only accurate, authorized material.

### Testimonials
Edit the `testimonials` array in `js/script.js` with genuine customer feedback and permission to publish it. Remove any sample content that you cannot substantiate.

### Contact form
The form currently performs frontend validation only. It does **not** transmit, email, or store submissions. To receive messages, connect a reputable form service or your own backend, update the submit handler in `js/script.js`, and test it before launch.

### SEO and deployment
- Update the title, meta description, canonical URL, Open Graph URL/image, and JSON-LD URL in `index.html`.
- Update `sitemap.xml` with your final public domain.
- Review `robots.txt` before deployment.
- Add a real favicon and social URLs.
- Test all links, mobile layouts, accessibility, and form delivery on your hosting provider.

## Project structure
```text
portfolio-website/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── profile-placeholder.svg
│   ├── favicon.svg
│   └── projects/project-1.svg ... project-6.svg
├── assets/
├── robots.txt
├── sitemap.xml
└── README.md
```

## Notes
- Bootstrap 5.3.3 and Bootstrap Icons are loaded from jsDelivr.
- All sample project cards are explicitly placeholders.
- No experience duration, customer count, results, certifications, or proficiency percentages have been invented.
