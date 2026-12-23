# Design Extractor

Extract a screenshot palette, CSS colors and horizontal boundaries.

[Open tool](https://deepakdevlabs18.github.io/reverse-engineering-toolkit/design-extractor/) · [All tools](https://github.com/DeepakDevLabs18/reverse-engineering-toolkit)

Choose a PNG, JPEG or WebP screenshot. Samples up to 1,000 pixels per side. Edges estimate major horizontal transitions.

Select **Try a sample**, inspect the report, then clear the example and try your own input. Save a JSON report locally.

## Run locally

[Download ZIP](https://github.com/DeepakDevLabs18/design-extractor/archive/refs/heads/main.zip), extract the folder and open **index.html**. No build or account required. The linked demo is hosted in the shared toolkit.

Inputs stay in your browser. Check reports for private data before sharing.

## Development

Run `node test.mjs` with Node 22 or later. The analysis lives in tool.js and the browser controls live in app.js.

[MIT license](LICENSE)
