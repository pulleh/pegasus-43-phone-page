# Prompt notes

## Prompts, in order

1. **Plan.** Read the stock list, list every page part it feeds, then plan a phone page 375 px wide: photo in a fixed-height box, name and price, size buttons, tech copy, reviews. Size buttons are 44 by 44 px. Sold-out sizes stay greyed out in place.
2. **Doc.** Make a doc of the plan.
3. **Build.** Turn the plan and the stock list into a working page with the shoe name, price and main photo at the top and all 26 size buttons below. Publish it, share the code, and save the code and notes to GitHub.
4. **Grid.** Start on the steady size grid.
5. **Speed.** Reserve the photo's space and load it first, preload the font with a size-matched fallback, fix the price height, add `speed-budget.json`, and re-record the Slow 4G phone trace.

## Decisions

- Plain files with no build step. `stock.js` is a copy of the stock list, so a stock change means updating both files.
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

## Steady size grid

- `size-grid.js` draws each button once. Stock changes repaint the same buttons and never add, remove or reorder them.
- If the chosen size sells out, it is cleared and the line below says so.
- While stock loads, all buttons stay in place, greyed out, and the chosen size is remembered.
- A size missing from new stock data shows as sold out in its usual slot.
- `grid-test.html` changes the stock and counts any buttons that move.

## Slow 4G phone check

- Settings: 375 x 812 px at 3x, Slow 4G (150 ms, 1638.4 Kbps), 4x CPU slowdown.
- Size grid movement: 0 px before the fixes and 0 px after, measured on a local copy.
- The `data-testid` names `size-grid`, `size-button`, `size-button-sold-out`, `main-photo` and `price` must stay on the page.
- When the real photo replaces `shoe.svg`, keep its `width`, `height` and `fetchpriority`, then run the check again.

## Next

Connect `grid.update(rows)` to a live stock source. Nothing feeds it live stock yet.
