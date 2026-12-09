# Cosmic Abe & Friends

Two ways to enjoy the stories:

- `index.html`: the 3D storybook (A-Frame and three.js), with the chapter picker and Explore mode
- `comic/`: the click-through comic of Chapter 1, made from the original slides

## Folder layout

- `index.html`, `abe-head.png`: the 3D site
- `chapters/ch01.js`, `chapters/ch02.js`: one file per chapter's story
- `comic/index.html`, `comic/comic-data.js`, `comic/img/`: the comic and its pictures

To add a 3D chapter: put `chapters/ch03.js` in the folder and add one line next to the other chapter lines near the bottom of `index.html`:

    <script src="chapters/ch03.js"></script>

## Putting it online with Vercel

This is a plain static site: no build step and no settings. Import the GitHub repository in Vercel, leave "Framework Preset" as "Other", and press Deploy.
The 3D site opens at the main address, and the comic at `/comic/`.
