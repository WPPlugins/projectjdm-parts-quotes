/* ProjectJDM Parts Quotes v1.1.0 | GPL-2.0-or-later */
(() => {
  'use strict';

  const tagName = 'projectjdm-parts-quotes';
  if (customElements.get(tagName)) return;

  const { __, _n, sprintf } = window.wp.i18n;
  const items = [
    __( 'Parts', 'projectjdm-parts-quotes' ),
    __( 'Shipping', 'projectjdm-parts-quotes' ),
    __( 'Installation', 'projectjdm-parts-quotes' ),
    __( 'Extras', 'projectjdm-parts-quotes' ),
  ];
  const quotes = [ __( 'Quote A', 'projectjdm-parts-quotes' ), __( 'Quote B', 'projectjdm-parts-quotes' ) ];
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  function cents(raw) {
    const text = raw.trim();
    if (text === '') return null;
    // Accept U.S. thousands grouping, optional dollars, and up to two decimals.
    const valid = /^\$?(?:(?:\d{1,7}|\d{1,3}(?:,\d{3}){1,2})(?:\.\d{0,2})?|\.\d{1,2})$/;
    if (!valid.test(text)) return NaN;
    const [dollars, fraction = ''] = text.replace(/[$,]/g, '').split('.');
    const number = Number(dollars || 0) * 100 + Number(fraction.padEnd(2, '0'));
    return number <= 999999999 ? number : NaN;
  }

  const money = value => usd.format(value / 100);
  function difference(a, b) {
    if (a === b) return __( 'Same cost', 'projectjdm-parts-quotes' );
    /* translators: 1: Quote A or Quote B, 2: monetary difference in USD. */
    return sprintf( __( '%1$s is %2$s lower', 'projectjdm-parts-quotes' ), quotes[a < b ? 0 : 1], money(Math.abs(a - b)) );
  }

  const css = `
    :host { display:block; width:100%; max-width:700px; margin:24px auto; container-type:inline-size; }
    * { box-sizing:border-box; }
    .tool { --ink:#152438; --muted:#46596e; --line:#d6dfe7; --red:#ad1f35; --pad:clamp(14px,4cqi,28px);
      color:var(--ink); background:#fff; border:1px solid var(--line); border-radius:16px;
      font:400 15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif; letter-spacing:normal;
      text-align:left; padding:var(--pad); box-shadow:0 5px 22px #17273e0a; color-scheme:light; }
    .intro { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 18px; }
    h2,h3,p { margin:0; color:inherit; font-family:inherit; line-height:inherit; }
    h2 { font-size:clamp(23px,4.7cqi,31px); line-height:1.12; letter-spacing:-.035em; font-weight:750; }
    .hint { color:var(--muted); font-size:14px; margin:12px 0 18px; }
    .actions { display:flex; flex-wrap:wrap; gap:0 14px; }
    button { appearance:none; border:none; background:transparent; padding:0; color:var(--red); cursor:pointer;
      font:650 14px/1.2 system-ui,sans-serif; text-decoration:underline; text-underline-offset:3px; min-height:44px; }
    button:last-child { color:var(--muted); }
    :focus-visible { outline:3px solid #005fc9; outline-offset:3px; }
    .grid { display:grid; grid-template-columns:minmax(0,.96fr) repeat(2,minmax(0,1fr)); align-items:center; gap:9px 12px; }
    .heads { border-bottom:1px solid var(--line); padding-bottom:10px; font-size:15px; font-weight:700; }
    .heads b { padding-inline-start:10px; border-left:4px solid var(--red); font-weight:700; }
    .heads b:last-child { border-color:#226a88; }
    .row { border-bottom:1px solid #e7ecf0; padding:12px 0; }
    h3 { font-size:15px; font-weight:650; }
    small { display:block; font-size:12px; color:var(--muted); line-height:1.35; }
    .box { display:block; position:relative; }
    .box span { position:absolute; top:50%; transform:translateY(-50%); left:10px; color:#5b6e7d; pointer-events:none; }
    input[type=text] { min-width:0; width:100%; border:1px solid #8394a6; padding:10px 7px 10px 24px;
      background:#fbfcfd; color:var(--ink); font:500 16px/1.25 system-ui,sans-serif; text-align:right;
      font-variant-numeric:tabular-nums; border-radius:7px; min-height:44px; }
    input:focus { background:white; }
    input[aria-invalid=true] { border-color:#bc1932; box-shadow:inset 0 0 0 1px #bc1932; }
    .error, .detail { grid-column:1 / -1; font-size:13px; }
    .error { color:#a0152d; }
    .detail { text-align:right; color:var(--muted); font-weight:600; }
    [hidden] { display:none !important; }
    .starting { margin:0 0 10px; font-size:14px; font-weight:600; color:var(--ink); }
    .toggle { display:inline-flex; gap:8px; align-items:center; min-height:48px; cursor:pointer; font-size:14px; }
    .toggle input { width:18px; height:18px; margin:0; accent-color:#193858; }
    .result { border-radius:11px; background:#142539; padding:16px; color:#fff; }
    .total { display:grid; gap:8px; grid-template-columns:repeat(2,minmax(0,1fr)); }
    .total p { color:#d3e1ef; font-size:13px; }
    .total strong { display:block; margin-top:4px; color:#fff; font-size:clamp(19px,4cqi,25px); line-height:1.25;
      font-weight:700; letter-spacing:-.025em; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
    .total p:last-child { text-align:right; }
    .delta { margin-top:13px; padding-top:13px; border-top:1px solid #ffffff47; font-size:15px; font-weight:600; }
    .scope { margin-top:12px; font-size:13px; color:var(--muted); }
    ::slotted(a) { display:inline-block; margin-top:14px; color:#9e1830 !important; font:650 14px/1.5 system-ui,sans-serif !important;
      text-decoration:underline !important; text-underline-offset:3px; }
    @container (max-width:500px) {
      .row { padding:10px 0; }
      .grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px 10px; }
      .heads span { display:none; }
      .category { grid-column:1 / -1; display:flex; gap:3px 9px; flex-wrap:wrap; align-items:baseline; }
      .hint { margin:2px 0 15px; }
      .intro { gap:4px; }
      .result { padding:13px; }
      .total.long { grid-template-columns:1fr; }
      .total.long p { text-align:left; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:4px; }
      .total.long strong { margin:0; }
      .detail { text-align:left; }
    }
  `;

  // All text, including translations, is assigned as text rather than markup.
  function create(tag, parent, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }

  function action(parent, caption) {
    const button = create('button', parent, '', caption);
    button.type = 'button';
    return button;
  }

  class PartsQuotes extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({ mode:'open' });
      create('style', root, '', css);
      const section = create('section', root, 'tool');
      section.setAttribute('aria-labelledby', 'heading');
      const intro = create('div', section, 'intro');
      create('h2', intro, '', __( 'Compare parts quotes', 'projectjdm-parts-quotes' )).id = 'heading';
      const actions = create('div', intro, 'actions');
      const example = action(actions, __( 'Try an example', 'projectjdm-parts-quotes' ));
      const restore = action(actions, __( 'Restore starting prices', 'projectjdm-parts-quotes' ));
      const clear = action(actions, __( 'Clear', 'projectjdm-parts-quotes' ));
      create('p', section, 'hint', __( 'Enter both quotes in USD. Use 0 for costs already included or confirmed free. Leave unknown costs blank.', 'projectjdm-parts-quotes' )).id = 'hint';

      const raw = (this.getAttribute('data-start') || '').split(',');
      const prices = items.map((_, i) => Number.isFinite(cents(raw[i] || '')) ? raw[i] : '');
      const hasPrices = prices.some(Boolean);
      const note = create('p', section, 'starting', __( 'Quote A includes starting prices from this site. You can edit them.', 'projectjdm-parts-quotes' ));
      const heads = create('header', section, 'grid heads');
      create('span', heads, '', __( 'Cost', 'projectjdm-parts-quotes' ));
      quotes.forEach(quote => create('b', heads, '', quote));
      const inputs = [];
      const rows = items.map((label, index) => {
        const row = create('div', section, 'row grid');
        row.setAttribute('role', 'group');
        row.setAttribute('aria-label', label);
        const category = create('div', row, 'category');
        create('h3', category, '', label);
        if (index === 3) create('small', category, '', __( 'Tax, duties and hardware', 'projectjdm-parts-quotes' ));
        quotes.forEach((quote, side) => {
          const box = create('label', row, 'box');
          create('span', box, '', '$').setAttribute('aria-hidden', 'true');
          const input = create('input', box);
          input.type = 'text';
          input.inputMode = 'decimal';
          input.autocomplete = 'off';
          input.spellcheck = false;
          /* translators: 1: Quote A or Quote B, 2: a cost such as shipping. */
          input.setAttribute('aria-label', sprintf( __( '%1$s, %2$s, USD', 'projectjdm-parts-quotes' ), quote, label ));
          input.setAttribute('aria-describedby', 'hint error-' + index);
          input.value = side ? '' : prices[index];
          inputs.push(input);
        });
        create('p', row, 'error').id = 'error-' + index;
        create('p', row, 'detail');
        return row;
      });
      const toggle = create('label', section, 'toggle');
      const details = create('input', toggle);
      details.type = 'checkbox';
      toggle.append(document.createTextNode( __( 'Show differences by cost', 'projectjdm-parts-quotes' ) ));
      const result = create('div', section, 'result');
      result.setAttribute('role', 'status');
      result.setAttribute('aria-atomic', 'true');
      const totalBox = create('div', result, 'total');
      const amounts = [
        create('strong', create('p', totalBox, '', __( 'Quote A total', 'projectjdm-parts-quotes' ))),
        create('strong', create('p', totalBox, '', __( 'Quote B total', 'projectjdm-parts-quotes' ))),
      ];
      const delta = create('p', result, 'delta');
      create('p', section, 'scope', __( 'Check that both quotes cover the same part number, included hardware and installation work. Amounts stay on this page.', 'projectjdm-parts-quotes' ));
      create('slot', section).name = 'planner';

      function render() {
        const values = inputs.map(input => cents(input.value));
        const missing = values.filter(value => value === null).length;
        const invalid = values.some(Number.isNaN);
        rows.forEach((row, index) => {
          const pair = values.slice(index * 2, index * 2 + 2);
          const error = row.querySelector('.error');
          const detail = row.querySelector('.detail');
          const errors = [];
          pair.forEach((value, side) => {
            inputs[index * 2 + side].setAttribute('aria-invalid', String(Number.isNaN(value)));
            if (Number.isNaN(value)) errors.push(quotes[side]);
          });
          error.hidden = !errors.length;
          /* translators: %s: quote label or both quote labels. */
          error.textContent = errors.length ? sprintf( __( '%s — enter a USD amount from 0 to 9,999,999.99 with up to two decimal places.', 'projectjdm-parts-quotes' ), errors.join(', ') ) : '';
          detail.hidden = !details.checked || !pair.every(Number.isFinite);
          detail.textContent = detail.hidden ? '' : difference(...pair);
        });
        const totals = quotes.map((quote, side) => {
          const costs = values.filter((_, index) => index % 2 === side);
          const sum = costs.every(Number.isFinite) ? costs.reduce((n, v) => n + v, 0) : null;
          amounts[side].textContent = sum === null ? '—' : money(sum);
          return sum;
        });
        totalBox.classList.toggle('long', totals.some(value => value >= 10000000));
        if (invalid) {
          delta.textContent = __( 'Correct the highlighted amounts to compare totals.', 'projectjdm-parts-quotes' );
        } else if (missing) {
          /* translators: %d: number of prices still to enter. */
          delta.textContent = sprintf( _n( '%d amount left to compare.', '%d amounts left to compare.', missing, 'projectjdm-parts-quotes' ), missing );
        } else if (totals[0] === totals[1]) {
          delta.textContent = __( 'Both quotes have the same total.', 'projectjdm-parts-quotes' );
        } else {
          /* translators: 1: Quote A or Quote B, 2: difference between the installed totals. */
          delta.textContent = sprintf( __( '%1$s is %2$s lower in total.', 'projectjdm-parts-quotes' ), quotes[totals[0] < totals[1] ? 0 : 1], money(Math.abs(totals[0] - totals[1])) );
        }
        example.hidden = hasPrices || inputs.some(input => input.value.trim() !== '');
        const changed = prices.some((price, i) => inputs[i * 2].value !== price);
        restore.hidden = !hasPrices || !changed;
        note.hidden = !hasPrices || changed;
      }

      root.addEventListener('input', render);
      example.addEventListener('click', () => {
        const sample = ['680', '750', '125', '0', '165', '160', '35', '42'];
        inputs.forEach((input, index) => { input.value = sample[index]; });
        render();
        inputs[0].focus();
      });
      restore.addEventListener('click', () => {
        prices.forEach((price, index) => { inputs[index * 2].value = price; });
        render();
        inputs[0].focus();
      });
      clear.addEventListener('click', () => {
        inputs.forEach(input => { input.value = ''; });
        details.checked = false;
        render();
        inputs[0].focus();
      });
      render();
    }
  }
  customElements.define(tagName, PartsQuotes);
})();
