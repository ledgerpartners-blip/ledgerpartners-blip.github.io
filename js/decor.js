/* Ledger & Partners — what money buys: decorations, furniture, wall art, upgrades, colours, pets and treats.
   SHOP holds the catalogue and the places where things can stand; DECOR draws them with the office's own brushes. */
(function () {
  'use strict';
  const I = (id, kind, price, en, vi, noteEn, noteVi, more) => Object.assign({ id, kind, price, name: { en, vi }, note: { en: noteEn, vi: noteVi } }, more || {});
  const items = [
    /* one tile on the floor */
    I('monstera', 'floor', 90, 'Monstera', 'Cây monstera', 'Big leaves that sway a little.', 'Lá to, đung đưa nhẹ.'),
    I('beanbag', 'floor', 110, 'Bean bag', 'Ghế lười', 'For thinking about deferred tax.', 'Để ngồi nghĩ về thuế hoãn lại.'),
    I('lamp', 'floor', 130, 'Floor lamp', 'Đèn cây', 'Glows warmly after 6 pm.', 'Sáng ấm sau 6 giờ tối.'),
    I('luckycat', 'floor', 150, 'Lucky cat', 'Mèo thần tài', 'Waves at every client.', 'Vẫy tay chào khách.'),
    I('kumquat', 'floor', 170, 'Kumquat tree', 'Cây quất', 'Tet cheer all year round.', 'Không khí Tết quanh năm.'),
    I('gumball', 'floor', 190, 'Gumball machine', 'Máy kẹo cao su', 'Colourful, not capitalised.', 'Nhiều màu, không vốn hóa.'),
    I('cattree', 'floor', 240, 'Cat tree', 'Trụ cho mèo', 'The office cat will nap here.', 'Mèo văn phòng sẽ ra đây ngủ.'),
    I('record', 'floor', 290, 'Record player', 'Máy hát đĩa', 'Plays soft jazz at month end.', 'Mở jazz nhẹ những ngày cuối tháng.'),
    I('trophy', 'floor', 360, 'Trophy cabinet', 'Tủ cúp', 'One cup for each client you sign off.', 'Mỗi khách hàng ký xong là một chiếc cúp.'),
    I('scales', 'floor', 420, 'Golden scales', 'Cân vàng', 'Debits and credits, always level.', 'Nợ và Có luôn cân.'),
    I('fountain', 'floor', 480, 'Water fountain', 'Đài phun nước', 'The sound of steady cash flow.', 'Tiếng dòng tiền chảy đều.'),
    I('robot', 'floor', 650, 'Filing robot', 'Robot lưu hồ sơ', 'Looks around and blinks. Mostly blinks.', 'Biết ngó quanh và chớp mắt. Chủ yếu là chớp mắt.'),
    /* two tiles */
    I('foosball', 'big', 620, 'Foosball table', 'Bàn bi lắc', 'Audit versus Tax, every Friday.', 'Kiểm toán đấu Thuế mỗi thứ Sáu.'),
    I('arcade', 'big', 800, 'Arcade machines', 'Máy điện tử', 'Two cabinets, one high score.', 'Hai máy, một kỷ lục.'),
    I('reef', 'big', 950, 'Reef aquarium', 'Bể cá san hô', 'Coral, bubbles and a small turtle.', 'San hô, bong bóng và một chú rùa nhỏ.'),
    I('piano', 'big', 1150, 'Upright piano', 'Đàn piano', 'It plays itself when nobody looks.', 'Tự chơi khi không ai nhìn.'),
    /* on the wall */
    I('drcr', 'wall', 50, '"Dr = Cr" poster', 'Poster "Dr = Cr"', 'The oldest rule in the room.', 'Quy tắc lâu đời nhất ở đây.'),
    I('abstract', 'wall', 80, 'Abstract canvas', 'Tranh trừu tượng', 'Could be a pie chart.', 'Trông giống biểu đồ tròn.'),
    I('fairy', 'wall', 100, 'Fairy lights', 'Dây đèn nháy', 'Twinkling, day and night.', 'Lấp lánh cả ngày lẫn đêm.'),
    I('lotus', 'wall', 140, 'Lotus painting', 'Tranh hoa sen', 'Lacquer style, very calm.', 'Kiểu sơn mài, rất yên bình.'),
    I('moss', 'wall', 200, 'Moss wall', 'Tường rêu', 'Needs no watering.', 'Không cần tưới.'),
    I('neon', 'wall', 230, '"BALANCED" neon sign', 'Đèn neon "BALANCED"', 'Lights up the hall.', 'Làm sáng cả hành lang.'),
    I('clocks', 'wall', 250, 'World clocks', 'Đồng hồ thế giới', 'Hanoi, London and New York.', 'Hà Nội, London và New York.'),
    I('ticker', 'wall', 430, 'Market ticker TV', 'TV bảng giá', 'Shares go up. Usually.', 'Giá cổ phiếu tăng. Thường là vậy.'),
    /* upgrades: they also help at work */
    I('dual', 'up', 420, 'Second monitor', 'Màn hình thứ hai', 'Calculations and journals take 30 minutes less.', 'Bài tính và bút toán tốn ít hơn 30 phút.'),
    I('chair', 'up', 340, 'Executive chair', 'Ghế giám đốc', 'Your first mistake each day does not upset the client.', 'Lỗi đầu tiên mỗi ngày không làm khách hàng phật ý.'),
    I('flowers', 'up', 260, 'Reception flowers', 'Hoa lễ tân', 'New clients start with 5 more satisfaction.', 'Khách hàng mới bắt đầu với mức hài lòng cao hơn 5.'),
    I('barista', 'up', 560, 'Barista machine', 'Máy pha barista', 'The coffee-break challenge pays $8 a point instead of $5.', 'Thử thách giờ giải lao trả $8 mỗi điểm thay vì $5.'),
    I('prolib', 'up', 480, 'IFRS online library', 'Thư viện IFRS trực tuyến', 'One free technical desk voucher with each new client.', 'Tặng một phiếu hỏi kỹ thuật với mỗi khách hàng mới.'),
    /* colours: once bought, switch as often as you like */
    I('a-oak', 'theme', 280, 'Oak floor', 'Sàn gỗ sồi', 'Audit room', 'Phòng kiểm toán', { of: 'audit', kindOf: 'wood', col: '#c08f5c' }),
    I('a-forest', 'theme', 220, 'Forest carpet', 'Thảm xanh rừng', 'Audit room', 'Phòng kiểm toán', { of: 'audit', kindOf: 'carpet', col: '#7fa08a' }),
    I('a-navy', 'theme', 220, 'Navy carpet', 'Thảm xanh đậm', 'Audit room', 'Phòng kiểm toán', { of: 'audit', kindOf: 'carpet', col: '#5f7391' }),
    I('h-marble', 'theme', 380, 'Marble hall', 'Hành lang đá hoa', 'Hallway', 'Hành lang', { of: 'hall', kindOf: 'marble', col: '#ece7dd' }),
    I('h-oak', 'theme', 340, 'Oak hall', 'Hành lang gỗ sồi', 'Hallway', 'Hành lang', { of: 'hall', kindOf: 'wood', col: '#c9a06f' }),
    I('w-sage', 'theme', 180, 'Sage walls', 'Tường xanh xô thơm', 'All walls', 'Toàn bộ tường', { of: 'wall', col: '#dde6d6', low: '#c3d0ba' }),
    I('w-blush', 'theme', 180, 'Blush walls', 'Tường hồng phấn', 'All walls', 'Toàn bộ tường', { of: 'wall', col: '#f6e1d8', low: '#e6c7ba' }),
    I('w-sky', 'theme', 180, 'Sky walls', 'Tường xanh trời', 'All walls', 'Toàn bộ tường', { of: 'wall', col: '#dfeaf3', low: '#c3d4e2' }),
    /* pets */
    I('dog', 'pet', 750, 'Corgi "Coupon"', 'Chó corgi "Coupon"', 'Trots around the office. Click to pet.', 'Chạy khắp văn phòng. Bấm để vuốt ve.'),
    I('c-black', 'theme', 120, 'Black cat', 'Mèo đen', 'Coat for the office cat', 'Màu lông mèo văn phòng', { of: 'cat', col: '#3a3a42', low: '#23232a', pet: 1 }),
    I('c-grey', 'theme', 120, 'Grey cat', 'Mèo xám', 'Coat for the office cat', 'Màu lông mèo văn phòng', { of: 'cat', col: '#a3abb6', low: '#7b8492', pet: 1 }),
    I('c-cream', 'theme', 120, 'Cream cat', 'Mèo kem', 'Coat for the office cat', 'Màu lông mèo văn phòng', { of: 'cat', col: '#f1ddbd', low: '#c79a63', pet: 1 }),
    /* treats: once a day each */
    I('boba', 'treat', 45, 'Milk tea for the team', 'Trà sữa cho cả nhóm', '25% more XP from tasks for the rest of today.', 'Thêm 25% XP từ công việc đến hết hôm nay.'),
    I('pizza', 'treat', 90, 'Pizza lunch', 'Tiệc pizza', 'The current client is 4 points happier.', 'Khách hàng hiện tại hài lòng thêm 4 điểm.')
  ];
  const slots = {
    lib1: { kind: 'floor', x: 7, y: 4 }, lib2: { kind: 'floor', x: 1, y: 7 }, tr1: { kind: 'floor', x: 9, y: 7 }, tr2: { kind: 'floor', x: 15, y: 7 }, meet1: { kind: 'floor', x: 17, y: 7 }, meet2: { kind: 'floor', x: 25, y: 1 },
    mai1: { kind: 'floor', x: 30, y: 1 }, hale1: { kind: 'floor', x: 32, y: 7 }, hall1: { kind: 'floor', x: 35, y: 9 }, hall2: { kind: 'floor', x: 35, y: 11 }, hall3: { kind: 'floor', x: 8, y: 11 }, hall4: { kind: 'floor', x: 22, y: 11 },
    pan1: { kind: 'floor', x: 7, y: 20 }, pan2: { kind: 'floor', x: 1, y: 15 }, aud1: { kind: 'floor', x: 17, y: 17 }, aud2: { kind: 'floor', x: 27, y: 15 }, rec1: { kind: 'floor', x: 29, y: 15 }, rec2: { kind: 'floor', x: 32, y: 20 },
    big1: { kind: 'big', x: 4, y: 20 }, big2: { kind: 'big', x: 20, y: 13 }, big3: { kind: 'big', x: 14, y: 11 }, big4: { kind: 'big', x: 27, y: 11 },
    w1: { kind: 'wall', px: 42, py: -24 }, w2: { kind: 'wall', px: 194, py: -22 }, w3: { kind: 'wall', px: 462, py: -22 }, w4: { kind: 'wall', px: 799, py: -24 }, w5: { kind: 'wall', px: 1063, py: -22 },
    w6: { kind: 'wall', px: 290, py: 262 }, w7: { kind: 'wall', px: 820, py: 262 }, w9: { kind: 'wall', px: 444, py: 390 }, w10: { kind: 'wall', px: 704, py: 390 }
  };
  const levels = [
    { at: 0, bonus: 0, name: { en: 'Start-up corner', vi: 'Góc khởi nghiệp' } },
    { at: 8, bonus: 4, name: { en: 'Cosy office', vi: 'Văn phòng ấm cúng' } },
    { at: 24, bonus: 8, name: { en: 'Modern office', vi: 'Văn phòng hiện đại' } },
    { at: 52, bonus: 14, name: { en: 'Award-winning office', vi: 'Văn phòng đạt giải' } },
    { at: 95, bonus: 22, name: { en: 'Dream office', vi: 'Văn phòng trong mơ' } }
  ];
  const find = id => items.find(i => i.id === id);
  const comfort = i => (i.kind === 'treat' ? 0 : Math.max(1, Math.round(i.price / 55)));
  window.SHOP = { items, slots, levels, find, comfort };

  /* ---------- drawings ---------- */
  window.DECOR = function (D) {
    const { R, E, L, grad, shade, TXT, LINE, T, TAU } = D, lerp = (a, b, k) => a + (b - a) * k;
    const poly = (c, pts, fill, line) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = .9; c.stroke(); } };
    const shadow = (c, x, y, w, h) => E(c, x, y, w, h, 'rgba(0,0,0,.22)');
    /* each floor drawing starts at the top left of its tile(s) and may rise above it; info: { night, trophies } */
    const P = {
      monstera(c, t) {
        shadow(c, 17, 29, 12, 4); R(c, 8, 16, 16, 14, grad(c, 8, 0, 24, 0, '#f4f1ea', '#cfc8ba'), 3, LINE); R(c, 10, 28, 3, 4, '#a87a52'); R(c, 19, 28, 3, 4, '#a87a52');
        [[-13, -6, -.9], [13, -8, .8], [-8, -20, -.4], [9, -22, .45], [0, -28, 0], [-2, -11, -.1]].forEach(([dx, dy, rot], i) => {
          const sw = Math.sin(t * 1.1 + i) * .05, x = 16 + dx, y = 14 + dy; L(c, [[16, 17], [16 + dx * .6, 15 + dy * .5], [x, y]], '#2f6b41', 1.4);
          c.save(); c.translate(x, y); c.rotate(rot + sw); E(c, 0, 0, 7.4, 8.6, i % 2 ? '#3e8a57' : '#2f7247', 'rgba(15,60,30,.5)'); [[-6, -2], [-6, 3], [6, -2], [6, 3]].forEach(([a, b]) => L(c, [[a * 1.25, b], [a * .45, b - .5]], 'rgba(225,240,225,.75)', 1.3)); L(c, [[0, -7], [0, 8]], 'rgba(255,255,255,.35)', .8); c.restore();
        });
      },
      beanbag(c) { shadow(c, 17, 27, 16, 5); c.beginPath(); c.moveTo(1, 22); c.bezierCurveTo(-1, 8, 8, -6, 17, -5); c.bezierCurveTo(28, -5, 33, 10, 31, 22); c.bezierCurveTo(29, 31, 3, 31, 1, 22); c.closePath(); c.fillStyle = grad(c, 0, -6, 30, 30, '#ff8a4d', '#d94400'); c.fill(); c.strokeStyle = LINE; c.stroke(); E(c, 15, 12, 10, 6, 'rgba(120,30,0,.22)'); L(c, [[16, -5], [12, 6]], 'rgba(120,30,0,.4)', 1); L(c, [[18, -5], [24, 7]], 'rgba(120,30,0,.4)', 1); E(c, 17, -5, 2.6, 1.8, '#d94400', LINE); E(c, 9, 4, 3, 5, 'rgba(255,255,255,.22)', null, .5); },
      lamp(c, t, o) { shadow(c, 16, 28, 9, 3.4); E(c, 16, 27, 8, 3, '#3b4049', LINE); L(c, [[16, 27], [16, -22]], '#b08a3e', 2.4); if (o.night) { const g = c.createRadialGradient(16, -22, 3, 16, -16, 46); g.addColorStop(0, 'rgba(255,214,130,.65)'); g.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = g; c.fillRect(-32, -64, 96, 96); } poly(c, [[7, -22], [11, -38], [21, -38], [25, -22]], o.night ? '#ffe2a0' : '#f1e6cf', LINE); L(c, [[8, -24], [24, -24]], '#d9b36a', 1.4); L(c, [[21, -22], [21, -15 + Math.sin(t * 1.4)]], '#b08a3e', .8); },
      luckycat(c, t) {
        shadow(c, 16, 29, 11, 3.6); R(c, 5, 18, 22, 11, grad(c, 0, 18, 0, 29, '#c8372b', '#8c2f2f'), 2, LINE); R(c, 8, 21, 16, 5, '#e0b84a', 1); TXT(c, 'FY', 16, 25.4, 4.6, '#8c2f2f', 800);
        E(c, 16, 9, 9, 10, '#fffdf7', LINE); E(c, 16, 14, 5, 4, '#ffd23e', LINE); TXT(c, '$', 16, 16.4, 6, '#8a6a2c', 800); E(c, 8.5, 15, 3, 2.6, '#fffdf7', LINE);
        [[9, -13, -1], [23, -13, 1]].forEach(([x, y, s]) => { poly(c, [[x - 3.4, y + 5], [x + s, y - 3], [x + 3.4, y + 5]], '#fffdf7', LINE); poly(c, [[x - 1.4, y + 4], [x + s * .6, y], [x + 1.6, y + 4]], '#f08a80'); });
        E(c, 16, -5, 10, 8.6, '#fffdf7', LINE); [11.6, 20.4].forEach(x => { c.beginPath(); c.arc(x, -4, 2.2, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#23272e'; c.lineWidth = 1.2; c.stroke(); }); E(c, 16, -2, 1, .8, '#e2486b'); L(c, [[14, 0], [16, -1], [18, 0]], '#23272e', .8); R(c, 9, 2.4, 14, 2.4, '#c8372b', 1); E(c, 16, 5, 1.9, 1.9, '#ffd23e', LINE);
        const a = Math.sin(t * 3.4) * .55; c.save(); c.translate(24, 4); c.rotate(-.2 + a * .5); R(c, -2.4, -13, 5, 14, '#fffdf7', 2.5, LINE); E(c, 0, -13, 3.4, 3.2, '#fffdf7', LINE); c.restore();
      },
      kumquat(c, t) {
        shadow(c, 17, 29, 12, 4); poly(c, [[6, 14], [26, 14], [23, 30], [9, 30]], grad(c, 6, 0, 26, 0, '#c8372b', '#8c2020'), LINE); R(c, 5, 12, 22, 4, '#d9473b', 1.5, LINE); R(c, 12, 19, 8, 7, '#ffd23e', .6, LINE); TXT(c, '福', 16, 24.6, 5.6, '#c8372b', 800); L(c, [[16, 13], [16, 2]], '#6b4a2f', 2.6);
        const s = Math.sin(t * .9) * .7; [[0, -26, 8], [-7, -16, 9], [7, -16, 9], [0, -13, 9], [-10, -5, 9], [10, -5, 9], [0, -3, 10]].forEach(([dx, dy, r], i) => E(c, 16 + dx + s * (1 - (dy + 26) / 30), dy + 8, r, r * .86, i % 2 ? '#3e8a57' : '#357a4c', 'rgba(15,60,30,.4)'));
        [[-9, -1], [-3, -8], [5, -5], [10, 2], [0, 2], [-12, 5], [6, 7], [-5, 8], [1, -17], [-6, -12], [8, -11], [13, 7]].forEach(([dx, dy], i) => { E(c, 16 + dx + s * .6, dy, 2.5, 2.4, '#ff9a1f', 'rgba(120,50,0,.5)'); E(c, 15.4 + dx + s * .6, dy - .8, .8, .7, 'rgba(255,255,255,.8)'); });
        L(c, [[9, -2], [9, 4]], '#c8372b', .8); R(c, 7, 4, 4, 5, '#c8372b', .6, LINE); L(c, [[23, 1], [23, 7]], '#c8372b', .8); R(c, 21, 7, 4, 5, '#c8372b', .6, LINE);
      },
      gumball(c, t) { shadow(c, 16, 29, 9, 3.4); R(c, 13, 10, 6, 16, '#8c2f2f', 1, LINE); E(c, 16, 27, 8, 3, '#8c2f2f', LINE); R(c, 8, 3, 16, 11, grad(c, 8, 0, 24, 0, '#e2513f', '#a8322a'), 3, LINE); E(c, 16, 8, 2.6, 2.6, '#e0b84a', LINE); L(c, [[16 - Math.cos(t * .6) * 2, 8 - Math.sin(t * .6) * 2], [16 + Math.cos(t * .6) * 2, 8 + Math.sin(t * .6) * 2]], '#7a5a1c', 1.2); R(c, 13, 12, 6, 3, '#16181b', 1); E(c, 16, -9, 11.4, 11.6, 'rgba(225,244,255,.75)', LINE); [[-6, -4], [-1, -3], [4, -4], [-8, -8], [-3, -8], [2, -8], [7, -8], [-6, -12], [0, -13], [5, -12]].forEach(([dx, dy], i) => E(c, 16 + dx, dy + Math.sin(t * 2 + i) * .25, 2.5, 2.5, ['#ff4f00', '#2f7f73', '#ffd23e', '#3c6e8f', '#e86a8a'][i % 5], 'rgba(0,0,0,.25)')); E(c, 11.6, -14, 2.4, 4, 'rgba(255,255,255,.75)', null, .5); R(c, 11, -23, 10, 4, '#a8322a', 1.5, LINE); },
      cattree(c) { shadow(c, 17, 29, 14, 4); R(c, 3, 23, 27, 6, '#b99a78', 2, LINE); [[9, -12, 34], [23, 4, 20]].forEach(([x, y, h]) => { R(c, x - 2.6, y, 5.2, h, '#d8c09a', 1, LINE); for (let i = 2; i < h; i += 2.6) L(c, [[x - 2.4, y + i], [x + 2.4, y + i + .8]], '#b08f62', .7); }); R(c, 14, 3, 18, 5, '#b99a78', 2, LINE); R(c, 0, -15, 20, 5, '#b99a78', 2, LINE); E(c, 10, -16, 8.6, 3.4, '#8fb3a7', LINE); R(c, 13, 13, 16, 10, '#a98662', 3, LINE); E(c, 21, 18.4, 4.6, 4.2, '#3a2618'); L(c, [[27, 8], [27, 13]], '#3b4049', .7); E(c, 27, 14, 1.8, 1.8, '#ff4f00', LINE); },
      record(c, t) { shadow(c, 17, 29, 14, 3.6); [[4, 18], [25, 18]].forEach(([x, y]) => R(c, x, y, 3, 12, '#5a3b27', 1)); R(c, 1, 4, 30, 16, grad(c, 0, 4, 0, 20, '#a87a52', '#7a5337'), 2, LINE); for (let i = 0; i < 6; i++) R(c, 4 + i * 4, 7, 3, 11, ['#c8553d', '#3c6e8f', '#e0a400', '#2f7f73', '#e9e4d8', '#8c2f2f'][i], .4, 'rgba(0,0,0,.3)'); R(c, 1, -5, 30, 10, '#d9b88a', 2, LINE); E(c, 13, -1, 9.4, 4.6, '#16181b', LINE); E(c, 13, -1, 3, 1.5, '#ff4f00'); const a = t * 3; L(c, [[13 + Math.cos(a) * 5, -1 + Math.sin(a) * 2.4], [13 + Math.cos(a) * 8.4, -1 + Math.sin(a) * 4]], 'rgba(255,255,255,.6)', .8); L(c, [[27, -4], [27, -1], [18, .6]], '#cfd5dc', 1.3); for (let i = 0; i < 2; i++) { const k = (t * .45 + i / 2) % 1; c.globalAlpha = 1 - k; TXT(c, i ? '♪' : '♫', 16 + Math.sin(k * 6 + i * 2) * 7, -8 - k * 24, 9, '#2f7f73', 800); c.globalAlpha = 1; } },
      trophy(c, t, o) {
        shadow(c, 17, 29, 14, 3.6); R(c, 2, -30, 28, 60, grad(c, 0, 0, 32, 0, '#6b4a37', '#4d3426'), 2, LINE); R(c, 5, -26, 22, 52, '#241a14', 1);
        const n = Math.min(9, o.trophies || 0); for (let r = 0; r < 3; r++) { const y = -10 + r * 17; for (let i = 0; i < 3; i++) { const x = 9.4 + i * 6.6, got = r * 3 + i < n; if (got) { R(c, x - 1.6, y - 2.4, 3.2, 2.4, '#7a5a1c'); L(c, [[x, y - 2.4], [x, y - 5]], '#e0b84a', 1.4); E(c, x, y - 7.4, 2.7, 3, '#ffd23e', 'rgba(90,60,0,.6)'); E(c, x - .8, y - 8.4, .7, 1, '#fff'); } else R(c, x - 1.6, y - 1.6, 3.2, 1.6, '#4a3a2c'); } R(c, 5, y, 22, 2, '#8a6247'); }
        poly(c, [[6, -25], [13, -25], [6, 4]], 'rgba(255,255,255,.13)'); R(c, 0, -33, 32, 4, '#8a6247', 1, LINE); if (n) { const k = Math.floor(t * 1.2) % n, x = 9.4 + (k % 3) * 6.6, y = -18 + Math.floor(k / 3) * 17, s = Math.abs(Math.sin(t * 3.77)); L(c, [[x - 3 * s, y], [x + 3 * s, y]], '#fff', .8); L(c, [[x, y - 3 * s], [x, y + 3 * s]], '#fff', .8); }
      },
      scales(c, t) { shadow(c, 16, 29, 11, 3.6); R(c, 6, 22, 20, 7, '#3b4049', 2, LINE); R(c, 9, 18, 14, 5, '#e0b84a', 1, LINE); L(c, [[16, 18], [16, -18]], '#e0b84a', 3); L(c, [[15.3, 16], [15.3, -16]], 'rgba(255,255,255,.6)', .8); const a = Math.sin(t * .9) * .16; E(c, 16, -20, 3, 3, '#ffd23e', LINE); const l = [16 - Math.cos(a) * 13, -15 - Math.sin(a) * 13], r = [16 + Math.cos(a) * 13, -15 + Math.sin(a) * 13]; L(c, [l, r], '#c99a2e', 2.4); [[l, 'Dr'], [r, 'Cr']].forEach(([p, s]) => { L(c, [[p[0], p[1]], [p[0] - 5.4, p[1] + 14]], '#b08a3e', .8); L(c, [[p[0], p[1]], [p[0] + 5.4, p[1] + 14]], '#b08a3e', .8); c.beginPath(); c.arc(p[0], p[1] + 13.4, 6.4, 0, Math.PI); c.closePath(); c.fillStyle = '#ffd23e'; c.fill(); c.strokeStyle = LINE; c.lineWidth = .9; c.stroke(); TXT(c, s, p[0], p[1] + 12.6, 4.8, '#23272e', 800); }); },
      fountain(c, t) { shadow(c, 16, 27, 16, 5); E(c, 16, 22, 15.4, 8, '#aab0b8', LINE); E(c, 16, 20, 13, 6, '#4aa3c7'); E(c, 16, 19.4, 11, 4.6, '#7fd0ea'); R(c, 13.4, 2, 5.2, 18, '#cfd5dc', 2, LINE); E(c, 16, 3, 8.6, 3.6, '#c3cad3', LINE); E(c, 16, 2, 7, 2.6, '#7fd0ea'); for (let i = 0; i < 10; i++) { const k = (t * .8 + i / 10) % 1, s = i % 2 ? 1 : -1, x = 16 + s * k * (7 + (i % 3) * 1.6), y = -12 - Math.sin(k * Math.PI) * 9 + k * k * 30; E(c, x, y, 1.2, 1.6, 'rgba(190,235,250,.95)'); } for (let i = 0; i < 2; i++) { const k = (t * .6 + i / 2) % 1; E(c, 16, 20, 4 + k * 8, 1.6 + k * 3.4, null, `rgba(255,255,255,${.7 * (1 - k)})`); } },
      robot(c, t) { shadow(c, 16, 29, 10, 3.6); R(c, 7, 24, 7, 5, '#3b4049', 2, LINE); R(c, 18, 24, 7, 5, '#3b4049', 2, LINE); R(c, 6, 4, 20, 21, grad(c, 6, 0, 26, 0, '#fffdf7', '#cfd5dc'), 5, LINE); R(c, 9, 9, 14, 8, '#23272e', 2); for (let i = 0; i < 4; i++) R(c, 11 + i * 2.8, 15 - Math.abs(Math.sin(t * 2 + i)) * 4, 2, Math.abs(Math.sin(t * 2 + i)) * 4 + .6, '#45c27f'); const w = Math.sin(t * 1.6) * 3; [[3, 1], [29, -1]].forEach(([x, s]) => { L(c, [[x + s * 3, 8], [x - s, 14 + w * s], [x + s, 19 + w * s]], '#8a9199', 3); E(c, x + s, 20 + w * s, 2.4, 2.4, '#ff4f00', LINE); }); const lk = Math.sin(t * .7) * 2.4; L(c, [[16, -18], [16, -24]], '#6c727c', 1.4); E(c, 16, -25, 2, 2, Math.floor(t * 2) % 2 ? '#ff4f00' : '#ffb27a', LINE); R(c, 5, -18, 22, 20, grad(c, 5, 0, 27, 0, '#ffffff', '#d3d9e0'), 7, LINE); R(c, 8, -14, 16, 11, '#16302c', 4); const bl = t % 3.4 < .14; [12, 20].forEach(x => (bl ? L(c, [[x - 1.6 + lk * .6, -8.6], [x + 1.6 + lk * .6, -8.6]], '#7fffd8', 1.2) : E(c, x + lk * .6, -8.6, 1.7, 2.2, '#7fffd8'))); },
      foosball(c, t) { shadow(c, 34, 29, 32, 5); [[5, 14], [54, 14]].forEach(([x, y]) => R(c, x, y, 5, 16, '#3a2618', 1, LINE)); R(c, 1, 2, 62, 18, grad(c, 0, 2, 0, 20, '#8a5f3e', '#5f3f29'), 3, LINE); R(c, 3, -14, 58, 20, '#6b4a37', 2, LINE); R(c, 6, -12, 52, 16, '#3f9a5c', 1); L(c, [[32, -12], [32, 4]], 'rgba(255,255,255,.7)', .8); E(c, 32, -4, 5, 3.4, null, 'rgba(255,255,255,.7)'); for (let i = 0; i < 6; i++) { const x = 10 + i * 9, s = Math.sin(t * 2.2 + i * 1.7) * 2; L(c, [[x, -17], [x, 9]], '#cfd5dc', 1.3); [-8, -1].forEach(y => { R(c, x - 1.8, y + s - 2.6, 3.6, 5, i % 2 ? '#3c6e8f' : '#ff4f00', 1.2, LINE); E(c, x, y + s - 3.4, 1.5, 1.5, '#f3cdb0'); }); R(c, x - 1.6, i % 2 ? 8 : -20, 3.2, 5, '#23272e', 1.4); } E(c, 32 + Math.sin(t * 2.9) * 21, -4 + Math.cos(t * 3.7) * 5, 1.5, 1.5, '#fff', LINE); },
      arcade(c, t) {
        shadow(c, 34, 29, 32, 4); [[1, '#5a4f8c', '#ffd23e', 'IFRS'], [33, '#c8372b', '#7fffd8', 'TAX!']].forEach(([x, col, lit, s], k) => {
          R(c, x, -32, 30, 62, grad(c, x, 0, x + 30, 0, shade(col, .15), shade(col, -.25)), 3, LINE); R(c, x + 3, -29, 24, 9, Math.floor(t * 3 + k) % 4 ? lit : '#fff', 1.5, LINE); TXT(c, s, x + 15, -22.2, 7, '#23272e', 800); R(c, x + 3, -17, 24, 19, '#0f1420', 2, LINE);
          if (k) { const px = x + 15 + Math.sin(t * 2) * 8; poly(c, [[px - 2.4, -1], [px, -5], [px + 2.4, -1]], '#7fffd8'); for (let i = 0; i < 6; i++) R(c, x + 6 + (i % 3) * 6 + Math.sin(t * 1.4) * 2, -14 + Math.floor(i / 3) * 4, 3.4, 2.4, i % 2 ? '#ffd23e' : '#ff6a4d'); const b = (t * 1.7) % 1; R(c, px - .5, -6 - b * 9, 1, 2.4, '#fff'); }
          else { for (let i = 0; i < 5; i++) { const h = 3 + Math.abs(Math.sin(t * 1.6 + i)) * 11; R(c, x + 5.4 + i * 4, 0 - h, 3, h, ['#ff4f00', '#ffd23e', '#45c27f', '#8fd3f4', '#e86a8a'][i]); } }
          poly(c, [[x, 5], [x + 30, 5], [x + 33, 12], [x - 1, 12]], shade(col, -.35), LINE); L(c, [[x + 8, 9], [x + 8 + Math.sin(t * 5 + k) * 1.4, 3]], '#cfd5dc', 1.4); E(c, x + 8 + Math.sin(t * 5 + k) * 1.4, 2.6, 2, 2, '#ff4f00', LINE); [16, 21, 26].forEach((bx, i) => E(c, x + bx, 8.6, 1.8, 1.4, ['#ffd23e', '#45c27f', '#8fd3f4'][i], LINE)); R(c, x + 10, 17, 10, 8, '#16181b', 1, LINE); R(c, x + 13.6, 19, 2.6, 4, '#ff4f00', .5);
        });
      },
      reef(c, t) {
        shadow(c, 34, 29, 33, 4); R(c, 1, 14, 62, 15, grad(c, 0, 14, 0, 29, '#3b4049', '#23272e'), 2, LINE); R(c, 0, -34, 64, 50, '#2b2e33', 3, LINE); R(c, 3, -31, 58, 44, grad(c, 0, -31, 0, 13, '#7fe0f7', '#1b6390'), 2);
        c.save(); c.beginPath(); c.rect(3, -31, 58, 44); c.clip(); for (let i = 0; i < 4; i++) { const x = 8 + i * 15 + Math.sin(t * .5 + i) * 3; poly(c, [[x, -31], [x + 5, -31], [x + 14, 13], [x + 2, 13]], 'rgba(255,255,255,.09)'); }
        R(c, 3, 7, 58, 7, '#ecd3a0'); [[9, '#e86a8a'], [17, '#ff8a4d'], [46, '#c57be0'], [55, '#ffd23e']].forEach(([x, col], k) => [[-4, -9], [0, -13], [4, -10], [-2, -5], [2, -6]].forEach(([dx, dy]) => { L(c, [[x, 9], [x + dx, 9 + dy]], col, 2.4); E(c, x + dx + Math.sin(t * 1.4 + k) * .3, 9 + dy, 1.7, 1.7, shade(col, .3)); })); [[27, 7], [32, 11], [37, 8]].forEach(([x, h], i) => { const s = Math.sin(t * 1.5 + i) * 2.4; c.beginPath(); c.moveTo(x, 9); c.quadraticCurveTo(x - s, 9 - h, x + s, 9 - h * 2); c.strokeStyle = '#3fae6a'; c.lineWidth = 2; c.stroke(); });
        [['#ff7a3d', 0, -20, .5], ['#ffd23e', 1.8, -11, .37], ['#6f8dff', 3.7, -24, .44], ['#ff5d8f', 5, -4, .31], ['#fff', 2.7, -15, .28]].forEach(([col, ph, y, sp]) => { const a = t * sp + ph, x = 32 + Math.sin(a) * 23, yy = y + Math.sin(a * 3) * 2, d = Math.cos(a) > 0 ? 1 : -1; E(c, x, yy, 4, 2.6, col, 'rgba(0,0,0,.2)'); poly(c, [[x - d * 3.4, yy], [x - d * 7, yy - 2.8], [x - d * 7, yy + 2.8]], col); E(c, x + d * 2, yy - .6, .8, .8, '#16181b'); });
        const a = t * .16, x = 32 + Math.sin(a) * 20, y = -8 + Math.sin(a * 2.4) * 4, d = Math.cos(a) > 0 ? 1 : -1, fl = Math.sin(t * 3) * 2; E(c, x + d * 7, y, 2.4, 2, '#7fb46a', LINE); [[3, 1], [-3, 1]].forEach(([dx]) => L(c, [[x + dx, y + 2], [x + dx - d * 2, y + 6 + fl]], '#7fb46a', 2.2)); E(c, x, y, 6, 4.2, '#4f7f4a', LINE); E(c, x, y - .6, 3, 1.8, '#79a86b'); for (let i = 0; i < 5; i++) { const k = (t * .35 + i / 5) % 1; E(c, 50 + Math.sin(k * 9 + i) * 2, 6 - k * 36, 1.2, 1.2, 'rgba(255,255,255,.8)'); } c.restore(); R(c, 6, -28, 3, 36, 'rgba(255,255,255,.2)', 1.5);
      },
      piano(c, t) { shadow(c, 34, 29, 32, 4); [[4, 14], [55, 14]].forEach(([x, y]) => R(c, x, y, 5, 16, '#241814', 1, LINE)); R(c, 2, -30, 60, 38, grad(c, 0, -30, 0, 8, '#5a3b2a', '#2e1c14'), 2, LINE); R(c, 0, -33, 64, 5, '#6b4a37', 1.5, LINE); R(c, 7, -25, 22, 18, null, 1, 'rgba(255,220,170,.3)'); R(c, 35, -25, 22, 18, null, 1, 'rgba(255,220,170,.3)'); R(c, 23, -21, 18, 13, '#fffdf4', .6, LINE); for (let i = 0; i < 3; i++) { L(c, [[25, -17 + i * 3.4], [39, -17 + i * 3.4]], '#8a9199', .5); E(c, 27 + i * 4.4, -16.4 + i * 3, 1, .8, '#23272e'); } R(c, 0, 4, 64, 12, '#3a241a', 2, LINE); R(c, 4, 5, 56, 7, '#fffdf7', .5); for (let i = 0; i < 20; i++) { const x = 4 + i * 2.8, dn = Math.sin(t * 6 + i * 2.3) > .9; if (dn) R(c, x, 5, 2.8, 7, '#ffd9c2'); L(c, [[x, 5], [x, 12]], 'rgba(0,0,0,.35)', .4); if (![2, 6].includes(i % 7)) R(c, x + 1.9, 5, 1.7, 4.2, '#16181b'); } for (let i = 0; i < 3; i++) { const k = (t * .4 + i / 3) % 1; c.globalAlpha = 1 - k; TXT(c, ['♪', '♫', '♩'][i], 18 + i * 14 + Math.sin(k * 6) * 5, -34 - k * 22, 10, '#5a4f8c', 800); c.globalAlpha = 1; } }
    };
    /* wall pieces, about 32 × 24, drawn from their top left corner */
    const fr = (c, col, w = 32, h = 24) => { R(c, 2, 3, w, h, 'rgba(0,0,0,.18)', 1); R(c, 0, 0, w, h, col, 1.5, LINE); };
    const WALL = {
      drcr(c) { fr(c, '#ff4f00'); TXT(c, 'Dr = Cr', 16, 13, 8, '#fff', 800); TXT(c, 'since 1494', 16, 20, 4.6, 'rgba(255,255,255,.85)', 600); },
      abstract(c) { fr(c, '#23272e'); R(c, 2, 2, 28, 20, '#fbf4e6'); E(c, 11, 11, 6, 6, '#ff4f00'); c.beginPath(); c.moveTo(20, 13); c.arc(20, 13, 7, -1.5, .6); c.closePath(); c.fillStyle = '#3c6e8f'; c.fill(); R(c, 5, 17, 20, 2, '#e0a400'); L(c, [[14, 4], [26, 19]], '#23272e', 1); E(c, 24, 6, 2, 2, '#2f7f73'); },
      fairy(c, t) { c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(1, 16, 16, 3); c.quadraticCurveTo(31, 16, 46, 0); c.strokeStyle = '#3b4049'; c.lineWidth = .8; c.stroke(); for (let i = 0; i < 11; i++) { const k = i / 10, u = k < .5 ? k * 2 : k * 2 - 1, x = k < .5 ? lerp(-14, 16, u) : lerp(16, 46, u), a = k < .5 ? 0 : 3, b = k < .5 ? 3 : 0, y = (1 - u) * (1 - u) * a + 2 * u * (1 - u) * 16 + u * u * b, on = Math.sin(t * 3 + i * 2) > -.2, col = ['#ff6a4d', '#ffd23e', '#45c27f', '#6fb7ff', '#ff8ac0'][i % 5]; if (on) E(c, x, y + 2.4, 4.6, 4.6, col + '44'); E(c, x, y + 2.4, 1.8, 2.3, on ? col : shade(col, -.4)); } },
      lotus(c) { fr(c, '#6b1f1a'); R(c, 2, 2, 28, 20, grad(c, 0, 2, 0, 22, '#3a120f', '#7a2a1c')); E(c, 24, 7, 3.4, 3.4, '#e8b23c'); [[8, 18, 6, 1.8], [22, 19, 6, 1.8]].forEach(a => E(c, a[0], a[1], a[2], a[3], '#3f7a4c')); [[-5, .8], [5, -.8], [-2.6, .4], [2.6, -.4], [0, 0]].forEach(([dx, r]) => E(c, 14 + dx, 13, 2.1, 5.4, dx ? '#f2a3b0' : '#ffd6dc', 'rgba(120,20,40,.4)', -r)); L(c, [[14, 18], [14, 21]], '#3f7a4c', 1.2); },
      moss(c, t) { fr(c, '#8a6247', 34, 24); R(c, 2, 2, 30, 20, '#3f7a4c'); for (let i = 0; i < 46; i++) { const x = 4 + (i * 7.3) % 27, y = 4 + (i * 5.1) % 17; E(c, x, y, 2 + (i % 3) * .7, 1.8 + (i % 2) * .8, ['#4fa36a', '#2f7247', '#6fbf7f', '#8fcf6a'][i % 4]); } [[9, 8], [23, 14], [27, 6]].forEach(([x, y]) => E(c, x, y, 1.5, 1.5, '#fff')); },
      neon(c, t) { const on = !(Math.sin(t * 1.3) > .985 || (t % 9 > 8.7 && Math.floor(t * 18) % 2)); R(c, -7, 2, 46, 19, 'rgba(22,24,27,.9)', 4, LINE); if (on) { const g = c.createRadialGradient(16, 11, 2, 16, 11, 34); g.addColorStop(0, 'rgba(255,90,60,.55)'); g.addColorStop(1, 'rgba(255,90,60,0)'); c.fillStyle = g; c.fillRect(-20, -22, 72, 66); } c.save(); if (on) { c.shadowColor = '#ff5a3c'; c.shadowBlur = 8; } TXT(c, 'BALANCED', 16, 14.6, 8.2, on ? '#ffd9cc' : '#6b4038', 800); c.restore(); R(c, -4, 4.6, 40, 13.8, null, 3, on ? '#7fffd8' : '#3a5a52'); },
      clocks(c, t, o) { R(c, -6, 0, 44, 22, '#3a2618', 2, LINE); const m = o.mins || 540; [[2, 'HAN', 0], [16, 'LDN', -420], [30, 'NYC', -720]].forEach(([x, s, d]) => { const k = m + d; E(c, x, 9, 6.2, 6.2, '#fffdf7', LINE); const a = k / 720 * TAU, b = (k % 60) / 60 * TAU; L(c, [[x, 9], [x + Math.sin(a) * 3, 9 - Math.cos(a) * 3]], '#16181b', 1.3); L(c, [[x, 9], [x + Math.sin(b) * 4.6, 9 - Math.cos(b) * 4.6]], '#16181b', .8); E(c, x, 9, .8, .8, '#ff4f00'); TXT(c, s, x, 20.4, 4.2, '#ffe08a', 700); }); },
      ticker(c, t) { R(c, -8, -3, 48, 28, '#16181b', 3, LINE); R(c, -6, -1, 44, 24, '#0d1b22', 1.5); c.save(); c.beginPath(); c.rect(-6, -1, 44, 24); c.clip(); const pts = []; for (let i = 0; i <= 22; i++) pts.push([-6 + i * 2, 9 - i * .24 - Math.sin(i * .9 + Math.floor(t * 2)) * 2 - Math.cos(i * .37 + t * .5) * 2]); L(c, pts, '#45c27f', 1.3); R(c, -6, 15, 44, 8, '#1d3440'); const s = 'SUN ▲2.4  DBS ▲1.1  STAR ▼0.3  RED ▲0.8  THU ▲3.2  DRG ▲5.0   '; c.font = '700 6px Geist,system-ui,sans-serif'; const w = c.measureText(s).width, x = -((t * 14) % w); c.textAlign = 'left'; c.fillStyle = '#ffd23e'; c.fillText(s, x - 6, 21.2); c.fillText(s, x - 6 + w, 21.2); c.restore(); }
    };
    function dog(c, d, t) {
      const x = d.x * T + 16, y = d.y * T + 27, walk = d.route.length > 0, fur = '#e59a4a', lo = '#c67a2c', wh = '#fff6e8';
      E(c, x, y + 1, 14, 4, 'rgba(0,0,0,.2)'); c.save(); c.translate(x, y); c.scale(d.face, 1);
      const bob = walk ? Math.abs(Math.sin(d.phase)) * 1.4 : Math.sin(t * 2) * .4;
      [-9, -5, 6, 10].forEach((lx, i) => { const s = walk ? Math.sin(d.phase + (i % 2 ? Math.PI : 0)) * 3 : 0; L(c, [[lx, -6], [lx + s, -1]], i % 2 ? lo : wh, 3.8); E(c, lx + s + .8, 0, 2.4, 1.6, wh, LINE); });
      const tw = Math.sin(t * (d.happy > 0 ? 22 : 9)) * 3; E(c, -14, -13 - bob + tw * .2, 3.6, 3, wh, LINE, tw * .1);
      E(c, -1, -10 - bob, 13.4, 7, fur, LINE); E(c, 7, -8 - bob, 6, 5.6, wh); E(c, -1, -5.4 - bob, 9, 2.4, wh);
      const hy = -20 - bob; [[6, -1], [15, 1]].forEach(([ex, s]) => { c.beginPath(); c.moveTo(ex - 3.4, hy - 3); c.lineTo(ex + s * 1.4, hy - 14); c.lineTo(ex + 3.4, hy - 3); c.closePath(); c.fillStyle = fur; c.fill(); c.strokeStyle = LINE; c.lineWidth = .9; c.stroke(); E(c, ex + s * .5, hy - 6.4, 1.3, 2.8, '#f6b9a8'); });
      E(c, 10.5, hy, 8.4, 7.4, fur, LINE); E(c, 12, hy + 2.8, 5.6, 4, wh); R(c, 9.6, hy - 7, 2.8, 8, wh, 1.4); R(c, 4, hy + 6.4, 12, 2.6, '#2f7f73', 1.2, LINE); E(c, 10, hy + 10, 1.8, 1.8, '#ffd23e', LINE);
      const bl = (t + 1) % 3.8 < .13; [7.6, 14.6].forEach(ex => (bl ? L(c, [[ex - 1.3, hy - .6], [ex + 1.3, hy - .6]], '#23160f', 1.1) : (E(c, ex, hy - .6, 1.5, 1.9, '#23160f'), E(c, ex + .5, hy - 1.3, .5, .6, '#fff')))); E(c, 12.6, hy + 1.6, 1.8, 1.2, '#23160f');
      if (d.happy > 0 || !walk) { R(c, 11.4, hy + 4.2, 2.8, 3 + Math.abs(Math.sin(t * 7)) * 1.4, '#f0708a', 1.3); } else L(c, [[10.6, hy + 4], [12.6, hy + 4.8], [14.8, hy + 4]], '#23160f', .9);
      c.restore();
    }
    const at = { floor: P, big: P, wall: WALL };
    return {
      item(c, id, t, info) { const it = find(id), f = it && at[it.kind] && at[it.kind][id]; if (f) f(c, t, info || {}); },
      dog
    };
  };
})();
