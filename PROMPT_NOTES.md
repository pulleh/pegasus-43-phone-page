# Prompt notes

## Prompts, in order

1. **Plan.** Read the stock list, list every page part it feeds, then plan a phone page 375 px wide: photo in a fixed-height box, name and price, size buttons, tech copy, reviews. Size buttons are 44 by 44 px. Sold-out sizes stay greyed out in place.
2. **Doc.** Make a doc of the plan.
3. **Build.** Turn the plan and the stock list into a working page with the shoe name, price and main photo at the top and all 26 size buttons below. Publish it, share the code, and save the code and notes to GitHub.

## Decisions

- One file, `index.html`, with no build step. The stock rows are copied into it, so a stock change means updating both files.
- Photo box: 300 px tall. Name block: 120 px. Size section: 376 px. These heights are fixed.
- Size grid: six fixed 44 px columns, 8 px between rows. Column gaps are 15 px at 375 px wide and flex on other phones.
- All 26 buttons are always drawn in `display_order`. Sold-out ones change colour only.
- The line under the grid is always 20 px tall, so stock messages never move the page.
- `$` assumes US dollars. The stock list gives no currency.

## Still to supply

- Product photo. The page uses a drawing for now.
- Official Pegasus 43 tech copy.
- Real reviews.
- A decision on an "Add to Bag" button.

## Next

Reuse the steady size grid (`.grid` in the CSS and the `sizes` loop in the script).
