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
| `/labs/python/2` | The missions of a level (12 to 20), as a road |
| `/labs/python/2/9` | The lessons of a mission |
| `/labs/python/2/9/3` | A lesson: Python editor, Scratch blocks or quiz |
| `/labs/python/studio` | A free place to code. Scratch has one too. |
| `/progress` | Progress and badges |

The dark bar at the bottom links to every screen and changes the panda's mood. It belongs to the preview, and students will not see it.

## Where things are

- `src/StudentPortal.tsx`: the portal. The LMS uses this.
- `src/preview/`: runs the portal with sample data. The LMS does not need it.
- `src/data/`: labs, colours, missions, lessons, badges and the sample student.
- `src/screens/`, `src/components/`: what is on the page.
- `src/python/`: the Python editor. Python runs in the browser with Skulpt.
- `src/scratch/`: the Scratch-style blocks (made with Blockly) and the stage.

Each lab has six colours in `src/data/labs.ts`. Every screen of that lab takes its colours from there.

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

Skulpt (MIT, and PSF for its Python library), Blockly (Apache 2.0), CodeMirror (MIT). The fonts Grandstander, Nunito and Fira Code use the SIL Open Font Licence. The panda and the lab pictures are original drawings.
