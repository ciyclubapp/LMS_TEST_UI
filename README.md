# CIY student portal

The screens students see after they sign in to the CIY LMS. This is the design only: React, Vite, TypeScript and Tailwind, with sample data and no server.

```
npm install
npm run dev
```

`npm run build` checks the types and writes the site to `dist/`.

## Screens

| Address | Screen |
| --- | --- |
| `/labs` | Lab cards, with lessons done out of the total. Locked labs show too. |
| `/labs/python` | The levels of a lab, as a staircase |
| `/labs/python/2` | The missions of a level (12 to 20), on a circuit line |
| `/labs/python/2/9` | The lessons of a mission |
| `/labs/python/2/9/3` | A lesson: Python editor, Scratch blocks or quiz |

## The brand

Keep these the same on every screen, so it always feels like CIY Club.

- **Colours:** blue from the logo (`#1b9fd4`), ink (`#0d2233`), white and sunny yellow (`#ffcf33`). They are in `src/index.css`.
- **Yellow** means "press this" or "you are here". It is also the panda's scarf.
- **Lab colours** show which lab the student is in. They never change the top bar or the buttons.
- **Letters:** Fredoka for headings and buttons, Nunito for reading, Fira Code for code.
- **Circuit lines** from the logo: behind the welcome, and as the line that joins the missions.
- **Pixel the panda** always looks the same, and speaks in short, kind sentences.

## Where things are

- `src/StudentPortal.tsx`: the portal. The LMS uses this.
- `src/preview/`: runs the portal with sample data. The LMS does not need it.
- `src/data/`: labs, colours, missions, lessons and the sample student.
- `src/screens/`, `src/components/`: what is on the page.
- `src/python/`: the Python editor. Python runs in the browser with Skulpt.
- `src/scratch/`: the Scratch-style blocks (made with Blockly) and the stage.

Each lab has five colours in `src/data/labs.ts`. The screens of that lab take their lab colour from there.

Lessons are samples. Only Python level 2 mission 9 and Scratch level 1 mission 3 are written in full. The others are made from a pattern in `src/data/curriculum.ts`.

## Adding it to the LMS

```tsx
<StudentPortal
  student={{ name, ciyId, centre }}
  progress={progress}
  onLessonDone={(lesson, progress) => save(progress)}
  onSignOut={signOut}
/>
```

- Put it inside the LMS's React Router, and set `ROOT` in `src/paths.ts` to the path it lives under.
- Import `src/index.css`, and copy `public/blockly-media` to the LMS's public folder.
- Unfinished code is kept in the browser. To keep it on the server, change `src/state/drafts.ts`.
- The browser checks the lessons, so the server should not treat a finished lesson as proof for a certificate.

## Live site

https://ciyclubapp.github.io/LMS_TEST_UI/

GitHub Pages publishes this branch, with no workflow file. The page at the top of the repository opens the built site in `docs/`. After a change, run `npm run build:pages`, then commit and push `docs/`. Do not edit the files in `docs/` by hand.

## Licences

Skulpt (MIT, and PSF for its Python library), Blockly (Apache 2.0), CodeMirror (MIT). The fonts Fredoka, Nunito and Fira Code use the SIL Open Font Licence. The panda and the lab pictures are original drawings.
