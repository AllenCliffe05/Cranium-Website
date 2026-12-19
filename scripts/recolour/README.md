# Product recolour masks

`mask.py`, `run.py` and `cfg.json` generate `public/images/products/masks/*.png` and the
reference brightness values in `src/data/recolour.ts`. Each mask marks the rotomoulded
LLDPE body of a product render so the product page can preview other plastic colours.
Paths in the scripts point at a scratch folder; adjust them before re-running.
