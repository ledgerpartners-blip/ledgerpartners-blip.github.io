/* A small spreadsheet: formulas like Excel, and the layout of a Section C answer sheet. No page code here. */
(function () {
  const FR = window.FR, U = FR.U;
  const SH = (FR.sheet = {});
  SH.COLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  /* ---------- Reading what was typed ---------- */
  const tidy = s => String(s).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  /* a plain (non-formula) entry: 1,234 · (500) · -500 · $20 · 23.5% (the % is only a label) */
  SH.literal = function (raw) {
    let s = tidy(raw).trim().replace(/^\$/, '').replace(/%$/, '').trim(), neg = false;
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1).trim(); }
    if (/^-\s*/.test(s)) { neg = !neg; s = s.replace(/^-\s*/, ''); }
    s = s.replace(/^\$/, '');
    if (/^\d{1,3}([, ]\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/[, ]/g, '');
    if (!/^(\d+(\.\d*)?|\.\d+)$/.test(s)) return null;
    return neg ? -parseFloat(s) : parseFloat(s);
  };

  /* ---------- Formulas ----------
     Values are numbers, words, TRUE/FALSE, nothing (null), errors, or a Range.
     Cells of the sheet on show have plain keys (B3); cells of other sheets carry the sheet's name (Workings!B3). */
  class Err { constructor(code) { this.code = code; } }
  const fail = code => { throw new Err(code); };
  SH.HOME = Symbol('home'); SH.MAIN = 'Answer';
  const DAY = 86400000, EPOCH = Date.UTC(1899, 11, 30);
  SH.serial = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - EPOCH) / DAY);
  const dateOf = n => new Date(EPOCH + Math.floor(n) * DAY);
  const two = n => String(n).padStart(2, '0'), MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  SH.today = () => { const d = new Date(); return SH.serial(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  /* 31/12/2025, 31-Dec-2025, 2025-12-31 → the day number Excel uses */
  SH.dateLiteral = function (s) {
    s = String(s).trim(); let m = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(s), y, mo, d;
    if (m) [d, mo, y] = [+m[1], +m[2], +m[3]];
    else if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s))) [y, mo, d] = [+m[1], +m[2], +m[3]];
    else if ((m = /^(\d{1,2})[ -]([A-Za-z]{3,9})[ -](\d{4})$/.exec(s))) { mo = MON.findIndex(x => x.toLowerCase().startsWith(m[2].toLowerCase())) + 1; d = +m[1]; y = +m[3]; }
    else return null;
    const n = SH.serial(y, mo, d), b = dateOf(n); return y >= 1900 && b.getUTCDate() === d && b.getUTCMonth() + 1 === mo ? n : null;
  };
  class Range {
    constructor(sheet, k, get) { Object.assign(this, { sheet, k, h: k.r2 - k.r1 + 1, w: k.c2 - k.c1 + 1, get }); }
    at(r, c) { return this.get(this.sheet + SH.COLS[this.k.c1 + c] + (this.k.r1 + r)); }
    list() { const o = []; for (let r = 0; r < this.h; r++) for (let c = 0; c < this.w; c++) o.push(this.at(r, c)); return o; }
  }
  const one = v => (v instanceof Range ? (v.h === 1 && v.w === 1 ? v.at(0, 0) : fail('#VALUE!')) : v);
  const num = v => { v = one(v); if (v instanceof Err) throw v; if (v == null) return 0; if (typeof v === 'boolean') return +v; if (typeof v === 'number') return v; const n = SH.literal(v); return n == null ? fail('#VALUE!') : n; };
  const str = v => { v = one(v); if (v instanceof Err) throw v; return v == null ? '' : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : typeof v === 'number' ? String(U.round(v, 10)) : String(v); };
  const bool = v => { v = one(v); if (v instanceof Err) throw v; if (typeof v === 'string') { if (/^true$/i.test(v)) return true; if (/^false$/i.test(v)) return false; fail('#VALUE!'); } return !!v; };
  /* like Excel, SUM and friends skip blanks and words inside a range */
  const nums = args => { const o = []; args.forEach(a => { if (a instanceof Range) a.list().forEach(v => { if (v instanceof Err) throw v; if (typeof v === 'number') o.push(v); }); else o.push(num(a)); }); return o; };
  const all_ = args => args.reduce((o, a) => o.concat(a instanceof Range ? a.list() : [a]), []);
  const same = (a, b) => (typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() === b.toLowerCase() : (a == null ? (typeof b === 'string' ? '' : 0) : a) === (b == null ? (typeof a === 'string' ? '' : 0) : b));
  const order = (a, b) => { const k = v => (typeof v === 'number' || v == null ? 0 : typeof v === 'string' ? 1 : 2); if (a == null && typeof b === 'string') a = ''; if (b == null && typeof a === 'string') b = ''; if (k(a) !== k(b)) return k(a) - k(b); if (typeof a === 'string') return a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0; return (a || 0) - (b || 0); };
  /* ">5", "<>x", "Sales*" */
  const crit = c => {
    c = one(c); if (typeof c !== 'string') return v => same(v, c) && v != null;
    const m = /^(<=|>=|<>|<|>|=)?(.*)$/s.exec(c), op = m[1] || '=', n = SH.literal(m[2]);
    if (n != null) return v => { if (typeof v !== 'number') return op === '<>'; return op === '=' ? v === n : op === '<>' ? v !== n : op === '<' ? v < n : op === '>' ? v > n : op === '<=' ? v <= n : v >= n; };
    const re = new RegExp('^' + m[2].replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i');
    if (op === '=' || op === '<>') return v => re.test(v == null ? '' : String(v)) === (op === '=');
    return v => typeof v === 'string' && (op === '<' ? order(v, m[2]) < 0 : op === '>' ? order(v, m[2]) > 0 : op === '<=' ? order(v, m[2]) <= 0 : order(v, m[2]) >= 0);
  };
  const rng = a => (a instanceof Range ? a : fail('#VALUE!'));
  const pickIf = (range, c, from) => { const r = rng(range).list(), s = from ? rng(from).list() : r, ok = crit(c), o = []; r.forEach((v, i) => { if (v instanceof Err) return; if (ok(v) && typeof s[i] === 'number') o.push(s[i]); }); return o; };
  const pickIfs = (from, a) => { const s = rng(from).list(), tests = []; for (let i = 0; i < a.length; i += 2) tests.push([rng(a[i]).list(), crit(a[i + 1])]); return s.filter((v, i) => tests.every(([l, ok]) => ok(l[i]))); };
  const add = a => a.reduce((x, y) => x + y, 0), avg = a => (a.length ? add(a) / a.length : fail('#DIV/0!'));
  const npv = (r, cf) => cf.reduce((s, c, i) => s + c / Math.pow(1 + r, i + 1), 0);
  const pv = (r, n, pmt, fv = 0, due = 0) => (r === 0 ? -(fv + pmt * n) : -(fv + pmt * (1 + r * due) * (Math.pow(1 + r, n) - 1) / r) / Math.pow(1 + r, n));
  const pmt = (r, n, p, fv = 0, due = 0) => (r === 0 ? -(p + fv) / n : -(p * Math.pow(1 + r, n) + fv) * r / ((1 + r * due) * (Math.pow(1 + r, n) - 1)));
  const fv = (r, n, p, v = 0, due = 0) => (r === 0 ? -(v + p * n) : -(v * Math.pow(1 + r, n) + p * (1 + r * due) * (Math.pow(1 + r, n) - 1) / r));
  /* the rate where f crosses zero */
  const root = f => { const pts = [-.99, -.9, -.7, -.5, -.3, -.1, 0, .02, .05, .1, .15, .2, .3, .5, .8, 1.2, 2, 4, 10]; for (let i = 1; i < pts.length; i++) { let a = pts[i - 1], b = pts[i], x = f(a), y = f(b); if (Math.abs(y) < 1e-9) return b; if (x * y > 0 || !isFinite(x) || !isFinite(y)) continue; for (let k = 0; k < 200; k++) { const m = (a + b) / 2, z = f(m); if (x * z <= 0) b = m; else { a = m; x = z; } } return (a + b) / 2; } return fail('#NUM!'); };
  const find = (v, list, mode) => {
    if (mode === 0) { const ok = typeof v === 'string' && /[*?]/.test(v) ? crit(v) : null; return list.findIndex(x => (ok ? ok(x) : x != null && same(x, v))); }
    let at = -1; list.forEach((x, i) => { if (x == null || typeof x !== typeof v) return; if (mode === 1 ? order(x, v) <= 0 : order(x, v) >= 0) at = i; }); return at;
  };
  const months = (d, n, end) => { const b = dateOf(d), y = b.getUTCFullYear(), m = b.getUTCMonth() + n, last = new Date(Date.UTC(y, m + 1, 0)); return SH.serial(last.getUTCFullYear(), last.getUTCMonth() + 1, end ? last.getUTCDate() : Math.min(b.getUTCDate(), last.getUTCDate())); };
  const step = (x, dp, how) => { const p = Math.pow(10, dp || 0); return Math.sign(x) * how(U.round(Math.abs(x) * p, 8)) / p; };
  SH.text = function (v, f) {
    f = String(f); if (typeof v !== 'number') return str(v);
    if (/[dmy]/i.test(f) && !/[0#]/.test(f)) { const d = dateOf(v); return f.replace(/yyyy|yy|mmmm|mmm|mm|m|dd|d/gi, x => { const k = x.toLowerCase(), M = d.getUTCMonth(); return { yyyy: d.getUTCFullYear(), yy: two(d.getUTCFullYear() % 100), mmmm: MON[M], mmm: MON[M].slice(0, 3), mm: two(M + 1), m: M + 1, dd: two(d.getUTCDate()), d: d.getUTCDate() }[k]; }); }
    const pc = f.includes('%'), dp = (/\.([0#]+)/.exec(f) || ['', ''])[1].length, n = U.round(pc ? v * 100 : v, dp), body = /,/.test(f) ? Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }) : Math.abs(n).toFixed(dp);
    return (n < 0 ? '-' : '') + f.replace(/[#0,]*[#0](\.[0#]+)?/, body).replace(/"/g, '');
  };
  /* name: [arguments, what it does (English), (Vietnamese), group, work] */
  const F = {};
  const def = (cat, list) => list.forEach(([name, args, en, vi, f, lazy]) => { F[name] = { name, args, en, vi, cat, f, lazy }; });
  def('Math', [
    ['SUM', 'number1, [number2], …', 'Adds numbers.', 'Cộng các số.', a => add(nums(a))],
    ['SUMIF', 'range, criteria, [sum_range]', 'Adds the cells that meet one condition.', 'Cộng các ô thỏa một điều kiện.', a => add(pickIf(a[0], a[1], a[2]))],
    ['SUMIFS', 'sum_range, range1, criteria1, …', 'Adds the cells that meet several conditions.', 'Cộng các ô thỏa nhiều điều kiện.', a => add(pickIfs(a[0], a.slice(1)).filter(v => typeof v === 'number'))],
    ['SUMPRODUCT', 'array1, array2, …', 'Multiplies matching cells, then adds the results.', 'Nhân từng cặp ô rồi cộng lại.', a => { const l = a.map(x => rng(x).list()); if (l.some(x => x.length !== l[0].length)) fail('#VALUE!'); return l[0].reduce((s, _, i) => s + l.reduce((p, x) => { if (x[i] instanceof Err) throw x[i]; return p * (typeof x[i] === 'number' ? x[i] : 0); }, 1), 0); }],
    ['PRODUCT', 'number1, [number2], …', 'Multiplies numbers.', 'Nhân các số.', a => nums(a).reduce((x, y) => x * y, 1)],
    ['ROUND', 'number, num_digits', 'Rounds to a number of digits.', 'Làm tròn đến số chữ số.', a => { const d = a[1] == null ? 0 : num(a[1]), x = num(a[0]); return d < 0 ? U.round(x * Math.pow(10, d), 0) / Math.pow(10, d) : U.round(x, d); }],
    ['ROUNDUP', 'number, num_digits', 'Rounds away from zero.', 'Làm tròn lên (xa số 0).', a => step(num(a[0]), num(a[1]), Math.ceil)],
    ['ROUNDDOWN', 'number, num_digits', 'Rounds towards zero.', 'Làm tròn xuống (về phía 0).', a => step(num(a[0]), num(a[1]), Math.floor)],
    ['TRUNC', 'number, [num_digits]', 'Cuts off the decimals.', 'Bỏ phần thập phân.', a => step(num(a[0]), num(a[1]), Math.floor)],
    ['CEILING', 'number, significance', 'Rounds up to a multiple.', 'Làm tròn lên bội số gần nhất.', a => { const s = num(a[1]) || 1; return Math.ceil(U.round(num(a[0]) / s, 9)) * s; }],
    ['FLOOR', 'number, significance', 'Rounds down to a multiple.', 'Làm tròn xuống bội số gần nhất.', a => { const s = num(a[1]) || 1; return Math.floor(U.round(num(a[0]) / s, 9)) * s; }],
    ['MROUND', 'number, multiple', 'Rounds to the nearest multiple.', 'Làm tròn đến bội số gần nhất.', a => { const s = num(a[1]) || 1; return Math.round(num(a[0]) / s) * s; }],
    ['INT', 'number', 'Rounds down to a whole number.', 'Làm tròn xuống số nguyên.', a => Math.floor(num(a[0]))],
    ['ABS', 'number', 'Removes the minus sign.', 'Giá trị tuyệt đối.', a => Math.abs(num(a[0]))],
    ['SIGN', 'number', '1, 0 or −1 for the sign.', 'Dấu của số: 1, 0 hoặc −1.', a => Math.sign(num(a[0]))],
    ['MOD', 'number, divisor', 'The remainder after dividing.', 'Số dư của phép chia.', a => { const d = num(a[1]); if (!d) fail('#DIV/0!'); const n = num(a[0]); return n - d * Math.floor(n / d); }],
    ['POWER', 'number, power', 'A number raised to a power.', 'Lũy thừa.', a => Math.pow(num(a[0]), num(a[1]))],
    ['SQRT', 'number', 'Square root.', 'Căn bậc hai.', a => (num(a[0]) < 0 ? fail('#NUM!') : Math.sqrt(num(a[0])))],
    ['EXP', 'number', 'e raised to a power.', 'Lũy thừa của e.', a => Math.exp(num(a[0]))],
    ['LN', 'number', 'Natural logarithm.', 'Logarit tự nhiên.', a => (num(a[0]) <= 0 ? fail('#NUM!') : Math.log(num(a[0])))],
    ['LOG10', 'number', 'Base-10 logarithm.', 'Logarit cơ số 10.', a => (num(a[0]) <= 0 ? fail('#NUM!') : Math.log10(num(a[0])))],
    ['PI', '', 'The number π.', 'Số π.', () => Math.PI],
    ['SUBTOTAL', 'function_num, range1, …', 'Subtotal: 9 = sum, 1 = average, 2 = count, 4 = max, 5 = min.', 'Tổng phụ: 9 = tổng, 1 = trung bình, 2 = đếm, 4 = lớn nhất, 5 = nhỏ nhất.', a => { const k = num(a[0]) % 100, n = nums(a.slice(1)); return k === 9 ? add(n) : k === 1 ? avg(n) : k === 2 ? n.length : k === 4 ? Math.max(...n) : k === 5 ? Math.min(...n) : fail('#VALUE!'); }]
  ]);
  def('Statistics', [
    ['AVERAGE', 'number1, [number2], …', 'The average.', 'Trung bình cộng.', a => avg(nums(a))],
    ['AVERAGEIF', 'range, criteria, [average_range]', 'The average of cells that meet a condition.', 'Trung bình các ô thỏa điều kiện.', a => avg(pickIf(a[0], a[1], a[2]))],
    ['COUNT', 'value1, …', 'Counts cells holding numbers.', 'Đếm ô chứa số.', a => all_(a).filter(v => typeof v === 'number').length],
    ['COUNTA', 'value1, …', 'Counts cells that are not empty.', 'Đếm ô không trống.', a => all_(a).filter(v => v != null).length],
    ['COUNTBLANK', 'range', 'Counts empty cells.', 'Đếm ô trống.', a => rng(a[0]).list().filter(v => v == null || v === '').length],
    ['COUNTIF', 'range, criteria', 'Counts cells that meet a condition.', 'Đếm ô thỏa điều kiện.', a => rng(a[0]).list().filter(crit(a[1])).length],
    ['COUNTIFS', 'range1, criteria1, …', 'Counts rows that meet several conditions.', 'Đếm dòng thỏa nhiều điều kiện.', a => pickIfs(a[0], a).length],
    ['MAX', 'number1, …', 'The largest number.', 'Số lớn nhất.', a => { const n = nums(a); return n.length ? Math.max(...n) : 0; }],
    ['MIN', 'number1, …', 'The smallest number.', 'Số nhỏ nhất.', a => { const n = nums(a); return n.length ? Math.min(...n) : 0; }],
    ['MEDIAN', 'number1, …', 'The middle number.', 'Số trung vị.', a => { const n = nums(a).sort((x, y) => x - y), h = n.length >> 1; return n.length ? (n.length % 2 ? n[h] : (n[h - 1] + n[h]) / 2) : fail('#NUM!'); }],
    ['LARGE', 'array, k', 'The k-th largest number.', 'Số lớn thứ k.', a => { const n = nums([a[0]]).sort((x, y) => y - x)[num(a[1]) - 1]; return n == null ? fail('#NUM!') : n; }],
    ['SMALL', 'array, k', 'The k-th smallest number.', 'Số nhỏ thứ k.', a => { const n = nums([a[0]]).sort((x, y) => x - y)[num(a[1]) - 1]; return n == null ? fail('#NUM!') : n; }],
    ['RANK', 'number, ref, [order]', 'Position of a number in a list.', 'Thứ hạng của một số trong danh sách.', a => { const v = num(a[0]), n = nums([a[1]]); if (!n.includes(v)) fail('#N/A'); return 1 + n.filter(x => (num(a[2]) ? x < v : x > v)).length; }],
    ['STDEV', 'number1, …', 'Standard deviation of a sample.', 'Độ lệch chuẩn của mẫu.', a => { const n = nums(a), m = avg(n); return n.length > 1 ? Math.sqrt(add(n.map(x => (x - m) ** 2)) / (n.length - 1)) : fail('#DIV/0!'); }],
    ['VAR', 'number1, …', 'Variance of a sample.', 'Phương sai của mẫu.', a => { const n = nums(a), m = avg(n); return n.length > 1 ? add(n.map(x => (x - m) ** 2)) / (n.length - 1) : fail('#DIV/0!'); }]
  ]);
  def('Logical', [
    ['IF', 'test, value_if_true, [value_if_false]', 'One value if the test is true, another if not.', 'Trả về giá trị theo điều kiện đúng hay sai.', (a, ev) => { if (a.length < 2) fail('#ERROR!'); return bool(ev(a[0])) ? ev(a[1]) : a[2] ? ev(a[2]) : false; }, true],
    ['IFS', 'test1, value1, test2, value2, …', 'The value beside the first true test.', 'Giá trị ứng với điều kiện đúng đầu tiên.', (a, ev) => { for (let i = 0; i + 1 < a.length; i += 2) if (bool(ev(a[i]))) return ev(a[i + 1]); return fail('#N/A'); }, true],
    ['IFERROR', 'value, value_if_error', 'A replacement when a formula gives an error.', 'Giá trị thay thế khi công thức lỗi.', (a, ev) => { try { const v = one(ev(a[0])); if (!(v instanceof Err) && !(typeof v === 'number' && !isFinite(v))) return v; } catch (e) { if (!(e instanceof Err)) throw e; } return ev(a[1]); }, true],
    ['AND', 'test1, test2, …', 'TRUE when every test is true.', 'TRUE khi mọi điều kiện đúng.', a => all_(a).filter(v => v != null).every(bool)],
    ['OR', 'test1, test2, …', 'TRUE when any test is true.', 'TRUE khi có ít nhất một điều kiện đúng.', a => all_(a).filter(v => v != null).some(bool)],
    ['NOT', 'test', 'Turns TRUE into FALSE.', 'Đảo ngược TRUE/FALSE.', a => !bool(a[0])],
    ['CHOOSE', 'index, value1, value2, …', 'Picks a value by its position.', 'Chọn giá trị theo vị trí.', (a, ev) => { const i = num(ev(a[0])); return a[i] && i > 0 ? ev(a[i]) : fail('#VALUE!'); }, true],
    ['SWITCH', 'value, match1, result1, …, [default]', 'Matches a value against a list.', 'So khớp giá trị với danh sách.', (a, ev) => { const v = one(ev(a[0])); let i = 1; for (; i + 1 < a.length; i += 2) if (same(v, one(ev(a[i])))) return ev(a[i + 1]); return i < a.length ? ev(a[i]) : fail('#N/A'); }, true],
    ['ISBLANK', 'value', 'Is the cell empty?', 'Ô có trống không?', a => one(a[0]) == null],
    ['ISNUMBER', 'value', 'Is it a number?', 'Có phải là số không?', a => typeof one(a[0]) === 'number'],
    ['ISTEXT', 'value', 'Is it text?', 'Có phải là chữ không?', a => typeof one(a[0]) === 'string'],
    ['ISERROR', 'value', 'Is it an error?', 'Có phải là lỗi không?', (a, ev) => { try { return one(ev(a[0])) instanceof Err; } catch (e) { return true; } }, true],
    ['TRUE', '', 'The value TRUE.', 'Giá trị TRUE.', () => true], ['FALSE', '', 'The value FALSE.', 'Giá trị FALSE.', () => false]
  ]);
  def('Lookup', [
    ['VLOOKUP', 'value, table, col_index, [range_lookup]', 'Finds a value in the first column and returns another column. Use FALSE for an exact match.', 'Tìm ở cột đầu rồi trả về cột khác. Dùng FALSE để tìm chính xác.', a => { const t = rng(a[1]), c = num(a[2]) - 1, l = []; for (let r = 0; r < t.h; r++) l.push(t.at(r, 0)); if (c < 0) fail('#VALUE!'); if (c >= t.w) fail('#REF!'); const i = find(one(a[0]), l, a[3] == null || bool(a[3]) ? 1 : 0); return i < 0 ? fail('#N/A') : t.at(i, c); }],
    ['HLOOKUP', 'value, table, row_index, [range_lookup]', 'Finds a value in the first row and returns another row.', 'Tìm ở dòng đầu rồi trả về dòng khác.', a => { const t = rng(a[1]), r = num(a[2]) - 1, l = []; for (let c = 0; c < t.w; c++) l.push(t.at(0, c)); if (r < 0 || r >= t.h) fail('#REF!'); const i = find(one(a[0]), l, a[3] == null || bool(a[3]) ? 1 : 0); return i < 0 ? fail('#N/A') : t.at(r, i); }],
    ['XLOOKUP', 'value, lookup_range, return_range, [if_not_found]', 'Finds a value in one range and returns the match from another.', 'Tìm ở một vùng, trả về giá trị tương ứng ở vùng khác.', a => { const i = find(one(a[0]), rng(a[1]).list(), 0); return i < 0 ? (a[3] !== undefined ? a[3] : fail('#N/A')) : rng(a[2]).list()[i]; }],
    ['INDEX', 'range, row, [column]', 'The value at a row and column of a range.', 'Giá trị tại dòng và cột trong vùng.', a => { const t = rng(a[0]); let r = num(a[1]), c = a[2] == null ? 0 : num(a[2]); if (!c) { if (t.h === 1 && a[2] == null) { c = r; r = 1; } else c = 1; } if (r < 1 || r > t.h || c < 1 || c > t.w) fail('#REF!'); return t.at(r - 1, c - 1); }],
    ['MATCH', 'value, range, [match_type]', 'The position of a value. Use 0 for an exact match.', 'Vị trí của giá trị. Dùng 0 để tìm chính xác.', a => { const i = find(one(a[0]), rng(a[1]).list(), a[2] == null ? 1 : num(a[2])); return i < 0 ? fail('#N/A') : i + 1; }],
    ['ROWS', 'range', 'Number of rows.', 'Số dòng.', a => rng(a[0]).h], ['COLUMNS', 'range', 'Number of columns.', 'Số cột.', a => rng(a[0]).w]
  ]);
  def('Finance', [
    ['NPV', 'rate, value1, [value2], …', 'Present value of cash flows at the end of years 1, 2, 3… Add the year 0 flow separately.', 'Giá trị hiện tại của dòng tiền cuối năm 1, 2, 3… Dòng tiền năm 0 cộng riêng.', a => npv(num(a[0]), nums(a.slice(1)))],
    ['IRR', 'values, [guess]', 'The rate that makes the net present value zero.', 'Tỷ suất làm NPV bằng 0.', a => { const c = nums([a[0]]); if (!c.some(x => x > 0) || !c.some(x => x < 0)) fail('#NUM!'); return root(r => npv(r, c) * (1 + r)); }],
    ['PV', 'rate, nper, pmt, [fv], [type]', 'Present value of equal payments, such as lease payments.', 'Giá trị hiện tại của các khoản trả đều, ví dụ tiền thuê.', a => pv(...a.map(num))],
    ['FV', 'rate, nper, pmt, [pv], [type]', 'Future value of equal payments.', 'Giá trị tương lai của các khoản trả đều.', a => fv(...a.map(num))],
    ['PMT', 'rate, nper, pv, [fv], [type]', 'The equal payment that repays a loan.', 'Khoản trả đều mỗi kỳ của khoản vay.', a => pmt(...a.map(num))],
    ['IPMT', 'rate, per, nper, pv', 'The interest part of one payment.', 'Phần lãi trong một kỳ trả.', a => { const [r, k, n, p] = a.map(num); return fv(r, k - 1, pmt(r, n, p), p) * r; }],
    ['PPMT', 'rate, per, nper, pv', 'The capital part of one payment.', 'Phần gốc trong một kỳ trả.', a => { const [r, k, n, p] = a.map(num), q = pmt(r, n, p); return q - fv(r, k - 1, q, p) * r; }],
    ['NPER', 'rate, pmt, pv, [fv]', 'How many payments are needed.', 'Số kỳ cần trả.', a => { const [r, p, v, f = 0] = a.map(num); return r === 0 ? -(v + f) / p : Math.log((p - f * r) / (p + v * r)) / Math.log(1 + r); }],
    ['RATE', 'nper, pmt, pv, [fv], [type]', 'The interest rate per period, such as an effective rate.', 'Lãi suất mỗi kỳ, ví dụ lãi suất thực.', a => { const [n, p, v, f = 0, d = 0] = a.map(num); return root(r => pv(r, n, p, f, d) - v); }],
    ['EFFECT', 'nominal_rate, npery', 'Effective annual rate.', 'Lãi suất thực hằng năm.', a => Math.pow(1 + num(a[0]) / num(a[1]), num(a[1])) - 1],
    ['SLN', 'cost, salvage, life', 'Straight-line depreciation for one year.', 'Khấu hao đường thẳng một năm.', a => { const l = num(a[2]); return l ? (num(a[0]) - num(a[1])) / l : fail('#DIV/0!'); }],
    ['SYD', 'cost, salvage, life, per', "Sum-of-the-years'-digits depreciation.", 'Khấu hao theo tổng số năm.', a => { const [c, s, l, p] = a.map(num); return (c - s) * (l - p + 1) * 2 / (l * (l + 1)); }],
    ['DDB', 'cost, salvage, life, period, [factor]', 'Double-declining (reducing) balance depreciation.', 'Khấu hao số dư giảm dần.', a => { const [c, s, l, p, k = 2] = a.map(num); let b = c, d = 0; for (let i = 0; i < p; i++) { d = Math.max(0, Math.min(b * k / l, b - s)); b -= d; } return d; }]
  ]);
  def('Text', [
    ['CONCAT', 'text1, text2, …', 'Joins text.', 'Nối chuỗi.', a => all_(a).map(str).join('')], ['CONCATENATE', 'text1, text2, …', 'Joins text.', 'Nối chuỗi.', a => all_(a).map(str).join('')],
    ['TEXTJOIN', 'delimiter, ignore_empty, text1, …', 'Joins text with a separator.', 'Nối chuỗi có dấu ngăn cách.', a => all_(a.slice(2)).map(str).filter(s => !bool(a[1]) || s !== '').join(str(a[0]))],
    ['TEXT', 'value, format', 'A number as text, for example "#,##0" or "dd/mm/yyyy".', 'Đổi số thành chữ theo định dạng.', a => SH.text(num(a[0]), str(a[1]))],
    ['VALUE', 'text', 'Text to a number.', 'Đổi chữ thành số.', a => num(a[0])],
    ['LEFT', 'text, [num_chars]', 'First characters.', 'Các ký tự bên trái.', a => str(a[0]).slice(0, a[1] == null ? 1 : num(a[1]))],
    ['RIGHT', 'text, [num_chars]', 'Last characters.', 'Các ký tự bên phải.', a => { const n = a[1] == null ? 1 : num(a[1]); return n ? str(a[0]).slice(-n) : ''; }],
    ['MID', 'text, start, num_chars', 'Characters from the middle.', 'Các ký tự ở giữa.', a => str(a[0]).substr(num(a[1]) - 1, num(a[2]))],
    ['LEN', 'text', 'Number of characters.', 'Số ký tự.', a => str(a[0]).length],
    ['FIND', 'find_text, within_text, [start]', 'Position of text inside text.', 'Vị trí chuỗi con.', a => { const i = str(a[1]).indexOf(str(a[0]), a[2] == null ? 0 : num(a[2]) - 1); return i < 0 ? fail('#VALUE!') : i + 1; }],
    ['SUBSTITUTE', 'text, old_text, new_text', 'Replaces text.', 'Thay chuỗi.', a => str(a[0]).split(str(a[1])).join(str(a[2]))],
    ['UPPER', 'text', 'Capital letters.', 'Chữ hoa.', a => str(a[0]).toUpperCase()], ['LOWER', 'text', 'Small letters.', 'Chữ thường.', a => str(a[0]).toLowerCase()],
    ['PROPER', 'text', 'Capital first letters.', 'Viết hoa chữ cái đầu.', a => str(a[0]).toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (m, x, y) => x + y.toUpperCase())],
    ['TRIM', 'text', 'Removes extra spaces.', 'Bỏ khoảng trắng thừa.', a => str(a[0]).trim().replace(/ +/g, ' ')],
    ['REPT', 'text, times', 'Repeats text.', 'Lặp lại chuỗi.', a => str(a[0]).repeat(Math.max(0, Math.min(500, num(a[1]))))]
  ]);
  def('Date', [
    ['TODAY', '', "Today's date.", 'Ngày hôm nay.', () => SH.today()],
    ['DATE', 'year, month, day', 'A date from its parts.', 'Tạo ngày từ năm, tháng, ngày.', a => SH.serial(num(a[0]), num(a[1]), num(a[2]))],
    ['YEAR', 'date', 'The year.', 'Năm.', a => dateOf(num(a[0])).getUTCFullYear()], ['MONTH', 'date', 'The month, 1 to 12.', 'Tháng, từ 1 đến 12.', a => dateOf(num(a[0])).getUTCMonth() + 1], ['DAY', 'date', 'The day of the month.', 'Ngày trong tháng.', a => dateOf(num(a[0])).getUTCDate()],
    ['DAYS', 'end_date, start_date', 'Days between two dates.', 'Số ngày giữa hai ngày.', a => num(a[0]) - num(a[1])],
    ['EDATE', 'start_date, months', 'The same day some months later.', 'Cùng ngày sau một số tháng.', a => months(num(a[0]), num(a[1]))],
    ['EOMONTH', 'start_date, months', 'The last day of a month.', 'Ngày cuối tháng.', a => months(num(a[0]), num(a[1]), true)],
    ['DATEDIF', 'start_date, end_date, unit', 'Whole years "Y", months "M" or days "D" between dates.', 'Số năm "Y", tháng "M" hoặc ngày "D" tròn giữa hai ngày.', a => { const s = num(a[0]), e = num(a[1]), u = str(a[2]).toUpperCase(), x = dateOf(s), y = dateOf(e); if (e < s) fail('#NUM!'); if (u === 'D') return e - s; const m = (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + y.getUTCMonth() - x.getUTCMonth() - (y.getUTCDate() < x.getUTCDate() ? 1 : 0); return u === 'M' ? m : u === 'Y' ? Math.floor(m / 12) : fail('#NUM!'); }],
    ['YEARFRAC', 'start_date, end_date', 'Fraction of a year between dates (30/360).', 'Phần của năm giữa hai ngày (30/360).', a => { const x = dateOf(num(a[0])), y = dateOf(num(a[1])), d1 = Math.min(30, x.getUTCDate()), d2 = d1 === 30 && y.getUTCDate() === 31 ? 30 : y.getUTCDate(); return Math.abs((y.getUTCFullYear() - x.getUTCFullYear()) * 360 + (y.getUTCMonth() - x.getUTCMonth()) * 30 + d2 - d1) / 360; }]
  ]);
  SH.functions = F;
  const DATEFN = /^=\s*(TODAY|DATE|EDATE|EOMONTH)\s*\(/i;
  SH.isDateFormula = raw => DATEFN.test(String(raw || ''));

  /* ----- reading a formula ----- */
  const SHEET = "(?:'((?:[^']|'')+)'|([A-Za-z_][A-Za-z0-9_.]*))!";
  const tokens = src => {
    const out = [], re = new RegExp('\\s*(?:(\\d+\\.?\\d*|\\.\\d+)|"((?:[^"]|"")*)"|(?:' + SHEET + ')?(\\$?[A-Za-z]+\\$?\\d+)(?![A-Za-z0-9_(])|([A-Za-z][A-Za-z0-9.]*)|(<=|>=|<>|[-+*/^%&(),;:<>=]))', 'y');
    if (src.includes('#REF!')) fail('#REF!');
    let pos = 0;
    while (pos < src.length) {
      if (/^\s*$/.test(src.slice(pos))) break;
      re.lastIndex = pos;
      const m = re.exec(src);
      if (!m) fail('#ERROR!');
      pos = re.lastIndex;
      if (m[1] != null) out.push({ n: parseFloat(m[1]) });
      else if (m[2] != null) out.push({ s: m[2].replace(/""/g, '"') });
      else if (m[5]) out.push({ ref: m[5].replace(/\$/g, '').toUpperCase(), sheet: m[3] != null ? m[3].replace(/''/g, "'") : m[4] });
      else if (m[6]) out.push({ fn: m[6].toUpperCase() });
      else out.push({ op: m[7] === ';' ? ',' : m[7] });
    }
    return out;
  };
  const parsed = new Map();
  function parse(src) {
    if (parsed.has(src)) return parsed.get(src);
    const tk = tokens(src); let i = 0;
    const peek = () => tk[i] && tk[i].op, eat = op => { if (peek() !== op) fail('#ERROR!'); i++; };
    const bin = (next, ops) => () => { let v = next(); while (ops.includes(peek())) { const op = tk[i++].op; v = { k: 'bin', op, a: v, b: next() }; } return v; };
    const unary = () => { if (peek() === '-') { i++; return { k: 'neg', a: unary() }; } if (peek() === '+') { i++; return unary(); } let v = primary(); while (peek() === '%') { i++; v = { k: 'pct', a: v }; } return v; };
    const expr = bin(bin(bin(bin(bin(unary, ['^']), ['*', '/']), ['+', '-']), ['&']), ['=', '<>', '<', '>', '<=', '>=']);
    const primary = () => {
      const t = tk[i++]; if (!t) fail('#ERROR!');
      if (t.n != null) return { k: 'lit', v: t.n };
      if (t.s != null) return { k: 'lit', v: t.s };
      if (t.ref) { if (peek() === ':' && tk[i + 1] && tk[i + 1].ref) { const b = tk[i + 1]; i += 2; return { k: 'range', sheet: t.sheet, a: t.ref, b: b.ref }; } return { k: 'ref', sheet: t.sheet, ref: t.ref }; }
      if (t.op === '(') { const v = expr(); eat(')'); return v; }
      if (t.fn) {
        if (peek() !== '(') { if (t.fn === 'TRUE' || t.fn === 'FALSE') return { k: 'lit', v: t.fn === 'TRUE' }; fail('#NAME?'); }
        if (!F[t.fn]) fail('#NAME?'); eat('('); const args = [];
        if (peek() !== ')') for (;;) { args.push(peek() === ',' || peek() === ')' ? { k: 'lit', v: null } : expr()); if (peek() === ',') i++; else break; }
        eat(')'); return { k: 'fn', f: F[t.fn], args };
      }
      return fail('#ERROR!');
    };
    const v = expr(); if (i < tk.length) fail('#ERROR!');
    if (parsed.size > 3000) parsed.clear(); parsed.set(src, v); return v;
  }
  /* value of a cell: number, text, TRUE/FALSE or an Err; null when it is empty.
     memo keeps results while one version of the sheet is being read */
  SH.look = function (cells, ref, memo = new Map(), busy = new Set()) {
    if (memo.has(ref)) return memo.get(ref);
    const raw = cells[ref];
    if (raw == null || String(raw).trim() === '') return null;
    if (String(raw)[0] !== '=') { const s = String(raw), n = SH.literal(s), v = n != null ? n : s[0] === "'" ? s.slice(1) : /^(true|false)$/i.test(s.trim()) ? /^true$/i.test(s.trim()) : s; memo.set(ref, v); return v; }
    if (busy.has(ref)) return new Err('#CIRC!');
    busy.add(ref);
    const bang = ref.lastIndexOf('!'), here = bang < 0 ? '' : ref.slice(0, bang + 1), home = (cells[SH.HOME] || SH.MAIN).toLowerCase();
    const place = s => (s == null ? here : s.toLowerCase() === home ? '' : s + '!'), get = k => SH.look(cells, k, memo, busy);
    const ev = x => {
      switch (x.k) {
        case 'lit': return x.v;
        case 'ref': { const p = SH.at(x.ref); if (!p || p.c < 0 || p.r < 1) fail('#REF!'); const v = get(place(x.sheet) + x.ref); if (v instanceof Err) throw v; return v; }
        case 'range': { const p = SH.at(x.a), q = SH.at(x.b); if (!p || !q || p.c < 0 || q.c < 0 || Math.abs(p.r - q.r) > 1000) fail('#REF!'); return new Range(place(x.sheet), SH.rect(x.a, x.b), get); }
        case 'neg': return -num(ev(x.a));
        case 'pct': return num(ev(x.a)) / 100;
        case 'fn': return x.f.lazy ? x.f.f(x.args, ev) : x.f.f(x.args.map(a => (a.k === 'ref' ? new Range(place(a.sheet), SH.rect(a.ref, a.ref), get) : ev(a))));
        case 'bin': {
          const a = ev(x.a), b = ev(x.b), op = x.op;
          if (op === '&') return str(a) + str(b);
          if ('+-*/^'.includes(op)) { const p = num(a), q = num(b); if (op === '/' && q === 0) fail('#DIV/0!'); return op === '+' ? p + q : op === '-' ? p - q : op === '*' ? p * q : op === '/' ? p / q : Math.pow(p, q); }
          const p = one(a), q = one(b); if (p instanceof Err) throw p; if (q instanceof Err) throw q;
          return op === '=' ? same(p, q) : op === '<>' ? !same(p, q) : op === '<' ? order(p, q) < 0 : op === '>' ? order(p, q) > 0 : op === '<=' ? order(p, q) <= 0 : order(p, q) >= 0;
        }
      }
      return fail('#ERROR!');
    };
    let out;
    try { out = one(ev(parse(tidy(raw).slice(1)))); if (out == null) out = 0; if (typeof out === 'number' && !isFinite(out)) out = new Err('#NUM!'); }
    catch (e) { out = e instanceof Err ? e : new Err('#ERROR!'); }
    busy.delete(ref); memo.set(ref, out);
    return out;
  };
  SH.value = (cells, ref, memo) => { const v = SH.look(cells, ref, memo); return v == null ? 0 : v; };
  SH.isError = v => v instanceof Err;
  /* f: { nf: format, dp: decimals } */
  SH.show = function (v, f) {
    if (v instanceof Err) return v.code;
    if (v == null) return '';
    if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
    if (typeof v !== 'number') return v;
    if (typeof f === 'number') f = { dp: f }; f = f || {};
    const r = U.round(v, 2), dp = f.dp != null ? f.dp : f.nf === 'pct' ? (Number.isInteger(U.round(v * 100, 4)) ? 0 : 1) : Number.isInteger(r) ? 0 : 2;
    switch (f.nf) {
      case 'pct': { const n = U.round(v * 100, dp); return n.toFixed(dp) + '%'; }
      case 'cur': { const n = U.round(v, dp), s = '$' + U.fmt(Math.abs(n), dp); return n < 0 ? '(' + s + ')' : s; }
      case 'acc': { const n = U.round(v, dp); return n === 0 ? '-' : U.fmt(n, dp); }
      case 'plain': return (f.dp != null ? U.round(v, dp).toFixed(dp) : String(U.round(v, 8)));
      case 'date': return SH.text(v, 'dd/mm/yyyy');
      case 'k': return U.fmt(U.round(v / 1000, f.dp || 0), f.dp || 0);
      default: return U.fmt(U.round(v, dp), dp);
    }
  };
  /* what Excel does to a formula when you press Enter: capitals outside quotes, missing brackets, known sheet names */
  const PIECE = /"(?:[^"]|"")*"?|'(?:[^']|'')+'!|[A-Za-z_][A-Za-z0-9_.]*!|[^"']+?(?=["']|[A-Za-z_][A-Za-z0-9_.]*!|$)/g;
  SH.quote = n => (/^[A-Za-z_][A-Za-z0-9_.]*$/.test(n) && !/^[A-Za-z]{1,3}\d+$/.test(n) ? n : "'" + n.replace(/'/g, "''") + "'");
  const bare = p => (p[0] === "'" ? p.slice(1, -2).replace(/''/g, "'") : p.slice(0, -1));
  SH.tidyFormula = function (raw, sheets = [SH.MAIN]) {
    let open = 0;
    const out = (raw.match(PIECE) || []).map(p => {
      if (p[0] === '"') return p.length > 1 && p.endsWith('"') ? p : p + '"';
      if (p.endsWith('!') && p.length > 1) { const n = bare(p), k = sheets.find(s => s.toLowerCase() === n.toLowerCase()); return k ? SH.quote(k) + '!' : /#REF!$/i.test(p) ? p : '#REF!'; }
      for (const ch of p) { if (ch === '(') open++; if (ch === ')') open--; }
      return p.toUpperCase();
    }).join('');
    return out.replace(/#REF!\$?[A-Z]+\$?\d+/g, '#REF!') + ')'.repeat(Math.max(0, open));
  };
  /* f(text) for the parts of a formula that are not words in quotes */
  const REFS = new RegExp('"(?:[^"]|"")*"|(' + SHEET + ')?(\\$?)([A-Za-z]{1,2})(\\$?)(\\d+)(?::(\\$?)([A-Za-z]{1,2})(\\$?)(\\d+))?(?![A-Za-z0-9_(!])', 'g');
  const eachRef = (raw, f) => String(raw).replace(REFS, (m, pre, q, n, a1, c1, b1, r1, a2, c2, b2, r2) => (c1 == null ? m : f({ m, pre: pre || '', sheet: q != null ? q.replace(/''/g, "'") : n, a: [a1, c1.toUpperCase(), b1, +r1], b: c2 ? [a2, c2.toUpperCase(), b2, +r2] : null })));
  SH.eachRef = eachRef;

  /* ---------- The answer sheet for a long question ----------
     Column A holds labels, B (and C) the answers. Totals are ready-made formulas.
     Everything else is free space for workings. */
  SH.model = function (q) {
    const locked = {}, answers = {}, info = {}, at = {}, heads = [];
    let row = 0;
    const label = (ref, x, type) => { info[ref] = { type, text: x }; locked[ref] = typeof x === 'object' ? x.en : x; };
    const sheets = q.parts.filter(p => p.k === 'sheet');
    const totals = [];
    sheets.forEach(p => {
      row++; label('A' + row, p.title, 'title');
      row++; p.cols.forEach((c, j) => label(SH.COLS[j + 1] + row, c, 'colhead'));
      p.rows.forEach(r => {
        row++;
        if (r.h) return label('A' + row, r.h, 'head');
        const marks = r.c.filter(c => c.ans != null).reduce((a, c) => a + c.marks, 0);
        const inA = r.c[0] && r.c[0].at === 'A';
        if (!inA) label('A' + row, r.label, r.bold ? 'total' : 'label');
        if (marks && !inA) info['A' + row].marks = marks;
        r.c.forEach((c, j) => {
          const ref = SH.COLS[inA ? j : j + 1] + row;
          at[c.id] = ref;
          if (c.pick) { answers[c.id] = ref; info[ref] = { type: 'pick', id: c.id, list: c.pick }; }
          else if (c.given != null) { locked[ref] = String(c.given); info[ref] = { type: 'given' }; }
          else if (c.add) { info[ref] = { type: 'sum' }; totals.push([ref, c]); }
          else { answers[c.id] = ref; info[ref] = { type: 'answer', id: c.id }; }
        });
      });
      row++;
    });
    totals.forEach(([ref, c]) => { locked[ref] = '=' + c.add.map(k => at[k]).join('+') + (c.sub || []).map(k => '-' + at[k]).join(''); });
    row++; label('A' + row, { en: 'Workings (free space)', vi: 'Nháp tính toán (ô tự do)' }, 'title');
    return { locked, answers, info, workStart: row + 1 };
  };
  SH.rowsNeeded = function (model, cells) {
    const used = Object.keys(cells).filter(k => !k.includes('!') && String(cells[k]).trim() !== '').map(k => +k.replace(/^[A-Z]+/, ''));
    return Math.max(model.workStart + 13, model.workStart === 1 ? 40 : 0, ...used.map(r => r + 5));
  };
  const all = (model, cells) => Object.assign({}, cells, model.locked);
  /* what the marker reads: the value of each answer cell */
  SH.typed = function (q, model, cells, into = {}) {
    const grid = all(model, cells), memo = new Map();
    q.parts.filter(p => p.k === 'sheet').forEach(p => p.rows.forEach(r => (r.c || []).forEach(c => {
      if (c.ans == null || c.pick) return;
      const ref = model.answers[c.id], raw = cells[ref];
      if (raw == null || String(raw).trim() === '') { delete into[c.id]; return; }
      const v = SH.value(grid, ref, memo);
      into[c.id] = typeof v === 'number' ? String(U.round(v, c.dp ? 4 : 2)) : '';
    })));
    return into;
  };
  SH.grid = all;

  /* ---------- Working with blocks of cells ---------- */
  const col = c => SH.COLS.indexOf(c);
  SH.at = ref => { const m = /^([A-Z]+)(\d+)$/.exec(ref); return m ? { c: col(m[1]), r: +m[2] } : null; };
  SH.ref = (c, r) => SH.COLS[c] + r;
  /* the block between two corner cells */
  SH.rect = (a, b) => { const p = SH.at(a), q = SH.at(b); return { c1: Math.min(p.c, q.c), c2: Math.max(p.c, q.c), r1: Math.min(p.r, q.r), r2: Math.max(p.r, q.r) }; };
  SH.each = (k, f) => { for (let r = k.r1; r <= k.r2; r++) for (let c = k.c1; c <= k.c2; c++) f(SH.ref(c, r), c, r); };
  SH.name = k => (k.c1 === k.c2 && k.r1 === k.r2 ? SH.ref(k.c1, k.r1) : `${SH.ref(k.c1, k.r1)}:${SH.ref(k.c2, k.r2)}`);
  /* rows (or columns) put in or taken out of one sheet; every formula that points there follows.
     all: every cell of the book under its full key; sheet: '' for the answer sheet; n < 0 takes out */
  SH.splice = function (all, sheet, axis, at, n) {
    const out = {}, name = sheet || SH.MAIN, end = at - n - 1, row = axis === 'row';
    const go = p => (p < at ? p : n > 0 ? p + n : p <= end ? null : p + n);
    const cell = x => { const v = go(row ? x[3] : col(x[1]) + (1)); if (v == null || (!row && v > SH.COLS.length)) return null; return row ? [x[0], x[1], x[2], v] : [x[0], SH.COLS[v - 1], x[2], x[3]]; };
    Object.keys(all).forEach(key => {
      const b = key.lastIndexOf('!'), own = b < 0 ? '' : key.slice(0, b), plain = key.slice(b + 1); let k = key, v = all[key];
      if (own === sheet) { const p = SH.at(plain), c = cell(['', SH.COLS[p.c], '', p.r]); if (!c) return; k = (own ? own + '!' : '') + c[1] + c[3]; }
      if (String(v)[0] === '=') v = eachRef(v, r => {
        if ((r.sheet == null ? own || SH.MAIN : r.sheet).toLowerCase() !== name.toLowerCase()) return r.m;
        let a = cell(r.a), z = r.b ? cell(r.b) : null;
        if (r.b) { const val = x => (row ? x[3] : col(x[1]) + 1); if (!a && !z && !(val(r.a) < at || val(r.b) > end)) return '#REF!'; const edge = (x, p) => (row ? [x[0], x[1], x[2], p] : [x[0], SH.COLS[p - 1], x[2], x[3]]); if (!a) a = edge(r.a, at); if (!z) z = edge(r.b, at - 1); return r.pre + a.join('') + ':' + z.join(''); }
        return a ? r.pre + a.join('') : '#REF!';
      });
      out[k] = v;
    });
    return out;
  };
  /* a sheet renamed (to) or removed (to = null) */
  SH.renameSheet = function (all, from, to) {
    const out = {}; Object.keys(all).forEach(key => {
      const b = key.lastIndexOf('!'), own = b < 0 ? '' : key.slice(0, b); if (own === from && to == null) return;
      let v = all[key]; if (String(v)[0] === '=') v = eachRef(v, r => (r.sheet == null || r.sheet.toLowerCase() !== from.toLowerCase() ? r.m : to == null ? '#REF!' : SH.quote(to) + '!' + r.m.slice(r.pre.length)));
      out[own === from ? to + '!' + key.slice(b + 1) : key] = v;
    }); return out;
  };
  /* the book as seen from one of the extra sheets: its own cells get plain keys, the answer sheet's get "Answer!" */
  const inward = (name, k) => (typeof k !== 'string' ? k : k.startsWith(name + '!') ? k.slice(name.length + 1) : k.includes('!') ? k : SH.MAIN + '!' + k);
  const outward = (name, k) => (typeof k !== 'string' ? k : k.startsWith(SH.MAIN + '!') ? k.slice(SH.MAIN.length + 1) : k.includes('!') ? k : name + '!' + k);
  SH.viewOf = (all, name) => (!name ? all : new Proxy({}, {
    get: (_, k) => (k === SH.HOME ? name : all[outward(name, k)]), has: (_, k) => k === SH.HOME || outward(name, k) in all,
    set: (_, k, v) => { all[outward(name, k)] = v; return true; }, deleteProperty: (_, k) => { delete all[outward(name, k)]; return true; },
    ownKeys: () => Object.keys(all).map(k => inward(name, k)).concat(SH.HOME),
    getOwnPropertyDescriptor: (_, k) => { const v = k === SH.HOME ? name : all[outward(name, k)]; return v === undefined ? undefined : { value: v, writable: true, enumerable: true, configurable: true }; }
  }));
  SH.viewModel = (model, name) => { if (!name) return model; const locked = {}; Object.keys(model.locked).forEach(k => { locked[SH.MAIN + '!' + k] = model.locked[k]; }); return { locked, answers: {}, info: {}, workStart: 1 }; };
  /* a formula moved by some columns and rows; parts fixed with $ stay */
  SH.shift = function (raw, dc, dr) {
    if (String(raw)[0] !== '=') return raw;
    return eachRef(raw, r => {
      const mv = x => { const c = x[0] ? col(x[1]) : col(x[1]) + dc, n = x[2] ? x[3] : x[3] + dr; return col(x[1]) < 0 ? x.join('') : c < 0 || c >= SH.COLS.length || n < 1 ? null : x[0] + SH.COLS[c] + x[2] + n; };
      const a = mv(r.a), b = r.b ? mv(r.b) : ''; return a == null || b == null ? '#REF!' : r.pre + a + (b ? ':' + b : '');
    });
  };
  /* F4: B3 → $B$3 → B$3 → $B3 → B3, for the reference beside the caret */
  SH.cycle = function (text, caret) {
    const re = /(\$?)([A-Za-z]+)(\$?)(\d+)/g; let m;
    while ((m = re.exec(text))) {
      if (caret < m.index || caret > m.index + m[0].length) continue;
      const k = (m[1] ? 1 : 0) + (m[3] ? 2 : 0), [a, b] = { 0: ['$', '$'], 3: ['', '$'], 2: ['$', ''], 1: ['', ''] }[k], out = a + m[2] + b + m[4];
      return { text: text.slice(0, m.index) + out + text.slice(m.index + m[0].length), caret: m.index + out.length };
    }
    return null;
  };
  const blank = v => v == null || String(v).trim() === '';
  /* dragging the fill handle: src is the block that was selected, dst the whole block afterwards */
  const LISTS = [MON, MON.map(m => m.slice(0, 3)), ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']];
  SH.fill = function (model, cells, src, dst, isDate = () => false) {
    const grid = all(model, cells), out = {}, down = dst.r1 < src.r1 || dst.r2 > src.r2;
    const n = down ? src.r2 - src.r1 + 1 : src.c2 - src.c1 + 1;
    const line = (fixed, fromA, toA, base) => {
      const raw = [], cell = k => (down ? SH.ref(fixed, base + k) : SH.ref(base + k, fixed));
      for (let k = 0; k < n; k++) raw.push(grid[cell(k)]);
      const nums = raw.map(v => (blank(v) || String(v)[0] === '=' ? null : SH.literal(v)));
      const series = (n > 1 || isDate(cell(0))) && nums.every(v => v != null), listed = n === 1 && LISTS.find(l => l.includes(String(raw[0]))), words = raw.map(v => /^(.*?)(\d+)$/.exec(String(v == null ? '' : v)));
      const step = series ? (n === 1 ? 1 : (nums[n - 1] - nums[0]) / (n - 1)) : 0;
      for (let k = fromA; k <= toA; k++) {
        if (k >= 0 && k < n) continue;
        const s = ((k % n) + n) % n, v = raw[s];
        let val = v == null ? '' : v;
        if (String(val)[0] === '=') val = SH.shift(val, down ? 0 : k - s, down ? k - s : 0);
        else if (listed) val = listed[(((listed.indexOf(String(raw[0])) + k) % listed.length) + listed.length) % listed.length];
        else if (series) val = String(U.round(nums[0] + step * k, 6));
        else if (nums[s] == null && words[s] && words[s][1].trim()) val = words[s][1] + (+words[s][2] + (n === 1 ? k : Math.round((k - s) / n)));
        out[cell(k)] = val;
      }
    };
    if (down) for (let c = src.c1; c <= src.c2; c++) line(c, dst.r1 - src.r1, dst.r2 - src.r1, src.r1);
    else for (let r = src.r1; r <= src.r2; r++) line(r, dst.c1 - src.c1, dst.c2 - src.c1, src.c1);
    return SH.put(model, cells, out);
  };
  /* write many cells; returns how many protected cells were left alone */
  SH.put = function (model, cells, values) {
    let skipped = 0;
    Object.keys(values).forEach(ref => {
      if (model.locked[ref] != null || (model.info[ref] && model.info[ref].type === 'pick' && !blank(values[ref]) && !model.info[ref].list.some(a => a.en === values[ref]))) { if (!blank(values[ref])) skipped++; return; }
      if (blank(values[ref])) delete cells[ref]; else cells[ref] = String(values[ref]);
    });
    return skipped;
  };
  SH.clear = (model, cells, k) => { const v = {}; SH.each(k, ref => { v[ref] = ''; }); SH.put(model, cells, v); };
  /* text for the clipboard, in the form Excel reads: tabs between columns, one line per row */
  SH.copyText = function (model, cells, k) {
    const grid = all(model, cells), rows = [];
    for (let r = k.r1; r <= k.r2; r++) {
      const line = [];
      for (let c = k.c1; c <= k.c2; c++) { const raw = grid[SH.ref(c, r)], v = blank(raw) ? '' : SH.value(grid, SH.ref(c, r)), s = typeof v === 'number' ? String(U.round(v, 6)) : SH.show(v); line.push(/["\t\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s); }
      rows.push(line.join('\t'));
    }
    return rows.join('\n');
  };
  SH.parseText = function (text) {
    const rows = [[]]; let cur = '', q = false; const s = String(text).replace(/\r\n?/g, '\n').replace(/\n$/, '');
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === '"' && s[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"' && cur === '') q = true;
      else if (ch === '\t') { rows[rows.length - 1].push(cur); cur = ''; }
      else if (ch === '\n') { rows[rows.length - 1].push(cur); cur = ''; rows.push([]); }
      else cur += ch;
    }
    rows[rows.length - 1].push(cur);
    return rows;
  };
  /* rows of raw values into the sheet; a selected block that fits the copy a whole number of times is filled.
     from: where a copy inside this sheet came from, so formulas move with it */
  SH.pasteBlock = function (model, cells, rows, to, from, cut) {
    const h = rows.length, w = Math.max(...rows.map(r => r.length)), H = to.r2 - to.r1 + 1, W = to.c2 - to.c1 + 1;
    const th = H % h === 0 && !cut ? H : h, tw = W % w === 0 && !cut ? W : w, out = {};
    if (cut && from) SH.each(from, ref => { out[ref] = ''; });
    for (let r = 0; r < th; r++) for (let c = 0; c < tw; c++) {
      const C = to.c1 + c, R = to.r1 + r; if (C >= SH.COLS.length) continue;
      const v = (rows[r % h] || [])[c % w];
      out[SH.ref(C, R)] = v == null ? '' : from && !cut ? SH.shift(String(v), C - (from.c1 + (c % w)), R - (from.r1 + (r % h))) : v;
    }
    const skipped = SH.put(model, cells, out);
    return { skipped, rect: { c1: to.c1, r1: to.r1, c2: Math.min(SH.COLS.length - 1, to.c1 + tw - 1), r2: to.r1 + th - 1 } };
  };
  SH.raws = function (model, cells, k) { const grid = all(model, cells), rows = []; for (let r = k.r1; r <= k.r2; r++) { rows.push([]); for (let c = k.c1; c <= k.c2; c++) rows[rows.length - 1].push(grid[SH.ref(c, r)] == null ? '' : String(grid[SH.ref(c, r)])); } return rows; };
  /* what Excel shows at the bottom right for a selection */
  SH.stats = function (model, cells, k) {
    const grid = all(model, cells), memo = new Map(); let sum = 0, nums = 0, count = 0;
    SH.each(k, ref => { if (blank(grid[ref])) return; count++; const v = SH.value(grid, ref, memo); if (typeof v === 'number') { nums++; sum += v; } });
    return { sum: U.round(sum, 4), nums, count, avg: nums ? U.round(sum / nums, 2) : 0 };
  };
  /* rows of an exhibit, placed in the first free workings rows */
  SH.paste = function (model, cells, table) {
    const used = Object.keys(cells).filter(k => !k.includes('!') && String(cells[k]).trim() !== '').map(k => +k.replace(/^[A-Z]+/, ''));
    let row = Math.max(model.workStart - 1, ...used.filter(r => r >= model.workStart)) + 1;
    const first = row, text = x => (x && typeof x === 'object' ? x.en : String(x == null ? '' : x));
    [table.head].concat(table.rows).forEach(r => {
      r.forEach((c, j) => { if (j < SH.COLS.length && text(c) !== '') cells[SH.COLS[j] + row] = typeof c === 'number' ? String(c) : text(c); });
      row++;
    });
    return first;
  };
})();
