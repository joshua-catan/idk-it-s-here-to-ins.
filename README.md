# Love Is Always There

**A quiet, pixel-art check-in with Pax64.** Sit by the lake, share how your day went, and take home a short quote. If you want a little company, Pax64 can play a two-part story on a retro TV.

![A pixel-art TV in a dark room showing a lantern in a snowy village, with a comforting message below the screen](docs/tv-preview.png)

## How it works

Select **Start** to meet Pax64 and start the music. You can adjust the volume, mute it, or choose a song from your device.

| Your answer | What happens next |
| --- | --- |
| I'm fine | Pax64 offers an encouraging quote. |
| It's okay | You can stay for a short story or go straight to the quote. |
| It's not okay | Write a thought, choose a topic, or skip sharing. Pax64 plays a story and leaves you a note. |

Each story visits two objects in one of 16 illustrated places. A Three.js camera moves between layers of flat pixel art. You can pause to read, replay the same story, or use **Save note** to download the quote as a PNG. **Thank you** returns you to the lake.

## Run locally

Use Node.js 22.12 or newer with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Press Ctrl+C to stop the development server.

## Share the experience

| Goal | Command | What to open or share |
| --- | --- | --- |
| Make one offline file | `npm run portable` | Open `portable/Love Is Always There.html` in a browser. |
| Build a static website | `npm run build` | Upload the contents of `dist/` together to a static HTTPS host. |
| Check the website build locally | `npm run preview` | Open the URL printed by Vite after building. |

The offline file includes the soundtrack, illustrations, fonts, and matching model, so it's about 84 MB. Some phone file viewers only show a preview. Open the file in a browser that allows local JavaScript, or use the hosted version. Neither option requires your laptop to stay online.

## Replies and privacy

The app processes writing in the visitor's browser. It doesn't post check-ins to a server or require an API key.

- If the browser already has a compatible language model available, Pax64 can generate a reply. Generated quotes carry a **Local AI** label.
- Otherwise, a web worker runs [MiniLM](https://huggingface.co/Xenova/all-MiniLM-L6-v2) with ONNX Runtime Web to match the message to a prepared response. Phrase matching provides a fallback if the model can't load.
- The app keeps the response in memory for replay. A saved PNG may include personal details, so review it before sharing.

Pax64 can misunderstand a message. This is a reflection project with no live monitoring. See [Browser-only replies](LOCAL_AI.md) for more detail.

## Work on the project

The app uses React, Vite, Tailwind CSS, and Three.js.

| Files | What to edit |
| --- | --- |
| `src/App.jsx` and `src/components/` | Check-in flow, TV, music controls, and quote cards |
| `src/scene.js`, `src/diorama.js`, and `src/layers.js` | Lakeside scene, camera movement, and image layers |
| `src/maps.js`, `src/scenery.js`, and `src/stories.js` | Locations, object positions, and story captions |
| `src/messages.js`, `src/responses.js`, and `src/thoughts.js` | Quotes, example phrases, and topic cues |
| `src/composeReply.js`, `src/respond.js`, and `src/match.worker.js` | Browser generation and local matching |

After changing the example phrases in `src/responses.js`, run `node scripts/index-responses.js` and commit the updated `public/minilm/examples.json` alongside your changes.

Run the automated checks with

```sh
node --test --test-isolation=none
```

The tests exercise matching, story selection, and reply handling. They simulate the optional browser generation API.

## Assets

The bundled MiniLM files include [source information](public/minilm/README.txt) and the [Apache 2.0 license](public/minilm/LICENSE.txt). Check the rights for the artwork and soundtrack before redistributing them.
