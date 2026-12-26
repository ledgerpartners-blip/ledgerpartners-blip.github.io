/* Ledger & Partners: more calculation questions. Figures are new every time (original content). */
(function () {
  const FR = window.FR, { U } = FR, $ = U.money, f = U.fmt, R = U.round, ri = U.ri, pick = U.pick, k = 1000;
  const Q = (en, vi, answer, distract, een, evi, extra) => FR.N(Object.assign({ q: [en, vi], answer, distract, explain: [een, evi] }, extra));
  const add = (topic, list) => { const t = FR.topics[topic]; t.gens.push(...list); };
  const MON = [['January', '1'], ['February', '2'], ['March', '3'], ['April', '4'], ['May', '5'], ['June', '6'], ['July', '7'], ['August', '8'], ['September', '9'], ['October', '10'], ['November', '11'], ['December', '12']];
  const first = m => ['1 ' + MON[m - 1][0], '1/' + m];
  const tbl = (head, rows) => U.table(head, rows);
  const QT = (en, vi, t, answer, distract, een, evi, extra) => FR.N(Object.assign({ q: [en + t[0], vi + t[1]], answer, distract, explain: [een, evi] }, extra));

  add('A1', [
    function capMaint() {
      const n = ri(50, 200, 10), c = ri(10, 30), g = ri(3, 6), rise = ri(8, 14), sell = R(c * 1.6), phys = Math.random() < 0.5;
      const cap = n * c, take = n * sell, real = take - cap * (1 + g / 100), ph = take - cap * (1 + rise / 100);
      return Q(`A trader starts with ${$(cap)} of capital and spends all of it on ${n} units at ${$(c)} each. All are sold for cash at ${$(sell)} each. General inflation was ${g}% and the price of the units rose ${rise}%. What is the profit under <b>${phys ? 'physical' : 'real financial'} capital maintenance</b>?`,
        `Một thương nhân có vốn ${$(cap)}, dùng hết để mua ${n} sản phẩm giá ${$(c)}. Bán hết thu tiền mặt giá ${$(sell)} mỗi sản phẩm. Lạm phát chung ${g}%, giá sản phẩm tăng ${rise}%. Lợi nhuận theo <b>bảo toàn vốn ${phys ? 'vật chất' : 'tài chính thực'}</b> là bao nhiêu?`,
        phys ? ph : real, [phys ? real : ph, take - cap, take - cap * (1 + (g + rise) / 100)],
        `Closing capital ${$(take)} − opening capital restated for ${phys ? 'the specific price rise' : 'general inflation'} ${$(R(cap * (1 + (phys ? rise : g) / 100), 2))}.`, `Vốn cuối kỳ ${$(take)} − vốn đầu kỳ điều chỉnh theo ${phys ? 'mức tăng giá riêng' : 'lạm phát chung'} ${$(R(cap * (1 + (phys ? rise : g) / 100), 2))}.`, { dp: 2 });
    },
    function basis() {
      const life = pick([5, 8, 10]), used = ri(2, life - 2), cost = life * ri(6, 20) * k, now = life * ri(21, 30) * k, cur = Math.random() < 0.5, left = life - used;
      const a = now / life * left, h = cost / life * left;
      return Q(`A machine cost ${$(cost)} and has been used for ${used} of its ${life} years (no residual value). A new identical machine now costs ${$(now)}. What is its carrying amount at <b>${cur ? 'current cost' : 'historical cost'}</b>?`,
        `Một máy có nguyên giá ${$(cost)}, đã dùng ${used} trong ${life} năm (không có giá trị thanh lý). Máy mới y hệt hiện giá ${$(now)}. Giá trị ghi sổ theo <b>${cur ? 'giá hiện hành' : 'giá gốc'}</b> là bao nhiêu?`,
        cur ? a : h, [cur ? h : a, cur ? now : cost, cur ? now - cost / life * used : cost - now / life * used],
        `${$(cur ? now : cost)} × ${left}/${life}.`, `${$(cur ? now : cost)} × ${left}/${life}.`);
    }
  ]);

  add('B1', [
    function changeLife() {
      const life = pick([8, 10, 12]), used = ri(2, 4), dep = ri(5, 20) * k, cost = dep * life, left = ri(2, life - used - 2), nbv = cost - dep * used, a = R(nbv / left);
      return Q(`A machine cost ${$(cost)} with a life of ${life} years and no residual value. After ${used} years the <b>remaining</b> life is revised to ${left} years. What is the depreciation charge for the next year?`, `Máy có nguyên giá ${$(cost)}, thời gian dùng ${life} năm, không có giá trị thanh lý. Sau ${used} năm, thời gian <b>còn lại</b> được ước tính lại là ${left} năm. Khấu hao năm tiếp theo là bao nhiêu?`,
        a, [dep, R(cost / left), R(cost / (used + left))], `Carrying amount ${$(cost)} − ${used} × ${$(dep)} = ${$(nbv)}, spread over ${left} years.`, `Giá trị ghi sổ ${$(cost)} − ${used} × ${$(dep)} = ${$(nbv)}, chia cho ${left} năm.`);
    },
    function reducing() {
      const cost = ri(20, 90) * 2 * k, r = pick([0.2, 0.25, 0.3]), n = pick([2, 3]), before = cost * Math.pow(1 - r, n - 1), a = R(before * r);
      return Q(`Vehicles cost ${$(cost)} and are depreciated at ${R(r * 100)}% a year on the reducing balance. What is the charge for <b>year ${n}</b>?`, `Xe có nguyên giá ${$(cost)}, khấu hao ${R(r * 100)}%/năm theo số dư giảm dần. Khấu hao <b>năm thứ ${n}</b> là bao nhiêu?`,
        a, [R(cost * r), R(cost * r * n), R(before * (1 - r))], `Carrying amount at the start of year ${n}: ${$(R(before))}. × ${R(r * 100)}%.`, `Giá trị ghi sổ đầu năm ${n}: ${$(R(before))}. × ${R(r * 100)}%.`);
    },
    function component() {
      const h = ri(20, 60) * 20 * k, e = ri(4, 12) * 10 * k, eh = pick([10, 20]), le = pick([4, 5]), ins = ri(2, 6) * 5 * k, a = h / eh + e / le + ins / 5;
      return Q(`A ship is made up of a hull ${$(h)} (life ${eh} years), engines ${$(e)} (life ${le} years) and a safety inspection ${$(ins)} that is needed every 5 years. What is the total depreciation for the first year?`, `Một con tàu gồm thân tàu ${$(h)} (${eh} năm), động cơ ${$(e)} (${le} năm) và đợt kiểm định an toàn ${$(ins)} phải làm 5 năm một lần. Tổng khấu hao năm đầu là bao nhiêu?`,
        a, [R((h + e + ins) / eh), h / eh + e / le, h / eh + e / le + ins], `${$(h / eh)} + ${$(e / le)} + ${$(ins / 5)}. Each part is depreciated over its own life.`, `${$(h / eh)} + ${$(e / le)} + ${$(ins / 5)}. Mỗi bộ phận khấu hao theo thời gian riêng.`);
    },
    function generalBorrow() {
      const l1 = ri(2, 6) * 1000 * k, l2 = ri(3, 9) * 1000 * k, r1 = pick([6, 7, 8]), r2 = pick([9, 10, 11]), rate = (l1 * r1 + l2 * r2) / (l1 + l2), rr = R(rate, 1), spend = ri(10, 25) * 100 * k, m = ri(4, 9), a = R(spend * rr / 100 * m / 12);
      return Q(`A company has two general loans all year: ${$(l1)} at ${r1}% and ${$(l2)} at ${r2}%. It spends ${$(spend)} from them on a new factory that is under construction for the last ${m} months of the year. What borrowing cost is capitalised? (Round the capitalisation rate to one decimal place.)`, `Công ty có hai khoản vay chung suốt năm: ${$(l1)} lãi ${r1}% và ${$(l2)} lãi ${r2}%. Công ty dùng ${$(spend)} từ đó để xây nhà máy trong ${m} tháng cuối năm. Vốn hóa bao nhiêu chi phí đi vay? (Làm tròn tỷ lệ vốn hóa một chữ số thập phân.)`,
        a, [R(spend * rr / 100), R(spend * (r1 + r2) / 200 * m / 12), R(spend * r1 / 100 * m / 12)], `Rate: (${$(l1 * r1 / 100)} + ${$(l2 * r2 / 100)}) ÷ ${$(l1 + l2)} = ${rr}%. × ${$(spend)} × ${m}/12.`, `Tỷ lệ: (${$(l1 * r1 / 100)} + ${$(l2 * r2 / 100)}) ÷ ${$(l1 + l2)} = ${rr}%. × ${$(spend)} × ${m}/12.`);
    },
    function revaluedSale() {
      const ca = ri(40, 90) * 10 * k, sur = ri(5, 15) * 10 * k, g = ri(2, 9) * 5 * k, p = ca + g, fee = ri(2, 8) * k, a = g - fee;
      return Q(`A property carried at a revalued ${$(ca)} is sold for ${$(p)}. Selling costs are ${$(fee)}. The revaluation surplus for this property is ${$(sur)}. What gain goes to <b>profit or loss</b>?`, `Bất động sản có giá trị đánh giá lại ${$(ca)} được bán giá ${$(p)}. Chi phí bán ${$(fee)}. Thặng dư đánh giá lại của tài sản này là ${$(sur)}. Khoản lãi ghi vào <b>lãi lỗ</b> là bao nhiêu?`,
        a, [a + sur, g, g + sur], `${$(p)} − ${$(fee)} − ${$(ca)}. The surplus moves to retained earnings, not to profit or loss.`, `${$(p)} − ${$(fee)} − ${$(ca)}. Thặng dư chuyển sang lợi nhuận giữ lại, không qua lãi lỗ.`);
    },
    function toInvProp() {
      const ca = ri(20, 60) * 20 * k, up = ri(4, 12) * 10 * k, up2 = ri(1, 5) * 10 * k, oci = Math.random() < 0.5;
      return Q(`An office used by the company had a carrying amount of ${$(ca)}. On 1 July it was rented to a tenant and its fair value was ${$(ca + up)}. At 31 December the fair value was ${$(ca + up + up2)}. The fair value model is used. What gain is recognised in <b>${oci ? 'other comprehensive income' : 'profit or loss'}</b>?`, `Văn phòng công ty đang dùng có giá trị ghi sổ ${$(ca)}. Ngày 1/7 chuyển sang cho thuê, giá trị hợp lý ${$(ca + up)}. Ngày 31/12 giá trị hợp lý ${$(ca + up + up2)}. Công ty dùng mô hình giá trị hợp lý. Khoản lãi ghi vào <b>${oci ? 'OCI' : 'lãi lỗ'}</b> là bao nhiêu?`,
        oci ? up : up2, [oci ? up2 : up, up + up2, ca + up2], 'The rise up to the date of change follows IAS 16 (OCI). Later changes go to profit or loss under IAS 40.', 'Phần tăng đến ngày chuyển đổi theo IAS 16 (OCI). Thay đổi sau đó vào lãi lỗ theo IAS 40.');
    }
  ]);

  add('B2', [
    function unitsAmort() {
      const c = ri(20, 80) * 10 * k, tot = pick([20, 25, 40, 50]) * k, s = tot * pick([0.1, 0.2, 0.3]), a = R(c * s / tot);
      return Q(`Capitalised development costs are ${$(c)}. The product should sell ${f(tot)} units over 4 years. In the first year ${f(s)} units are sold, and sales are the best guide to how the benefits are used. What is the amortisation charge for the first year?`, `Chi phí phát triển đã vốn hóa ${$(c)}. Sản phẩm dự kiến bán ${f(tot)} chiếc trong 4 năm. Năm đầu bán ${f(s)} chiếc, và lượng bán phản ánh tốt nhất cách dùng lợi ích. Phân bổ năm đầu là bao nhiêu?`,
        a, [c / 4, c - a, R(c * s / tot / 4)], `${$(c)} × ${f(s)}/${f(tot)}.`, `${$(c)} × ${f(s)}/${f(tot)}.`);
    },
    function licence() {
      const yrs = pick([4, 5, 6]), c = yrs * ri(6, 20) * k * 12 / 12, m = ri(3, 9), start = 13 - m, d = first(start), a = R(c / yrs * m / 12);
      return Q(`A ${yrs}-year licence was bought for ${$(c)} on ${d[0]}. The year ends 31 December. What is its carrying amount at the first year end?`, `Giấy phép ${yrs} năm được mua giá ${$(c)} ngày ${d[1]}. Năm tài chính kết thúc 31/12. Giá trị ghi sổ cuối năm đầu là bao nhiêu?`,
        c - a, [c - c / yrs, a, c], `${$(c)} − ${$(c)} ÷ ${yrs} × ${m}/12 = ${$(c)} − ${$(a)}.`, `${$(c)} − ${$(c)} ÷ ${yrs} × ${m}/12 = ${$(c)} − ${$(a)}.`);
    },
    function devExpense() {
      const m = ri(12, 40) * k, before = ri(3, 6), after = 12 - before, re = ri(20, 90) * k, a = re + m * before;
      return Q(`During the year a company spent ${$(re)} on research into new batteries. It also spent ${$(m)} a month on developing one model all year. That project met all the capitalisation criteria after ${before} months. What total goes to <b>profit or loss</b>? (Production has not started.)`, `Trong năm công ty chi ${$(re)} nghiên cứu pin mới, và chi ${$(m)} mỗi tháng cả năm để phát triển một mẫu pin. Dự án đủ tiêu chí vốn hóa sau ${before} tháng. Tổng số ghi vào <b>lãi lỗ</b> là bao nhiêu? (Chưa bắt đầu sản xuất.)`,
        a, [re, re + m * 12, m * after], `Research ${$(re)} + ${before} months × ${$(m)}. The other ${after} months are capitalised.`, `Nghiên cứu ${$(re)} + ${before} tháng × ${$(m)}. ${after} tháng còn lại được vốn hóa.`);
    }
  ]);

  add('B3', [
    function reversal() {
      const life = 10, d = ri(6, 20) * k, cost = d * life, used = 4, nbv = cost - used * d, left = life - used, rec = left * pick([3, 4]) * k, y = 2;
      const now = rec - rec / left * y, cap = cost - (used + y) * d, val = cap + ri(1, 6) * k, a = cap - now;
      return Q(`A machine cost ${$(cost)} with a 10-year life. After 4 years it was impaired to ${$(rec)}, with its remaining life unchanged. Two years later its recoverable amount is ${$(val)}. What reversal is recognised?`, `Máy có nguyên giá ${$(cost)}, dùng 10 năm. Sau 4 năm bị suy giảm còn ${$(rec)}, thời gian còn lại không đổi. Hai năm sau giá trị có thể thu hồi là ${$(val)}. Hoàn nhập bao nhiêu?`,
        a, [val - now, nbv - rec, val - cap], `Carrying amount now ${$(now)}. Without the impairment it would be ${$(cap)}, and that is the limit.`, `Giá trị ghi sổ hiện nay ${$(now)}. Nếu không suy giảm sẽ là ${$(cap)}, đó là mức trần.`);
    },
    function depAfter() {
      const ca = ri(30, 80) * 5 * k, left = pick([4, 5]), rec = left * ri(12, 24) * k, fee = ri(2, 8) * k, viu = rec - ri(1, 6) * k, fv = rec + fee, r = Math.min(rec, ca), a = r / left;
      return ca <= rec ? depAfter() : Q(`An asset carried at ${$(ca)} has a fair value of ${$(fv)}, costs of disposal of ${$(fee)} and a value in use of ${$(viu)}. It has ${left} years left. What is next year's depreciation?`, `Tài sản có giá trị ghi sổ ${$(ca)}, giá trị hợp lý ${$(fv)}, chi phí bán ${$(fee)}, giá trị sử dụng ${$(viu)}. Còn dùng ${left} năm. Khấu hao năm sau là bao nhiêu?`,
        a, [R(ca / left), R(viu / left), R(fv / left)], `Recoverable amount: the higher of ${$(rec)} and ${$(viu)} = ${$(rec)}. ÷ ${left} years.`, `Giá trị có thể thu hồi: số cao hơn giữa ${$(rec)} và ${$(viu)} = ${$(rec)}. ÷ ${left} năm.`);
    },
    function cguOne() {
      const g = ri(2, 6) * 10 * k, p = ri(12, 30) * 10 * k, b = ri(20, 50) * 10 * k, x = pick([1, 2, 3]) * 10 * k, loss = g + x * 5, tot = g + p + b, pl = R((loss - g) * p / (p + b));
      return QT(`A cash-generating unit has these carrying amounts. Its recoverable amount is ${$(tot - loss)}. What is the impairment charged to the <b>plant</b>?`, `Một đơn vị tạo tiền có các giá trị ghi sổ sau. Giá trị có thể thu hồi là ${$(tot - loss)}. Suy giảm phân bổ cho <b>máy móc</b> là bao nhiêu?`,
        tbl(null, [[['Goodwill', 'Goodwill'], $(g)], [['Plant', 'Máy móc'], $(p)], [['Buildings', 'Nhà xưởng'], $(b)]]), pl, [R(loss * p / tot), R(loss * p / (p + b)), loss - g],
        `Loss ${$(loss)}. Goodwill takes ${$(g)} first. The other ${$(loss - g)} is shared by carrying amount: × ${f(p)}/${f(p + b)}.`, `Lỗ ${$(loss)}. Goodwill chịu trước ${$(g)}. Còn ${$(loss - g)} phân bổ theo giá trị ghi sổ: × ${f(p)}/${f(p + b)}.`);
    }
  ]);

  add('B4', [
    function contractAsset() {
      const p = ri(20, 80) * 100 * k, pc = pick([20, 30, 35, 40, 60]), rev = p * pc / 100, d = ri(4, 12) * 10 * k, up = Math.random() < 0.5, inv = up ? rev - d : rev + d;
      return Q(`A building contract has a price of ${$(p)} and is ${pc}% complete at the first year end. The customer has been invoiced ${$(inv)}. What is the contract ${up ? 'asset' : 'liability'} at the year end?`, `Hợp đồng xây dựng giá ${$(p)}, cuối năm đầu hoàn thành ${pc}%. Đã xuất hóa đơn ${$(inv)}. ${up ? 'Tài sản' : 'Nợ phải trả'} theo hợp đồng cuối năm là bao nhiêu?`,
        d, [rev, inv, p - inv], `Revenue ${$(rev)} compared with ${$(inv)} invoiced.`, `Doanh thu ${$(rev)} so với đã xuất hóa đơn ${$(inv)}.`);
    },
    function yearTwo() {
      const p = ri(20, 60) * 100 * k, a1 = pick([20, 25, 30]), a2 = pick([65, 70, 80]), a = R(p * (a2 - a1) / 100);
      return Q(`A contract with a fixed price of ${$(p)} was ${a1}% complete at the end of year 1 and ${a2}% complete at the end of year 2. What revenue is recognised in <b>year 2</b>?`, `Hợp đồng giá cố định ${$(p)}, cuối năm 1 hoàn thành ${a1}%, cuối năm 2 hoàn thành ${a2}%. Doanh thu <b>năm 2</b> là bao nhiêu?`,
        a, [R(p * a2 / 100), R(p * a1 / 100), R(p * (100 - a2) / 100)], `${$(R(p * a2 / 100))} to date − ${$(R(p * a1 / 100))} in year 1.`, `${$(R(p * a2 / 100))} lũy kế − ${$(R(p * a1 / 100))} của năm 1.`);
    },
    function variable() {
      const b = ri(20, 80) * 10 * k, x = ri(2, 8) * 10 * k, p1 = pick([60, 70, 80]), hi = R(b + x * p1 / 100), many = Math.random() < 0.5;
      return Q(many ? `A company has many similar contracts, each with a fixed fee of ${$(b)} and a bonus of ${$(x)} that is earned in ${p1}% of cases. Using the <b>expected value</b> method, and ignoring the constraint, what is the transaction price of one contract?` : `A contract has a fixed fee of ${$(b)} and one bonus of ${$(x)}, which is ${p1}% likely. There are only two outcomes and a significant reversal is not expected. Using the <b>most likely amount</b>, what is the transaction price?`,
        many ? `Công ty có nhiều hợp đồng giống nhau, mỗi hợp đồng phí cố định ${$(b)} và thưởng ${$(x)} đạt được trong ${p1}% trường hợp. Theo phương pháp <b>giá trị kỳ vọng</b>, bỏ qua giới hạn, giá giao dịch của một hợp đồng là bao nhiêu?` : `Hợp đồng có phí cố định ${$(b)} và một khoản thưởng ${$(x)}, khả năng ${p1}%. Chỉ có hai kết quả và khó xảy ra đảo ngược đáng kể. Theo <b>số có khả năng nhất</b>, giá giao dịch là bao nhiêu?`,
        many ? hi : b + x, [many ? b + x : hi, b, R(b * p1 / 100 + x)], many ? `${$(b)} + ${p1}% × ${$(x)}.` : `${$(b)} + ${$(x)}: the bonus is the most likely outcome.`, many ? `${$(b)} + ${p1}% × ${$(x)}.` : `${$(b)} + ${$(x)}: có thưởng là kết quả khả năng nhất.`);
    },
    function repurchase() {
      const s = ri(10, 60) * 10 * k, r = pick([6, 8, 10]), a = s * r / 100, back = R(s * Math.pow(1 + r / 100, 2)), y2 = Math.random() < 0.5, i2 = R((s + a) * r / 100);
      return Q(`Goods are sold to a bank for ${$(s)} and will be bought back in two years for ${$(back)}, which is ${r}% a year. What finance cost is recognised in <b>year ${y2 ? 2 : 1}</b>?`, `Bán hàng cho ngân hàng giá ${$(s)} và sẽ mua lại sau hai năm giá ${$(back)}, tương đương ${r}%/năm. Chi phí tài chính <b>năm ${y2 ? 2 : 1}</b> là bao nhiêu?`,
        y2 ? i2 : a, [y2 ? a : i2, R((back - s) / 2), back - s], `This is a loan. ${y2 ? `(${$(s)} + ${$(a)})` : $(s)} × ${r}%.`, `Đây là khoản vay. ${y2 ? `(${$(s)} + ${$(a)})` : $(s)} × ${r}%.`);
    },
    function points() {
      const s = ri(20, 90) * 10 * k, ratio = pick([5, 10, 20]), pts = s / 10, rate = pick([50, 60, 80]), v = R(pts * rate / 100), a = R(s * v / (s + v));
      return Q(`A shop sells goods for ${$(s)} and gives ${f(pts)} loyalty points. Each point is worth $1 off a later purchase and ${rate}% are expected to be used. The goods sell for ${$(s)} on their own. What amount is <b>deferred</b> for the points?`, `Cửa hàng bán hàng thu ${$(s)} và tặng ${f(pts)} điểm. Mỗi điểm giảm $1 cho lần mua sau, dự kiến ${rate}% được dùng. Giá bán riêng của hàng là ${$(s)}. Phần <b>hoãn lại</b> cho điểm thưởng là bao nhiêu?`,
        a, [v, pts, R(s * pts / (s + pts))], `Stand-alone value of points: ${f(pts)} × ${rate}% = ${$(v)}. Share: ${$(s)} × ${f(v)}/${f(s + v)}.`, `Giá trị riêng của điểm: ${f(pts)} × ${rate}% = ${$(v)}. Phân bổ: ${$(s)} × ${f(v)}/${f(s + v)}.`);
    }
  ]);

  add('B5', [
    function grantSplit() {
      const life = pick([5, 8, 10]), g = life * ri(4, 15) * k, y = g / life, cur = Math.random() < 0.5, nc = g - 2 * y;
      return Q(`On 1 January 20X5 a government grant of ${$(g)} was received for a machine with a ${life}-year life. Grants are shown as deferred income. What is the <b>${cur ? 'current' : 'non-current'}</b> liability at 31 December 20X5?`, `Ngày 1/1/20X5 nhận trợ cấp ${$(g)} để mua máy dùng ${life} năm. Trợ cấp được ghi là thu nhập chưa thực hiện. Nợ <b>${cur ? 'ngắn hạn' : 'dài hạn'}</b> ngày 31/12/20X5 là bao nhiêu?`,
        cur ? y : nc, [cur ? g - y : g - y, cur ? nc : y, g], `${$(y)} a year is released. After one year ${$(g - y)} is left, and ${$(y)} of it is due within a year.`, `Mỗi năm phân bổ ${$(y)}. Sau một năm còn ${$(g - y)}, trong đó ${$(y)} phân bổ trong năm tới.`);
    },
    function grantRepay() {
      const life = 10, g = life * ri(5, 20) * k, n = ri(2, 5), rel = g / life * n, bal = g - rel;
      return Q(`A grant of ${$(g)} for a machine was being released over 10 years. After ${n} years the company breaks the conditions and must repay <b>all</b> of it. What is charged to profit or loss on repayment?`, `Trợ cấp ${$(g)} để mua máy được phân bổ trong 10 năm. Sau ${n} năm công ty vi phạm điều kiện và phải hoàn trả <b>toàn bộ</b>. Ghi vào lãi lỗ bao nhiêu khi hoàn trả?`,
        rel, [bal, g, g / life], `Deferred income left ${$(bal)} is used first. The other ${$(rel)} is an expense.`, `Dùng hết thu nhập chưa thực hiện còn lại ${$(bal)} trước. Phần ${$(rel)} là chi phí.`);
    },
    function netDep() {
      const life = pick([4, 5, 8]), c = life * ri(20, 60) * k, pc = pick([20, 25, 40]), g = R(c * pc / 100), a = R((c - g) / life);
      return Q(`A machine cost ${$(c)} and has a ${life}-year life. The government paid ${pc}% of the cost and the company <b>deducts grants from the cost of assets</b>. What is the yearly depreciation?`, `Máy có nguyên giá ${$(c)}, dùng ${life} năm. Nhà nước tài trợ ${pc}% và công ty <b>ghi giảm nguyên giá bằng trợ cấp</b>. Khấu hao hằng năm là bao nhiêu?`,
        a, [c / life, R(g / life), c / life + R(g / life)], `(${$(c)} − ${$(g)}) ÷ ${life}.`, `(${$(c)} − ${$(g)}) ÷ ${life}.`);
    },
    function wages() {
      const w = ri(10, 40) * 6 * k, n = pick([2, 3]), m = ri(3, 9), a = R(w / n * m / 12), d = first(13 - m);
      return Q(`On ${d[0]} 20X5 a grant of ${$(w)} was received to support wages evenly over the next ${n} years. How much is income in the year to 31 December 20X5?`, `Ngày ${d[1]}/20X5 nhận trợ cấp ${$(w)} để hỗ trợ lương đều trong ${n} năm tới. Bao nhiêu là thu nhập của năm kết thúc 31/12/20X5?`,
        a, [w / n, w, R(w * m / 12)], `${$(w)} ÷ ${n} × ${m}/12.`, `${$(w)} ÷ ${n} × ${m}/12.`);
    }
  ]);

  add('B6', [
    function premiumYr2() {
      const n = ri(10, 60) * 100 * k, c = pick([2, 3, 4]), e = pick([7, 8, 9]), cost = R(n * 0.02), o = n - cost, i1 = R(o * e / 100), c1 = o + i1 - n * c / 100, i2 = R(c1 * e / 100);
      return Q(`Loan notes of ${$(n)} were issued at par on 1 January 20X5 with issue costs of ${$(cost)}. They pay ${c}% a year in arrears and will be redeemed at a premium. The effective rate is ${e}%. What is the finance cost for <b>20X6</b>?`, `Phát hành trái phiếu ${$(n)} theo mệnh giá ngày 1/1/20X5, chi phí phát hành ${$(cost)}. Lãi trả ${c}%/năm cuối kỳ, hoàn trả có phụ trội. Lãi suất thực tế ${e}%. Chi phí tài chính <b>20X6</b> là bao nhiêu?`,
        i2, [i1, R(n * c / 100), R(n * e / 100)], `20X5: ${$(o)} + ${$(i1)} − ${$(n * c / 100)} = ${$(c1)}. 20X6: × ${e}%.`, `20X5: ${$(o)} + ${$(i1)} − ${$(n * c / 100)} = ${$(c1)}. 20X6: × ${e}%.`);
    },
    function bondAsset() {
      const n = ri(10, 50) * 10 * k, disc = R(n * pick([0.04, 0.05, 0.06])), c = pick([4, 5]), e = c + 2, o = n - disc, inc = R(o * e / 100), cl = o + inc - n * c / 100;
      return Q(`A company buys ${$(n)} of ${c}% bonds for ${$(o)} and will hold them to collect the cash. The effective rate is ${e}% and interest is received at the year end. What is the carrying amount after one year?`, `Công ty mua trái phiếu mệnh giá ${$(n)} lãi ${c}% với giá ${$(o)} và giữ để thu dòng tiền. Lãi suất thực tế ${e}%, lãi nhận cuối năm. Giá trị ghi sổ sau một năm là bao nhiêu?`,
        cl, [o + inc, o, n], `${$(o)} + ${$(inc)} income − ${$(n * c / 100)} received.`, `${$(o)} + thu nhập ${$(inc)} − đã nhận ${$(n * c / 100)}.`);
    },
    function issueCosts() {
      const n = ri(10, 90) * 10 * k, p = pick([180, 240, 250, 320]) / 100, fee = ri(5, 20) * k, a = R(n * (p - 0.5)) - fee;
      return Q(`A company issues ${f(n)} ordinary shares with a nominal value of 50 cents at $${p.toFixed(2)} each. Issue costs are ${$(fee)}. By how much does <b>share premium</b> rise?`, `Công ty phát hành ${f(n)} cổ phiếu mệnh giá 50 cent với giá $${p.toFixed(2)}. Chi phí phát hành ${$(fee)}. <b>Thặng dư vốn cổ phần</b> tăng bao nhiêu?`,
        a, [a + fee, R(n * (p - 1)) - fee, R(n * p) - fee], `${f(n)} × $${(p - 0.5).toFixed(2)} − ${$(fee)}. Issue costs reduce equity.`, `${f(n)} × $${(p - 0.5).toFixed(2)} − ${$(fee)}. Chi phí phát hành làm giảm vốn.`);
    },
    function matrix() {
      const a = ri(20, 80) * 10 * k, b = ri(5, 20) * 10 * k, c = ri(2, 8) * 10 * k, ans = R(a * 0.01 + b * 0.05 + c * 0.2), open = R(ans * pick([0.6, 0.7, 0.8])), chg = Math.random() < 0.5;
      return QT(`Receivables and expected loss rates are shown below. ${chg ? `The allowance brought forward is ${$(open)}. What is the <b>charge for the year</b>?` : 'What loss allowance is needed at the year end?'}`, `Phải thu và tỷ lệ tổn thất dự kiến như sau. ${chg ? `Dự phòng đầu kỳ là ${$(open)}. <b>Chi phí trong năm</b> là bao nhiêu?` : 'Cần dự phòng tổn thất bao nhiêu cuối năm?'}`,
        tbl([['Age', 'Tuổi nợ'], '$', ['Loss rate', 'Tỷ lệ']], [[['Not due', 'Chưa đến hạn'], f(a), '1%'], [['1–60 days late', 'Trễ 1–60 ngày'], f(b), '5%'], [['Over 60 days late', 'Trễ hơn 60 ngày'], f(c), '20%']]),
        chg ? ans - open : ans, [chg ? ans : R(c * 0.2), R(b * 0.05 + c * 0.2), chg ? ans + open : R((a + b + c) * 0.05)], `${$(R(a * 0.01))} + ${$(R(b * 0.05))} + ${$(R(c * 0.2))} = ${$(ans)}${chg ? `, less ${$(open)}` : ''}.`, `${$(R(a * 0.01))} + ${$(R(b * 0.05))} + ${$(R(c * 0.2))} = ${$(ans)}${chg ? `, trừ ${$(open)}` : ''}.`);
    },
    function factoring() {
      const r = ri(20, 80) * 10 * k, pc = pick([80, 85, 90]), fee = ri(2, 9) * k, w = Math.random() < 0.5, cash = R(r * pc / 100);
      return Q(w ? `Receivables of ${$(r)} are passed to a factor for ${$(cash)}. The factor can demand the money back if customers do not pay within three months. What liability is recognised?` : `Receivables of ${$(r)} are sold to a factor for ${$(cash)} with <b>no recourse</b>. Nothing more will be paid by either side. What is charged to profit or loss?`, w ? `Chuyển khoản phải thu ${$(r)} cho công ty bao thanh toán, nhận ${$(cash)}. Họ có quyền đòi lại nếu khách không trả trong ba tháng. Ghi nhận nợ phải trả bao nhiêu?` : `Bán khoản phải thu ${$(r)} cho công ty bao thanh toán giá ${$(cash)}, <b>không truy đòi</b>. Hai bên không trả thêm gì. Ghi vào lãi lỗ bao nhiêu?`,
        w ? cash : r - cash, [w ? r - cash : cash, r, 0.5 * r], w ? 'The company still carries the risk of bad debts, so the cash is a loan and the receivables stay.' : 'The risk has passed. The receivables are removed and the shortfall is an expense.', w ? 'Công ty vẫn chịu rủi ro nợ xấu nên số tiền là khoản vay, khoản phải thu vẫn giữ.' : 'Rủi ro đã chuyển giao. Xóa khoản phải thu và phần thiếu là chi phí.');
    },
    function fvGain() {
      const n = ri(2, 20) * k * 5, p = ri(20, 60) / 10, up = ri(3, 15) / 10, fee = ri(1, 6) * 500, pl = Math.random() < 0.5, g = R(n * up);
      return Q(`${f(n)} shares were bought at $${p.toFixed(2)} each plus fees of ${$(fee)}. They are held at fair value through ${pl ? '<b>profit or loss</b>' : '<b>other comprehensive income</b>'}. At the year end the price is $${(p + up).toFixed(2)}. What gain is shown on remeasurement?`, `Mua ${f(n)} cổ phiếu giá $${p.toFixed(2)} cộng phí ${$(fee)}. Nắm giữ theo giá trị hợp lý qua ${pl ? '<b>lãi lỗ</b>' : '<b>OCI</b>'}. Cuối năm giá là $${(p + up).toFixed(2)}. Lãi đánh giá lại là bao nhiêu?`,
        pl ? g : g - fee, [pl ? g - fee : g, g + fee, R(n * (p + up))], pl ? `Fees are expensed, so the gain is ${f(n)} × $${up.toFixed(2)}.` : `Fees are part of cost: ${$(R(n * (p + up)))} − (${$(R(n * p))} + ${$(fee)}).`, pl ? `Phí ghi vào chi phí nên lãi là ${f(n)} × $${up.toFixed(2)}.` : `Phí nằm trong giá gốc: ${$(R(n * (p + up)))} − (${$(R(n * p))} + ${$(fee)}).`);
    }
  ]);

  const lease = () => { const n = pick([4, 5, 6]), r = pick([5, 6, 8, 10]) / 100, p = ri(10, 60) * k, L = R(p * U.af(r, n)), i1 = R(L * r), c1 = L + i1 - p, i2 = R(c1 * r), c2 = c1 + i2 - p; return { n, r, p, L, i1, c1, i2, c2, rr: R(r * 100) }; };
  add('B7', [
    function leaseCurrent() {
      const x = lease(), cur = Math.random() < 0.5;
      return Q(`A ${x.n}-year lease began on 1 January 20X5 with payments of ${$(x.p)} on each 31 December. The lease liability at the start was ${$(x.L)} at ${x.rr}%. What is the <b>${cur ? 'current' : 'non-current'}</b> lease liability at 31 December 20X5?`, `Hợp đồng thuê ${x.n} năm bắt đầu 1/1/20X5, trả ${$(x.p)} vào mỗi 31/12. Nợ thuê ban đầu ${$(x.L)}, lãi suất ${x.rr}%. Nợ thuê <b>${cur ? 'ngắn hạn' : 'dài hạn'}</b> ngày 31/12/20X5 là bao nhiêu?`,
        cur ? x.c1 - x.c2 : x.c2, [cur ? x.c2 : x.c1 - x.c2, x.c1, cur ? x.p : x.L - x.p], `End of 20X5 ${$(x.c1)}. End of 20X6 ${$(x.c2)}: this is the non-current part. The rest is current.`, `Cuối 20X5 ${$(x.c1)}. Cuối 20X6 ${$(x.c2)}: đây là phần dài hạn. Còn lại là ngắn hạn.`);
    },
    function rouCost() {
      const pv = ri(50, 200) * k, dep = ri(2, 9) * k, dir = ri(1, 6) * k, inc = ri(1, 4) * k, dis = ri(2, 9) * k, a = pv + dep + dir - inc + dis;
      return QT('At the start of a lease the figures are as below. What is the initial cost of the <b>right-of-use asset</b>?', 'Khi bắt đầu hợp đồng thuê có các số liệu sau. Giá trị ban đầu của <b>tài sản quyền sử dụng</b> là bao nhiêu?',
        tbl(null, [[['Present value of future payments', 'Giá trị hiện tại các khoản trả tương lai'], $(pv)], [['Payment made on the start date', 'Trả ngay ngày bắt đầu'], $(dep)], [['Direct costs of arranging the lease', 'Chi phí trực tiếp ban đầu'], $(dir)], [['Cash incentive received from the lessor', 'Ưu đãi tiền mặt nhận từ bên cho thuê'], $(inc)], [['Present value of dismantling costs', 'Giá trị hiện tại chi phí tháo dỡ'], $(dis)]]),
        a, [pv, a - dis, a + 2 * inc], `${$(pv)} + ${$(dep)} + ${$(dir)} − ${$(inc)} + ${$(dis)}.`, `${$(pv)} + ${$(dep)} + ${$(dir)} − ${$(inc)} + ${$(dis)}.`);
    },
    function leasePL() {
      const x = lease(), a = R(x.L / x.n) + x.i1;
      return Q(`A machine is leased for ${x.n} years with payments of ${$(x.p)} at each year end. The present value of the payments is ${$(x.L)} at ${x.rr}%. What is the <b>total</b> charge to profit or loss in year 1?`, `Thuê máy ${x.n} năm, trả ${$(x.p)} mỗi cuối năm. Giá trị hiện tại các khoản trả là ${$(x.L)} với lãi suất ${x.rr}%. <b>Tổng</b> chi phí vào lãi lỗ năm 1 là bao nhiêu?`,
        a, [x.p, R(x.L / x.n), x.i1], `Depreciation ${$(R(x.L / x.n))} + interest ${$(x.i1)}.`, `Khấu hao ${$(R(x.L / x.n))} + lãi ${$(x.i1)}.`);
    },
    function shortLease() {
      const m = pick([8, 10, 12]), free = pick([1, 2]), p = ri(2, 9) * 500, used = ri(3, 6), tot = p * (m - free), a = R(tot * used / m);
      return Q(`Equipment is leased for ${m} months. The first ${free === 1 ? 'month is' : free + ' months are'} rent free, then the rent is ${$(p)} a month. The short-term exemption is used. What expense is recognised for the first ${used} months?`, `Thuê thiết bị ${m} tháng. ${free} tháng đầu miễn phí, sau đó ${$(p)}/tháng. Áp dụng miễn trừ ngắn hạn. Chi phí của ${used} tháng đầu là bao nhiêu?`,
        a, [p * (used - free), p * used, tot], `Total rent ${$(tot)} spread over ${m} months, × ${used}.`, `Tổng tiền thuê ${$(tot)} chia đều ${m} tháng, × ${used}.`);
    }
  ]);

  add('B8', [
    function unwindYr2() {
      const x = ri(10, 90) * 10 * k, r = pick([5, 8, 10]) / 100, n = pick([5, 10]), pv = R(x * U.df(r, n)), i1 = R(pv * r), a = R((pv + i1) * r);
      return Q(`An oil company must pay ${$(x)} in ${n} years to clean a site. The provision at the start of year 1 was ${$(pv)} using ${R(r * 100)}%. What finance cost is charged in <b>year 2</b>?`, `Công ty dầu khí phải chi ${$(x)} sau ${n} năm để dọn mỏ. Dự phòng đầu năm 1 là ${$(pv)}, lãi suất ${R(r * 100)}%. Chi phí tài chính <b>năm 2</b> là bao nhiêu?`,
        a, [i1, R(x * r), R((x - pv) / n)], `End of year 1: ${$(pv + i1)}. × ${R(r * 100)}%.`, `Cuối năm 1: ${$(pv + i1)}. × ${R(r * 100)}%.`);
    },
    function restructure() {
      const red = ri(20, 90) * 10 * k, lea = ri(5, 30) * 10 * k, tr = ri(2, 12) * 10 * k, mk = ri(2, 9) * 10 * k, a = red + lea;
      return QT('A division will close. The plan was announced to staff before the year end. What <b>provision</b> is needed?', 'Một bộ phận sẽ đóng cửa. Kế hoạch đã công bố cho nhân viên trước cuối năm. Cần lập <b>dự phòng</b> bao nhiêu?',
        tbl(null, [[['Redundancy payments', 'Trợ cấp thôi việc'], $(red)], [['Penalty for ending contracts early', 'Phạt chấm dứt hợp đồng sớm'], $(lea)], [['Retraining staff who stay', 'Đào tạo lại nhân viên ở lại'], $(tr)], [['Marketing for the new structure', 'Tiếp thị cho cơ cấu mới'], $(mk)]]),
        a, [red + lea + tr, red + lea + tr + mk, red], 'Only direct costs of the closure count. Retraining and marketing relate to the future business.', 'Chỉ tính chi phí trực tiếp của việc đóng cửa. Đào tạo lại và tiếp thị thuộc hoạt động tương lai.');
    },
    function movement() {
      const o = ri(20, 60) * k, paid = ri(5, 18) * k, c = o - paid + ri(5, 30) * k, a = c - (o - paid);
      return Q(`A warranty provision was ${$(o)} at the start of the year. Claims of ${$(paid)} were paid and charged against it. The provision needed at the year end is ${$(c)}. What is the charge to profit or loss?`, `Dự phòng bảo hành đầu năm ${$(o)}. Đã chi trả ${$(paid)} trừ vào dự phòng. Cuối năm cần dự phòng ${$(c)}. Chi phí ghi vào lãi lỗ là bao nhiêu?`,
        a, [c - o, c, paid], `${$(c)} − (${$(o)} − ${$(paid)}).`, `${$(c)} − (${$(o)} − ${$(paid)}).`);
    },
    function customerAfter() {
      const d = ri(20, 90) * k, get = pick([10, 20, 25, 40]), a = R(d * (100 - get) / 100), after = ri(4, 18) * k;
      return Q(`A customer owed ${$(d)} at 31 December and went bankrupt in February, before the accounts were authorised. The company will recover ${get}% of the year-end debt. It also sold the customer ${$(after)} of goods in January. What loss is recorded in the year to 31 December?`, `Khách nợ ${$(d)} ngày 31/12 và phá sản tháng 2, trước khi BCTC được duyệt. Công ty thu hồi được ${get}% khoản nợ cuối năm. Tháng 1 còn bán thêm ${$(after)} cho khách này. Lỗ ghi nhận cho năm kết thúc 31/12 là bao nhiêu?`,
        a, [d, a + after, R(d * get / 100)], `${$(d)} × ${100 - get}%. The January sale belongs to next year.`, `${$(d)} × ${100 - get}%. Khoản bán tháng 1 thuộc năm sau.`);
    }
  ]);

  add('B9', [
    function weighted() {
      const a = ri(10, 40) * 10, ca = ri(10, 30), b = ri(10, 40) * 10, cb = ca + ri(2, 8), s = 10 * ri(8, Math.floor((a + b) / 10) - 5), left = a + b - s, wac = (a * ca + b * cb) / (a + b), ans = R(left * wac), fifo = left <= b ? left * cb : b * cb + (left - b) * ca, useF = Math.random() < 0.5;
      return Q(`Opening inventory was ${a} units at ${$(ca)}. Then ${b} units were bought at ${$(cb)} and ${s} units were sold after that. What is closing inventory using <b>${useF ? 'FIFO' : 'weighted average cost'}</b>?`, `Tồn đầu ${a} chiếc giá ${$(ca)}. Sau đó mua ${b} chiếc giá ${$(cb)}, rồi bán ${s} chiếc. Tồn cuối theo <b>${useF ? 'FIFO' : 'bình quân gia quyền'}</b> là bao nhiêu?`,
        useF ? fifo : ans, [useF ? ans : fifo, left * ca, R(left * (ca + cb) / 2)], useF ? `${left} units left, taken from the latest purchases first: ${$(fifo)}.` : `Average ${$(a * ca + b * cb)} ÷ ${a + b} = $${wac.toFixed(2)}. × ${left} units.`, useF ? `Còn ${left} chiếc, lấy từ lần mua gần nhất trước: ${$(fifo)}.` : `Bình quân ${$(a * ca + b * cb)} ÷ ${a + b} = $${wac.toFixed(2)}. × ${left} chiếc.`);
    },
    function threeLines() {
      const mk = i => { const c = ri(10, 60) * k, low = i === 1 || Math.random() < 0.4, s = low ? c - ri(1, 5) * k : c + ri(4, 12) * k, x = ri(1, 3) * k; return { c, s: s + (low ? 0 : x), x }; };
      const L = [0, 1, 2].map(mk), v = L.map(l => Math.min(l.c, l.s - l.x)), a = v.reduce((p, q) => p + q, 0), tc = L.reduce((p, l) => p + l.c, 0), tn = L.reduce((p, l) => p + l.s - l.x, 0);
      return QT('At what amount is inventory shown?', 'Hàng tồn kho được trình bày với giá trị bao nhiêu?', tbl([['Product', 'Sản phẩm'], ['Cost', 'Giá gốc'], ['Selling price', 'Giá bán'], ['Selling costs', 'Chi phí bán']], L.map((l, i) => ['ABC'[i], f(l.c), f(l.s), f(l.x)])),
        a, [Math.min(tc, tn), tc, L.reduce((p, l) => p + Math.min(l.c, l.s), 0)], `Lower of cost and net realisable value, line by line: ${v.map($).join(' + ')}.`, `Số thấp hơn giữa giá gốc và NRV theo từng dòng: ${v.map($).join(' + ')}.`);
    },
    function finish() {
      const c = ri(20, 60) * k, fin = ri(3, 10) * k, sc = ri(1, 5) * k, nrv = c - ri(2, 12) * k, p = nrv + fin + sc, a = c - nrv;
      return Q(`Half-finished boats have cost ${$(c)}. They need another ${$(fin)} to finish. They will sell for ${$(p)} with selling costs of ${$(sc)}. What write-down is needed?`, `Thuyền làm dở có giá gốc ${$(c)}. Cần thêm ${$(fin)} để hoàn thiện. Giá bán ${$(p)}, chi phí bán ${$(sc)}. Cần ghi giảm bao nhiêu?`,
        a, [a + fin, a + sc, fin + sc], `Net realisable value: ${$(p)} − ${$(fin)} − ${$(sc)} = ${$(nrv)}. Cost ${$(c)} is higher.`, `NRV: ${$(p)} − ${$(fin)} − ${$(sc)} = ${$(nrv)}. Giá gốc ${$(c)} cao hơn.`);
    },
    function herd() {
      const n = ri(5, 40) * 10, v0 = ri(20, 60) * 10, v1 = v0 + ri(3, 12) * 10, pc = pick([2, 4, 5]), a = R(n * (v1 - v0) * (100 - pc) / 100);
      return Q(`A farm owned ${n} cows all year. Fair value per cow rose from ${$(v0)} to ${$(v1)}. Costs to sell are ${pc}% of fair value. What gain goes to profit or loss?`, `Nông trại có ${n} con bò suốt năm. Giá trị hợp lý mỗi con tăng từ ${$(v0)} lên ${$(v1)}. Chi phí bán bằng ${pc}% giá trị hợp lý. Lãi ghi vào lãi lỗ là bao nhiêu?`,
        a, [n * (v1 - v0), R(n * v1 * (100 - pc) / 100), R(n * (v1 * (100 - pc) / 100 - v0))], `${n} × (${$(v1)} − ${$(v0)}) × ${100 - pc}%.`, `${n} × (${$(v1)} − ${$(v0)}) × ${100 - pc}%.`);
    }
  ]);

  add('B10', [
    function taxPaid() {
      const o = ri(20, 80) * k, under = ri(-6, 6) * k || 3 * k, est = ri(30, 90) * k, paid = o + under, exp = est + under;
      return Q(`Tax payable at the start of the year was ${$(o)}. The company paid ${$(paid)} to settle it. The estimate for the current year is ${$(est)}. Ignore deferred tax. What is the tax expense?`, `Thuế phải nộp đầu năm ${$(o)}. Công ty đã nộp ${$(paid)} để quyết toán. Ước tính thuế năm nay ${$(est)}. Bỏ qua thuế hoãn lại. Chi phí thuế là bao nhiêu?`,
        exp, [est, est - under, est + paid], `${$(est)} ${under > 0 ? '+ under-provision' : '− over-provision'} ${$(Math.abs(under))} from last year.`, `${$(est)} ${under > 0 ? '+ thiếu' : '− thừa'} ${$(Math.abs(under))} của năm trước.`);
    },
    function defMove() {
      const r = pick([20, 25, 30]), o = ri(10, 60) * k, td = ri(80, 160) * 2 * k, c = R(td * r / 100), rv = ri(10, Math.floor(td / k / 4)) * k, oc = R(rv * r / 100), a = c - o - oc;
      if (a < 2 * k) return defMove();
      return Q(`The deferred tax liability at the start of the year was ${$(o)}. Taxable temporary differences at the year end are ${$(td)}, including ${$(rv)} from a property revaluation in the year. The tax rate is ${r}%. What amount goes to <b>profit or loss</b>?`, `Thuế hoãn lại phải trả đầu năm ${$(o)}. Chênh lệch tạm thời chịu thuế cuối năm ${$(td)}, gồm ${$(rv)} do đánh giá lại bất động sản trong năm. Thuế suất ${r}%. Số ghi vào <b>lãi lỗ</b> là bao nhiêu?`,
        a, [c - o, c, oc], `Closing ${$(c)} − opening ${$(o)} = ${$(c - o)}, less ${$(oc)} that goes to OCI.`, `Cuối kỳ ${$(c)} − đầu kỳ ${$(o)} = ${$(c - o)}, trừ ${$(oc)} ghi vào OCI.`);
    },
    function capAllow() {
      const c = ri(20, 80) * 10 * k, life = pick([5, 8, 10]), t = pick([30, 40, 50]), r = pick([20, 25, 30]), ca = c - c / life, tb = c * (100 - t) / 100, a = R((ca - tb) * r / 100);
      return Q(`A machine cost ${$(c)}. Accounting depreciation is straight line over ${life} years. Tax law allows ${t}% of cost in the first year. The tax rate is ${r}%. What is the deferred tax liability after one year?`, `Máy có nguyên giá ${$(c)}. Kế toán khấu hao đường thẳng ${life} năm. Luật thuế cho trừ ${t}% nguyên giá năm đầu. Thuế suất ${r}%. Thuế hoãn lại phải trả sau một năm là bao nhiêu?`,
        a, [ca - tb, R(ca * r / 100), R(tb * r / 100)], `(${$(ca)} − ${$(tb)}) × ${r}%.`, `(${$(ca)} − ${$(tb)}) × ${r}%.`);
    },
    function rate() {
      const p = ri(20, 90) * 10 * k, r = pick([20, 25, 30]), d = ri(1, 6) * 10 * k, a = R((p + d) * r / 100);
      return Q(`Profit before tax is ${$(p)} after charging ${$(d)} of fines that tax law never allows. The tax rate is ${r}% and there are no other differences. What is the current tax charge?`, `Lợi nhuận trước thuế ${$(p)}, đã trừ ${$(d)} tiền phạt mà luật thuế không cho trừ. Thuế suất ${r}%, không có chênh lệch khác. Thuế hiện hành là bao nhiêu?`,
        a, [R(p * r / 100), R((p - d) * r / 100), R(d * r / 100)], `(${$(p)} + ${$(d)}) × ${r}%.`, `(${$(p)} + ${$(d)}) × ${r}%.`);
    }
  ]);

  add('B11', [
    function depToHfs() {
      const c = ri(10, 40) * 12 * k, life = 10, y = ri(3, 6), m = ri(3, 9), d = first(m + 1), ca = c - c / life * y - R(c / life * m / 12), a = R(c / life * m / 12);
      return Q(`A machine cost ${$(c)} with a 10-year life. It had been used for exactly ${y} years at 1 January. On ${d[0]} it was classified as held for sale and is still unsold at 31 December. What depreciation is charged for the year?`, `Máy có nguyên giá ${$(c)}, dùng 10 năm. Đến 1/1 đã dùng đúng ${y} năm. Ngày ${d[1]} được phân loại giữ để bán, đến 31/12 chưa bán. Khấu hao trong năm là bao nhiêu?`,
        a, [c / life, 0.5 * a, c / life - a || a * 2], `${$(c / life)} × ${m}/12. It stops when the asset is held for sale.`, `${$(c / life)} × ${m}/12. Dừng khi tài sản được giữ để bán.`);
    },
    function discTotal() {
      const rev = ri(30, 80) * 10 * k, ex = rev + ri(2, 12) * 10 * k, tax = R((ex - rev) * 0.25), ls = ri(3, 15) * 10 * k, a = ex - rev - tax + ls;
      return Q(`A discontinued division made revenue of ${$(rev)} and expenses of ${$(ex)}. The tax credit on that loss is ${$(tax)}. A loss of ${$(ls)} after tax was made on selling its assets. What single <b>loss</b> is shown for discontinued operations?`, `Bộ phận chấm dứt có doanh thu ${$(rev)}, chi phí ${$(ex)}. Khoản giảm thuế của lỗ này ${$(tax)}. Lỗ bán tài sản ${$(ls)} sau thuế. Khoản <b>lỗ</b> trình bày một dòng cho hoạt động chấm dứt là bao nhiêu?`,
        a, [ex - rev - tax, ex - rev + ls, ls], `Trading loss ${$(ex - rev)} − ${$(tax)} tax + ${$(ls)}.`, `Lỗ hoạt động ${$(ex - rev)} − thuế ${$(tax)} + ${$(ls)}.`);
    },
    function openingRE() {
      const re = ri(30, 90) * 10 * k, e = ri(3, 15) * 10 * k, r = pick([20, 25]), over = Math.random() < 0.6, n = R(e * (100 - r) / 100), a = over ? re - n : re + n;
      return Q(`Retained earnings brought forward are ${$(re)}. Closing inventory of last year was ${over ? 'overstated' : 'understated'} by ${$(e)}. The tax effect is ${r}%. What are restated opening retained earnings?`, `Lợi nhuận giữ lại đầu kỳ ${$(re)}. Tồn kho cuối năm trước bị ghi ${over ? 'thừa' : 'thiếu'} ${$(e)}. Ảnh hưởng thuế ${r}%. Lợi nhuận giữ lại đầu kỳ sau khi trình bày lại là bao nhiêu?`,
        a, [over ? re + n : re - n, over ? re - e : re + e, re], `${$(e)} less ${r}% tax = ${$(n)}, ${over ? 'deducted from' : 'added to'} opening retained earnings.`, `${$(e)} trừ thuế ${r}% = ${$(n)}, ${over ? 'trừ khỏi' : 'cộng vào'} lợi nhuận giữ lại đầu kỳ.`);
    },
    function hfsLater() {
      const ca = ri(20, 60) * 10 * k, w = ri(2, 8) * 10 * k, up = w + ri(1, 5) * 10 * k, v1 = ca - w, v2 = v1 + up;
      return Q(`An asset carried at ${$(ca)} was classified as held for sale when its fair value less costs to sell was ${$(v1)}. At the year end that figure is ${$(v2)}. It had never been impaired before. What gain is recognised at the year end?`, `Tài sản có giá trị ghi sổ ${$(ca)} được phân loại giữ để bán khi giá trị hợp lý trừ chi phí bán là ${$(v1)}. Cuối năm số này là ${$(v2)}. Trước đó chưa từng suy giảm. Ghi nhận lãi bao nhiêu cuối năm?`,
        w, [up, up - w, v2 - w], `The gain is limited to impairment already recognised: ${$(w)}.`, `Lãi giới hạn ở mức suy giảm đã ghi nhận: ${$(w)}.`);
    }
  ]);

  const eps = (en, vi, a, d, e1, e2) => Q(en, vi, a, d, e1, e2, { unit: 'c', dp: 1 });
  add('B12', [
    function epsPref() {
      const p = ri(40, 90) * 10 * k, nci = ri(2, 8) * 10 * k, pr = ri(1, 5) * 10 * k, n = ri(10, 40) * 50 * k, od = ri(2, 6) * 10 * k, a = R((p - nci - pr) / n * 100, 1);
      return QT('What is basic EPS?', 'EPS cơ bản là bao nhiêu?', tbl(null, [[['Group profit after tax', 'Lợi nhuận sau thuế tập đoàn'], $(p)], [['Of which non-controlling interest', 'Trong đó thuộc NCI'], $(nci)], [['Dividend on irredeemable preference shares', 'Cổ tức ưu đãi không hoàn lại'], $(pr)], [['Ordinary dividend', 'Cổ tức phổ thông'], $(od)], [['Ordinary shares in issue all year', 'Cổ phiếu phổ thông lưu hành cả năm'], f(n)]]),
        a, [p / n * 100, (p - nci) / n * 100, (p - nci - pr - od) / n * 100], `(${$(p)} − ${$(nci)} − ${$(pr)}) ÷ ${f(n)}.`, `(${$(p)} − ${$(nci)} − ${$(pr)}) ÷ ${f(n)}.`, { unit: 'c', dp: 1 });
    },
    function priorBonus() {
      const e = ri(150, 600) / 10, [x, y] = pick([[1, 2], [1, 4], [1, 5], [2, 3]]), a = R(e * y / (x + y), 1);
      return eps(`EPS reported last year was ${e.toFixed(1)} cents. This year there was a ${x} for ${y} bonus issue. What comparative EPS is shown this year?`, `EPS năm trước báo cáo ${e.toFixed(1)} cent. Năm nay phát hành cổ phiếu thưởng tỷ lệ ${x} cho ${y}. EPS so sánh trình bày năm nay là bao nhiêu?`,
        a, [e * (x + y) / y, e, e * x / y], `${e.toFixed(1)} × ${y}/${x + y}.`, `${e.toFixed(1)} × ${y}/${x + y}.`);
    },
    function terp() {
      const y = pick([3, 4, 5]), m = ri(20, 60) / 10, s = R(m * pick([0.6, 0.7, 0.75]), 2), a = R((y * m + s) / (y + 1), 2);
      return Q(`A company makes a 1 for ${y} rights issue at $${s.toFixed(2)}. The market price just before was $${m.toFixed(2)}. What is the theoretical ex-rights price?`, `Công ty phát hành quyền mua 1 cho ${y} giá $${s.toFixed(2)}. Giá thị trường ngay trước đó $${m.toFixed(2)}. Giá lý thuyết sau quyền là bao nhiêu?`,
        a, [R((m + s) / 2, 2), R((m + y * s) / (y + 1), 2), m], `(${y} × $${m.toFixed(2)} + 1 × $${s.toFixed(2)}) ÷ ${y + 1}.`, `(${y} × $${m.toFixed(2)} + 1 × $${s.toFixed(2)}) ÷ ${y + 1}.`, { dp: 2 });
    },
    function wavgTwo() {
      const n = ri(10, 40) * 60 * k, x = ri(2, 9) * 60 * k, m = pick([3, 4, 6, 8, 9]), d = first(m + 1), a = R(n + x * (12 - m) / 12);
      return Q(`A company had ${f(n)} shares on 1 January and issued ${f(x)} more at full market price on ${d[0]}. What is the weighted average number of shares for the year to 31 December?`, `Công ty có ${f(n)} cổ phiếu ngày 1/1 và phát hành thêm ${f(x)} theo giá thị trường ngày ${d[1]}. Số cổ phiếu bình quân gia quyền năm kết thúc 31/12 là bao nhiêu?`,
        a, [n + x, R(n + x * m / 12), n + x / 2], `${f(n)} + ${f(x)} × ${12 - m}/12.`, `${f(n)} + ${f(x)} × ${12 - m}/12.`, { unit: 'sh' });
    }
  ]);

  add('B13', [
    function fxRec() {
      const e = ri(20, 90) * 1.2 * k, r1 = pick([1.2, 1.5, 2]), r2 = R(r1 + pick([-0.1, 0.1, 0.05, -0.05]), 2), a0 = R(e / r1), a1 = R(e / r2), gain = a1 > a0;
      return Q(`A company sold goods for €${f(e)} when $1 = €${r1.toFixed(2)}. The money is still owed at the year end, when $1 = €${r2.toFixed(2)}. What is the exchange <b>${gain ? 'gain' : 'loss'}</b>?`, `Công ty bán hàng giá €${f(e)} khi $1 = €${r1.toFixed(2)}. Cuối năm chưa thu tiền, $1 = €${r2.toFixed(2)}. <b>${gain ? 'Lãi' : 'Lỗ'}</b> tỷ giá là bao nhiêu?`,
        Math.abs(a1 - a0), [R(Math.abs(e * r1 - e * r2)), a1, a0], `€${f(e)} ÷ ${r2.toFixed(2)} = ${$(a1)}, against ${$(a0)} at first.`, `€${f(e)} ÷ ${r2.toFixed(2)} = ${$(a1)}, so với ${$(a0)} ban đầu.`);
    },
    function fxSettle() {
      const e = ri(10, 50) * 3 * k, a0 = 2, y = 2.5, s = pick([2.4, 3]), v1 = R(e / y), v2 = R(e / s), d = Math.abs(v2 - v1);
      return Q(`Goods were bought for €${f(e)} when $1 = €2.00. At the year end $1 = €2.50. The supplier was paid next year when $1 = €${s.toFixed(2)}. What exchange difference is recognised in the year of <b>payment</b>?`, `Mua hàng €${f(e)} khi $1 = €2,00. Cuối năm $1 = €2,50. Trả tiền năm sau khi $1 = €${s.toFixed(2)}. Chênh lệch tỷ giá ghi nhận ở năm <b>thanh toán</b> là bao nhiêu?`,
        d, [R(Math.abs(e / a0 - v2)), R(Math.abs(e / a0 - v1)), v2], `Year end ${$(v1)}, paid ${$(v2)}. Only the change since the year end counts.`, `Cuối năm ${$(v1)}, trả ${$(v2)}. Chỉ tính thay đổi từ cuối năm.`);
    },
    function fxAsset() {
      const e = ri(20, 90) * 10 * k, r1 = pick([1.25, 1.6, 2]), r2 = r1 + 0.4, life = 5, cost = R(e / r1), a = R(cost - cost / life);
      return Q(`A machine was bought for €${f(e)} on 1 January when $1 = €${r1.toFixed(2)} and paid at once. It is depreciated over 5 years and held at cost. At 31 December $1 = €${r2.toFixed(2)}. What is its carrying amount?`, `Mua máy giá €${f(e)} ngày 1/1 khi $1 = €${r1.toFixed(2)}, trả ngay. Khấu hao 5 năm, theo giá gốc. Ngày 31/12 $1 = €${r2.toFixed(2)}. Giá trị ghi sổ là bao nhiêu?`,
        a, [R(e / r2 * 0.8), cost, R(e / r2)], `€${f(e)} ÷ ${r1.toFixed(2)} = ${$(cost)}, less one year. It is not retranslated.`, `€${f(e)} ÷ ${r1.toFixed(2)} = ${$(cost)}, trừ một năm khấu hao. Không quy đổi lại.`);
    }
  ]);

  add('C1', [
    function pe() {
      const e = ri(20, 80), p = R(e * ri(8, 25) / 100, 2), a = R(p * 100 / e, 1);
      return Q(`EPS is ${e} cents and the share price is $${p.toFixed(2)}. What is the P/E ratio?`, `EPS là ${e} cent, giá cổ phiếu $${p.toFixed(2)}. P/E là bao nhiêu?`, a, [e / p, a * 1.25, a / 2], `$${p.toFixed(2)} ÷ $${(e / 100).toFixed(2)}.`, `$${p.toFixed(2)} ÷ $${(e / 100).toFixed(2)}.`, { unit: 'x', dp: 1 });
    },
    function yieldCover() {
      const n = ri(10, 50) * 100 * k, dps = ri(4, 20), cv = ri(12, 40) / 10, prof = R(n * dps * cv / 100), p = R(dps / ri(20, 70) * 10, 2), y = Math.random() < 0.5;
      return QT(y ? 'What is the <b>dividend yield</b>?' : 'What is the <b>dividend cover</b>?', y ? '<b>Tỷ suất cổ tức</b> là bao nhiêu?' : '<b>Hệ số chi trả cổ tức</b> là bao nhiêu?', tbl(null, [[['Profit for the year', 'Lợi nhuận trong năm'], $(prof)], [['Total dividend', 'Tổng cổ tức'], $(n * dps / 100)], [['Ordinary shares', 'Số cổ phiếu'], f(n)], [['Share price', 'Giá cổ phiếu'], '$' + p.toFixed(2)]]),
        y ? R(dps / p, 1) : R(cv, 1), y ? [prof / n * 100 / p, p / dps * 100, dps] : [1 / cv, cv + 1, cv * 2], y ? `${dps} cents ÷ $${p.toFixed(2)}.` : `${$(prof)} ÷ ${$(n * dps / 100)}.`, y ? `${dps} cent ÷ $${p.toFixed(2)}.` : `${$(prof)} ÷ ${$(n * dps / 100)}.`, { unit: y ? '%' : 'x', dp: 1 });
    },
    function cashCycle() {
      const i = ri(30, 90), r = ri(25, 75), p = ri(20, 60);
      return Q(`Inventory days are ${i}, receivables days ${r} and payables days ${p}. How long is the working capital cycle?`, `Số ngày tồn kho ${i}, kỳ thu tiền ${r}, kỳ trả tiền ${p}. Chu kỳ vốn lưu động dài bao nhiêu ngày?`, i + r - p, [i + r + p, i + p - r, r + p - i], `${i} + ${r} − ${p}.`, `${i} + ${r} − ${p}.`, { unit: 'd' });
    },
    function oneOff() {
      const ce = ri(20, 60) * 100 * k, op = R(ce * ri(10, 22) / 100), g = R(op * pick([0.15, 0.2, 0.25])), a = R((op - g) / ce * 100, 1);
      return Q(`Profit before financing and income taxes is ${$(op)}, including a gain of ${$(g)} on selling head office. Capital employed is ${$(ce)}. What is ROCE <b>without the one-off gain</b>? (Do not adjust capital employed.)`, `Lợi nhuận trước tài chính và thuế là ${$(op)}, gồm lãi ${$(g)} do bán trụ sở. Vốn sử dụng ${$(ce)}. ROCE <b>khi loại khoản lãi bất thường</b> là bao nhiêu? (Không điều chỉnh vốn sử dụng.)`,
        a, [op / ce * 100, (op + g) / ce * 100, g / ce * 100], `(${$(op)} − ${$(g)}) ÷ ${$(ce)}.`, `(${$(op)} − ${$(g)}) ÷ ${$(ce)}.`, { unit: '%', dp: 1 });
    }
  ]);

  add('C2', [
    function revalRoce() {
      const ce = ri(20, 60) * 100 * k, p = R(ce * ri(12, 25) / 100), up = ri(4, 12) * 100 * k, ex = R(up / 20), a = R((p - ex) / (ce + up - ex) * 100, 1);
      return Q(`Lark Co keeps property at cost. Profit is ${$(p)} and capital employed ${$(ce)}. Its rival revalues property. To compare them, an analyst adds ${$(up)} to Lark's property at the start of the year, with extra depreciation over 20 years. What is Lark's adjusted ROCE?`, `Lark Co giữ bất động sản theo giá gốc. Lợi nhuận ${$(p)}, vốn sử dụng ${$(ce)}. Đối thủ thì đánh giá lại. Để so sánh, nhà phân tích cộng ${$(up)} vào bất động sản của Lark từ đầu năm, khấu hao thêm trong 20 năm. ROCE điều chỉnh của Lark là bao nhiêu?`,
        a, [p / ce * 100, p / (ce + up) * 100, (p - ex) / ce * 100], `(${$(p)} − ${$(ex)}) ÷ (${$(ce)} + ${$(up)} − ${$(ex)}).`, `(${$(p)} − ${$(ex)}) ÷ (${$(ce)} + ${$(up)} − ${$(ex)}).`, { unit: '%', dp: 1 });
    },
    function relatedPrice() {
      const s = ri(40, 90) * 10 * k, cos = R(s * 0.6), rp = ri(5, 15) * 10 * k, pc = pick([20, 25]), mk = R(rp / (1 - pc / 100)), a = R((s - rp + mk - cos) / (s - rp + mk) * 100, 1);
      return Q(`Revenue is ${$(s)} and cost of sales ${$(cos)}. Revenue includes ${$(rp)} of goods sold to a director's company at ${pc}% below normal prices. What would the gross margin be if those goods had been sold at <b>normal prices</b>?`, `Doanh thu ${$(s)}, giá vốn ${$(cos)}. Doanh thu gồm ${$(rp)} hàng bán cho công ty của giám đốc với giá thấp hơn bình thường ${pc}%. Biên lợi nhuận gộp sẽ là bao nhiêu nếu bán theo <b>giá bình thường</b>?`,
        a, [(s - cos) / s * 100, (s + rp * pc / 100 - cos) / (s + rp * pc / 100) * 100, (s - rp - cos) / (s - rp) * 100], `Normal price: ${$(rp)} ÷ ${100 - pc}% = ${$(mk)}. Revenue becomes ${$(s - rp + mk)}.`, `Giá bình thường: ${$(rp)} ÷ ${100 - pc}% = ${$(mk)}. Doanh thu thành ${$(s - rp + mk)}.`, { unit: '%', dp: 1 });
    }
  ]);

  add('C3', [
    function charityShare() {
      const tot = ri(20, 90) * 10 * k, ad = R(tot * ri(5, 14) / 100), fr = R(tot * ri(5, 15) / 100), a = R((tot - ad - fr) / tot * 100, 1);
      return Q(`A charity spent ${$(tot)} in the year. Of this ${$(ad)} was administration and ${$(fr)} was fundraising. What percentage was spent on its <b>charitable work</b>?`, `Tổ chức từ thiện chi ${$(tot)} trong năm, gồm ${$(ad)} hành chính và ${$(fr)} gây quỹ. Bao nhiêu phần trăm chi cho <b>hoạt động từ thiện</b>?`,
        a, [(tot - ad) / tot * 100, (ad + fr) / tot * 100, (tot - fr) / tot * 100], `(${$(tot)} − ${$(ad)} − ${$(fr)}) ÷ ${$(tot)}.`, `(${$(tot)} − ${$(ad)} − ${$(fr)}) ÷ ${$(tot)}.`, { unit: '%', dp: 1 });
    },
    function clinic() {
      const v = ri(20, 90) * 100, c = ri(30, 80), nx = ri(2, 9) * 100, cost = v * c, a = R(cost / (v - nx), 2);
      return Q(`A public clinic had ${f(v)} appointments and cost ${$(cost)} to run. Patients did not turn up for ${f(nx)} of them. What was the cost per patient <b>seen</b>?`, `Phòng khám công có ${f(v)} lịch hẹn, chi phí hoạt động ${$(cost)}. ${f(nx)} lịch hẹn bệnh nhân không đến. Chi phí cho mỗi bệnh nhân <b>đã khám</b> là bao nhiêu?`,
        a, [c, R(cost / (v + nx), 2), R(cost / nx, 2)], `${$(cost)} ÷ (${f(v)} − ${f(nx)}).`, `${$(cost)} ÷ (${f(v)} − ${f(nx)}).`, { dp: 2 });
    }
  ]);

  add('D1', [
    function gwMixed() {
      const sh = ri(10, 40) * 10 * k, own = pick([60, 75, 80]), buy = sh * own / 100, give = buy / pick([2, 4]), p = ri(30, 60) / 10, def = ri(1, 4) * 121 * k, pv = R(def / 1.1), nci = ri(3, 9) * 10 * k, na = R((give * p + pv + nci) * pick([0.7, 0.8, 0.85]) / k) * k, a = R(give * p) + pv + nci - na;
      return Q(`Pike bought ${own}% of the ${f(sh)} shares of Sole. It issued ${f(give)} of its own shares, worth $${p.toFixed(2)} each, and will pay ${$(def)} cash in one year (cost of capital 10%). The fair value of the non-controlling interest was ${$(nci)} and of the net assets ${$(na)}. What is goodwill?`, `Pike mua ${own}% trong ${f(sh)} cổ phiếu của Sole. Pike phát hành ${f(give)} cổ phiếu của mình, giá $${p.toFixed(2)}, và sẽ trả ${$(def)} tiền mặt sau một năm (chi phí vốn 10%). Giá trị hợp lý của NCI ${$(nci)}, tài sản thuần ${$(na)}. Goodwill là bao nhiêu?`,
        a, [a - pv + def, a - nci, a - pv], `Shares ${$(R(give * p))} + deferred cash ${$(pv)} + NCI ${$(nci)} − net assets ${$(na)}.`, `Cổ phiếu ${$(R(give * p))} + tiền trả chậm ${$(pv)} + NCI ${$(nci)} − tài sản thuần ${$(na)}.`);
    },
    function impairSplit() {
      const own = pick([60, 70, 75, 80]), im = ri(2, 20) * 10 * k, fv = Math.random() < 0.5, a = fv ? R(im * own / 100) : im;
      return Q(`Goodwill of an ${own}% subsidiary is impaired by ${$(im)}. The non-controlling interest is measured at <b>${fv ? 'fair value' : 'its share of net assets'}</b>. By how much do <b>group retained earnings</b> fall?`.replace('an 60', 'a 60').replace('an 7', 'a 7'), `Goodwill của công ty con ${own}% suy giảm ${$(im)}. NCI được đo theo <b>${fv ? 'giá trị hợp lý' : 'tỷ lệ tài sản thuần'}</b>. <b>Lợi nhuận giữ lại của tập đoàn</b> giảm bao nhiêu?`,
        a, [fv ? im : R(im * own / 100), R(im * (100 - own) / 100), im / 2], fv ? `The non-controlling interest bears its ${100 - own}%, so the group bears ${own}%.` : 'All the goodwill belongs to the parent, so the group bears the full loss.', fv ? `NCI chịu ${100 - own}%, tập đoàn chịu ${own}%.` : 'Toàn bộ goodwill thuộc công ty mẹ nên tập đoàn chịu hết.');
    },
    function transit() {
      const p = ri(20, 80) * 10 * k, s = ri(10, 40) * 10 * k, ow = ri(30, 60) * k, c = ri(5, 15) * k, cash = ri(10, 40) * k, a = p + s - ow;
      return Q(`Trade receivables are ${$(p)} in the parent and ${$(s)} in the subsidiary. The parent's figure includes ${$(ow)} due from the subsidiary. The subsidiary sent ${$(c)} just before the year end, which the parent received afterwards, so its own records show ${$(ow - c)} owing. What are consolidated trade receivables?`, `Phải thu của mẹ ${$(p)}, của con ${$(s)}. Số của mẹ gồm ${$(ow)} phải thu từ con. Con đã chuyển ${$(c)} ngay trước cuối năm, mẹ nhận sau đó, nên sổ của con chỉ còn nợ ${$(ow - c)}. Phải thu hợp nhất là bao nhiêu?`,
        a, [p + s, a + c, p + s - (ow - c) - ow], `${$(p)} + ${$(s)} − ${$(ow)}. The ${$(c)} in transit becomes cash.`, `${$(p)} + ${$(s)} − ${$(ow)}. ${$(c)} đang chuyển được ghi là tiền.`);
    },
    function assetTransfer() {
      const ca = ri(10, 40) * 10 * k, g = ri(2, 9) * 10 * k, life = 5, a = g - g / life;
      return Q(`On the first day of the year a parent sold a machine carried at ${$(ca)} to its subsidiary for ${$(ca + g)}. It has 5 years left. By how much must <b>property, plant and equipment</b> be reduced on consolidation at the year end?`, `Ngày đầu năm công ty mẹ bán máy có giá trị ghi sổ ${$(ca)} cho công ty con với giá ${$(ca + g)}. Máy còn dùng 5 năm. Khi hợp nhất cuối năm, <b>TSCĐ hữu hình</b> phải giảm bao nhiêu?`,
        a, [g, g / life, ca + g], `Profit ${$(g)} less the extra depreciation already charged ${$(g / life)}.`, `Lãi ${$(g)} trừ khấu hao thừa đã tính ${$(g / life)}.`);
    },
    function preAcq() {
      const own = pick([60, 75, 80]), now = ri(40, 90) * 10 * k, up = ri(4, 12) * 12 * k, m = pick([3, 4, 6, 9]), d = first(m + 1), pre = now - R(up * (12 - m) / 12), a = R(up * (12 - m) / 12 * own / 100);
      return Q(`A parent bought ${own}% of a subsidiary on ${d[0]}. The subsidiary has retained earnings of ${$(now)} at 31 December, after a profit of ${$(up)} for the year earned evenly. No dividends were paid. What is added to <b>group</b> retained earnings?`, `Công ty mẹ mua ${own}% công ty con ngày ${d[1]}. Công ty con có lợi nhuận giữ lại ${$(now)} ngày 31/12, sau khi lãi ${$(up)} đều trong năm. Không trả cổ tức. Cộng bao nhiêu vào lợi nhuận giữ lại của <b>tập đoàn</b>?`,
        a, [R(up * own / 100), R(now * own / 100), R(up * (12 - m) / 12)], `${$(up)} × ${12 - m}/12 × ${own}%.`, `${$(up)} × ${12 - m}/12 × ${own}%.`);
    }
  ]);

  add('D2', [
    function midRev() {
      const p = ri(40, 90) * 100 * k, s = ri(12, 48) * 100 * k, m = pick([3, 4, 6, 9]), d = first(m + 1), ig = ri(2, 9) * 10 * k, a = p + R(s * (12 - m) / 12) - ig;
      return Q(`Revenue for the year is ${$(p)} for the parent and ${$(s)} for its 80% subsidiary, bought on ${d[0]}. Since then the parent has sold goods for ${$(ig)} to the subsidiary. What is consolidated revenue?`, `Doanh thu năm của mẹ ${$(p)}, của công ty con 80% là ${$(s)}, mua ngày ${d[1]}. Từ đó mẹ đã bán hàng ${$(ig)} cho con. Doanh thu hợp nhất là bao nhiêu?`,
        a, [p + s - ig, a + ig, p + R(s * (12 - m) / 12 * 0.8) - ig], `${$(p)} + ${$(s)} × ${12 - m}/12 − ${$(ig)}.`, `${$(p)} + ${$(s)} × ${12 - m}/12 − ${$(ig)}.`);
    },
    function nciAdj() {
      const pr = ri(20, 80) * 10 * k, up = ri(1, 5) * 10 * k, dep = ri(1, 4) * 5 * k, pc = pick([20, 25, 30, 40]), a = R((pr - up - dep) * pc / 100);
      return Q(`A subsidiary (${100 - pc}% owned) made a profit of ${$(pr)}. It sold goods to its parent and ${$(up)} of the profit on them is unrealised. Fair value adjustments need extra depreciation of ${$(dep)}. What profit belongs to the <b>non-controlling interest</b>?`, `Công ty con (sở hữu ${100 - pc}%) lãi ${$(pr)}. Công ty con bán hàng cho mẹ, lãi chưa thực hiện ${$(up)}. Khấu hao thêm do đánh giá theo giá trị hợp lý ${$(dep)}. Lợi nhuận thuộc <b>NCI</b> là bao nhiêu?`,
        a, [R(pr * pc / 100), R((pr - up) * pc / 100), R((pr - up - dep) * (100 - pc) / 100)], `(${$(pr)} − ${$(up)} − ${$(dep)}) × ${pc}%.`, `(${$(pr)} − ${$(up)} − ${$(dep)}) × ${pc}%.`);
    },
    function invIncome() {
      const p = ri(20, 80) * k, own = pick([60, 75, 80]), dv = ri(4, 12) * 10 * k, got = R(dv * own / 100), ln = ri(2, 8) * 100 * k, i = R(ln * 0.06), a = p;
      return Q(`The parent's investment income is ${$(p + got + i)}. It includes its share of a ${$(dv)} dividend from its ${own}% subsidiary, and interest at 6% on a loan of ${$(ln)} to the subsidiary. What investment income is shown in the <b>consolidated</b> accounts?`, `Thu nhập đầu tư của công ty mẹ ${$(p + got + i)}, gồm phần cổ tức từ khoản ${$(dv)} do công ty con ${own}% trả và lãi 6% khoản cho công ty con vay ${$(ln)}. Thu nhập đầu tư trên BCTC <b>hợp nhất</b> là bao nhiêu?`,
        a, [a + i, a + got, a + got + i], `Remove the dividend ${$(got)} and interest ${$(i)}.`, `Loại cổ tức ${$(got)} và lãi ${$(i)}.`);
    }
  ]);

  add('D3', [
    function parentGain() {
      const c = ri(20, 60) * 10 * k, g = ri(5, 30) * 10 * k, na = c + ri(4, 20) * 10 * k;
      return Q(`A parent bought all the shares of a subsidiary for ${$(c)} and sells them for ${$(c + g)}. Net assets at the sale date are ${$(na)}. What gain is shown in the parent's <b>own</b> accounts?`, `Công ty mẹ mua toàn bộ cổ phần công ty con giá ${$(c)} và bán giá ${$(c + g)}. Tài sản thuần ngày bán ${$(na)}. Lãi trên BCTC <b>riêng</b> của mẹ là bao nhiêu?`,
        g, [c + g - na, na - c, c + g], `${$(c + g)} − ${$(c)}.`, `${$(c + g)} − ${$(c)}.`);
    },
    function groupGainNci() {
      const na = ri(30, 80) * 10 * k, gw = ri(3, 12) * 10 * k, nci = ri(6, 16) * 10 * k, g = ri(2, 20) * 10 * k, p = na + gw - nci + g;
      return Q(`A group sells its whole 80% holding for ${$(p)}. At that date the subsidiary's net assets are ${$(na)}, unimpaired goodwill is ${$(gw)} and the non-controlling interest is ${$(nci)}. What is the <b>group</b> gain?`, `Tập đoàn bán toàn bộ 80% cổ phần giá ${$(p)}. Khi đó tài sản thuần của công ty con ${$(na)}, goodwill chưa suy giảm ${$(gw)}, NCI ${$(nci)}. Lãi của <b>tập đoàn</b> là bao nhiêu?`,
        g, [p - na, g + gw, p - R(na * 0.8)], `${$(p)} − (${$(na)} + ${$(gw)} − ${$(nci)}).`, `${$(p)} − (${$(na)} + ${$(gw)} − ${$(nci)}).`);
    },
    function naAtSale() {
      const o = ri(30, 80) * 10 * k, pr = ri(4, 16) * 12 * k, m = pick([3, 4, 6, 8, 9]), d = first(m + 1), dv = ri(1, 4) * 6 * k, a = o + R(pr * m / 12) - dv;
      return Q(`A subsidiary had net assets of ${$(o)} on 1 January. Its profit for the year is ${$(pr)}, earned evenly, and it paid a dividend of ${$(dv)} in February. It was sold on ${d[0]}. What net assets are used to work out the gain?`, `Công ty con có tài sản thuần ${$(o)} ngày 1/1. Lợi nhuận năm ${$(pr)} đều trong năm, trả cổ tức ${$(dv)} vào tháng 2. Bán ngày ${d[1]}. Tài sản thuần dùng để tính lãi là bao nhiêu?`,
        a, [o + pr - dv, a + dv, o], `${$(o)} + ${$(pr)} × ${m}/12 − ${$(dv)}.`, `${$(o)} + ${$(pr)} × ${m}/12 − ${$(dv)}.`);
    }
  ]);

  add('D4', [
    function assocUrp() {
      const c = ri(20, 60) * 10 * k, pc = pick([25, 30, 40]), re = ri(4, 20) * 10 * k, im = ri(0, 3) * 5 * k, up = ri(1, 5) * 4 * k, a = R(c + re * pc / 100 - im - up * pc / 100);
      return Q(`${pc}% of an associate cost ${$(c)}. Its retained earnings have grown by ${$(re)} since then. The investment has been impaired by ${$(im)}. Unrealised profit of ${$(up)} is included in goods the <b>parent</b> sold to the associate. What is the investment in associate?`, `Mua ${pc}% công ty liên kết giá ${$(c)}. Từ đó lợi nhuận giữ lại của công ty này tăng ${$(re)}. Khoản đầu tư đã suy giảm ${$(im)}. Hàng công ty <b>mẹ</b> bán cho công ty liên kết còn lãi chưa thực hiện ${$(up)}. Đầu tư vào công ty liên kết là bao nhiêu?`,
        a, [R(c + re * pc / 100 - im), R(c + re * pc / 100 - im - up), R(c + re - im)], `${$(c)} + ${pc}% × ${$(re)} − ${$(im)} − ${pc}% × ${$(up)}.`, `${$(c)} + ${pc}% × ${$(re)} − ${$(im)} − ${pc}% × ${$(up)}.`);
    },
    function assocPart() {
      const pr = ri(4, 20) * 12 * k, pc = pick([25, 30, 40]), m = pick([3, 4, 6, 9]), d = first(m + 1), im = ri(1, 3) * k, a = R(pr * pc / 100 * (12 - m) / 12) - im;
      return Q(`${pc}% of an associate was bought on ${d[0]}. Its profit after tax for the calendar year is ${$(pr)}. The investment was impaired by ${$(im)} at the year end. What net amount is shown for the associate in consolidated profit or loss?`, `Mua ${pc}% công ty liên kết ngày ${d[1]}. Lợi nhuận sau thuế cả năm dương lịch ${$(pr)}. Khoản đầu tư suy giảm ${$(im)} cuối năm. Số thuần của công ty liên kết trên lãi lỗ hợp nhất là bao nhiêu?`,
        a, [R(pr * pc / 100) - im, a + im, R(pr * (12 - m) / 12) - im], `${$(pr)} × ${pc}% × ${12 - m}/12 − ${$(im)}.`, `${$(pr)} × ${pc}% × ${12 - m}/12 − ${$(im)}.`);
    },
    function assocDiv() {
      const o = ri(20, 80) * 10 * k, pc = pick([20, 25, 30]), pr = ri(4, 20) * 10 * k, dv = ri(1, 3) * 10 * k, a = R(o + (pr - dv) * pc / 100);
      return Q(`An investment in a ${pc}% associate was ${$(o)} at the start of the year. The associate made a profit of ${$(pr)} and paid a total dividend of ${$(dv)}. What is the investment at the year end?`, `Đầu tư vào công ty liên kết ${pc}% đầu năm ${$(o)}. Công ty này lãi ${$(pr)} và trả tổng cổ tức ${$(dv)}. Khoản đầu tư cuối năm là bao nhiêu?`,
        a, [R(o + pr * pc / 100), R(o + (pr + dv) * pc / 100), R(o + pr * pc / 100 - dv)], `${$(o)} + ${pc}% × (${$(pr)} − ${$(dv)}).`, `${$(o)} + ${pc}% × (${$(pr)} − ${$(dv)}).`);
    }
  ]);

  add('D5', [
    function ifrs18Totals() {
      const gp = ri(40, 90) * 10 * k, ds = ri(5, 12) * 10 * k, ad = ri(6, 15) * 10 * k, as = ri(1, 6) * 5 * k, it = ri(1, 5) * 2 * k, fc = ri(2, 8) * 5 * k, op = gp - ds - ad, pb = op + as + it, z = Math.random() < 0.5;
      return QT(`Under IFRS 18, what is <b>${z ? 'operating profit' : 'profit before financing and income taxes'}</b> for this manufacturer?`, `Theo IFRS 18, <b>${z ? 'lợi nhuận hoạt động' : 'lợi nhuận trước tài chính và thuế'}</b> của công ty sản xuất này là bao nhiêu?`,
        tbl(null, [[['Gross profit', 'Lợi nhuận gộp'], $(gp)], [['Distribution costs', 'Chi phí bán hàng'], $(ds)], [['Administrative expenses', 'Chi phí quản lý'], $(ad)], [['Share of profit of associate', 'Phần lãi từ công ty liên kết'], $(as)], [['Interest on bank deposits', 'Lãi tiền gửi'], $(it)], [['Interest on loans', 'Lãi vay'], $(fc)]]),
        z ? op : pb, [z ? pb : op, pb - fc, z ? op + as : op + as], `Operating: ${$(gp)} − ${$(ds)} − ${$(ad)} = ${$(op)}. Add investing items ${$(as)} and ${$(it)} to reach ${$(pb)}.`, `Hoạt động: ${$(gp)} − ${$(ds)} − ${$(ad)} = ${$(op)}. Cộng nhóm đầu tư ${$(as)} và ${$(it)} được ${$(pb)}.`);
    },
    function sceEquity() {
      const o = ri(40, 90) * 10 * k, tci = ri(6, 20) * 10 * k, n = ri(5, 20) * 10 * k, p = pick([1.5, 2, 2.4]), dv = ri(1, 5) * 10 * k, a = o + tci + R(n * p) - dv;
      return Q(`Total equity was ${$(o)} at the start of the year. Total comprehensive income is ${$(tci)}. The company issued ${f(n)} shares at $${p.toFixed(2)} and paid dividends of ${$(dv)}. What is total equity at the year end?`, `Tổng vốn chủ đầu năm ${$(o)}. Tổng thu nhập toàn diện ${$(tci)}. Công ty phát hành ${f(n)} cổ phiếu giá $${p.toFixed(2)} và trả cổ tức ${$(dv)}. Tổng vốn chủ cuối năm là bao nhiêu?`,
        a, [a + dv, a - R(n * p) + n, a + 2 * dv], `${$(o)} + ${$(tci)} + ${$(R(n * p))} − ${$(dv)}.`, `${$(o)} + ${$(tci)} + ${$(R(n * p))} − ${$(dv)}.`);
    },
    function currentPart() {
      const l = ri(4, 20) * 100 * k, y = pick([4, 5, 8]), a = l / y, nc = Math.random() < 0.5;
      return Q(`A bank loan of ${$(l)} was taken out on the last day of the year. It is repaid in ${y} equal yearly instalments, the first due in 12 months. What is the <b>${nc ? 'non-current' : 'current'}</b> liability?`, `Vay ngân hàng ${$(l)} vào ngày cuối năm, trả ${y} kỳ đều hằng năm, kỳ đầu sau 12 tháng. Nợ <b>${nc ? 'dài hạn' : 'ngắn hạn'}</b> là bao nhiêu?`,
        nc ? l - a : a, [nc ? a : l - a, l, nc ? l - 2 * a : 2 * a], `${$(l)} ÷ ${y} = ${$(a)} is due within a year.`, `${$(l)} ÷ ${y} = ${$(a)} đến hạn trong một năm.`);
    }
  ]);

  add('D6', [
    function intPaid() {
      const o = ri(5, 20) * k, c = ri(5, 20) * k, e = ri(40, 90) * k, un = ri(1, 9) * k, a = o + e - un - c;
      return Q(`Finance costs for the year are ${$(e)}, which includes ${$(un)} from unwinding the discount on a provision. Interest payable was ${$(o)} at the start and ${$(c)} at the end. What is <b>interest paid</b>?`, `Chi phí tài chính trong năm ${$(e)}, gồm ${$(un)} hoàn nhập chiết khấu dự phòng. Lãi phải trả đầu năm ${$(o)}, cuối năm ${$(c)}. <b>Lãi vay đã trả</b> là bao nhiêu?`,
        a, [a + un, e, c + e - un - o], `${$(o)} + ${$(e)} − ${$(un)} − ${$(c)}. The unwinding is not cash.`, `${$(o)} + ${$(e)} − ${$(un)} − ${$(c)}. Hoàn nhập chiết khấu không bằng tiền.`);
    },
    function shareCash() {
      const s0 = ri(20, 60) * 10 * k, bon = s0 / pick([5, 10]), iss = ri(3, 15) * 10 * k, p0 = bon + ri(4, 12) * 10 * k, prem = R(iss * pick([0.4, 0.5, 0.8])), s1 = s0 + bon + iss, p1 = p0 - bon + prem;
      return QT(`During the year there was a bonus issue of ${f(bon)} $1 shares out of share premium, and then an issue for cash. How much <b>cash</b> did the issue raise?`, `Trong năm có phát hành cổ phiếu thưởng ${f(bon)} cổ phiếu mệnh giá $1 lấy từ thặng dư vốn, sau đó phát hành thu tiền. Đợt phát hành thu được bao nhiêu <b>tiền</b>?`,
        tbl(['', ['Start', 'Đầu năm'], ['End', 'Cuối năm']], [[['Share capital', 'Vốn cổ phần'], f(s0), f(s1)], [['Share premium', 'Thặng dư vốn'], f(p0), f(p1)]]), iss + prem, [iss + prem + bon, s1 - s0, iss], `Total rise in capital and premium: ${$(s1 + p1)} − ${$(s0 + p0)}. The bonus issue cancels out.`, `Tổng tăng vốn và thặng dư: ${$(s1 + p1)} − ${$(s0 + p0)}. Cổ phiếu thưởng tự triệt tiêu.`);
    },
    function receipts() {
      const s = ri(40, 95) * 10 * k, o = ri(5, 12) * 10 * k, c = ri(5, 12) * 10 * k, bad = ri(1, 6) * k, a = s + o - c - bad;
      return Q(`Credit sales are ${$(s)}. Receivables were ${$(o)} at the start and ${$(c)} at the end. Debts of ${$(bad)} were written off. Using the <b>direct method</b>, what cash was received from customers?`, `Doanh thu bán chịu ${$(s)}. Phải thu đầu năm ${$(o)}, cuối năm ${$(c)}. Đã xóa nợ ${$(bad)}. Theo <b>phương pháp trực tiếp</b>, thu tiền từ khách hàng là bao nhiêu?`,
        a, [a + bad, s, s - o + c - bad], `${$(o)} + ${$(s)} − ${$(bad)} − ${$(c)}.`, `${$(o)} + ${$(s)} − ${$(bad)} − ${$(c)}.`);
    },
    function leaseCash() {
      const o = ri(20, 80) * 2 * k, nw = ri(10, 40) * k, i = ri(3, 12) * k, pr = ri(8, 24) * k, c = o + nw - pr;
      return Q(`Lease liabilities were ${$(o)} at the start of the year and ${$(c)} at the end. New leases added ${$(nw)}. Lease interest of ${$(i)} was charged and paid. What <b>repayment of lease principal</b> is shown in financing activities?`, `Nợ thuê đầu năm ${$(o)}, cuối năm ${$(c)}. Hợp đồng thuê mới tăng ${$(nw)}. Lãi thuê ${$(i)} đã tính và đã trả. <b>Trả gốc nợ thuê</b> trong hoạt động tài chính là bao nhiêu?`,
        pr, [pr + i, Math.abs(o - c), nw], `${$(o)} + ${$(nw)} − ${$(c)}. Interest was charged and paid, so it does not change the balance.`, `${$(o)} + ${$(nw)} − ${$(c)}. Lãi vừa tính vừa trả nên không làm đổi số dư.`);
    },
    function wcMove() {
      const op = ri(20, 80) * 10 * k, dep = ri(3, 12) * 10 * k, i = ri(-9, 9) * k || 4 * k, r = ri(-9, 9) * k || -3 * k, p = ri(-9, 9) * k || 5 * k, a = op + dep - i - r + p, m = v => [v > 0 ? 'rise' : 'fall', v > 0 ? 'tăng' : 'giảm'];
      return QT('What is <b>cash generated from operations</b>?', '<b>Tiền tạo ra từ hoạt động kinh doanh</b> là bao nhiêu?', tbl(null, [[['Operating profit', 'Lợi nhuận hoạt động'], $(op)], [['Depreciation', 'Khấu hao'], $(dep)], ...[[i, 'Inventory', 'Tồn kho'], [r, 'Receivables', 'Phải thu'], [p, 'Payables', 'Phải trả']].map(([v, en, vi]) => [[`${en}: ${m(v)[0]}`, `${vi}: ${m(v)[1]}`], $(Math.abs(v))])]),
        a, [op + dep + i + r - p, op - dep - i - r + p, op + dep], `${$(op)} + ${$(dep)}, ${i > 0 ? 'less' : 'plus'} inventory, ${r > 0 ? 'less' : 'plus'} receivables, ${p > 0 ? 'plus' : 'less'} payables.`, `${$(op)} + ${$(dep)}, ${i > 0 ? 'trừ' : 'cộng'} tồn kho, ${r > 0 ? 'trừ' : 'cộng'} phải thu, ${p > 0 ? 'cộng' : 'trừ'} phải trả.`);
    }
  ]);
})();
