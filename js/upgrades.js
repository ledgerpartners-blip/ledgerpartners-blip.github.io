/* Ledger & Partners — workplace upgrades: seven stations, five levels each, one step at a time.
   UPG holds names, prices and what each level does; UPGDRAW paints every level with the office's own brushes. */
(function () {
  'use strict';
  const T2 = (en, vi) => ({ en, vi });
  const st = (id, name, price, levels, fx) => ({ id, name, price: [0, 0].concat(price), levels: [null].concat(levels), fx });
  const stations = [
    st('desk', T2('Your desk', 'Bàn làm việc'), [90, 260, 560, 1100],
      [T2('Second-hand PC', 'Máy tính cũ'), T2('Flat-screen PC', 'Máy tính màn hình phẳng'), T2('Two monitors', 'Hai màn hình'), T2('Sit-stand desk', 'Bàn nâng hạ, màn hình siêu rộng'), T2('Command centre', 'Trạm điều khiển ba màn hình')],
      l => { const m = [0, 0, 10, 30, 45, 60][l]; return m ? T2(`Calculations and journals take ${m} minutes less.`, `Bài tính và bút toán nhanh hơn ${m} phút.`) : T2('No help yet. It takes a while to start.', 'Chưa giúp được gì. Bật máy còn lâu.'); }),
    st('chair', T2('Your chair', 'Ghế của bạn'), [60, 180, 380, 800],
      [T2('Wooden stool', 'Ghế đẩu gỗ'), T2('Office chair', 'Ghế văn phòng'), T2('Ergonomic chair', 'Ghế công thái học'), T2('Executive chair', 'Ghế giám đốc'), T2('Velvet throne', 'Ghế nhung viền vàng')],
      l => { const a = [0, 3, 2, 2, 1, 1][l], f = [0, 0, 0, 1, 1, 2][l]; return T2(`A mistake costs ${a} satisfaction${f ? `. The first ${f > 1 ? 'two' : 'one'} each day cost${f > 1 ? '' : 's'} nothing` : ''}.`, `Mỗi lỗi trừ ${a} điểm hài lòng${f ? `. ${f > 1 ? 'Hai lỗi' : 'Lỗi'} đầu tiên mỗi ngày không bị trừ` : ''}.`); }),
    st('coffee', T2('Coffee corner', 'Góc cà phê'), [70, 200, 420, 850],
      [T2('Kettle and instant coffee', 'Ấm đun và cà phê hòa tan'), T2('Filter machine', 'Máy pha cà phê'), T2('Capsule machine', 'Máy viên nén'), T2('Barista machine', 'Máy pha barista'), T2('Coffee bar', 'Quầy cà phê bánh ngọt')],
      l => { const n = [0, 5, 6, 7, 8, 10][l]; return T2(`The coffee-break challenge pays $${n} a point.`, `Thử thách giờ giải lao trả $${n} mỗi điểm.`); }),
    st('reception', T2('Reception', 'Lễ tân'), [80, 220, 460, 900],
      [T2('Folding table', 'Bàn gấp'), T2('Front desk', 'Quầy lễ tân'), T2('Desk with fresh flowers', 'Quầy có hoa tươi'), T2('Marble counter', 'Quầy đá hoa cương'), T2('Grand lobby', 'Sảnh sang trọng')],
      l => { const n = [0, 60, 62, 65, 68, 72][l]; return T2(`New clients start at ${n} satisfaction.`, `Khách hàng mới bắt đầu với ${n} điểm hài lòng.`); }),
    st('library', T2('Library', 'Thư viện'), [90, 240, 500, 950],
      [T2('Half-empty shelves', 'Kệ sách còn trống'), T2('Full bookshelves', 'Kệ sách đầy đủ'), T2('IFRS online access', 'Truy cập IFRS trực tuyến'), T2('Lit oak library', 'Thư viện gỗ sồi có đèn'), T2('Grand library', 'Đại thư viện')],
      l => { const x = [0, 0, 5, 10, 15, 25][l], v = [0, 0, 0, 1, 1, 2][l]; return x ? T2(`${x}% more XP from tasks${v ? `, and ${v} technical desk voucher${v > 1 ? 's' : ''} with each new client` : ''}.`, `Thêm ${x}% XP từ công việc${v ? `, tặng ${v} phiếu hỏi kỹ thuật với mỗi khách hàng mới` : ''}.`) : T2('No bonus yet.', 'Chưa có thưởng.'); }),
    st('meeting', T2('Meeting room', 'Phòng họp'), [110, 300, 620, 1200],
      [T2('Flip chart', 'Bảng giấy lật'), T2('TV screen', 'Màn hình TV'), T2('Smart screen', 'Màn hình thông minh'), T2('Video wall', 'Tường màn hình'), T2('Boardroom wall', 'Phòng hội đồng')],
      l => { const n = [0, 0, 5, 10, 15, 25][l]; return n ? T2(`Sign-off bonuses are ${n}% higher.`, `Thưởng ký hồ sơ cao hơn ${n}%.`) : T2('No bonus yet.', 'Chưa có thưởng.'); }),
    st('archive', T2('Archive', 'Kho hồ sơ'), [80, 230, 480, 900],
      [T2('Piles of boxes', 'Đống thùng giấy'), T2('Filing cabinets', 'Tủ hồ sơ'), T2('Colour-coded files', 'Hồ sơ dán nhãn màu'), T2('Rolling racks and scanner', 'Kệ trượt và máy quét'), T2('Digital archive', 'Kho lưu trữ số')],
      l => { const n = [0, 0, 10, 25, 40, 60][l]; return n ? T2(`Penalties taken from your pay are ${n}% smaller.`, `Tiền phạt trừ vào lương giảm ${n}%.`) : T2('Penalties are taken in full.', 'Bị trừ đủ tiền phạt.'); })
  ];
  window.UPG = {
    stations, MAX: 5, JOBS: 2, find: id => stations.find(s => s.id === id),
    /* office level needed before a station may reach this level */
    need: [0, 1, 1, 2, 3, 4],
    comfort: [0, 0, 2, 5, 9, 14],
    /* the working numbers behind the texts above */
    val: { mins: [0, 0, 10, 30, 45, 60], loss: [0, 3, 2, 2, 1, 1], free: [0, 0, 0, 1, 1, 2], coffee: [0, 5, 6, 7, 8, 10], sat: [0, 60, 62, 65, 68, 72], xp: [0, 0, 5, 10, 15, 25], hint: [0, 0, 0, 1, 1, 2], sign: [0, 0, 5, 10, 15, 25], cut: [0, 0, 10, 25, 40, 60] },
    /* games saved before stations existed keep everything they looked like and owned */
    fromOld(own) { const o = { desk: 2, chair: 2, coffee: 2, reception: 2, library: 2, meeting: 2, archive: 2 }; [['dual', 'desk', 3], ['chair', 'chair', 4], ['flowers', 'reception', 3], ['barista', 'coffee', 4], ['prolib', 'library', 3]].forEach(([id, s, l]) => { if (own.includes(id)) o[s] = l; }); return o; },
    old: ['dual', 'chair', 'flowers', 'barista', 'prolib'],
    /* where the station stands (tiles) and where its green arrow floats */
    spot: { desk: { r: [19, 14, 2, 2], a: [21.35, 14.5] }, chair: { r: [18.5, 15.7, 2, 1.5], a: [18.55, 16.7] }, coffee: { r: [6, 12.3, 2, 1.8], a: [5.6, 13.1] }, reception: { r: [30, 15.2, 3, 1.9], a: [29.6, 16.2] }, library: { r: [1, 0, 7, 2.2], a: [4, 1.1] }, meeting: { r: [19, 0, 4, 2], a: [23.5, .8] }, archive: { r: [9, 19.2, 7, 1.8], a: [12.5, 19.7] } },
    of(type, x, y) { return type === 'desk' && x === 19 && y === 15 ? 'desk' : type === 'coffee' ? 'coffee' : type === 'rdesk' ? 'reception' : type === 'shelf' && x < 8 ? 'library' : type === 'screen' ? 'meeting' : type === 'cabinet' || type === 'boxes' ? 'archive' : null; }
  };

  /* ---------- drawings: one painter per station; o = { type, x, y, base } where base() paints the ordinary piece ---------- */
  window.UPGDRAW = function (D) {
    const { R, E, L, grad, shade, TXT, LINE, T, TAU, softShadow, keyboard, mug, paper, OLD, sprite, chairSprite } = D;
    const GOLD = '#d9b36a', noise = i => ((i * 9301 + 49297) % 233) / 233;
    const flowers = (c, x, y, k = 1) => { R(c, x - 6 * k, y - 13 * k, 12 * k, 14 * k, grad(c, x - 6, 0, x + 6, 0, '#fdfefe', '#b9cbd8'), 4, LINE); [[-9, -21, '#ff8ac0'], [-4, -28, '#fff'], [3, -31, '#ff4f00'], [9, -26, '#ffd23e'], [13, -20, '#ff8ac0'], [0, -21, '#ffd23e'], [5, -22, '#fff']].forEach(([dx, dy, col]) => { L(c, [[x, y - 12 * k], [x + dx * .8 * k, y + (dy + 3) * k]], '#3e8a57', 1.2); for (let q = 0; q < 5; q++) E(c, x + dx * k + Math.cos(q * 1.257) * 2.4 * k, y + dy * k + Math.sin(q * 1.257) * 2.4 * k, 1.8 * k, 1.8 * k, col, 'rgba(0,0,0,.18)'); E(c, x + dx * k, y + dy * k, 1.3 * k, 1.3 * k, '#e0a400'); }); };
    const box = (c, x, y, w, h, i = 0) => { const a = ['#cfa066', '#c49458', '#d8ab74'][i % 3]; R(c, x, y, w, h, grad(c, 0, y, 0, y + h, a, shade('#b4834c', -.05 * (i % 3))), 1.5, LINE); R(c, x + w * .42, y, w * .16, h, '#e3c08c'); L(c, [[x, y + h * .3], [x + w, y + h * .3]], 'rgba(90,55,20,.28)', .8); R(c, x + 2.5, y + h * .5, w * .34, h * .28, '#fffdf7', .5, 'rgba(0,0,0,.25)'); };
    const P = {
      desk(c, w, h, lv, o) {
        if (lv === 2 || lv === 3) { o.base(); if (lv === 3) OLD.desk(c, w, h); return; }
        if (lv === 1) {
          softShadow(c, 1, 6, w - 2, h - 6, .22); [[5, h - 5], [w - 8, h - 5]].forEach(([x, y]) => { L(c, [[x, y - 4], [x + 3, y + 7]], '#8a9199', 2); L(c, [[x + 3, y - 4], [x, y + 7]], '#6c727c', 2); });
          R(c, 0, 2, w, h - 8, grad(c, 0, 2, 0, h - 6, '#e2dccb', '#c8c0ab'), 2, LINE); R(c, 0, h - 8, w, 3, '#8a8371', 1, LINE); L(c, [[6, 14], [15, 11]], 'rgba(90,80,60,.4)', .8); L(c, [[45, 20], [58, 18]], 'rgba(90,80,60,.4)', .8); R(c, 0, 9, 7, 3, 'rgba(200,190,150,.95)', .5, 'rgba(0,0,0,.15)');
          /* the beige box */
          R(c, 16, -25, 32, 27, grad(c, 16, 0, 48, 0, '#ece3cb', '#c9bd9c'), 4, LINE); R(c, 19, -22, 26, 19, '#a89c7c', 3, LINE); R(c, 20.5, -20.5, 23, 16, '#0e2a1a', 3); R(c, 38, -.8, 6, 1.2, '#8b7f60', .5); E(c, 22, -.2, .9, .9, '#45c27f'); R(c, 23, 2, 18, 3, '#b5a986', 1, LINE); R(c, 41, -24, 6, 5, '#ffe08a', .5, LINE);
          R(c, 53, -7, 11, 20, grad(c, 53, 0, 64, 0, '#ece3cb', '#c0b492'), 1.5, LINE); R(c, 55, -4, 7, 2, '#8b7f60', .4); R(c, 55, -.5, 7, 2, '#8b7f60', .4); E(c, 58.5, 8, 1.1, 1.1, '#ff8a4d');
          R(c, 19, h - 20, 24, 9, '#d8ccad', 1.5, LINE); for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) R(c, 20.6 + k * 2.4, h - 18.6 + r * 2.3, 1.8, 1.6, '#f3ecd8', .3); E(c, 48, h - 15, 2.6, 3.4, '#ece3cb', LINE); L(c, [[48, h - 18], [51, h - 24], [54, h - 26]], '#8b7f60', .9);
          paper(c, 7, 9, 11, 14, -.2); paper(c, 8, 7.6, 11, 14, .1); return;
        }
        const top = lv === 4;
        softShadow(c, 0, 4, w, h - 2, .3); [[7, h - 6], [w - 12, h - 6]].forEach(([x, y]) => { R(c, x, y - 4, 5, 11, top ? '#cfd5dc' : '#16181b', 1, LINE); R(c, x - 4, y + 5.5, 13, 3, top ? '#aab0b8' : '#23272e', 1.5, LINE); });
        if (top) {
          R(c, -2, 0, w + 4, h - 7, grad(c, 0, 0, 0, h - 7, '#f1d9b2', '#d6b27e'), 5, LINE); for (let j = 5; j < h - 10; j += 5) L(c, [[4 + j % 7, j], [w * .5, j + .8], [w - 5, j - .4]], 'rgba(130,90,45,.2)', .8); R(c, -2, h - 9, w + 4, 3, '#b8925e', 1.5, LINE); R(c, w - 12, h - 8.4, 8, 1.8, '#16181b', .8);
          E(c, w / 2, 7, 11, 2.8, '#aab0b8', LINE); R(c, w / 2 - 2, -2, 4, 9, '#aab0b8', 1); c.beginPath(); c.moveTo(3, -24); c.quadraticCurveTo(32, -20.5, 61, -24); c.lineTo(61, -2); c.quadraticCurveTo(32, 1.5, 3, -2); c.closePath(); c.fillStyle = '#23272e'; c.fill(); c.strokeStyle = LINE; c.stroke(); c.beginPath(); c.moveTo(5, -22); c.quadraticCurveTo(32, -18.6, 59, -22); c.lineTo(59, -4); c.quadraticCurveTo(32, -.6, 5, -4); c.closePath(); c.fillStyle = '#10332e'; c.fill();
          keyboard(c, w / 2 - 14, h - 22); E(c, w / 2 + 15, h - 16, 2.4, 3.2, '#f7f8f9', LINE); mug(c, 7, 13, '#2f7f73'); paper(c, 7, 4, 9, 7, -.1); E(c, 58, 8, 5, 2.4, '#fffdf7', LINE); [[-4, -5], [0, -8], [4, -5], [-2, -3], [2, -3]].forEach(([a, b]) => E(c, 58 + a, 6 + b, 3, 3.6, '#4fa36a', 'rgba(15,60,30,.4)'));
        } else {
          R(c, -4, -1, w + 8, h - 5, grad(c, 0, 0, 0, h - 6, '#5a3b2a', '#38231a'), 6, LINE); R(c, -4, h - 9, w + 8, 3.4, '#ff7a3d', 1.7); R(c, -4, h - 9, w + 8, 1.2, '#ffd0b0', .6); const g = c.createLinearGradient(0, h - 6, 0, h + 10); g.addColorStop(0, 'rgba(255,110,40,.45)'); g.addColorStop(1, 'rgba(255,110,40,0)'); c.fillStyle = g; c.fillRect(-4, h - 6, w + 8, 16);
          R(c, 30, -4, 4, 12, '#3b4049', 1); E(c, 32, 8, 13, 3, '#23272e', LINE); [[-3, -25, 18, -.06], [49, -25, 18, .06]].forEach(([x, y, q, r]) => { c.save(); c.translate(x + q / 2, y + 12); c.rotate(r); R(c, -q / 2, -12, q, 24, '#23272e', 2, LINE); R(c, -q / 2 + 1.6, -10.4, q - 3.2, 20, '#0f2230', 1); c.restore(); });
          R(c, 14, -34, 36, 34, '#23272e', 3, LINE); R(c, 16, -32, 32, 29, '#10332e', 1.5); R(c, 14, -36, 36, 2, GOLD, 1);
          R(c, 18, h - 23, 26, 9, '#16181b', 2, LINE); for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) R(c, 19.8 + k * 2.55, h - 21.6 + r * 2.4, 1.9, 1.7, ['#ff8a4d', '#ffd23e', '#45c27f', '#8fd3f4', '#c57be0'][(k + r) % 5], .4); R(c, 46, h - 22, 10, 9, '#2f7f73', 2, LINE); E(c, 51, h - 17.5, 2.3, 3.1, '#fff', LINE);
          mug(c, 4, 13, '#e0b84a'); R(c, 57, 9, 7, 3, '#7a5a1c', .6, LINE); L(c, [[60.5, 9], [60.5, 5]], '#e0b84a', 1.6); E(c, 60.5, 2, 3.4, 4, '#ffd23e', LINE); L(c, [[7, 2], [6, -6]], '#16181b', 1.8); c.beginPath(); c.arc(6, -8, 5, Math.PI, 0); c.strokeStyle = '#16181b'; c.lineWidth = 2; c.stroke(); E(c, 1, -7, 2, 3, '#ff4f00', LINE); E(c, 11, -7, 2, 3, '#ff4f00', LINE);
        }
      },
      coffee(c, w, h, lv, o) {
        if (lv === 2 || lv === 4) { o.base(); if (lv === 4) OLD.coffee(c, w, h); return; }
        softShadow(c, 0, 4, w, h, .25);
        if (lv === 1) {
          R(c, 1, 10, w - 2, h - 8, grad(c, 0, 10, 0, h, '#a89c86', '#83775f'), 1, LINE); [3, w / 2 + 1].forEach((x, i) => { R(c, x, 15, w / 2 - 4, h - 16, '#988b72', 1, LINE); E(c, i ? x + 3 : x + w / 2 - 8, 22, 1.2, 1.2, '#5a5040'); }); L(c, [[36, 28], [44, 18]], 'rgba(60,50,30,.35)', .8); R(c, 0, 3, w, 9, '#cfc7b2', 1, LINE);
          R(c, 10, -10, 17, 15, grad(c, 10, 0, 27, 0, '#e8ebee', '#9aa3ad'), 5, LINE); L(c, [[27, -5], [32, -9]], '#aab0b8', 3); c.beginPath(); c.arc(18, -11, 6, Math.PI, 0); c.strokeStyle = '#23272e'; c.lineWidth = 2; c.stroke(); E(c, 18.5, -10, 4, 1.4, '#7c8590', LINE); R(c, 9, 4, 19, 2, '#3b4049', 1);
          R(c, 38, -6, 9, 12, '#7a4a28', 2, LINE); R(c, 38, -9, 9, 4, '#c8372b', 1, LINE); R(c, 39, -3, 7, 5, '#ffe08a', .5); [[52, 5], [57, 5]].forEach(([x, y], i) => { c.beginPath(); c.moveTo(x - 3, y - 8); c.lineTo(x + 3, y - 8); c.lineTo(x + 2, y); c.lineTo(x - 2, y); c.closePath(); c.fillStyle = i ? '#f1ece1' : '#fffdf7'; c.fill(); c.strokeStyle = LINE; c.lineWidth = .9; c.stroke(); }); return;
        }
        const bar = lv === 5;
        R(c, 0, 10, w, h - 8, bar ? grad(c, 0, 10, 0, h, '#2f5a50', '#1f3f38') : grad(c, 0, 10, 0, h, '#f1ece1', '#cfc7b5'), 2, LINE); [2, w / 2 + 1].forEach((x, i) => { R(c, x, 15, w / 2 - 3, h - 16, bar ? '#2a5047' : '#e3dccb', 1.5, bar ? GOLD : LINE); R(c, i ? x + 3 : x + w / 2 - 8, 20, 2, 6, bar ? GOLD : '#8a9199', 1); });
        R(c, -1, 2, w + 2, 11, bar ? grad(c, 0, 2, 0, 13, '#fbfaf6', '#d8d2c6') : grad(c, 0, 2, 0, 13, '#c99a6e', '#a47850'), 2, LINE); if (bar) { L(c, [[8, 5], [20, 9], [34, 6]], 'rgba(120,120,130,.4)', .8); R(c, -1, 12, w + 2, 1.8, GOLD); }
        if (!bar) {
          R(c, 5, -24, 25, 29, grad(c, 5, 0, 30, 0, '#e2513f', '#a8322a'), 6, LINE); R(c, 9, -21, 17, 7, '#23272e', 3); E(c, 18, -17.5, 1.7, 1.7, '#ffb27a'); R(c, 11, -11, 14, 14, '#2a2d32', 2, LINE); R(c, 14, -11, 8, 4, '#aab0b8', 1); R(c, 14, -3, 7, 6, '#fffdf7', 1.5, LINE); R(c, 28, -18, 7, 22, 'rgba(210,235,250,.75)', 2, LINE); R(c, 29, -8, 5, 11, '#7fc0e6', 1);
          R(c, 47, -26, 2, 30, '#8a9199'); E(c, 48, 4, 7, 2.4, '#6c727c', LINE); [-22, -15, -8, -1].forEach((y, r) => [-5, 0, 5].forEach((dx, k) => { E(c, 48 + dx, y, 2.4, 2.7, ['#e0a400', '#2f7f73', '#8a5fc0', '#c8372b', '#3c6e8f'][(r + k * 2) % 5], LINE); })); [[58, 3]].forEach(([x, y]) => R(c, x - 3, y - 5, 6.4, 7, '#ff4f00', 1.5, LINE)); return;
        }
        OLD.coffee(c, w, h);
        R(c, 38, -14, 26, 19, 'rgba(225,243,250,.75)', 2, LINE); R(c, 38, -5.4, 26, 1.4, '#cfd5dc'); [[43, -8], [51, -8], [59, -8]].forEach(([x, y], i) => { c.beginPath(); c.arc(x, y + 1.4, 3.4, Math.PI, 0); c.fillStyle = ['#d98b2b', '#e6a24a', '#c97a2a'][i]; c.fill(); c.strokeStyle = LINE; c.stroke(); L(c, [[x - 1, y - 1.6], [x - 1.8, y + 1]], 'rgba(110,60,10,.5)', .7); }); [[43, '#f2a3b0'], [51, '#6b3f22'], [59, '#fff3d0']].forEach(([x, col]) => { R(c, x - 3, -2, 6, 5, col, 1, LINE); E(c, x, -2.6, 1.1, 1.1, '#c8372b'); }); R(c, 37, -16, 28, 2.6, GOLD, 1, LINE);
        R(c, 40, -37, 23, 17, '#1c2a26', 1, GOLD); TXT(c, 'MENU', 51.5, -31.4, 4.8, '#ffe08a', 800); [-28.6, -25.8, -23].forEach((y, i) => { R(c, 43, y, 9 + i % 2 * 2, .9, '#d7e3dd'); R(c, 57, y, 3, .9, '#ffb27a'); });
      },
      reception(c, w, h, lv, o) {
        if (lv === 2 || lv === 3) { o.base(); if (lv === 3) OLD.rdesk(c, w, h); return; }
        if (lv === 1) {
          softShadow(c, 0, 4, w, h, .22); [[6, 8], [w - 9, 8]].forEach(([x, y]) => { L(c, [[x, y], [x + 4, h + 4]], '#8a9199', 2.2); L(c, [[x + 4, y], [x, h + 4]], '#6c727c', 2.2); });
          R(c, 1, -8, w - 2, 13, grad(c, 0, -8, 0, 5, '#efe9dc', '#cfc7b4'), 2, LINE); R(c, 1, 4, w - 2, 3, '#8a8371', 1, LINE); c.save(); c.translate(48, 15); c.rotate(-.03); R(c, -17, -9, 34, 19, '#fffdf6', .6, LINE); TXT(c, 'L & P', 0, 1.4, 9, '#23272e', 800); TXT(c, 'reception', 0, 7.6, 4.8, '#6c727c', 600); R(c, -5, -11, 10, 4, 'rgba(230,215,160,.9)', .4); c.restore();
          R(c, 8, -17, 17, 9, '#ece3cb', 2, LINE); L(c, [[7, -17], [26, -17]], '#c9bd9c', 4); for (let k = 0; k < 6; k++) R(c, 13 + (k % 3) * 2.8, -14 + Math.floor(k / 3) * 2.6, 1.8, 1.6, '#8b7f60', .3);
          E(c, 40, -4, 5, 2.2, '#8a9199', LINE); c.beginPath(); c.arc(40, -5, 3.8, Math.PI, 0); c.fillStyle = '#cfd5dc'; c.fill(); c.strokeStyle = LINE; c.stroke(); paper(c, 60, -3, 13, 9, .1); L(c, [[66, -5], [72, -2]], '#3c6e8f', 1.3); c.beginPath(); c.moveTo(80, -14); c.lineTo(88, -14); c.lineTo(87, -4); c.lineTo(81, -4); c.closePath(); c.fillStyle = '#c99a6e'; c.fill(); c.strokeStyle = LINE; c.stroke(); L(c, [[84, -14], [83, -22]], '#6a8a4a', 1.4); E(c, 82, -23, 3, 2, '#8fa86a', LINE, .5); return;
        }
        const top = lv === 5, a = top ? '#2a2c33' : '#fbfaf6', b = top ? '#15161a' : '#d6d1c7';
        softShadow(c, 0, 4, w, h + 4, .32); R(c, -2, -4, w + 4, h + 9, grad(c, 0, -4, 0, h + 5, a, b), 9, LINE);
        c.save(); c.beginPath(); c.rect(0, -2, w, h + 5); c.clip(); [[[-4, 26], [18, 12], [30, 20], [52, 2]], [[40, 40], [58, 22], [72, 27], [100, 8]], [[70, 40], [84, 30], [98, 32]]].forEach(l => L(c, l, top ? 'rgba(217,179,106,.4)' : 'rgba(120,125,140,.32)', 1.1)); c.restore();
        R(c, -5, -11, w + 10, 13, top ? grad(c, 0, -11, 0, 2, '#3a3d46', '#1d1f25') : grad(c, 0, -11, 0, 2, '#ffffff', '#ddd8ce'), 5, LINE); R(c, -5, 1, w + 10, 2.2, GOLD, 1); R(c, -2, h + 2, w + 4, 3, GOLD, 1.5);
        if (top) { const g = c.createRadialGradient(48, 17, 4, 48, 17, 46); g.addColorStop(0, 'rgba(255,120,50,.5)'); g.addColorStop(1, 'rgba(255,120,50,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h + 4); TXT(c, 'LEDGER & PARTNERS', 48, 17, 7.6, '#ffe3c9', 800); R(c, 14, 21, 68, 1.6, '#ff7a3d', .8); TXT(c, 'AUDIT · ASSURANCE', 48, 29.4, 5, '#e6c98f', 600); }
        else { R(c, 9, 8, 20, 20, '#ff4f00', 4, GOLD); TXT(c, 'L&P', 19, 21, 8.4, '#fff', 800); TXT(c, 'LEDGER &', 61, 17, 9, '#8a6a2c', 800); TXT(c, 'PARTNERS', 61, 27, 9, '#8a6a2c', 800); }
        R(c, 7, -23, 19, 13, top ? '#0f1420' : '#e6e9ec', 2, LINE); E(c, 16.5, -17, 1.8, 1.8, top ? '#ff7a3d' : '#aab0b8'); R(c, 13, -10.5, 7, 2.5, '#aab0b8'); E(c, 37, -6, 5.4, 2.4, '#8a6a2c'); c.beginPath(); c.arc(37, -7, 4.2, Math.PI, 0); c.fillStyle = '#ffd23e'; c.fill(); c.strokeStyle = LINE; c.stroke();
        flowers(c, 60, -7, top ? .95 : .85); [w - 9].concat(top ? [-1] : []).forEach(x => { L(c, [[x, -8], [x, -20]], GOLD, 1.8); E(c, x, -8, 4, 1.6, GOLD, LINE); c.beginPath(); c.moveTo(x - 6, -19); c.lineTo(x - 3.4, -28); c.lineTo(x + 3.4, -28); c.lineTo(x + 6, -19); c.closePath(); c.fillStyle = '#ffe9b8'; c.fill(); c.strokeStyle = LINE; c.stroke(); const g = c.createRadialGradient(x, -19, 1, x, -17, 16); g.addColorStop(0, 'rgba(255,220,140,.55)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.fillRect(x - 16, -34, 32, 34); });
      },
      library(c, w, h, lv, o) {
        const tall = h > T * 1.5, y0 = tall ? -12 : -22, H2 = tall ? h + 12 : h + 22, main = w > T * 2.5;
        if (lv === 1) {
          softShadow(c, 0, y0 + 4, w, H2 - 2, .25); R(c, 0, y0, w, H2, grad(c, 0, y0, w, y0, '#b08a63', '#94704c'), 1, LINE); const rows = tall ? Math.floor((H2 - 6) / 22) : 2;
          for (let r = 0; r < rows; r++) { const ry = y0 + 4 + r * ((H2 - 6) / rows), rh = (H2 - 6) / rows - 3; R(c, 3, ry, w - 6, rh, '#6b4f35', 1); const n = 2 + (r * 2 + Math.round(w / 40)) % 3, x0 = r % 2 ? w - 9 - n * 4 : 5; for (let i = 0; i < n; i++) { const bh = rh * (.6 + noise(i * 7 + r * 31 + w) * .3); R(c, x0 + i * 4, ry + rh - bh, 3.6, bh, ['#a8574a', '#5b7f93', '#7f9a86', '#c2a05a'][(i + r) % 4], .5, 'rgba(0,0,0,.35)'); } if (w > 40 && !(r % 2)) { const bx = w * .62; R(c, bx, ry + rh - 4, 14, 3.4, '#a8574a', .5, 'rgba(0,0,0,.35)'); R(c, bx + 1, ry + rh - 7, 12, 3, '#5b7f93', .5, 'rgba(0,0,0,.35)'); } R(c, 2, ry + rh, w - 4, 3, '#a07c55', 0, LINE); }
          R(c, -1, y0 - 3, w + 2, 4, '#b08a63', 1, LINE); if (main) box(c, w - 26, y0 - 15, 18, 12, 1); return;
        }
        o.base(); if (lv === 3) { if (main) OLD.shelf(c, w, h); return; } if (lv < 4) return;
        /* lamps under the top board, brass trim, then glass */
        const g = c.createLinearGradient(0, y0, 0, y0 + H2 * .7); g.addColorStop(0, `rgba(255,214,130,${lv === 5 ? .6 : .42})`); g.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = g; c.fillRect(2, y0 + 2, w - 4, H2 * .7);
        R(c, -2, y0 - 5, w + 4, 6, lv === 5 ? '#4a2c1c' : '#a9743f', 2, LINE); R(c, -2, y0 - .6, w + 4, 1.4, GOLD); R(c, -1, y0, 2.4, H2, GOLD, 1); R(c, w - 1.4, y0, 2.4, H2, GOLD, 1); for (let x = T; x < w - 8; x += T) R(c, x - 1, y0 + 3, 2, H2 - 5, '#8a6247', .5, LINE);
        for (let x = 10; x < w; x += 20) E(c, x, y0 + 2.4, 2.4, 1.2, '#fff6d8');
        if (lv === 4) { if (main) OLD.shelf(c, w, h); return; }
        for (let x = 4; x < w - 12; x += T) { c.beginPath(); c.moveTo(x + 4, y0 + 4); c.lineTo(x + 12, y0 + 4); c.lineTo(x + 4, y0 + H2 * .5); c.closePath(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill(); }
        if (main) { OLD.shelf(c, w, h); c.beginPath(); c.moveTo(w / 2 - 20, y0 - 5); c.quadraticCurveTo(w / 2, y0 - 22, w / 2 + 20, y0 - 5); c.closePath(); c.fillStyle = '#4a2c1c'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.4; c.stroke(); E(c, w / 2, y0 - 9.6, 4, 4, '#ffd23e', LINE); TXT(c, '§', w / 2, y0 - 7, 6.6, '#5a3410', 800); E(c, 9, y0 - 11, 6, 6, '#4f86a9', LINE); E(c, 8, y0 - 12, 2.6, 3.2, '#6fae74'); R(c, 5, y0 - 6, 8, 2, GOLD); }
        else if (!tall) { R(c, w / 2 - 9, y0 - 8, 18, 3, GOLD, 1, LINE); R(c, w / 2 - 6, y0 - 15, 4, 8, '#8c2f2f', .5, LINE); R(c, w / 2 - 2, y0 - 17, 4, 10, '#2f7f73', .5, LINE); R(c, w / 2 + 2, y0 - 14, 4, 7, '#d98b2b', .5, LINE); }
      },
      meeting(c, w, h, lv, o) {
        if (lv === 2) return o.base();
        if (lv === 1) {
          E(c, w / 2, 27, 24, 4, 'rgba(0,0,0,.2)'); [[-20, 27], [20, 27], [0, 24]].forEach(([dx, y]) => L(c, [[w / 2 + dx * .35, -6], [w / 2 + dx, y]], '#6c727c', 2.4)); R(c, w / 2 - 25, -31, 50, 44, '#e9e4d8', 1.5, LINE); R(c, w / 2 - 23, -28, 46, 40, '#fffdf7', 1, 'rgba(0,0,0,.2)'); R(c, w / 2 - 25, -32, 50, 4, '#8a9199', 1.5, LINE);
          TXT(c, 'Audit plan', w / 2, -19, 7, '#23272e', 700); L(c, [[w / 2 - 17, -16], [w / 2 + 16, -15.4]], '#c8553d', 1.2); [-10, -4, 2].forEach((y, i) => { E(c, w / 2 - 15, y, 1.3, 1.3, '#3c6e8f'); L(c, [[w / 2 - 11, y], [w / 2 + [14, 6, 11][i], y + .8]], '#3c6e8f', 1.3); }); L(c, [[w / 2 + 2, 9], [w / 2 + 8, 4], [w / 2 + 13, 6], [w / 2 + 19, -1]], '#2f7f73', 1.5); R(c, w / 2 - 14, 12, 28, 3, '#6c727c', 1); [-8, 0, 8].forEach((d, i) => R(c, w / 2 + d - 3, 10.6, 7, 2.2, ['#c8553d', '#3c6e8f', '#2f7f73'][i], 1)); return;
        }
        const x = lv === 5 ? 1 : 3, ww = w - x * 2;
        if (lv === 3) { [[-5, 0], [w - 3, 0]].forEach(([q]) => { R(c, q, -25, 8, 44, '#23272e', 2, LINE); E(c, q + 4, -15, 2.6, 2.6, '#6c727c'); E(c, q + 4, 4, 3, 3, '#6c727c'); }); }
        if (lv === 5) { R(c, x - 5, -37, ww + 10, 65, '#4a2c1c', 3, LINE); R(c, x - 3, -35, ww + 6, 61, null, 2, GOLD); const g = c.createLinearGradient(0, 24, 0, 40); g.addColorStop(0, 'rgba(255,140,60,.5)'); g.addColorStop(1, 'rgba(255,140,60,0)'); c.fillStyle = g; c.fillRect(x, 26, ww, 14); }
        R(c, x, -33, ww, 58, '#0d0f12', lv === 3 ? 5 : 1.5, LINE); R(c, 6, -30, w - 12, 52, '#14211f', 1.5);
        R(c, w / 2 - 6, -36.4, 12, 4, '#16181b', 2, LINE); E(c, w / 2, -34.4, 1.3, 1.3, '#5fd0ff'); if (lv === 3) { R(c, w / 2 - 20, 24.4, 40, 3, '#8a9199', 1.5, LINE); E(c, w - 11, 19.6, 1.2, 1.2, '#45c27f'); }
      },
      archive(c, w, h, lv, o) {
        const tall = h > T;
        if (o.type === 'boxes') {
          if (lv === 1) { softShadow(c, 1, 8, 30, 22, .28); box(c, 1, 10, 28, 21, 0); box(c, 4, -8, 23, 18, 1); box(c, 8, -20, 16, 12, 2); return; }
          if (lv < 4) return o.base();
          softShadow(c, 1, 8, 30, 22, .28); R(c, 4, 12, 24, 19, lv === 5 ? grad(c, 4, 0, 28, 0, '#2b2e35', '#16181b') : grad(c, 4, 0, 28, 0, '#f7f9fb', '#cfd5dc'), 3, LINE);
          if (lv === 4) { R(c, 1, -2, 30, 15, grad(c, 0, -2, 0, 13, '#f7f9fb', '#b9c0c9'), 3, LINE); R(c, 5, 1, 22, 4, '#23272e', 1); R(c, 8, -9, 16, 11, '#fffdf7', .6, LINE); [-6, -3.6].forEach(y => R(c, 10, y, 11, .9, '#8a9199')); R(c, 20, 7.5, 7, 3, '#2f7f73', 1); R(c, 8, 17, 16, 4, '#e3e7eb', 1, LINE); R(c, 8, 23, 16, 4, '#e3e7eb', 1, LINE); }
          else { c.beginPath(); c.moveTo(3, 12); c.lineTo(29, 12); c.lineTo(26, 2); c.lineTo(6, 2); c.closePath(); c.fillStyle = '#3b4049'; c.fill(); c.strokeStyle = LINE; c.stroke(); R(c, 9, 4.6, 14, 5, '#0f2a3a', 1); R(c, 7, 17, 18, 1.4, '#45d6ff', .7); }
          return;
        }
        if (lv === 2) return o.base();
        softShadow(c, 0, 0, w, h, .22);
        if (lv === 1) {
          if (!tall) for (let i = 0; i < w / T; i++) { const x = i * T; R(c, x + 1, h - 5, T - 2, 4, '#8a6a45', .5, LINE); box(c, x + 1.5, 5, 28, h - 10, i); const k = (i * 5) % 4; if (k !== 1) box(c, x + 4 + k, -11, 22, 16, i + 1); if (k === 2) box(c, x + 8, -22, 15, 11, i + 2); if (k === 1) { paper(c, x + 12, 2, 13, 10, .2); paper(c, x + 18, 0, 13, 10, -.15); } }
          else for (let j = 0; j < h / T; j++) { const y = j * T; box(c, 1 + (j % 2) * 2, y - 2, w - 5, T - 6, j); if (j % 2 === 0) box(c, 5, y - 13, w - 13, 12, j + 1); }
          return;
        }
        if (lv === 3) {
          o.base(); const cs = ['#ff4f00', '#2f7f73', '#3c6e8f', '#e0a400', '#8a5fc0', '#c8372b', '#4f9f5a'];
          if (!tall) for (let i = 0; i < w / T; i++) { R(c, i * T + 2.5, 10, T - 5, 4, cs[i % 7], 1, LINE); R(c, i * T + 9, 13.6, 14, 6, '#fffdf7', .6, LINE); TXT(c, 'ABCDEFG'[i], i * T + 16, 18.8, 5.6, cs[i % 7], 800); }
          else for (let j = 0; j < h / T; j++) { R(c, 2, j * T - 6.6, w - 4, 3.4, cs[(j + 2) % 7], 1, LINE); R(c, w / 2 - 6, j * T - 2, 12, 4.4, cs[(j + 2) % 7], .5, LINE); }
          return;
        }
        const dig = lv === 5;
        if (!tall) for (let i = 0; i < w / T; i++) {
          const x = i * T;
          if (!dig) { R(c, x + .5, -24, T - 1, h + 23, grad(c, x, 0, x + T, 0, '#fdfefe', '#cfd8dc'), 2, LINE); R(c, x + 3, -20, T - 6, 21, '#5b6b73', 1); [0, 1].forEach(r => { for (let k = 0; k < 5; k++) R(c, x + 4.4 + k * 4.7, -19 + r * 10.4, 4, 9, ['#ff4f00', '#2f7f73', '#3c6e8f', '#e0a400', '#8a5fc0'][(k + i + r) % 5], .5, LINE); }); E(c, x + 16, 15, 7.6, 7.6, null, '#2f7f73'); c.lineWidth = 2; c.strokeStyle = '#2f7f73'; c.beginPath(); c.arc(x + 16, 15, 7, 0, TAU); c.stroke(); [0, 1, 2].forEach(q => L(c, [[x + 16, 15], [x + 16 + Math.cos(q * 2.09) * 7, 15 + Math.sin(q * 2.09) * 7]], '#2f7f73', 1.8)); E(c, x + 16, 15, 2, 2, '#fff', LINE); }
          else { R(c, x + .5, -28, T - 1, h + 27, grad(c, x, 0, x + T, 0, '#2b2f38', '#14161a'), 2, LINE); for (let r = 0; r < 8; r++) { R(c, x + 3.5, -24 + r * 6.6, T - 7, 5, '#3b414c', .8, 'rgba(0,0,0,.5)'); for (let k = 0; k < 4; k++) R(c, x + 12 + k * 3.6, -22.6 + r * 6.6, 2.2, 2.2, '#22262d'); } R(c, x + .5, -29.4, T - 1, 2.2, '#45d6ff', 1); }
        } else for (let j = 0; j < h / T; j++) {
          const y = j * T;
          if (!dig) { R(c, 1, y - 10, w - 2, T - 1, grad(c, 0, 0, w, 0, '#fdfefe', '#cfd8dc'), 2, LINE); R(c, 5, y - 7, w - 10, 12, '#5b6b73', 1); for (let k = 0; k < 4; k++) R(c, 6 + k * 5, y - 6, 4.2, 10, ['#2f7f73', '#ff4f00', '#e0a400', '#3c6e8f'][(k + j) % 4], .5, LINE); R(c, 8, y + 9, w - 16, 5, '#2f7f73', 1.5, LINE); }
          else { R(c, 1, y - 10, w - 2, T, grad(c, 0, 0, w, 0, '#2b2f38', '#14161a'), 1.5, LINE); for (let r = 0; r < 4; r++) R(c, 4, y - 7 + r * 7, w - 8, 5, '#3b414c', .8, 'rgba(0,0,0,.5)'); }
        }
        R(c, 0, tall ? -14 : dig ? -31 : -27, w, 4, dig ? '#16181b' : '#2f7f73', 1.5, LINE);
      }
    };
    /* moving parts; f is the piece on the map. Returns true when it replaces the ordinary ones. */
    const LIVE = {
      desk(c, f, lv, t) {
        if (lv === 1) { const x = f.x + 22.5, y = f.y - 18; for (let i = 0; i < 4; i++) R(c, x, y + i * 3, 5 + ((Math.floor(t) + i * 7) % 12), 1.3, 'rgba(110,240,150,.8)'); if (Math.floor(t * 2) % 2) R(c, x, y + 12, 3, 1.3, '#aaffc4'); R(c, f.x + 20.5, f.y - 20.5 + (t * 9) % 16, 23, 1, 'rgba(180,255,200,.14)'); return true; }
        if (lv < 4) return false;
        const x = f.x + (lv === 4 ? 8 : 18), y = f.y - (lv === 4 ? 17 : 29), n = lv === 4 ? 9 : 5; for (let i = 0; i < n; i++) { const v = 3 + 8 * Math.abs(Math.sin(t * .8 + i * .9)); R(c, x + i * 3.6, y + (lv === 4 ? 12 : 13) - v, 2.6, v, i === Math.floor(t) % n ? '#ff8a4d' : '#7fd1c4', .4); }
        const k = Math.floor(t * 2.4), bx = lv === 4 ? x + 36 : x, by = lv === 4 ? y + 1 : y + 17; for (let i = 0; i < 3; i++) R(c, bx, by + i * 3.4, (lv === 4 ? 6 : 12) + ((k + i * 5) % 8), 1.4, i === k % 3 ? '#ffd23e' : 'rgba(127,209,196,.7)');
        if (lv === 5) { const pts = []; for (let i = 0; i <= 6; i++) pts.push([f.x + i * 2.2 - 1, f.y - 12 - i * .7 - Math.sin(i * 1.3 + Math.floor(t * 2)) * 2.4]); L(c, pts, '#45c27f', 1.2); const a = t * .7 % TAU; E(c, f.x + 58, f.y - 13, 5, 5, '#2f7f73'); c.beginPath(); c.moveTo(f.x + 58, f.y - 13); c.arc(f.x + 58, f.y - 13, 5, a, a + 2); c.fillStyle = '#ffd23e'; c.fill(); R(c, x + 21, y + 2, 8, 24, 'rgba(127,209,196,.18)', 1); for (let i = 0; i < 5; i++) R(c, x + 22.5, y + 4 + i * 4.4, 5, 1.6, i === k % 5 ? '#ff8a4d' : 'rgba(127,209,196,.6)'); }
        return true;
      },
      coffee(c, f, lv, t) {
        if (lv === 1) { for (let i = 0; i < 3; i++) { const k = (t * .5 + i / 3) % 1; E(c, f.x + 33 + k * 5 + Math.sin(k * 7 + i) * 2, f.y - 10 - k * 20, 1.4 + k * 3, 1.4 + k * 3, `rgba(255,255,255,${.5 * (1 - k)})`); } return true; }
        if (lv === 5) [46, 58].forEach((x, i) => { const s = Math.sin(t * 1.1 + i) * .8; L(c, [[f.x + x, f.y - 52], [f.x + x + s, f.y - 43]], '#23272e', 1); E(c, f.x + x + s, f.y - 41, 4, 3, '#ffd9a0', LINE); });
        return false;
      },
      meeting(c, f, lv, t) {
        if (lv === 1) return true; if (lv < 4) return false;
        const pts = [], x0 = f.x + 10; R(c, f.x + 6, f.y - 30, f.w - 12, 52, lv === 5 ? '#101a2c' : '#14211f', 1.5); for (let i = 0; i <= 30; i++) pts.push([x0 + i * 3.6, f.y + 2 - i * .5 - Math.sin(i * .7 + t) * 4]); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.lineTo(x0 + 108, f.y + 20); c.lineTo(x0, f.y + 20); c.closePath(); c.fillStyle = lv === 5 ? 'rgba(255,138,77,.28)' : 'rgba(127,209,196,.25)'; c.fill(); L(c, pts, lv === 5 ? '#ff8a4d' : '#ffd23e', 1.8);
        for (let i = 0; i < 6; i++) { const v = 5 + 16 * Math.abs(Math.sin(t * .7 + i * .8)); R(c, x0 + 3 + i * 7, f.y + 19 - v, 4.6, v, i === Math.floor(t) % 6 ? '#ff4f00' : lv === 5 ? '#ffd9a0' : '#7fd1c4', .8); }
        TXT(c, lv === 5 ? 'LEDGER & PARTNERS · BOARD' : 'AUDIT COMMITTEE · FY', x0 + 1, f.y - 20, 6.4, '#fff', 700, 'left'); const a = t * .5 % TAU, px = f.x + f.w - 24, py = f.y + 7; E(c, px, py, 9.5, 9.5, '#2f7f73'); c.beginPath(); c.moveTo(px, py); c.arc(px, py, 9.5, a, a + 2.1); c.fillStyle = '#ffd23e'; c.fill(); E(c, px, py, 4, 4, '#14211f');
        if (lv === 4) { [1, 2, 3].forEach(i => R(c, f.x + i * f.w / 4 - .8, f.y - 30, 1.6, 52, '#0d0f12')); R(c, f.x + 6, f.y - 5, f.w - 12, 1.6, '#0d0f12'); } return true;
      },
      reception(c, f, lv, t) { if (lv === 5) { const k = (t * .5) % 1.4; if (k < 1) R(c, f.x + 14 + k * 58, f.y + 21, 10, 1.6, '#fff', .8); } return false; },
      archive(c, f, lv, t) {
        if (lv < 5 && f.type !== 'boxes') return false;
        if (f.type === 'boxes') { if (lv === 4) { const k = (t * .6) % 1; R(c, f.x + 6, f.y + 2, 20 * k, 1.6, '#7fffd8', .8); } if (lv === 5) { const b = Math.sin(t * 2) * 1.6; E(c, f.x + 16, f.y - 8 + b, 11, 10, 'rgba(69,214,255,.16)', 'rgba(69,214,255,.7)'); TXT(c, '✓', f.x + 16, f.y - 4 + b, 11, '#bff1ff', 800); } return false; }
        const tall = f.h > T, n = tall ? f.h / T * 4 : f.w / T * 8; for (let i = 0; i < n; i++) { const on = Math.sin(t * (2 + (i % 5) * .7) + i * 1.9) > -.2, col = ['#45c27f', '#45d6ff', '#ffb27a'][i % 3]; if (!on) continue; if (tall) R(c, f.x + 6 + (i % 2) * 14, f.y - 5.4 + i * 8, 2.2, 1.8, col, .5); else { const x = f.x + Math.floor(i / 8) * T; R(c, x + 5.4, f.y - 22.6 + (i % 8) * 6.6, 2.4, 2, col, .5); if (i % 3 === 0) R(c, x + 12 + ((i + Math.floor(t * 3)) % 4) * 3.6, f.y - 22.6 + (i % 8) * 6.6, 2.2, 2.2, '#8fd3f4'); } } return false;
      }
    };
    const chairs = {};
    function chair(lv) {
      if (chairs[lv]) return chairs[lv];
      const base = chairSprite('up', '#3b4049').under;
      if (lv === 1) return (chairs[1] = { under: sprite(32, 32, 14, c => { E(c, 16, 29, 10, 3.6, 'rgba(0,0,0,.22)'); [[8, 29], [24, 29], [12, 26], [20, 26]].forEach(([x, y]) => L(c, [[16 + (x - 16) * .6, 17], [x, y]], '#7a5337', 2.4)); L(c, [[10, 24], [22, 24]], '#7a5337', 1.6); E(c, 16, 17, 10, 6, '#8a603d', LINE); E(c, 16, 15.6, 10, 6, '#c99a6e', LINE); E(c, 16, 15.6, 6, 3.4, null, 'rgba(110,70,35,.35)'); }), over: null });
      if (lv === 2) return (chairs[2] = { under: chairSprite('up', '#ff4f00').under, over: sprite(32, 32, 14, c => { R(c, 14.5, 15, 3, 7, '#4a4f59', 1); R(c, 7, 1, 18, 17, grad(c, 0, 1, 0, 18, '#ff7a3d', '#d94400'), 6, LINE); R(c, 10, 4, 12, 1.8, 'rgba(255,255,255,.3)', 1); L(c, [[11, 13], [21, 13]], 'rgba(120,30,0,.35)', 1); }) });
      if (lv === 3) return (chairs[3] = { under: base, over: sprite(32, 32, 16, c => { R(c, 14.5, 15, 3, 8, '#8a9199', 1); R(c, 6, 1, 20, 19, 'rgba(47,127,115,.88)', 6, LINE); for (let y = 4; y < 18; y += 2.6) L(c, [[8, y], [24, y]], 'rgba(255,255,255,.25)', .7); for (let x = 9; x < 25; x += 3) L(c, [[x, 3], [x, 18]], 'rgba(0,0,0,.18)', .7); R(c, 6, 1, 20, 19, null, 6, '#16302c'); R(c, 15, -3, 2, 5, '#8a9199'); R(c, 9, -9, 14, 7, grad(c, 0, -9, 0, -2, '#3b4049', '#23272e'), 3.5, LINE); R(c, 3, 11, 4, 7, '#3b4049', 2, LINE); R(c, 25, 11, 4, 7, '#3b4049', 2, LINE); }) });
      if (lv === 4) return (chairs[4] = D.throne());
      return (chairs[5] = { under: base, over: sprite(32, 32, 22, c => { R(c, 13.5, 17, 5, 6, GOLD, 1); c.beginPath(); c.moveTo(3, 21); c.lineTo(3, -4); c.quadraticCurveTo(9, -5, 11, -11); c.quadraticCurveTo(16, -16, 21, -11); c.quadraticCurveTo(23, -5, 29, -4); c.lineTo(29, 21); c.closePath(); c.fillStyle = GOLD; c.fill(); c.strokeStyle = LINE; c.lineWidth = .9; c.stroke(); R(c, 6, -2, 20, 21, grad(c, 0, -2, 0, 19, '#b5303f', '#741a28'), 5, 'rgba(80,20,20,.5)'); [[11, 3], [16, 3], [21, 3], [13.5, 8], [18.5, 8], [11, 13], [16, 13], [21, 13]].forEach(([x, y]) => E(c, x, y, 1.1, 1.1, '#ffd98a')); E(c, 16, -9, 2.6, 2.6, '#5fd0ff', LINE); [3.5, 28.5].forEach(x => E(c, x, -6, 2.4, 2.4, '#ffd23e', LINE)); L(c, [[6, 0], [6, 17]], 'rgba(255,240,200,.5)', 1); }) });
    }
    return { paint(id, lv, c, w, h, o) { P[id](c, w, h, lv, o); }, live: (id, lv, c, f, t) => (LIVE[id] ? LIVE[id](c, f, lv, t) : false), chair };
  };
})();
