# Guitar Path photos

Optional photos for Guitar Path step pages. A step page looks for `/guitar/<step id>.webp`, then `/guitar/<step id>.jpg`
(for example `GP-012.webp`) and shows nothing if neither exists, so this folder can stay empty.

Rules:

- Use your own photos, or images from **Wikimedia Commons** only. Do not download or hotlink images from other websites.
- For every Commons image, add an entry to `src/course/guitar/image-credits.ts` (`stepId`, `alt`, `author`, `license` and
  `source`, the Commons file page). The step page shows it as a caption under the photo.
- Keep files small: about 1200 px wide, WebP preferred.
