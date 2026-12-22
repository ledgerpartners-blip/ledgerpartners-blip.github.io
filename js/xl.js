/* Parts of the spreadsheet that hold no state: ribbon, menus, colours and charts. */
(function () {
  const XL = (window.XL = {}), FR = window.FR, U = FR.U;
  const ICO = {
    undo: '<path d="M7 5 3 9l4 4"/><path d="M3 9h8a5 5 0 0 1 0 10H8"/>', redo: '<path d="m15 5 4 4-4 4"/><path d="M19 9h-8a5 5 0 0 0 0 10h3"/>',
    cut: '<circle cx="6" cy="17" r="2.6"/><circle cx="16" cy="17" r="2.6"/><path d="M7.4 15 16 3M14.6 15 6 3"/>', copy: '<rect x="7" y="7" width="11" height="12" rx="1.5"/><path d="M4 15V4.5A1.5 1.5 0 0 1 5.5 3H14"/>',
    paste: '<rect x="4" y="4" width="14" height="16" rx="1.5"/><path d="M8 4a3 3 0 0 1 6 0v2H8zM8 11h6M8 15h6"/>', clear: '<path d="m9 18-5-5 9-9 6 6-8 8zM9 18h10M8 9l6 6"/>',
    down: '<rect x="4" y="3" width="14" height="5"/><path d="M11 11v8M8 16l3 3 3-3"/>', right: '<rect x="3" y="4" width="5" height="14"/><path d="M11 11h8M16 8l3 3-3 3"/>',
    fill: '<path d="m5 11 6-7 6 6-6 6zM5 11h12"/><path d="M3 20h16" stroke="#ffd43b" stroke-width="3.4"/>', font: '<path d="M6 15 11 3l5 12M8 11h6"/><path d="M3 20h16" stroke="#c0392b" stroke-width="3.4"/>',
    brush: '<path d="M4 4h12v5H4zM16 6h3v5h-8v3"/><rect x="9.500" y="14" width="3" height="5"/>', border: '<path d="M4 4h14v14H4zM11 4v14M4 11h14" stroke-width="1"/><path d="M4 18h14" stroke-width="2.6"/>',
    al: '<path d="M3 5h16M3 9h10M3 13h16M3 17h10"/>', ac: '<path d="M3 5h16M6 9h10M3 13h16M6 17h10"/>', ar: '<path d="M3 5h16M9 9h10M3 13h16M9 17h10"/>',
    wrap: '<path d="M3 5h16M3 11h12a3 3 0 0 1 0 6h-3M14 14l-3 3 3 3M3 17h4"/>', merge: '<rect x="3" y="5" width="16" height="12"/><path d="M6 11h4M8.500 9l2 2-2 2M16 11h-4M13.500 9l-2 2 2 2"/>',
    cond: '<rect x="3" y="3" width="16" height="16"/><path d="M3 8.500h16M3 13.500h16M9 3v16"/><path d="M10 11h6M10 6h3M10 16h8" stroke="#c0392b" stroke-width="2.600"/>', style: '<rect x="3" y="4" width="16" height="13" rx="1"/><path d="M6 8h10M6 13h10M6 11.500h10" />',
    cells: '<rect x="3" y="4" width="16" height="14"/><path d="M3 9h16M3 13.500h16M9 4v14"/>', sort: '<path d="M6 4v14M3 15l3 3 3-3M12 5h7l-7 6h7M12 14h4M12 18h7"/>', filter: '<path d="M3 4h16l-6 7v7l-4-2v-5z"/>', find: '<circle cx="9.500" cy="9.500" r="5.500"/><path d="m14 14 5 5"/>',
    col: '<path d="M3 19h16"/><path d="M6 17v-6M11 17V5M16 17V9" stroke-width="3.200"/>', bar: '<path d="M3 3v16"/><path d="M5 6h6M5 11h12M5 16h8" stroke-width="3.200"/>', line: '<path d="M3 3v16h16M5 14l4-5 4 3 5-7"/>', pie: '<circle cx="11" cy="11" r="8"/><path d="M11 3v8l6 5"/>',
    note: '<path d="M3 4h16v11h-9l-4 4v-4H3z"/>', fx: '<path d="M13 4c-3-1-4 1-4.500 4L7 16c-.5 2.500-2 3-3.500 2M5 9h7M12 11l6 7M18 11l-6 7"/>', goal: '<circle cx="11" cy="11" r="8"/><circle cx="11" cy="11" r="4"/><circle cx="11" cy="11" r=".8"/>',
    eye: '<path d="M2 11s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="11" cy="11" r="2.500"/>', grid: '<path d="M3 3h16v16H3zM8.300 3v16M13.600 3v16M3 8.300h16M3 13.600h16"/>', zoom: '<circle cx="9.500" cy="9.500" r="5.500"/><path d="m14 14 5 5M7 9.500h5M9.500 7v5"/>', freeze: '<path d="M3 3h16v16H3zM9 3v16M3 9h16"/><path d="M4 4h4v4H4z" fill="currentColor"/>', date: '<rect x="3" y="5" width="16" height="14"/><path d="M3 9h16M7 3v4M15 3v4"/>', dup: '<rect x="3" y="3" width="10" height="6"/><rect x="3" y="13" width="10" height="6"/><path d="m15 9 5 5M20 9l-5 5"/>'
  };
  const svg = k => `<svg viewBox="0 0 22 22" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
  XL.svg = svg;
  /* [command, value, face, English tip, Vietnamese tip, options] — a face starting with @ is an icon */
  const SEP = null;
  XL.tabs = [['home', 'Home', 'Trang đầu'], ['insert', 'Insert', 'Chèn'], ['formulas', 'Formulas', 'Công thức'], ['data', 'Data', 'Dữ liệu'], ['view', 'View', 'Hiển thị']];
  const RIB = {
    home: [
      ['undo', '', '@undo', 'Undo (Ctrl+Z)', 'Hoàn tác'], ['redo', '', '@redo', 'Redo (Ctrl+Y)', 'Làm lại'], SEP,
      ['xpaste', '', '@paste', 'Paste (Ctrl+V)', 'Dán', 'paste'], ['xcut', '', '@cut', 'Cut (Ctrl+X)', 'Cắt'], ['xcopy', '', '@copy', 'Copy (Ctrl+C)', 'Sao chép'], ['brush', '', '@brush', 'Format painter', 'Chép định dạng'], SEP,
      ['menu', 'ff', '#ff', 'Font', 'Phông chữ'], ['menu', 'fs', '#fs', 'Font size', 'Cỡ chữ'], ['bold', '', '<b>B</b>', 'Bold (Ctrl+B)', 'In đậm'], ['fm', 'i', '<i class="ser">I</i>', 'Italic (Ctrl+I)', 'In nghiêng'], ['fm', 'u', '<u>U</u>', 'Underline (Ctrl+U)', 'Gạch chân'],
      ['menu', 'border', '@border', 'Borders', 'Đường viền'], ['menu', 'bg', '@fill', 'Fill colour', 'Màu nền'], ['menu', 'c', '@font', 'Font colour', 'Màu chữ'], SEP,
      ['al', 'l', '@al', 'Align left', 'Căn trái'], ['al', 'c', '@ac', 'Centre', 'Căn giữa'], ['al', 'r', '@ar', 'Align right', 'Căn phải'], ['fm', 'wr', '@wrap', 'Wrap text', 'Xuống dòng trong ô'], ['merge', '', '@merge', 'Merge and centre', 'Gộp ô và căn giữa'], SEP,
      ['menu', 'nf', '#nf', 'Number format (Ctrl+1)', 'Định dạng số'], ['nf', 'cur', '$', 'Currency (Ctrl+Shift+4)', 'Tiền tệ'], ['nf', 'pct', '%', 'Percent (Ctrl+Shift+5)', 'Phần trăm'], ['dpUp', '', '.00→', 'More decimals', 'Thêm số lẻ'], ['dpDown', '', '←.0', 'Fewer decimals', 'Bớt số lẻ'], SEP,
      ['menu', 'cond', '@cond', 'Conditional formatting', 'Định dạng theo điều kiện'], ['menu', 'style', '@style', 'Cell styles', 'Kiểu ô'], ['menu', 'cells', '@cells', 'Insert and delete cells', 'Chèn và xóa dòng, cột'], SEP,
      ['sum', '', '<b>Σ</b>', 'AutoSum (Alt+=)', 'Tính tổng', 'sum'], ['fillDown', '', '@down', 'Fill down (Ctrl+D)', 'Điền xuống'], ['fillRight', '', '@right', 'Fill right (Ctrl+R)', 'Điền sang phải'], ['menu', 'clear', '@clear', 'Clear', 'Xóa'], ['menu', 'sort', '@sort', 'Sort and filter', 'Sắp xếp và lọc'], ['find', '', '@find', 'Find and replace (Ctrl+F)', 'Tìm và thay thế']],
    insert: [
      ['chart', 'col', '@col|Column', 'Column chart', 'Biểu đồ cột'], ['chart', 'bar', '@bar|Bar', 'Bar chart', 'Biểu đồ thanh ngang'], ['chart', 'line', '@line|Line', 'Line chart', 'Biểu đồ đường'], ['chart', 'pie', '@pie|Pie', 'Pie chart', 'Biểu đồ tròn'], SEP,
      ['note', '', '@note|Note', 'Note on this cell (Shift+F2)', 'Ghi chú cho ô'], ['today', '', "@date|Today's date", "Today's date (Ctrl+;)", 'Ngày hôm nay'], ['fxbox', '', '@fx|Function', 'Insert function (Shift+F3)', 'Chèn hàm'], ['addSheet', '', '@grid|Sheet', 'New sheet (Shift+F11)', 'Trang tính mới']],
    formulas: [
      ['fxbox', '', '@fx|Insert function', 'Insert function (Shift+F3)', 'Chèn hàm'], ['sum', '', '<b>Σ</b> AutoSum', 'AutoSum (Alt+=)', 'Tính tổng', 'sum'], SEP,
      ['fxbox', 'Finance', 'Financial', 'Financial functions', 'Hàm tài chính'], ['fxbox', 'Logical', 'Logical', 'Logical functions', 'Hàm logic'], ['fxbox', 'Lookup', 'Lookup', 'Lookup functions', 'Hàm tra cứu'], ['fxbox', 'Math', 'Math', 'Math functions', 'Hàm toán'], ['fxbox', 'Statistics', 'Statistics', 'Statistical functions', 'Hàm thống kê'], ['fxbox', 'Text', 'Text', 'Text functions', 'Hàm chữ'], ['fxbox', 'Date', 'Date', 'Date functions', 'Hàm ngày'], SEP,
      ['showf', '', '@eye|Show formulas', 'Show formulas (Ctrl+`)', 'Hiện công thức']],
    data: [
      ['sort', 'up', 'A→Z', 'Sort smallest to largest', 'Sắp xếp tăng dần'], ['sort', 'down', 'Z→A', 'Sort largest to smallest', 'Sắp xếp giảm dần'], ['filter', '', '@filter|Filter', 'Filter (Ctrl+Shift+L)', 'Bộ lọc'], SEP,
      ['dedupe', '', '@dup|Remove duplicates', 'Remove duplicate rows', 'Xóa dòng trùng'], ['goal', '', '@goal|Goal seek', 'Find the input that gives a target result', 'Tìm đầu vào để đạt kết quả mong muốn']],
    view: [
      ['zoom', '-', '−', 'Zoom out', 'Thu nhỏ'], ['zoom', '100', '100%', 'Zoom to 100%', 'Về 100%'], ['zoom', '+', '+', 'Zoom in', 'Phóng to'], SEP,
      ['gridl', '', '@grid|Gridlines', 'Show or hide gridlines', 'Hiện hoặc ẩn đường lưới'], ['freeze', '', '@freeze|Freeze column A', 'Keep column A in view', 'Giữ cột A khi cuộn'], ['showf', '', '@eye|Show formulas', 'Show formulas (Ctrl+`)', 'Hiện công thức'], ['keys', '', 'Shortcuts', 'Keyboard shortcuts', 'Phím tắt']]
  };
  const face = f => (f[0] === '@' ? svg(f.slice(1).split('|')[0]) + (f.includes('|') ? `<span>${f.split('|')[1]}</span>` : '') : f[0] === '#' ? `<span class="pick" id="rib_${f.slice(1)}"></span>` : f);
  XL.ribbon = (cur, tip) => `<div class="xl-top" role="tablist">${XL.tabs.map(x => `<button data-c="rib" data-v="${x[0]}" role="tab" aria-selected="${cur === x[0]}" class="${cur === x[0] ? 'on' : ''}" title="${tip(x[1], x[2])}">${x[1]}</button>`).join('')}</div>
    <div class="xl-rib">${RIB[cur].map(x => (x ? `<button class="xt ${x[0] === 'menu' ? 'drop' : ''}" data-c="${x[0]}" data-v="${x[1]}" title="${tip(x[3], x[4])}" aria-label="${x[3]}">${face(x[2])}</button>${x[5] ? `<button class="xt caret" data-c="menu" data-v="${x[5]}" aria-label="${x[3]}: more">▾</button>` : ''}` : '<i class="xs"></i>')).join('')}</div>`;

  XL.formats = [['', 'General', 'Chung', '1,234.56'], ['plain', 'Number', 'Số', '1234.56'], ['cur', 'Currency', 'Tiền tệ', '$1,235'], ['acc', 'Accounting', 'Kế toán', '1,235 / -'], ['k', 'Thousands ($000)', 'Nghìn', '1'], ['pct', 'Percentage', 'Phần trăm', '12.5%'], ['date', 'Short date', 'Ngày', '31/12/2025']];
  XL.fonts = ['Calibri', 'Arial', 'Times New Roman', 'Georgia', 'Courier New'];
  XL.sizes = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24];
  XL.colors = ['#ffffff', '#f2f2f2', '#d9d9d9', '#a6a6a6', '#595959', '#1b1f24', '#fff3a3', '#fde2cf', '#f8d2d2', '#d6ead9', '#d5e6f7', '#e4dcf4', '#ffd43b', '#f4a261', '#e57373', '#7dbf8a', '#6fa8dc', '#a78bda', '#c98500', '#c65911', '#c0392b', '#217346', '#1f5fbf', '#6a3fb5'];
  const M = {
    paste: [['xpaste', '', 'Paste', 'Dán', 'Ctrl+V'], ['pasteAs', 'values', 'Values only', 'Chỉ giá trị', 'Ctrl+Shift+V'], ['pasteAs', 'formulas', 'Formulas only', 'Chỉ công thức'], ['pasteAs', 'fmt', 'Formatting only', 'Chỉ định dạng'], ['pasteAs', 'flip', 'Transpose', 'Đổi dòng thành cột']],
    border: [['bd', 'bottom', 'Bottom border', 'Viền dưới'], ['bd', 'top', 'Top border', 'Viền trên'], ['bd', 'dbl', 'Double bottom', 'Viền đôi dưới'], ['bd', 'total', 'Top and double bottom', 'Viền dòng tổng'], '-', ['bd', 'all', 'All borders', 'Tất cả viền'], ['bd', 'out', 'Outside borders', 'Viền ngoài'], ['bd', 'thick', 'Thick outside', 'Viền ngoài đậm'], '-', ['bd', 'none', 'No border', 'Bỏ viền']],
    style: [['style', 'title', 'Heading', 'Tiêu đề'], ['style', 'total', 'Total', 'Dòng tổng'], ['style', 'input', 'Input (blue)', 'Số nhập (xanh)'], ['style', 'good', 'Good', 'Tốt'], ['style', 'bad', 'Bad', 'Xấu'], ['style', 'note', 'Note', 'Lưu ý'], '-', ['style', '', 'Normal', 'Bình thường']],
    cond: [['cond', 'gt', 'Greater than…', 'Lớn hơn…'], ['cond', 'lt', 'Less than…', 'Nhỏ hơn…'], ['cond', 'eq', 'Equal to…', 'Bằng…'], ['cond', 'neg', 'Negative numbers', 'Số âm'], ['cond', 'dup', 'Duplicate values', 'Giá trị trùng'], '-', ['cond', 'bar', 'Data bars', 'Thanh dữ liệu'], ['cond', 'scale', 'Colour scale', 'Thang màu'], '-', ['cond', 'off', 'Clear rules here', 'Xóa quy tắc ở đây']],
    cells: [['ins', 'row', 'Insert rows', 'Chèn dòng', 'Ctrl++'], ['ins', 'col', 'Insert columns', 'Chèn cột'], ['del', 'row', 'Delete rows', 'Xóa dòng', 'Ctrl+-'], ['del', 'col', 'Delete columns', 'Xóa cột'], '-', ['fit', '', 'AutoFit column width', 'Tự chỉnh độ rộng cột']],
    sum: [['sum', '', 'Sum', 'Tổng', 'Alt+='], ['sum', 'AVERAGE', 'Average', 'Trung bình'], ['sum', 'COUNT', 'Count numbers', 'Đếm số'], ['sum', 'MAX', 'Max', 'Lớn nhất'], ['sum', 'MIN', 'Min', 'Nhỏ nhất'], '-', ['fxbox', '', 'More functions…', 'Hàm khác…', 'Shift+F3']],
    clear: [['xclear', '', 'Clear contents', 'Xóa nội dung', 'Del'], ['clr', 'fmt', 'Clear formats', 'Xóa định dạng'], ['clr', 'note', 'Clear notes', 'Xóa ghi chú'], ['clr', 'all', 'Clear all', 'Xóa tất cả']],
    sort: [['sort', 'up', 'Sort smallest to largest', 'Sắp xếp tăng dần'], ['sort', 'down', 'Sort largest to smallest', 'Sắp xếp giảm dần'], '-', ['filter', '', 'Filter', 'Bộ lọc', 'Ctrl+Shift+L']],
    cell: [['xcut', '', 'Cut', 'Cắt', 'Ctrl+X'], ['xcopy', '', 'Copy', 'Sao chép', 'Ctrl+C'], ['xpaste', '', 'Paste', 'Dán', 'Ctrl+V'], ['pasteAs', 'values', 'Paste values', 'Dán giá trị', 'Ctrl+Shift+V'], '-', ['ins', 'row', 'Insert rows', 'Chèn dòng', 'Ctrl++'], ['del', 'row', 'Delete rows', 'Xóa dòng', 'Ctrl+-'], ['xclear', '', 'Clear contents', 'Xóa nội dung', 'Del'], '-', ['fillDown', '', 'Fill down', 'Điền xuống', 'Ctrl+D'], ['sum', '', 'AutoSum', 'Tính tổng', 'Alt+='], ['sort', 'up', 'Sort A to Z', 'Sắp xếp tăng dần'], ['note', '', 'Note…', 'Ghi chú…', 'Shift+F2'], ['menu', 'nf', 'Number format…', 'Định dạng số…', 'Ctrl+1']],
    col: [['xcut', '', 'Cut', 'Cắt', 'Ctrl+X'], ['xcopy', '', 'Copy', 'Sao chép', 'Ctrl+C'], ['xpaste', '', 'Paste', 'Dán', 'Ctrl+V'], '-', ['ins', 'col', 'Insert columns', 'Chèn cột'], ['del', 'col', 'Delete columns', 'Xóa cột'], ['xclear', '', 'Clear contents', 'Xóa nội dung'], ['fit', '', 'AutoFit width', 'Tự chỉnh độ rộng']],
    row: [['xcut', '', 'Cut', 'Cắt', 'Ctrl+X'], ['xcopy', '', 'Copy', 'Sao chép', 'Ctrl+C'], ['xpaste', '', 'Paste', 'Dán', 'Ctrl+V'], '-', ['ins', 'row', 'Insert rows', 'Chèn dòng'], ['del', 'row', 'Delete rows', 'Xóa dòng'], ['xclear', '', 'Clear contents', 'Xóa nội dung']],
    sheet: [['shRename', '', 'Rename', 'Đổi tên'], ['shCopy', '', 'Duplicate', 'Nhân bản'], ['shDel', '', 'Delete', 'Xóa']]
  };
  XL.menu = function (name, tt, cur = {}) {
    if (name === 'bg' || name === 'c') return `<div class="xl-pal">${XL.colors.map(x => `<button data-c="set" data-k="${name}" data-v="${x}" style="background:${x}" class="${cur[name] === x ? 'on' : ''}" aria-label="${x}"></button>`).join('')}</div><button data-c="set" data-k="${name}" data-v=""><span>${name === 'bg' ? tt('No fill', 'Không màu') : tt('Automatic', 'Tự động')}</span></button>`;
    const list = name === 'nf' ? XL.formats.map(x => ['nf', x[0], x[1], x[2], x[3], (cur.nf || '') === x[0]]) : name === 'ff' ? XL.fonts.map((x, i) => ['set', i ? x : '', `<span style="font-family:'${x}'">${x}</span>`, '', '', (cur.ff || '') === (i ? x : ''), 'ff']) : name === 'fs' ? XL.sizes.map(x => ['set', x === 11 ? '' : x, x, '', '', (cur.fs || 11) == x, 'fs']) : M[name];
    return list.map(x => (x === '-' ? '<hr>' : `<button data-c="${x[0]}" data-v="${x[1]}" ${x[6] ? `data-k="${x[6]}"` : ''} class="${x[5] ? 'on' : ''}"><span>${x[3] ? tt(x[2], x[3]) : x[2]}</span>${x[4] ? `<kbd>${x[4]}</kbd>` : ''}</button>`)).join('');
  };
  XL.keys = [['Ctrl + Z / Y', 'Undo / redo', 'Hoàn tác / làm lại'], ['Ctrl + C / X / V', 'Copy / cut / paste', 'Sao chép / cắt / dán'], ['Ctrl + Shift + V', 'Paste values', 'Dán giá trị'], ['Ctrl + D / R', 'Fill down / right', 'Điền xuống / sang phải'], ['Ctrl + Enter', 'Fill the whole selection', 'Điền cả vùng chọn'], ['Alt + =', 'AutoSum', 'Tính tổng'], ['F2', 'Edit the cell', 'Sửa ô'], ['F4', 'Fix a reference with $', 'Cố định ô bằng $'], ['Ctrl + arrow', 'Jump to the edge', 'Nhảy đến mép vùng'], ['Shift + arrow', 'Extend the selection', 'Mở rộng vùng chọn'], ['Ctrl + Home / End', 'First / last cell', 'Ô đầu / ô cuối'], ['Ctrl + A', 'Select all', 'Chọn tất cả'], ['Ctrl / Shift + Space', 'Whole column / row', 'Cả cột / cả dòng'], ['Ctrl + B / I / U', 'Bold / italic / underline', 'Đậm / nghiêng / gạch chân'], ['Ctrl + 1', 'Number format', 'Định dạng số'], ['Ctrl + F / H', 'Find / replace', 'Tìm / thay thế'], ['Ctrl + Shift + L', 'Filter', 'Bộ lọc'], ['Ctrl + ;', "Today's date", 'Ngày hôm nay'], ['Ctrl + PgUp / PgDn', 'Previous / next sheet', 'Trang tính trước / sau'], ['Shift + F3', 'Insert function', 'Chèn hàm'], ['Ctrl + `', 'Show formulas', 'Hiện công thức']];

  /* ---------- Charts ----------
     rows: values of the selected block. Names come from the first row and column when they hold words. */
  XL.series = function (rows, flip) {
    const word = v => typeof v === 'string' && v !== '', none = v => v == null || v === '', W = rows[0].length;
    const head = rows.length > 1 && (none(rows[0][0]) && W > 1 && rows[0].slice(1).every(v => !none(v)) || rows[0].slice(W > 1 ? 1 : 0).some(word));
    const side = W > 1 && rows.slice(head ? 1 : 0).some(r => word(r[0])) || (head && W > 1 && none(rows[0][0]));
    const name = v => (none(v) ? '' : typeof v === 'number' ? String(v) : String(v)), body = rows.slice(head ? 1 : 0).map(r => r.slice(side ? 1 : 0).map(v => (typeof v === 'number' ? v : 0)));
    let cats = body.map((_, i) => (side ? name(rows[i + (head ? 1 : 0)][0]) : String(i + 1))), names = (body[0] || []).map((_, j) => (head ? name(rows[0][j + (side ? 1 : 0)]) : `Series ${j + 1}`));
    const keep = body.map((r, i) => (rows[i + (head ? 1 : 0)].slice(side ? 1 : 0).some(v => typeof v === 'number') ? i : -1)).filter(i => i >= 0);
    let data = keep.map(i => body[i]); cats = keep.map(i => cats[i]);
    let series = names.map((n, j) => ({ name: n, v: data.map(r => r[j]) }));
    if (flip) { const s = cats.map((c, i) => ({ name: c, v: names.map((_, j) => series[j].v[i]) })); cats = names; series = s; }
    return { cats, series: series.slice(0, 8), more: Math.max(0, series.length - 8) };
  };
  const HUES = (XL.hues = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647']), INK = '#191919', SOFT = '#666666', LINE = '#e7e7e7', BASE = '#c2c2c2';
  const ticks = (lo, hi) => { const span = hi - lo || 1, raw = span / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= raw), out = []; for (let v = Math.floor(lo / s) * s; v < hi + s * .999; v += s) out.push(U.round(v, 6)); return out; };
  const short = (v, big) => (big >= 1e6 ? U.round(v / 1e6, 1) + 'M' : big >= 1e4 ? U.round(v / 1e3, 1) + 'K' : U.fmt(v, Number.isInteger(v) ? 0 : 2)).replace(/^0[MK]$/, '0');
  const cap = (s, n) => (s.length > n ? s.slice(0, Math.max(1, n - 1)) + '…' : s);
  XL.chart = function (c, rows, esc) {
    const d = XL.series(rows, c.sw), w = c.w, h = c.h, n = d.cats.length, num = v => U.fmt(v, Number.isInteger(U.round(v, 2)) ? 0 : 2);
    const T = (x, y, s, a = 'start', col = SOFT, size = 11, more = '') => `<text x="${U.round(x, 1)}" y="${U.round(y, 1)}" text-anchor="${a}" fill="${col}" font-size="${size}" ${more}>${esc(s)}</text>`;
    let out = T(w / 2, 20, cap(c.title || (d.series.length === 1 ? d.series[0].name : 'Chart title'), Math.floor(w / 8)), 'middle', INK, 14, 'font-weight="600"');
    if (!n || !d.series.length) return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${out}${T(w / 2, h / 2, 'No numbers in this range', 'middle')}</svg>`;
    if (c.t === 'pie') {
      let parts = d.cats.map((k, i) => [k, d.series[0].v[i]]).filter(p => p[1] > 0); if (parts.length > 6) parts = parts.slice(0, 5).concat([['Other', parts.slice(5).reduce((s, p) => s + p[1], 0)]]);
      const sum = parts.reduce((s, p) => s + p[1], 0), side = w > 340, r = Math.max(20, Math.min((side ? w * .52 : w) / 2 - 14, (h - 40 - (side ? 0 : parts.length * 17)) / 2 - 6)), cx = side ? w * .29 : w / 2, cy = 34 + r; let a = -Math.PI / 2;
      parts.forEach((p, i) => { const q = a + p[1] / sum * Math.PI * 2, pt = x => `${U.round(cx + r * Math.cos(x), 2)} ${U.round(cy + r * Math.sin(x), 2)}`, tip = `${p[0]}: ${num(p[1])} (${U.fmt(p[1] / sum * 100, 1)}%)`;
        out += parts.length === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${HUES[0]}" data-tip="${esc(tip)}"/>` : `<path d="M${cx} ${cy}L${pt(a)}A${r} ${r} 0 ${q - a > Math.PI ? 1 : 0} 1 ${pt(q)}Z" fill="${HUES[i]}" stroke="#fff" stroke-width="2" stroke-linejoin="round" data-tip="${esc(tip)}"/>`; a = q;
        const lx = side ? w * .58 : 16, ly = side ? h / 2 - parts.length * 10 + i * 20 + 14 : 34 + r * 2 + 18 + i * 17; out += `<rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${HUES[i]}"/>` + T(lx + 16, ly, `${cap(p[0], Math.floor((side ? w * .4 : w - 60) / 6.6) - 5)} ${U.fmt(p[1] / sum * 100, 0)}%`, 'start', INK); });
      return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${out}</svg>`;
    }
    const all = d.series.reduce((o, s) => o.concat(s.v), []), tk = ticks(Math.min(0, ...all), Math.max(0, ...all) || 1), lo = tk[0], hi = tk[tk.length - 1], big = Math.max(-lo, hi), legend = d.series.length > 1, side = c.t === 'bar';
    /* legend rows at the bottom */
    let lh = 0; const keys = []; if (legend) { let x = 12, y = 0; d.series.forEach((s, i) => { const nm = cap(s.name || `Series ${i + 1}`, 22), kw = nm.length * 6.4 + 28; if (x + kw > w - 8 && x > 12) { x = 12; y += 17; } keys.push([x, y, nm, i]); x += kw; }); lh = y + 22; }
    const L = side ? Math.min(w * .34, Math.max(...d.cats.map(k => k.length)) * 6.6 + 14) : Math.max(...tk.map(v => short(v, big).length)) * 6.6 + 14, R = w - 14, top = 34, B = h - lh - (side ? 24 : 26);
    const pos = side ? v => L + (v - lo) / (hi - lo) * (R - L) : v => B - (v - lo) / (hi - lo) * (B - top), band = (side ? B - top : R - L) / n, start = side ? top : L;
    tk.forEach(v => { const p = U.round(pos(v), 1); out += (side ? `<path d="M${p} ${top}V${B}" stroke="${v === 0 ? BASE : LINE}"/>` : `<path d="M${L} ${p}H${R}" stroke="${v === 0 ? BASE : LINE}"/>`) + (side ? T(p, B + 15, short(v, big), 'middle') : T(L - 7, p + 4, short(v, big), 'end')); });
    const every = side ? Math.max(1, Math.ceil(15 / band)) : Math.max(1, Math.ceil(34 / band)), room = Math.floor(band * every / 6.2);
    d.cats.forEach((k, i) => { if (i % every) return; const m = start + band * (i + .5); out += side ? T(L - 7, m + 4, cap(k, Math.floor((L - 12) / 6.4)), 'end') : T(m, B + 16, cap(k, room), 'middle'); });
    if (c.t === 'line') d.series.forEach((s, j) => { const pts = s.v.map((v, i) => [U.round(L + band * (i + .5), 1), U.round(pos(v), 1)]); out += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${HUES[j]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` + (n <= 24 ? pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${HUES[j]}" stroke="#fff" stroke-width="2"/>`).join('') : ''); });
    else {
      const m = d.series.length, thick = Math.max(2, Math.min(24, (band * .78 - (m - 1) * 2) / m)), block = m * thick + (m - 1) * 2, z = pos(0);
      d.series.forEach((s, j) => s.v.forEach((v, i) => { const a = start + band * (i + .5) - block / 2 + j * (thick + 2), e = pos(v), len = Math.abs(e - z), r = Math.min(4, thick / 2, len), dir = side ? (v < 0 ? -1 : 1) : (v < 0 ? 1 : -1); if (len < .3) return;
        out += side ? `<path d="M${z} ${a}H${e - dir * r}Q${e} ${a} ${e} ${a + r}V${a + thick - r}Q${e} ${a + thick} ${e - dir * r} ${a + thick}H${z}Z" fill="${HUES[j]}"/>` : `<path d="M${a} ${z}V${e - dir * r}Q${a} ${e} ${a + r} ${e}H${a + thick - r}Q${a + thick} ${e} ${a + thick} ${e - dir * r}V${z}Z" fill="${HUES[j]}"/>`; }));
    }
    d.cats.forEach((k, i) => { const tip = `${k}\n` + d.series.map(s => `${s.name ? s.name + ': ' : ''}${num(s.v[i])}`).join('\n'); out += side ? `<rect x="${L}" y="${top + band * i}" width="${R - L}" height="${band}" class="hit" data-tip="${esc(tip)}"/>` : `<rect x="${L + band * i}" y="${top}" width="${band}" height="${B - top}" class="hit" data-tip="${esc(tip)}"/>`; });
    keys.forEach(([x, y, nm, i]) => { out += `<rect x="${x}" y="${h - lh + y + 3}" width="10" height="10" rx="2" fill="${HUES[i]}"/>` + T(x + 15, h - lh + y + 12, nm, 'start', INK); });
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(c.title || 'Chart')}">${out}</svg>`;
  };
})();
