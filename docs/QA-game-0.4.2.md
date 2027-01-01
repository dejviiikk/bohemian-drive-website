# Public game 0.4.2 DEV — 2027-01-01

The existing production cycle authorizes this website update. Game PR40 merged
to a2db1a13d86cb7482456cac8443e82cff9356251 with the same tree as the tested
8ea91cbaf807a6379bc4b824ea94a305ec3d344b.

The existing synchronization scripts imported immutable source news and
anonymously downloaded and verified both public v0.4.2 assets:

- Installer SHA-256: c781371d798d7c1f89d1ee47ea9da38ba19f0783bfae2c7b23706665bf28c1c6.
- ZIP SHA-256: 28ce7d6688ed69ae7d12fe57a09b4b12a55a5d6408a8ca332faa2d3fbb4aed65.
- npm test: 5 passed, 0 failed.
- npm run build: TypeScript, generator, Vite and 352 local links/assets passed.
- npm run test:browser: 42 page/viewport checks, no axe violations, browser errors or network failures.
- npm run test:mobile: Czech/English mobile and desktop, keyboard sharing, cancellation, clipboard fallback, clean URLs, ZIP/tag links, start guide, SHA-256 and no-JavaScript checks passed.

Two new screenshots were captured by the existing finite in-game views scenario
from the actual released EXE (SHA-256 d60c571c421c7d33597a73aea949d73debe68f0470f70b5cb71e2035238e4a18).
The station and radar images were actually viewed. Their source hashes, game
version and commit are recorded in content/images.json. WebP conversion preserves
the framing. Older images retain their real provenance and versions.

Copyright in both languages and the generated footer is 2027. Download approval
is specific to v0.4.2. The truthful unsigned-Windows notice remains.

Native phone sharing and cross-device delivery require a real phone and were not
claimed tested. Local checks do not prove live deployment; the Director separately
verifies the deployed website after merge. No GitHub Actions were used.
