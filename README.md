# APX Directory

A responsive, frontend-only directory website.

## Files
- `index.html` — page structure
- `style.css` — visual design and responsive layout
- `script.js` — directory entries, categories, validation and interactions

## Add a resource
Edit **only `script.js`**. Add an object inside `DIRECTORY_ITEMS`:

```js
{
  id: "unique-id",
  title: "Resource title",
  description: "Short description of this public resource.",
  category: "Education",
  url: "https://t.me/example",
  verified: true
}
```

Allowed categories: `Education`, `Technology`, `News`, `Community`.

Only add links after checking that they lead to public, non-explicit resources that are safe to share and comply with applicable rules. The site automatically ignores entries that are not marked `verified: true`, do not use an allowed category, or do not use an HTTPS Telegram URL.

## Important
- There is no in-page admin or edit panel. Make changes in `script.js`.
- This is a static frontend. The directory data is visible to visitors through browser developer tools and the published JavaScript file. Do not put private information or secrets here.
- A frontend-only page cannot securely verify a visitor's age or enforce access restrictions. Do not use a decorative age prompt as a substitute for legal compliance.
- Check current platform terms and applicable local laws before publishing.
- Publish the folder using a static host such as GitHub Pages or Netlify.
