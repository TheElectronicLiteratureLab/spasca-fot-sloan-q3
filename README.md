# Spatial Scaffolding for Future of Text / Sloan grant on auhoring in XR, Quarter 3

Live testing https://companion.benetou.fr/index.html?username=q3_demo_ht25_annotatedbibliography_spatial

- code related to small explorations during this quarter is in `data/index.html` with `username=q3_`
- code related to the HyperText 2025 demo is in dedicated `data/demo_hypertext2025.js` file (rather than in `data/index.html`)

Building on https://git.benetou.fr/utopiah/text-code-xr-engine this environment aims at authoring academic text in XR, specifically VR first.

You can setup the backend via the Dockerfile. It will spawn a NodeJS server. Note that a working WebDAV server is required and for that https://github.com/bfren/docker-nginx-webdav is recommended.

The data directory includes the frontend with its `filters/`.

The core XR interactions are done via `jxr-core.js`

See https://futuretextlab.info for discussions, including videos, on the motivation behind this work.
