# Asset Policy (Card Images)

This repository now bundles a card image snapshot in `card_images/`.

## Current Policy

1. Card image binaries are versioned under `card_images/`.
2. File naming uses card definition IDs, for example `1101.webp`.
3. Keep this directory flat (no nested folders) to simplify static serving and tooling.

## Update Workflow

1. Prepare image files in a local source folder.
2. Replace files in `card_images/`.
3. Commit image updates together with any index/policy changes.

## Notes

- Bundled assets increase repository size. Keep updates intentional.
- Download helper scripts are still available in `scripts/` for rebuilding or refreshing the image snapshot.
