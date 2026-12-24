# Nahai interactive deck

Next.js (JavaScript), Tailwind CSS, Motion (animation) and Lenis (smooth slide movement). 17 slides.

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start

Scrolling, arrow keys, swipes and clicker remotes all go to the next tab first, and to the next slide after the last tab.
The marks on the right edge and the slide list jump straight to a slide.

- Brand colours: the `@theme` block at the top of `app/globals.css`
- Typefaces: `app/layout.jsx`
- Slide order and background colours: `components/slides/index.js`; slide text sits in the other files in that folder
- Internal "confirm before external use" reminders: `SHOW_DRAFT_NOTES` in `components/config.js`
- Link straight to a slide with `#7`

In Tailwind classes, plain utilities are the stacked phone/tablet layout and `fit:` is the scaled 1405 x 740 canvas.

Photos in `public/photos` are CC0 (public domain) from Wikimedia Commons: "Dakota Roos 2014-10-03 (Unsplash)", "Roof truss 2",
"Port of San Francisco skyline (Unsplash)" and "San Francisco Downtown Aerial, August 2025".
