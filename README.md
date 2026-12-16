# Alpha Infinity Foundation

An eight-chapter public introduction to Luke Nathan Hayes’s proposal for Joyful Responsible Abundance. The journey starts with a person and the choices people make together. The proposed Foundation could look after specific shared responsibilities by agreement. Its legal form, mandate, membership, appointments and rights remain open.

Intended domain [alphainfinityfoundation.com](https://alphainfinityfoundation.com/) · [GitHub Pages](https://auraofintelligence.github.io/alpha-infinity/) · [Public reading and credits](sources.html)

## What changed

The December 2026 edition replaces the September 2025 strategy dashboard. That prototype remains in Git history at `0458b03`. Old links to its six main sections lead to related chapters. Historic structures and targets are not current commitments.

## Source map

| Chapter | Basis |
| --- | --- |
| [The vision](index.html) | Big Red Button, the archived acronym and the 2015 drawing |
| [How it began](origins.html) | Original plan, presentation and historical readings of the name |
| [Eight permissions](permissions.html) | Luke’s slide 6 with optional new interpretations |
| [A personal Aura](aura.html) | Slides 10–11 and 18–19, later work on self-direction |
| [People and projects](projects.html) | Personal, local and global relationships with sources on each entry |
| [Who owns what?](ownership.html) | An illustrative negotiation and the changes discussed in chapter 20 of Luke’s account |
| [The Foundation](foundation.html) | Negotiated authority and questions for future participants |
| [Sources and history](sources.html) | Public references, historical models and artwork credits |

The site includes full-colour AI scenes, a nine-part sprite sheet, an interpretation of the original globe and two Creative Commons photographs. See [image credits and licences](sources.html#credits). The photographs retain their respective licences. The original files and private reference material are outside this publication. The 500 Queens project is independent. This site has no connection to member systems, databases or accounts. The reflection box and interactive examples use no backend or browser storage. The eclipse explorer uses selected segments of the NASA centre lines, with the logo as a separate artistic interpretation. Eclipse Predictions by Fred Espenak, NASA’s GSFC. Coastline by Natural Earth.

## Develop and verify

Use Node.js 20 or newer. Edit the chapter fragments in `scripts/` and the shared page template in `scripts/build.mjs`. Run `node scripts/build.mjs` and commit the resulting root HTML pages together with changes to their sources. The deployed site serves static files directly from the repository root. No build service, third-party scripts, remote fonts or paid service is required.

Run `node scripts/serve.mjs` to preview at [the root](http://127.0.0.1:4197/) or [the project path](http://127.0.0.1:4197/alpha-infinity/). Open a second terminal and run `node scripts/test.mjs` with Playwright and Chromium available. Set `BROWSER_CHANNEL=msedge` to use an installed Edge instead. Tests use local URLs only.

## Licence

Copyright Luke Nathan Hayes / Strange But True / Aura of Intelligence. See the [Strange But True Public Source Licence](LICENSE) for permitted uses, attribution and reserved rights.
