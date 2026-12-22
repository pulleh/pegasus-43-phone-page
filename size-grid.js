// Steady size grid: every size gets a button once, and that button never moves.
//
//   const grid = steadySizeGrid(element, rows);
//   grid.update(newRows);   // new stock, same buttons
//   grid.update(null);      // stock is loading
//   grid.selected           // SKU of the chosen size, or null
//
// Rows use the fields in "Pegasus 43 size and stock list.json".
function steadySizeGrid(root, rows) {
  const grid = document.createElement('div');
  grid.className = 'size-grid';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', 'Sizes');
  const status = document.createElement('p');
  status.className = 'size-status';
  status.setAttribute('role', 'status');
  root.replaceChildren(grid, status);

  let selected = null;
  const say = text => { if (status.textContent !== text) status.textContent = text; };
  const describe = s => `${s.size_label}, EU ${s.size_eu}. ` +
    (s.stock === 'low_stock' ? `Only ${s.left} left.` : 'In stock.');

  const sizes = [...rows].sort((a, b) => a.display_order - b.display_order).map(row => {
    const s = {...row, button: document.createElement('button')};
    s.button.type = 'button';
    s.button.dataset.sku = s.sku;
    const men = document.createElement('b'), women = document.createElement('span');
    men.textContent = s.size_us_men;
    women.textContent = 'W ' + s.size_us_women;
    s.button.append(men, women);
    s.button.onclick = () => {
      if (s.stock === 'loading') return;
      if (s.stock === 'sold_out') {
        return say(`${s.size_label} is sold out.` + (selected ? ` M ${selected.size_us_men} still selected.` : ''));
      }
      selected = s;
      paint();
      say(describe(s));
    };
    grid.append(s.button);
    return s;
  });

  function paint() {
    for (const s of sizes) {
      const off = s.stock === 'sold_out' || s.stock === 'loading';
      s.button.dataset.stock = s.stock;
      s.button.dataset.testid = s.stock === 'sold_out' ? 'size-button-sold-out' : 'size-button';
      s.button.setAttribute('aria-disabled', off);
      s.button.setAttribute('aria-pressed', s === selected && !off);
      s.button.setAttribute('aria-label', `US men's ${s.size_us_men}, women's ${s.size_us_women}` +
        (s.stock === 'sold_out' ? ', sold out' : s.stock === 'loading' ? ', checking stock' : ''));
    }
  }

  function update(newRows) {
    const bySku = newRows && new Map(newRows.map(r => [r.sku, r]));
    for (const s of sizes) {
      const row = bySku?.get(s.sku);
      // A size missing from the new stock keeps its slot and shows as sold out.
      s.left = row?.stock_quantity ?? 0;
      s.stock = !bySku ? 'loading' : row?.in_stock && s.left > 0 ? row.stock_status : 'sold_out';
    }
    if (!bySku) say('Checking stock.');
    else if (selected?.stock === 'sold_out') {
      say(`${selected.size_label} just sold out. Pick another.`);
      selected = null;
    } else say(selected ? describe(selected) : 'Tap a size to check stock.');
    paint();
  }

  update(rows);
  return {update, get selected() { return selected?.sku ?? null; }};
}
