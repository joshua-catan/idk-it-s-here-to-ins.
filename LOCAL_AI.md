# Browser-only replies

Open `portable/Love Is Always There.html` in a browser that allows JavaScript in local files. The file includes the art, soundtrack, fonts, and MiniLM matching model. It works offline and does not need Vite running. Some phone file viewers only preview HTML. Use a browser or a static website on those devices.

For a shared website, put the contents of `dist/` together on a static HTTPS host. The site works under a subdirectory. No laptop connection, Node server, API key, or public AI endpoint is needed. Only distribute music and art you have permission to share.

## Replies

- If an on-device language model is already available through the browser Prompt API, the browser can write original replies. These quotes display “Local AI”.
- Other browsers use MiniLM on the device to choose a related prepared note. A smaller phrase matcher covers unsupported browsers and model errors.
- The site never posts writing to a server. A hosted page downloads static assets, including the matcher. The app retains the finished response for replay. Only Save note writes a PNG.
- Model responses can misinterpret a message. This site is for reflection and is not monitored.

## Rebuild

Install dependencies with `npm ci`. Use `npm run build` for the static website and `npm run portable` for the standalone file. Both commands finish without leaving a server running.

Run `node --test --test-isolation=none` for the automated tests. Tests simulate the optional browser generation API.
