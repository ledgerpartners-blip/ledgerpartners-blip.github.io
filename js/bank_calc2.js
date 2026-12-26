/* Ledger & Partners: calculation families (original content). One set of facts, several different things to work out.
   FAM(topic, name, build): build() returns [facts English, facts Vietnamese, asks]; each ask is
   [question English, question Vietnamese, answer, wrong answers, working (English), working (Vietnamese, if different), extra]. */
(function () {
  const FR = window.FR, { U } = FR, $ = U.money, f = U.fmt, R = U.round, ri = U.ri, pick = U.pick, k = 1000;
  const FAM = FR.family = (topic, name, build) => {
    const n = build()[2].length;
    for (let i = 0; i < n; i++) {
      const gen = () => { const [en, vi, asks] = build(), a = asks[i]; return FR.N(Object.assign({ q: [`${en}<br><b>${a[0]}</b>`, `${vi}<br><b>${a[1]}</b>`], answer: a[2], distract: a[3], explain: [a[4], a[5] || a[4]] }, a[6])); };
      Object.defineProperty(gen, 'name', { value: name + (i + 1) }); FR.topics[topic].gens.push(gen);
    }
  };
  const pc = { unit: '%', dp: 1 }, x2 = { unit: 'x', dp: 2 }, cents = { unit: 'c', dp: 1 }, days = { unit: 'd' };

  FAM('A1', 'measure', () => {
    const yrs = pick([5, 10]), c = yrs * ri(4, 12) * k, used = ri(1, yrs - 2), now = c + yrs * ri(1, 3) * k, sell = R(c * 0.6 / k) * k, dis = ri(1, 3) * 500, cf = ri(3, 9) * k;
    const h = c * (yrs - used) / yrs, cu = now * (yrs - used) / yrs, viu = R(cf * U.af(0.1, 3));
    return [`A delivery van cost ${$(c)} ${used} year(s) ago. It has a life of ${yrs} years and no residual value. A new van like it now costs ${$(now)}. The old van could be sold for ${$(sell)} with selling costs of ${$(dis)}. It will bring in ${$(cf)} at the end of each of the next three years (10%, factor ${U.af(0.1, 3)}).`,
      `Một xe giao hàng mua ${used} năm trước giá ${$(c)}, dùng ${yrs} năm, không có giá trị thanh lý. Xe mới tương tự giá ${$(now)}. Xe cũ bán được ${$(sell)}, chi phí bán ${$(dis)}. Xe sẽ đem lại ${$(cf)} cuối mỗi năm trong ba năm tới (10%, hệ số ${U.af(0.1, 3)}).`, [
        ['What is its historical cost carrying amount?', 'Giá trị ghi sổ theo giá gốc là bao nhiêu?', h, [cu, c - h, c], `${$(c)} × ${yrs - used}/${yrs}.`],
        ['What is its current cost?', 'Giá hiện hành là bao nhiêu?', cu, [h, now, now - cu], `${$(now)} × ${yrs - used}/${yrs}.`],
        ['What is its fair value?', 'Giá trị hợp lý là bao nhiêu?', sell, [sell - dis, sell + dis, now], `Fair value is the selling price ${$(sell)}. Selling costs are not deducted.`, `Giá trị hợp lý là giá bán ${$(sell)}, không trừ chi phí bán.`],
        ['What is its value in use?', 'Giá trị sử dụng là bao nhiêu?', viu, [cf * 3, sell - dis, R(viu * 1.1)], `${$(cf)} × ${U.af(0.1, 3)}.`]]];
  });
  FAM('A1', 'capital', () => {
    const o = ri(20, 60) * k, c = o + ri(8, 20) * k, d = ri(1, 4) * k, n = ri(1, 3) * k, g = ri(2, 5), s = g + ri(3, 6);
    return [`A business had net assets of ${$(o)} on 1 January and ${$(c)} on 31 December. During the year the owner paid in ${$(n)} and took out ${$(d)}. General inflation was ${g}% and the prices of the goods it sells rose ${s}%.`, `Một doanh nghiệp có tài sản thuần ${$(o)} ngày 1/1 và ${$(c)} ngày 31/12. Trong năm chủ góp thêm ${$(n)} và rút ${$(d)}. Lạm phát chung ${g}%, giá hàng doanh nghiệp bán tăng ${s}%.`, [
      ['What is profit under money financial capital maintenance?', 'Lợi nhuận theo bảo toàn vốn tài chính danh nghĩa là bao nhiêu?', c - o - n + d, [c - o, c - o + n - d, c - o - n - d], `${$(c)} − ${$(o)} − ${$(n)} + ${$(d)}.`],
      ['What is profit under real financial capital maintenance? (Adjust opening capital only.)', 'Lợi nhuận theo bảo toàn vốn tài chính thực là bao nhiêu? (Chỉ điều chỉnh vốn đầu kỳ.)', R(c - o * (1 + g / 100) - n + d), [c - o - n + d, R(c - o * (1 + s / 100) - n + d), R(c - o * (1 + g / 100))], `${$(c)} − ${$(R(o * (1 + g / 100)))} − ${$(n)} + ${$(d)}.`],
      ['What is profit under physical capital maintenance? (Adjust opening capital only.)', 'Lợi nhuận theo bảo toàn vốn vật chất là bao nhiêu? (Chỉ điều chỉnh vốn đầu kỳ.)', R(c - o * (1 + s / 100) - n + d), [c - o - n + d, R(c - o * (1 + g / 100) - n + d), R(o * s / 100)], `${$(c)} − ${$(R(o * (1 + s / 100)))} − ${$(n)} + ${$(d)}.`]]];
  });

  FAM('B1', 'press', () => {
    const yrs = pick([5, 8, 10]), res = ri(1, 4) * 10 * k, base = yrs * ri(5, 15) * 4 * k, c = base + res, del = ri(2, 6) * k, inst = ri(3, 9) * k, tr = ri(1, 5) * k, list = c - del - inst, m = pick([3, 6, 9]), sold = c - 2 * base / yrs + ri(2, 8) * k, dep = base / yrs;
    return [`A printer bought a press at a price of ${$(list)}. It also paid ${$(del)} for delivery, ${$(inst)} for installation and ${$(tr)} for training. The press lasts ${yrs} years and has a residual value of ${$(res)}. Straight-line depreciation is charged by the month.`, `Nhà in mua máy in giá ${$(list)}, trả thêm ${$(del)} vận chuyển, ${$(inst)} lắp đặt và ${$(tr)} đào tạo. Máy dùng ${yrs} năm, giá trị thanh lý ${$(res)}. Khấu hao đường thẳng theo tháng.`, [
      ['What is the cost of the press?', 'Nguyên giá máy là bao nhiêu?', c, [c + tr, list, list + del], `${$(list)} + ${$(del)} + ${$(inst)}.`],
      ['What is depreciation for a full year?', 'Khấu hao một năm đủ là bao nhiêu?', dep, [c / yrs, R((c + tr - res) / yrs), dep + res / yrs * 2], `(${$(c)} − ${$(res)}) ÷ ${yrs}.`],
      [`What is depreciation in the first accounting period if the press is ready ${m} months before the year end?`, `Khấu hao kỳ đầu là bao nhiêu nếu máy sẵn sàng ${m} tháng trước cuối năm?`, R(dep * m / 12), [dep, R(dep * (12 - m) / 12) === R(dep * m / 12) ? R(dep / 3) : R(dep * (12 - m) / 12), R(c / yrs * m / 12)], `${$(dep)} × ${m}/12.`],
      ['What is the carrying amount after three full years?', 'Giá trị ghi sổ sau ba năm đủ là bao nhiêu?', c - 3 * dep, [3 * dep, base - 3 * dep, c - 2 * dep], `${$(c)} − 3 × ${$(dep)}.`],
      [`What gain arises if it is sold for ${$(sold)} after exactly two years?`, `Lãi là bao nhiêu nếu bán giá ${$(sold)} sau đúng hai năm?`, sold - (c - 2 * dep), [sold, sold - (c - 3 * dep), c - 2 * dep], `${$(sold)} − (${$(c)} − 2 × ${$(dep)}).`]]];
  });
  FAM('B1', 'office', () => {
    const left = pick([20, 25, 40]), old = left * ri(20, 40) * k, up = left * ri(2, 9) * k, nv = old + up, sell = nv - nv / left + ri(2, 9) * 10 * k, down = up + ri(2, 9) * 10 * k;
    return [`On 1 January an office block carried at ${$(old)} was revalued to ${$(nv)}. It has ${left} years left. The company moves excess depreciation to retained earnings each year.`, `Ngày 1/1 tòa văn phòng giá trị ghi sổ ${$(old)} được đánh giá lại ${$(nv)}, còn dùng ${left} năm. Mỗi năm công ty chuyển phần khấu hao tăng thêm sang lợi nhuận giữ lại.`, [
      ['What gain goes to other comprehensive income?', 'Lãi ghi vào OCI là bao nhiêu?', up, [nv, up / left, up - up / left], `${$(nv)} − ${$(old)}.`],
      ['What is depreciation for the year?', 'Khấu hao trong năm là bao nhiêu?', nv / left, [old / left, up / left, R(nv / (left + 5))], `${$(nv)} ÷ ${left}.`],
      ['How much is transferred to retained earnings for the year?', 'Chuyển sang lợi nhuận giữ lại bao nhiêu trong năm?', up / left, [nv / left, old / left, up], `${$(up)} ÷ ${left}.`],
      ['What is the revaluation surplus at the end of the year?', 'Thặng dư đánh giá lại cuối năm là bao nhiêu?', up - up / left, [up, up + up / left, up / left], `${$(up)} − ${$(up / left)}.`],
      [`What gain goes to profit or loss if it is sold for ${$(sell)} at the end of the year?`, `Lãi ghi vào lãi lỗ là bao nhiêu nếu bán giá ${$(sell)} cuối năm?`, sell - (nv - nv / left), [sell - (nv - nv / left) + up, sell - nv > 0 ? sell - nv : sell - old, sell - (old - old / left)], `${$(sell)} − (${$(nv)} − ${$(nv / left)}). The surplus is not added.`, `${$(sell)} − (${$(nv)} − ${$(nv / left)}). Không cộng thặng dư.`],
      [`Suppose the block had been revalued back down by ${$(down)} straight after. How much would go to profit or loss?`, `Giả sử ngay sau đó giá trị giảm ${$(down)}. Bao nhiêu ghi vào lãi lỗ?`, down - up, [down, up, down + up], `${$(down)} − surplus ${$(up)}.`, `${$(down)} − thặng dư ${$(up)}.`]]];
  });
  FAM('B1', 'plane', () => {
    const e = ri(10, 20) * 5 * 60 * k, b = ri(20, 50) * 20 * k, i = ri(1, 4) * 5 * 24 * k, c = e + b + i, loan = c, r = pick([5, 6, 8]), m = pick([4, 6, 8]), inc = ri(1, 9) * k;
    return [`An airline had a small plane built for ${$(c)}: body ${$(b)} (life 20 years), engines ${$(e)} (life 60,000 flying hours) and a safety inspection of ${$(i)} (needed every 5 years). Nothing has a residual value. A special loan of ${$(loan)} at ${r}% was used while it was built over ${m} months, and unused money earned ${$(inc)}. Costs above do not include interest.`, `Hãng bay đặt đóng một máy bay nhỏ giá ${$(c)}: thân ${$(b)} (dùng 20 năm), động cơ ${$(e)} (60.000 giờ bay) và đợt kiểm tra an toàn ${$(i)} (5 năm một lần). Không có giá trị thanh lý. Vay riêng ${$(loan)} lãi ${r}% trong ${m} tháng đóng máy bay, tiền chưa dùng sinh lãi ${$(inc)}. Các chi phí trên chưa gồm lãi vay.`, [
      ['What is yearly depreciation on the body?', 'Khấu hao năm của thân máy bay là bao nhiêu?', b / 20, [R(c / 20), b / 5, R((b + i) / 20)], `${$(b)} ÷ 20.`],
      ['What is depreciation on the engines in a year with 6,000 flying hours?', 'Khấu hao động cơ trong năm bay 6.000 giờ là bao nhiêu?', e / 10, [e / 20, e / 6, R(c / 10)], `${$(e)} × 6,000/60,000.`],
      ['What is yearly depreciation on the inspection?', 'Khấu hao năm của đợt kiểm tra là bao nhiêu?', i / 5, [i / 20, i, i / 4], `${$(i)} ÷ 5.`],
      ['What borrowing cost is capitalised?', 'Vốn hóa bao nhiêu chi phí vay?', R(loan * r / 100 * m / 12) - inc, [R(loan * r / 100 * m / 12), R(loan * r / 100), R(loan * r / 100 * m / 12) + inc], `${$(loan)} × ${r}% × ${m}/12 − ${$(inc)}.`]]];
  });

  FAM('B2', 'app', () => {
    const r = ri(4, 12) * 10 * k, mo = ri(8, 30) * k, tot = pick([10, 12]), ok = pick([3, 4, 5, 6]), life = pick([4, 5]), cap = mo * (tot - ok), later = pick([3, 6]), rec = R(cap * 0.5);
    return [`A games company spent ${$(r)} on research. It then developed an app for ${tot} months at ${$(mo)} a month. All the capitalisation criteria were met after ${ok} months. Sales began straight after development and should last ${life} years.`, `Công ty trò chơi chi ${$(r)} nghiên cứu, rồi phát triển ứng dụng trong ${tot} tháng, ${$(mo)}/tháng. Sau ${ok} tháng thì đủ mọi tiêu chí vốn hóa. Bán ngay sau khi phát triển xong, dự kiến ${life} năm.`, [
      ['How much is capitalised?', 'Vốn hóa bao nhiêu?', cap, [mo * tot, mo * ok, cap + r], `${tot - ok} × ${$(mo)}.`],
      ['How much of the research and development is expensed before sales begin?', 'Bao nhiêu chi phí nghiên cứu và phát triển ghi vào lãi lỗ trước khi bán?', r + mo * ok, [r, mo * ok, r + mo * tot], `${$(r)} + ${ok} × ${$(mo)}.`],
      [`What is amortisation for the first ${later} months of sales?`, `Phân bổ ${later} tháng bán đầu tiên là bao nhiêu?`, R(cap / life * later / 12), [R(cap / life), R(mo * tot / life * later / 12), R(cap / life * (later + 2) / 12)], `${$(cap)} ÷ ${life} × ${later}/12.`],
      ['What is the carrying amount after two years of sales?', 'Giá trị ghi sổ sau hai năm bán là bao nhiêu?', R(cap * (life - 2) / life), [R(cap * 2 / life), R(cap * (life - 1) / life), cap], `${$(cap)} × ${life - 2}/${life}.`],
      [`After one year of sales the recoverable amount is ${$(rec)}. What is the impairment loss?`, `Sau một năm bán, giá trị có thể thu hồi là ${$(rec)}. Lỗ suy giảm là bao nhiêu?`, R(cap * (life - 1) / life) - rec, [cap - rec, rec, R(cap / life)], `${$(R(cap * (life - 1) / life))} − ${$(rec)}.`]]];
  });
  FAM('B2', 'mixed', () => {
    const p = ri(5, 15) * 12 * k, py = pick([10, 12]), lic = ri(4, 12) * 10 * k, ly = pick([4, 5]), br = ri(10, 40) * 10 * k, brec = br - ri(2, 8) * 10 * k, tr = ri(1, 6) * 5 * k, sb = ri(2, 9) * 10 * k;
    return [`On 1 January a drinks company bought a patent for ${$(p)} (legal life ${py} years, but it will be used for 6) and a licence for ${$(lic)} lasting ${ly} years. It owns a brand bought earlier for ${$(br)} with an indefinite life, whose recoverable amount is now ${$(brec)}. It spent ${$(sb)} promoting its own new brand and ${$(tr)} on training.`, `Ngày 1/1 công ty đồ uống mua bằng sáng chế ${$(p)} (thời hạn pháp lý ${py} năm nhưng sẽ dùng 6 năm) và giấy phép ${$(lic)} thời hạn ${ly} năm. Công ty có thương hiệu mua trước đây ${$(br)}, thời gian không xác định, giá trị có thể thu hồi nay ${$(brec)}. Chi ${$(sb)} quảng bá thương hiệu tự tạo và ${$(tr)} đào tạo.`, [
      ['What is amortisation of the patent for the year?', 'Phân bổ bằng sáng chế trong năm là bao nhiêu?', p / 6, [p / py, 0.5 * p, p / 6 * 2], `${$(p)} ÷ 6.`],
      ['What is total amortisation for the year?', 'Tổng phân bổ trong năm là bao nhiêu?', p / 6 + lic / ly, [p / py + lic / ly, R(p / 6 + lic / ly + br / 20), p / 6], `${$(p)} ÷ 6 + ${$(lic)} ÷ ${ly}. The brand is not amortised.`, `${$(p)} ÷ 6 + ${$(lic)} ÷ ${ly}. Thương hiệu không phân bổ.`],
      ['What impairment is charged on the old brand?', 'Suy giảm thương hiệu cũ là bao nhiêu?', br - brec, [brec, br, R((br - brec) / 2)], `${$(br)} − ${$(brec)}.`],
      ['How much of the promotion and training is expensed?', 'Bao nhiêu chi phí quảng bá và đào tạo ghi vào lãi lỗ?', sb + tr, [tr, sb, sb + tr + lic], `${$(sb)} + ${$(tr)}.`]]];
  });

  FAM('B3', 'mill', () => {
    const c = ri(30, 60) * 10 * k, used = ri(2, 5), ca = c * (10 - used) / 10, a = [ri(4, 9) * k * 5, ri(3, 7) * k * 5, ri(2, 5) * k * 5], r = pick([0.08, 0.1]), v = R(a.reduce((s, x, i) => s + x * U.df(r, i + 1), 0)), sp = v - ri(2, 8) * k, cd = ri(1, 4) * k;
    const rec = Math.max(v, sp - cd);
    return [`A paper mill's machine cost ${$(c)} and has been depreciated for ${used} of its 10 years. It could be sold for ${$(sp)} with costs of ${$(cd)}. Expected cash flows for its last three useful years are ${$(a[0])}, ${$(a[1])} and ${$(a[2])}. The rate is ${r * 100}% (factors ${[1, 2, 3].map(n => U.df(r, n)).join(', ')}).`, `Máy của nhà máy giấy nguyên giá ${$(c)}, đã khấu hao ${used} trong 10 năm. Có thể bán ${$(sp)}, chi phí bán ${$(cd)}. Dòng tiền ba năm hữu ích cuối: ${$(a[0])}, ${$(a[1])} và ${$(a[2])}. Lãi suất ${r * 100}% (hệ số ${[1, 2, 3].map(n => U.df(r, n)).join(', ')}).`, [
      ['What is the value in use?', 'Giá trị sử dụng là bao nhiêu?', v, [a[0] + a[1] + a[2], sp - cd, R(v / (1 + r))], a.map((x, i) => `${$(x)} × ${U.df(r, i + 1)}`).join(' + ') + '.'],
      ['What is fair value less costs of disposal?', 'Giá trị hợp lý trừ chi phí thanh lý là bao nhiêu?', sp - cd, [sp, sp + cd, v], `${$(sp)} − ${$(cd)}.`],
      ['What is the carrying amount before the review?', 'Giá trị ghi sổ trước khi rà soát là bao nhiêu?', ca, [c, c - ca, c * (9 - used) / 10], `${$(c)} × ${10 - used}/10.`],
      ['What is the impairment loss?', 'Lỗ suy giảm là bao nhiêu?', ca - rec, [ca - (sp - cd), c - rec, rec], `${$(ca)} − ${$(rec)}.`],
      ['What is depreciation in the next year, after the impairment, over the last three years?', 'Khấu hao năm sau, sau suy giảm, theo ba năm cuối là bao nhiêu?', R(rec / 3), [R(ca / 3), c / 10, R(rec / (10 - used))], `${$(rec)} ÷ 3.`]]];
  });
  FAM('B3', 'hotelunit', () => {
    const g = ri(3, 8) * 10 * k, b = ri(30, 60) * 10 * k, e = ri(10, 25) * 10 * k, rest = ri(3, 12) * 10 * k, loss = g + rest, tot = g + b + e, eMin = e - R(rest * e / (b + e) * 0.4), eShare = rest * e / (b + e);
    return [`A hotel is a cash-generating unit with goodwill ${$(g)}, buildings ${$(b)} and equipment ${$(e)}. Its recoverable amount is ${$(tot - loss)}.`, `Khách sạn là một CGU gồm goodwill ${$(g)}, nhà ${$(b)} và thiết bị ${$(e)}. Giá trị có thể thu hồi ${$(tot - loss)}.`, [
      ['What is the total impairment loss?', 'Tổng lỗ suy giảm là bao nhiêu?', loss, [rest, g, tot - loss], `${$(tot)} − ${$(tot - loss)}.`],
      ['What is the loss on the buildings?', 'Lỗ phân bổ cho nhà là bao nhiêu?', R(rest * b / (b + e)), [R(loss * b / tot), R(loss * b / (b + e)), R(rest / 2)], `(${$(loss)} − ${$(g)}) × ${f(b)}/${f(b + e)}.`],
      ['What is the carrying amount of the equipment after the loss?', 'Giá trị ghi sổ thiết bị sau suy giảm là bao nhiêu?', R(e - eShare), [R(eShare), e, R(e - loss * e / tot)], `${$(e)} − ${$(rest)} × ${f(e)}/${f(b + e)}.`],
      [`The equipment alone could be sold for ${$(eMin)} after costs. What loss is then charged to the <b>buildings</b>?`, `Riêng thiết bị có thể bán được ${$(eMin)} sau chi phí. Khi đó lỗ phân bổ cho <b>nhà</b> là bao nhiêu?`, rest - (e - eMin), [R(rest * b / (b + e)), rest, e - eMin], `${$(rest)} − (${$(e)} − ${$(eMin)}). Equipment cannot go below its own fair value less costs.`, `${$(rest)} − (${$(e)} − ${$(eMin)}). Thiết bị không được thấp hơn giá trị hợp lý trừ chi phí bán của nó.`]]];
  });

  FAM('B4', 'bridge', () => {
    const P = ri(20, 60) * 100 * k, C = R(P * pick([0.75, 0.8, 0.85])), p1 = pick([0.2, 0.25, 0.3]), p2 = pick([0.6, 0.7, 0.75]), inv1 = R(P * (p1 + pick([-0.05, 0.05]))), newC = C + R(P * 0.05), P2 = P;
    return [`A builder agreed to construct a footbridge for ${$(P)}. Expected total costs are ${$(C)}. By cost, the work was ${R(p1 * 100)}% complete at the end of year 1 and ${R(p2 * 100)}% at the end of year 2. ${$(inv1)} was invoiced in year 1.`, `Nhà thầu xây cầu đi bộ giá ${$(P)}. Tổng chi phí dự kiến ${$(C)}. Theo chi phí, công việc hoàn thành ${R(p1 * 100)}% cuối năm 1 và ${R(p2 * 100)}% cuối năm 2. Năm 1 xuất hóa đơn ${$(inv1)}.`, [
      ['What is revenue in year 1?', 'Doanh thu năm 1 là bao nhiêu?', R(P * p1), [inv1, R(C * p1), P], `${$(P)} × ${R(p1 * 100)}%.`],
      ['What is profit in year 1?', 'Lợi nhuận năm 1 là bao nhiêu?', R((P - C) * p1), [P - C, R(P * p1 - inv1 * 0.5), R((P - C) * p2)], `(${$(P)} − ${$(C)}) × ${R(p1 * 100)}%.`],
      ['What is revenue in year 2?', 'Doanh thu năm 2 là bao nhiêu?', R(P * (p2 - p1)), [R(P * p2), R(P * (1 - p2)), R(C * (p2 - p1))], `${$(P)} × (${R(p2 * 100)}% − ${R(p1 * 100)}%).`],
      [`What is the contract ${inv1 > P * p1 ? 'liability' : 'asset'} at the end of year 1?`, `${inv1 > P * p1 ? 'Nợ phải trả' : 'Tài sản'} theo hợp đồng cuối năm 1 là bao nhiêu?`, Math.abs(R(P * p1) - inv1), [inv1, Math.abs(R(C * p1) - inv1) || 50000, R(P * p1)], `Revenue ${$(R(P * p1))} compared with invoices ${$(inv1)}.`, `Doanh thu ${$(R(P * p1))} so với hóa đơn ${$(inv1)}.`],
      [`During year 2 expected total costs rise to ${$(newC)}, with ${R(p2 * 100)}% complete. What is <b>total</b> profit to the end of year 2?`, `Năm 2, tổng chi phí dự kiến tăng thành ${$(newC)}, hoàn thành ${R(p2 * 100)}%. <b>Tổng</b> lợi nhuận đến cuối năm 2 là bao nhiêu?`, R((P2 - newC) * p2), [R((P - C) * p2), R((P2 - newC) * (p2 - p1)), P2 - newC], `(${$(P2)} − ${$(newC)}) × ${R(p2 * 100)}%.`]]];
  });
  FAM('B4', 'phone', () => {
    const h = ri(3, 8) * 100, s = ri(12, 30) * 12, tot = pick([0.8, 0.9]) * (h + s), hp = tot * h / (h + s), sp = tot - hp, n = ri(2, 9) * 100, m = pick([3, 6, 9]), rt = pick([5, 10]);
    return [`A shop sells a phone with one year of service for ${$(tot, 2)}. Alone, the phone costs ${$(h)} and the service ${$(s)}. It sold ${f(n)} packages on one day, ${m} months before the year end.`, `Cửa hàng bán điện thoại kèm một năm dịch vụ giá ${$(tot, 2)}. Bán riêng: điện thoại ${$(h)}, dịch vụ ${$(s)}. Bán ${f(n)} gói trong một ngày, ${m} tháng trước cuối năm.`, [
      ['How much of one package price belongs to the phone?', 'Phần giá của điện thoại trong một gói là bao nhiêu?', R(hp, 2), [h, R(sp, 2), R(tot / 2, 2)], `${$(tot, 2)} × ${h}/${h + s}.`, null, { dp: 2 }],
      ['How much revenue from phones is recognised on the day of sale?', 'Doanh thu điện thoại ghi nhận ngày bán là bao nhiêu?', R(hp * n), [h * n, R(tot * n), R(sp * n)], `${$(tot, 2)} × ${h}/${h + s} × ${f(n)}.`],
      ['How much service revenue is recognised by the year end?', 'Doanh thu dịch vụ ghi nhận đến cuối năm là bao nhiêu?', R(sp * n * m / 12), [R(sp * n), R(s * n * m / 12), R(sp * n * (12 - m) / 12) === R(sp * n * m / 12) ? R(sp * n / 3) : R(sp * n * (12 - m) / 12)], `${$(tot, 2)} × ${s}/${h + s} × ${f(n)} × ${m}/12.`],
      ['What contract liability remains at the year end?', 'Nợ phải trả theo hợp đồng cuối năm là bao nhiêu?', R(sp * n * (12 - m) / 12), [R(sp * n), R(s * n * (12 - m) / 12), R(tot * n * (12 - m) / 12)], `${$(tot, 2)} × ${s}/${h + s} × ${f(n)} × ${12 - m}/12.`],
      [`The phones can be returned and ${rt}% are expected back. What refund liability is needed for the <b>phones</b>?`, `Điện thoại được phép trả lại, dự kiến ${rt}% bị trả. Cần ghi nợ hoàn tiền bao nhiêu cho <b>điện thoại</b>?`, R(hp * n * rt / 100), [R(tot * n * rt / 100), R(h * n * rt / 100), R(hp * n)], `${$(tot, 2)} × ${h}/${h + s} × ${f(n)} × ${rt}%.`]]];
  });

  FAM('B5', 'ferry', () => {
    const L = pick([5, 10, 20]), c = L * ri(10, 30) * 4 * k, p = pick([25, 50]), g = c * p / 100, y = g / L, back = pick([2, 3]);
    return [`On 1 January 20X5 a company bought a ferry for ${$(c)} with a life of ${L} years and received a grant of ${p}% of its cost. The grant is shown as deferred income.`, `Ngày 1/1/20X5 công ty mua phà giá ${$(c)}, dùng ${L} năm, và nhận trợ cấp bằng ${p}% giá mua. Trợ cấp ghi là thu nhập chưa thực hiện.`, [
      ['What grant income is recognised each year?', 'Mỗi năm ghi nhận thu nhập trợ cấp bao nhiêu?', y, [g, c / L, c / L - y === y ? y * 3 : c / L - y], `${$(c)} × ${p}% ÷ ${L}.`],
      ['What is the total deferred income at 31 December 20X6?', 'Tổng thu nhập chưa thực hiện ngày 31/12/20X6 là bao nhiêu?', g - 2 * y, [g - y, g, 2 * y === g - 2 * y ? y : 2 * y], `${$(g)} − 2 × ${$(y)}.`],
      ['What net cost hits profit or loss each year?', 'Mỗi năm chi phí thuần ghi vào lãi lỗ là bao nhiêu?', c / L - y, [c / L, c / L + y, g], `${$(c / L)} − ${$(y)}.`],
      ['If the grant had been deducted from the asset, what would the ferry be carried at on 31 December 20X5?', 'Nếu trợ cấp ghi giảm tài sản thì phà có giá trị ghi sổ bao nhiêu ngày 31/12/20X5?', (c - g) * (L - 1) / L, [c * (L - 1) / L, c - g, c - g - c / L], `(${$(c)} − ${$(g)}) × ${L - 1}/${L}.`],
      [`After ${back} years the whole grant must be repaid. What amount is charged to profit or loss?`, `Sau ${back} năm phải trả lại toàn bộ trợ cấp. Ghi vào lãi lỗ bao nhiêu?`, back * y, [g, g - back * y, y], `Repayment ${$(g)} − deferred income left ${$(g - back * y)}.`, `Hoàn trả ${$(g)} − thu nhập chưa thực hiện còn lại ${$(g - back * y)}.`]]];
  });
  FAM('B5', 'cheaploan', () => {
    const L = ri(10, 50) * 10 * k, r = pick([6, 8, 10]), n = 3, pv = R(L * U.df(r / 100, n)), gr = L - pv, i1 = R(pv * r / 100);
    return [`The government lends a company ${$(L)} for three years without interest. The market rate is ${r}% (3-year factor ${U.df(r / 100, n)}).`, `Nhà nước cho công ty vay ${$(L)} trong ba năm không lãi. Lãi suất thị trường ${r}% (hệ số 3 năm ${U.df(r / 100, n)}).`, [
      ['At what amount is the loan first recorded?', 'Khoản vay ghi nhận ban đầu bao nhiêu?', pv, [L, gr, R(L * (1 - r / 100))], `${$(L)} × ${U.df(r / 100, n)}.`],
      ['What amount is treated as a government grant?', 'Bao nhiêu được coi là trợ cấp của nhà nước?', gr, [pv, R(L * r / 100), R(L * r / 100 * 3)], `${$(L)} − ${$(pv)}.`],
      ['What is the finance cost in year 1?', 'Chi phí tài chính năm 1 là bao nhiêu?', i1, [R(L * r / 100), 0.5 * i1, gr], `${$(pv)} × ${r}%.`],
      ['What is the loan balance at the end of year 1?', 'Số dư khoản vay cuối năm 1 là bao nhiêu?', pv + i1, [pv, L, pv - i1], `${$(pv)} + ${$(i1)}.`]]];
  });

  FAM('B6', 'bond', () => {
    const F_ = ri(10, 50) * 100 * k, c = pick([3, 4, 5]), e = c + pick([2, 3]), fee = R(F_ * 0.02), o = F_ - fee, i1 = R(o * e / 100), cp = F_ * c / 100, c1 = o + i1 - cp, i2 = R(c1 * e / 100);
    return [`On 1 January 20X5 a company issued loan notes of ${$(F_)} at par, with issue costs of ${$(fee)}. Interest of ${c}% is paid on 31 December each year. The notes will be repaid at a premium, so the effective rate is ${e}%.`, `Ngày 1/1/20X5 công ty phát hành trái phiếu ${$(F_)} theo mệnh giá, chi phí phát hành ${$(fee)}. Lãi ${c}% trả ngày 31/12 hằng năm. Khi đáo hạn trả thêm phụ trội nên lãi suất hiệu quả là ${e}%.`, [
      ['At what amount are the notes first recorded?', 'Trái phiếu ghi nhận ban đầu bao nhiêu?', o, [F_, F_ + fee, F_ - cp], `${$(F_)} − ${$(fee)}.`],
      ['What is the finance cost for 20X5?', 'Chi phí tài chính năm 20X5 là bao nhiêu?', i1, [cp, R(F_ * e / 100), R(o * c / 100)], `${$(o)} × ${e}%.`],
      ['What is the liability at 31 December 20X5?', 'Khoản nợ ngày 31/12/20X5 là bao nhiêu?', c1, [o + i1, o - cp, F_], `${$(o)} + ${$(i1)} − ${$(cp)}.`],
      ['What is the finance cost for 20X6?', 'Chi phí tài chính năm 20X6 là bao nhiêu?', i2, [i1, cp, R(F_ * e / 100)], `${$(c1)} × ${e}%.`],
      ['How much cash interest is paid in 20X5?', 'Trả bao nhiêu tiền lãi năm 20X5?', cp, [i1, R(o * c / 100), cp + fee], `${$(F_)} × ${c}%.`]]];
  });
  FAM('B6', 'shares', () => {
    const n = ri(5, 30) * k, p = ri(20, 60) / 10, fee = ri(1, 5) * 200, y = R(p + ri(3, 12) / 10, 1), s = R(y + ri(2, 9) / 10, 1), dv = ri(5, 20) / 100, C = R(n * p), Y = R(n * y);
    return [`A company bought ${f(n)} shares at $${p.toFixed(2)} each and paid broker fees of ${$(fee)}. At the year end the price is $${y.toFixed(2)}. A dividend of ${R(dv * 100)} cents a share was received. All the shares were sold next year at $${s.toFixed(2)}.`, `Công ty mua ${f(n)} cổ phiếu giá $${p.toFixed(2)}, phí môi giới ${$(fee)}. Cuối năm giá $${y.toFixed(2)}. Nhận cổ tức ${R(dv * 100)} cent mỗi cổ phiếu. Năm sau bán hết giá $${s.toFixed(2)}.`, [
      ['At fair value through profit or loss, at what amount are the shares first recorded?', 'Nếu theo FVTPL, cổ phiếu ghi nhận ban đầu bao nhiêu?', C, [C + fee, C - fee, Y], `${f(n)} × $${p.toFixed(2)}. Fees are an expense.`, `${f(n)} × $${p.toFixed(2)}. Phí ghi chi phí.`],
      ['At fair value through profit or loss, what gain in fair value is recognised in the first year?', 'Nếu theo FVTPL, năm đầu ghi nhận lãi giá trị hợp lý bao nhiêu?', Y - C, [Y - C - fee, Y - C + fee, Y], `${$(Y)} − ${$(C)}.`],
      ['At fair value through OCI, what gain is recognised in OCI in the first year?', 'Nếu theo FVOCI, năm đầu ghi vào OCI lãi bao nhiêu?', Y - C - fee, [Y - C, Y - C + fee, Y], `${$(Y)} − (${$(C)} + ${$(fee)}).`],
      ['What dividend income is recognised in profit or loss?', 'Cổ tức ghi vào lãi lỗ là bao nhiêu?', R(n * dv), [R(n * dv) - fee > 0 ? R(n * dv) - fee : R(n * dv / 2), R(n * dv * 10), R(C * dv)], `${f(n)} × ${$(dv, 2)}.`],
      ['What gain is recognised in the year of sale?', 'Năm bán ghi nhận lãi bao nhiêu?', R(n * s) - Y, [R(n * s) - C, R(n * s), R(n * s) - C - fee], `${$(R(n * s))} − ${$(Y)}.`]]];
  });

  FAM('B7', 'crane', () => {
    const p = ri(10, 60) * k, n = pick([4, 5, 6]), r = pick([5, 6, 8, 10]), L = R(p * U.af(r / 100, n)), dep = ri(1, 5) * k, dir = ri(1, 4) * 500, inc = ri(1, 3) * 500, rou = L + dep + dir - inc, i1 = R(L * r / 100), c1 = L + i1 - p, i2 = R(c1 * r / 100), c2 = c1 + i2 - p;
    return [`On 1 January 20X5 a builder leased a crane for ${n} years. It paid ${$(dep)} before the start and pays ${$(p)} each 31 December. Direct costs were ${$(dir)} and the owner gave back ${$(inc)} as an incentive. The rate is ${r}% (annuity factor ${U.af(r / 100, n)}). The crane goes back at the end; its life is ${n + 3} years.`, `Ngày 1/1/20X5 nhà thầu thuê cần cẩu ${n} năm, trả trước ${$(dep)} và trả ${$(p)} mỗi 31/12. Chi phí trực tiếp ${$(dir)}, bên cho thuê hoàn lại ${$(inc)} ưu đãi. Lãi suất ${r}% (hệ số niên kim ${U.af(r / 100, n)}). Hết hạn trả lại cần cẩu, tuổi thọ ${n + 3} năm.`, [
      ['What is the lease liability at the start?', 'Nợ thuê lúc bắt đầu là bao nhiêu?', L, [p * n, L + dep, rou], `${$(p)} × ${U.af(r / 100, n)}.`],
      ['What is the cost of the right-of-use asset?', 'Nguyên giá tài sản quyền sử dụng là bao nhiêu?', rou, [L, L + dep + dir + inc, L + dir], `${$(L)} + ${$(dep)} + ${$(dir)} − ${$(inc)}.`],
      ['What is depreciation for 20X5?', 'Khấu hao năm 20X5 là bao nhiêu?', R(rou / n), [R(rou / (n + 3)), R(L / n), p], `${$(rou)} ÷ ${n}.`],
      ['What is the finance cost for 20X5?', 'Chi phí tài chính năm 20X5 là bao nhiêu?', i1, [R((L - p) * r / 100), R(rou * r / 100), p - i1], `${$(L)} × ${r}%.`],
      ['What is the total liability at 31 December 20X5?', 'Tổng nợ thuê ngày 31/12/20X5 là bao nhiêu?', c1, [c2, L, L - p], `${$(L)} + ${$(i1)} − ${$(p)}.`],
      ['What part of that liability is non-current?', 'Phần dài hạn của khoản nợ đó là bao nhiêu?', c2, [c1, c1 - c2, c1 - p], `${$(c1)} + ${$(i2)} − ${$(p)}.`]]];
  });
  FAM('B7', 'shopadv', () => {
    const p = ri(10, 50) * k, n = pick([4, 5]), r = pick([5, 6, 8]), L = R(p * U.af(r / 100, n - 1)), i1 = R(L * r / 100), rou = L + p;
    return [`A bakery leases a shop for ${n} years from 1 January 20X5. It pays ${$(p)} on 1 January each year, starting at once. The rate is ${r}% (annuity factor for ${n - 1} years ${U.af(r / 100, n - 1)}).`, `Tiệm bánh thuê cửa hàng ${n} năm từ 1/1/20X5, trả ${$(p)} ngày 1/1 mỗi năm, bắt đầu ngay. Lãi suất ${r}% (hệ số niên kim ${n - 1} năm ${U.af(r / 100, n - 1)}).`, [
      ['What is the lease liability after the first payment?', 'Nợ thuê sau lần trả đầu là bao nhiêu?', L, [L + p, p * (n - 1), L - p], `${$(p)} × ${U.af(r / 100, n - 1)}.`],
      ['What is the cost of the right-of-use asset?', 'Nguyên giá tài sản quyền sử dụng là bao nhiêu?', rou, [L, p * n, L - p], `${$(L)} + ${$(p)}.`],
      ['What is the liability at 31 December 20X5?', 'Nợ thuê ngày 31/12/20X5 là bao nhiêu?', L + i1, [L + i1 - p, L, rou + i1], `${$(L)} + ${$(i1)}. The next payment is on 1 January.`, `${$(L)} + ${$(i1)}. Lần trả tiếp theo vào 1/1.`],
      ['What part of that liability is current?', 'Phần ngắn hạn của khoản nợ đó là bao nhiêu?', p, [p - i1, i1, L + i1 - p], `The payment due on 1 January is ${$(p)}.`, `Khoản trả ngày 1/1 là ${$(p)}.`],
      ['What total cost is charged to profit or loss in 20X5?', 'Tổng chi phí ghi vào lãi lỗ năm 20X5 là bao nhiêu?', R(rou / n) + i1, [p, R(rou / n), R(rou / n) + p], `${$(rou)} ÷ ${n} + ${$(i1)}.`]]];
  });

  FAM('B8', 'rig', () => {
    const c = ri(20, 60) * 100 * k, n = pick([10, 20]), r = pick([5, 8]), d = ri(4, 15) * 100 * k, pv = R(d * U.df(r / 100, n)), u1 = R(pv * r / 100);
    return [`A rig cost ${$(c)} on 1 January 20X5 and has a life of ${n} years. The company must then remove it at an expected cost of ${$(d)}. The rate is ${r}% (factor ${U.df(r / 100, n)}).`, `Giàn khoan giá ${$(c)} ngày 1/1/20X5, dùng ${n} năm. Sau đó công ty phải tháo dỡ, chi phí dự kiến ${$(d)}. Lãi suất ${r}% (hệ số ${U.df(r / 100, n)}).`, [
      ['What provision is made at the start?', 'Lập dự phòng ban đầu bao nhiêu?', pv, [d, d / n, R(d * (1 - r / 100))], `${$(d)} × ${U.df(r / 100, n)}.`],
      ['At what cost is the rig recorded?', 'Giàn khoan ghi theo nguyên giá bao nhiêu?', c + pv, [c, c + d, c - pv], `${$(c)} + ${$(pv)}.`],
      ['What is depreciation for the year?', 'Khấu hao trong năm là bao nhiêu?', R((c + pv) / n), [c / n, R((c + d) / n), R(pv / n)], `(${$(c)} + ${$(pv)}) ÷ ${n}.`],
      ['What is the provision at 31 December 20X5?', 'Dự phòng ngày 31/12/20X5 là bao nhiêu?', pv + u1, [pv, u1, pv - u1], `${$(pv)} + ${$(pv)} × ${r}%.`],
      ['What is the total charge to profit or loss in 20X5?', 'Tổng chi phí ghi vào lãi lỗ năm 20X5 là bao nhiêu?', R((c + pv) / n) + u1, [R((c + pv) / n), c / n, u1], `Depreciation ${$(R((c + pv) / n))} + finance cost ${$(u1)}.`, `Khấu hao ${$(R((c + pv) / n))} + chi phí tài chính ${$(u1)}.`]]];
  });
  FAM('B8', 'books', () => {
    const o = ri(10, 30) * 5 * k, used = R(o * pick([0.5, 0.6, 0.7]) / k) * k, c = o - used + ri(4, 20) * 5 * k, ls = ri(6, 12) * 2 * k, inc = ls - ri(2, 5) * k, mths = pick([10, 14, 18]), exit = R(ls * mths * 0.25), claim = ri(20, 60) * k, rem = ri(2, 9) * k, nc = c - (o - used);
    return [`At the start of the year a company had a warranty provision of ${$(o)}. It spent ${$(used)} on repairs in the year and needs a provision of ${$(c)} at the end. It also has an empty shop with ${mths} months of rent left at ${$(ls)} a month, which it can rent out for ${$(inc)} a month, or leave now by paying ${$(exit)}. A customer is suing for ${$(claim)}; lawyers say that losing is unlikely but possible, and that ${$(rem)} of legal fees for work done is unpaid.`, `Đầu năm công ty có dự phòng bảo hành ${$(o)}. Trong năm chi sửa chữa ${$(used)}, cuối năm cần dự phòng ${$(c)}. Công ty có cửa hàng bỏ trống còn ${mths} tháng thuê, ${$(ls)}/tháng, có thể cho thuê lại ${$(inc)}/tháng, hoặc trả ${$(exit)} để chấm dứt ngay. Một khách kiện đòi ${$(claim)}; luật sư nói khó thua nhưng vẫn có thể, và còn nợ ${$(rem)} phí luật sư cho việc đã làm.`, [
      ['What warranty amount is charged to profit or loss?' + (nc < 0 ? ' (Enter a credit as a negative.)' : ''), 'Chi phí bảo hành ghi vào lãi lỗ là bao nhiêu?' + (nc < 0 ? ' (Khoản ghi có nhập số âm.)' : ''), nc, [c, c - o || used, used], `${$(c)} − (${$(o)} − ${$(used)}).`],
      ['Ignoring IFRS 16, what is the lowest cost of the empty shop to provide for?', 'Bỏ qua IFRS 16, chi phí thấp nhất của cửa hàng trống cần dự phòng là bao nhiêu?', Math.min((ls - inc) * mths, exit), [ls * mths, Math.max((ls - inc) * mths, exit), ls - inc], `Lower of ${mths} × (${$(ls)} − ${$(inc)}) = ${$((ls - inc) * mths)} and ${$(exit)}.`, `Số thấp hơn giữa ${mths} × (${$(ls)} − ${$(inc)}) = ${$((ls - inc) * mths)} và ${$(exit)}.`],
      ['What liability is recorded for the lawsuit?', 'Ghi nợ phải trả bao nhiêu cho vụ kiện?', rem, [claim, claim + rem, R(claim / 2)], `Only the unpaid fees of ${$(rem)}. The claim is a contingent liability in a note.`, `Chỉ ghi phí chưa trả ${$(rem)}. Khoản đòi bồi thường là nợ tiềm tàng, thuyết minh.`]]];
  });

  FAM('B9', 'chairs', () => {
    const u = ri(2, 9) * 100, m = ri(20, 60), l = ri(10, 30), cap = ri(4, 9) * k, act = R(cap * pick([0.75, 0.8, 0.9])), oh = cap * ri(6, 15), sp = R((m + l + oh / cap) * pick([0.85, 0.9])), fin = ri(2, 6), unit = m + l + oh / cap;
    return [`A factory makes chairs. Each uses materials of ${$(m)} and labour of ${$(l)}. Fixed production overheads are ${$(oh)} a year. Normal output is ${f(cap)} chairs, but only ${f(act)} were made. At the year end ${f(u)} chairs are left. A new rival means that they will sell for only ${$(sp)} each, with packing costs of ${$(fin)} each.`, `Nhà máy làm ghế. Mỗi ghế tốn nguyên liệu ${$(m)}, nhân công ${$(l)}. Chi phí sản xuất chung cố định ${$(oh)}/năm. Công suất bình thường ${f(cap)} ghế, thực tế làm ${f(act)}. Cuối năm còn ${f(u)} ghế. Do đối thủ mới, mỗi ghế chỉ bán được ${$(sp)}, chi phí đóng gói ${$(fin)}.`, [
      ['What is the cost of one chair?', 'Giá gốc một ghế là bao nhiêu?', unit, [m + l, R(m + l + oh / act, 2), unit + fin], `${$(m)} + ${$(l)} + ${$(oh)} ÷ ${f(cap)}.`],
      ['How much overhead is charged straight to profit or loss?', 'Bao nhiêu chi phí chung ghi thẳng vào lãi lỗ?', oh / cap * (cap - act), [oh / cap * u, oh, oh / cap * act], `${$(oh)} × ${f(cap - act)}/${f(cap)}.`],
      ['What is the net realisable value of one chair?', 'NRV của một ghế là bao nhiêu?', sp - fin, [sp, sp + fin, unit], `${$(sp)} − ${$(fin)}.`],
      ['What write-down is needed?', 'Cần ghi giảm bao nhiêu?', (unit - sp + fin) * u, [(unit - sp) * u || u, (sp - fin) * u, unit * u], `${f(u)} × (${$(unit)} − ${$(sp - fin)}).`],
      ['At what amount is inventory shown?', 'Tồn kho trình bày bao nhiêu?', (sp - fin) * u, [unit * u, sp * u, (m + l) * u], `${f(u)} × ${$(sp - fin)}.`]]];
  });
  FAM('B9', 'fifo', () => {
    const a = ri(2, 6) * 100, pa = ri(10, 20), b = ri(4, 9) * 100, pb = pa + ri(2, 5), c = ri(3, 8) * 100, pc_ = pb + ri(1, 4), s = a + b - ri(1, 3) * 100, left = a + b + c - s, cl = c * pc_ + (left - c) * pb, tot = a * pa + b * pb + c * pc_, av = tot / (a + b + c), sp = pc_ + ri(8, 15);
    return [`Opening inventory was ${f(a)} units at ${$(pa)}. Purchases were ${f(b)} units at ${$(pb)} and then ${f(c)} units at ${$(pc_)}. After that, ${f(s)} units were sold at ${$(sp)} each.`, `Tồn đầu kỳ ${f(a)} sản phẩm giá ${$(pa)}. Mua ${f(b)} giá ${$(pb)}, rồi ${f(c)} giá ${$(pc_)}. Sau đó bán ${f(s)} sản phẩm giá ${$(sp)}.`, [
      ['What is closing inventory under FIFO?', 'Tồn cuối kỳ theo FIFO là bao nhiêu?', cl, [R(left * av), left * pa, left * pc_], `${f(c)} × ${$(pc_)} + ${f(left - c)} × ${$(pb)}.`],
      ['What is cost of sales under FIFO?', 'Giá vốn theo FIFO là bao nhiêu?', tot - cl, [cl, s * pc_, R(s * av)], `${$(tot)} − ${$(cl)}.`],
      ['What is closing inventory under weighted average cost? (Use one average after all purchases.)', 'Tồn cuối kỳ theo bình quân gia quyền là bao nhiêu? (Tính một giá bình quân sau khi mua hết.)', R(left * av), [cl, left * pb, left * pc_], `${$(tot)} × ${f(left)}/${f(a + b + c)}.`],
      ['What is gross profit under FIFO?', 'Lợi nhuận gộp theo FIFO là bao nhiêu?', s * sp - tot + cl, [R(s * sp - s * av), s * sp - tot, s * (sp - pc_)], `${$(s * sp)} − ${$(tot - cl)}.`]]];
  });

  FAM('B10', 'machine', () => {
    const c = ri(10, 60) * 20 * k, r = pick([20, 25, 30]), a1 = c * 0.8, t1 = c * 0.6, d1 = c * 0.2 * r / 100, a2 = c * 0.6, t2 = c * 0.45, d2 = (a2 - t2) * r / 100, pbt = c * 2, tp = pbt + c * 0.2 - c * 0.4;
    return [`A machine cost ${$(c)} on 1 January 20X5 and lasts 5 years. For tax, 40% of the cost was allowed in 20X5 and 15% in 20X6. The tax rate is ${r}%. Accounting profit before tax was ${$(pbt)} in 20X5, and there are no other tax differences.`, `Máy giá ${$(c)} ngày 1/1/20X5, dùng 5 năm. Thuế cho trừ 40% nguyên giá năm 20X5 và 15% năm 20X6. Thuế suất ${r}%. Lợi nhuận kế toán trước thuế năm 20X5 là ${$(pbt)}, không có chênh lệch thuế nào khác.`, [
      ['What is the tax base at 31 December 20X5?', 'Cơ sở tính thuế ngày 31/12/20X5 là bao nhiêu?', t1, [a1, c * 0.4, t2], `${$(c)} × (100% − 40%).`],
      ['What is the temporary difference at 31 December 20X5?', 'Chênh lệch tạm thời ngày 31/12/20X5 là bao nhiêu?', a1 - t1, [a1, t1, d1], `${$(a1)} − ${$(t1)}.`],
      ['What is the deferred tax liability at 31 December 20X5?', 'Thuế hoãn lại phải trả ngày 31/12/20X5 là bao nhiêu?', d1, [a1 - t1, R(a1 * r / 100), R(t1 * r / 100)], `${$(a1 - t1)} × ${r}%.`],
      ['By how much does the deferred tax liability fall in 20X6?', 'Thuế hoãn lại phải trả giảm bao nhiêu trong năm 20X6?', d1 - d2, [d2, d1, R(c * 0.15 * r / 100) === d2 ? d2 * 2 : R(c * 0.15 * r / 100)], `${$(d1)} − (${$(a2)} − ${$(t2)}) × ${r}%.`],
      ['What is the current tax charge for 20X5?', 'Thuế hiện hành năm 20X5 là bao nhiêu?', R(tp * r / 100), [R(pbt * r / 100), R((pbt - c * 0.4) * r / 100), R((pbt + c * 0.2) * r / 100)], `(${$(pbt)} + ${$(c * 0.2)} − ${$(c * 0.4)}) × ${r}%.`]]];
  });
  FAM('B10', 'ledger', () => {
    const o = ri(20, 60) * k, pd = o - ri(1, 6) * k, e = ri(60, 150) * k, d0 = ri(10, 40) * k, d1 = d0 + ri(3, 12) * k, oc = ri(1, 2) * k;
    return [`Tax balances at the start of the year: current tax payable ${$(o)}, deferred tax liability ${$(d0)}. Last year's tax was settled for ${$(pd)}. Tax on this year's profit is estimated at ${$(e)}. The deferred tax liability should be ${$(d1)} at the end of the year, and ${$(oc)} of the increase relates to a property revaluation.`, `Số dư thuế đầu năm: thuế phải nộp ${$(o)}, thuế hoãn lại phải trả ${$(d0)}. Thuế năm trước quyết toán ${$(pd)}. Thuế trên lợi nhuận năm nay ước tính ${$(e)}. Cuối năm thuế hoãn lại phải trả cần là ${$(d1)}, trong đó ${$(oc)} tăng do đánh giá lại nhà.`, [
      ['What was the over-provision for last year?', 'Trích thừa năm trước là bao nhiêu?', o - pd, [pd, e - o > 0 ? e - o : o, d1 - d0], `${$(o)} − ${$(pd)}.`],
      ['What deferred tax goes to profit or loss?', 'Thuế hoãn lại ghi vào lãi lỗ là bao nhiêu?', d1 - d0 - oc, [d1 - d0, d1, d1 - d0 + oc], `${$(d1)} − ${$(d0)} − ${$(oc)}.`],
      ['What is the tax expense in profit or loss?', 'Chi phí thuế trong lãi lỗ là bao nhiêu?', e - (o - pd) + d1 - d0 - oc, [e + d1 - d0 - oc, e + (o - pd) + d1 - d0 - oc, e], `${$(e)} − ${$(o - pd)} + ${$(d1 - d0 - oc)}.`],
      ['What current tax liability is shown at the year end?', 'Thuế phải nộp cuối năm là bao nhiêu?', e, [e + o - pd, e - (o - pd), e + d1], `Only this year's estimate, ${$(e)}, is still owed.`, `Chỉ còn nợ ước tính năm nay ${$(e)}.`]]];
  });

  FAM('B11', 'depot', () => {
    const c = ri(20, 60) * 20 * k, used = ri(4, 10), dy = c / 20, ca0 = c - dy * used, m = pick([3, 6, 9]), ca = ca0 - dy * m / 12, w = ri(1, 5) * 5 * k, cs = ri(1, 4) * k, fv = ca - w + cs, up = R(w * 0.6);
    return [`A depot cost ${$(c)} and is depreciated over 20 years. On 1 January 20X5 it had been owned for ${used} years. After ${m} months of 20X5 it met the rules to be held for sale. Its fair value was then ${$(fv)} and costs to sell ${$(cs)}. It was not yet sold at the year end, 31 December.`, `Kho giá ${$(c)}, khấu hao 20 năm. Ngày 1/1/20X5 đã sở hữu ${used} năm. Sau ${m} tháng của năm 20X5 kho đủ điều kiện giữ để bán, giá trị hợp lý ${$(fv)}, chi phí bán ${$(cs)}. Đến 31/12 vẫn chưa bán.`, [
      ['What depreciation is charged in 20X5?', 'Khấu hao năm 20X5 là bao nhiêu?', dy * m / 12, [dy, dy * (12 - m) / 12 === dy * m / 12 ? dy * 2 / 3 : dy * (12 - m) / 12, dy / 20], `${$(c)} ÷ 20 × ${m}/12.`],
      ['What was the carrying amount just before classification?', 'Giá trị ghi sổ ngay trước khi phân loại là bao nhiêu?', ca, [ca0, ca0 - dy, fv], `${$(ca0)} − ${$(dy * m / 12)}.`],
      ['What loss is recognised on classification?', 'Lỗ ghi nhận khi phân loại là bao nhiêu?', w, [w + cs, Math.abs(w - cs) || cs * 2, cs], `${$(ca)} − (${$(fv)} − ${$(cs)}).`],
      ['At what amount is the depot shown as held for sale?', 'Kho trình bày trong mục giữ để bán bao nhiêu?', fv - cs, [fv, ca, ca0], `${$(fv)} − ${$(cs)}.`],
      [`At the year end fair value less costs to sell has risen by ${$(up)}. What gain is recognised?`, `Cuối năm giá trị hợp lý trừ chi phí bán tăng ${$(up)}. Ghi nhận lãi bao nhiêu?`, up, [w, w - up, w + up], `The rise of ${$(up)} is less than the earlier loss of ${$(w)}, so all of it is recognised.`, `Mức tăng ${$(up)} nhỏ hơn lỗ trước đó ${$(w)} nên ghi nhận toàn bộ.`]]];
  });
  FAM('B11', 'fix', () => {
    const c = ri(10, 40) * 10 * k, u = 3, nl = pick([2, 5]), rem = c * 0.7, res = ri(1, 4) * 5 * k, re = ri(30, 90) * 10 * k, er = ri(2, 9) * 5 * k, pl = ri(20, 60) * 10 * k;
    return [`Machinery that cost ${$(c)} was depreciated straight line over 10 years with no residual value for ${u} years. On 1 January 20X5 the company decided it will last ${nl} more years and then be sold for ${$(res)}. It also found that last year's repairs of ${$(er)} had never been recorded. Retained earnings brought forward are ${$(re)}. The draft profit for 20X5 is ${$(pl)}, before any depreciation on this machinery. Ignore tax.`, `Máy nguyên giá ${$(c)} khấu hao đường thẳng 10 năm, không giá trị thanh lý, đã ${u} năm. Ngày 1/1/20X5 công ty cho rằng máy còn dùng ${nl} năm rồi bán được ${$(res)}. Công ty cũng phát hiện chi phí sửa chữa năm trước ${$(er)} chưa ghi sổ. Lợi nhuận giữ lại đầu kỳ ${$(re)}. Lợi nhuận tạm tính 20X5 là ${$(pl)}, chưa trừ khấu hao máy này. Bỏ qua thuế.`, [
      ['What is the carrying amount on 1 January 20X5?', 'Giá trị ghi sổ ngày 1/1/20X5 là bao nhiêu?', rem, [c * 0.3, c, rem - res], `${$(c)} × 7/10.`],
      ['What is depreciation for 20X5?', 'Khấu hao năm 20X5 là bao nhiêu?', R((rem - res) / nl), [R(rem / nl), c / 10, R((c - res) / (u + nl))], `(${$(rem)} − ${$(res)}) ÷ ${nl}.`],
      ['What are restated opening retained earnings?', 'Lợi nhuận giữ lại đầu kỳ sau trình bày lại là bao nhiêu?', re - er, [re + er, re, re - er - c / 10], `${$(re)} − ${$(er)}. The new life is an estimate and changes nothing in the past.`, `${$(re)} − ${$(er)}. Thời gian mới là ước tính, không thay đổi quá khứ.`],
      ['What is the corrected profit for 20X5?', 'Lợi nhuận 20X5 sau điều chỉnh là bao nhiêu?', pl - R((rem - res) / nl), [pl - R((rem - res) / nl) - er, pl - c / 10, pl - er], `${$(pl)} − ${$(R((rem - res) / nl))}.`]]];
  });

  FAM('B12', 'year', () => {
    const sh = ri(10, 40) * 100 * k, e = R(sh * ri(20, 60) / 100), pref = ri(1, 5) * 10 * k, m = pick([3, 6, 9]), nw = sh * pick([0.2, 0.25, 0.5]), wa = sh + nw * m / 12, b = pick([4, 5]), prior = ri(20, 50);
    const E = e + pref;
    return [`A company has ${f(sh)} ordinary shares all year. Profit for the year is ${$(E)}. Dividends of ${$(pref)} on irredeemable preference shares were declared. Last year's EPS was ${prior} cents. Treat each question on its own.`, `Công ty có ${f(sh)} cổ phiếu phổ thông cả năm. Lợi nhuận năm ${$(E)}. Đã công bố cổ tức ${$(pref)} cho cổ phiếu ưu đãi không hoàn lại. EPS năm trước ${prior} cent. Mỗi câu xét độc lập.`, [
      ['What is basic EPS?', 'EPS cơ bản là bao nhiêu?', R(e / sh * 100, 1), [E / sh * 100, (E + pref) / sh * 100, e / sh * 50], `(${$(E)} − ${$(pref)}) ÷ ${f(sh)}.`, null, cents],
      [`If ${f(nw)} more shares are issued at market price with ${m} months of the year left, what is the weighted average number of shares?`, `Nếu phát hành thêm ${f(nw)} cổ phiếu theo giá thị trường khi năm còn ${m} tháng, số cổ phiếu bình quân là bao nhiêu?`, wa, [sh + nw, sh, sh + nw / 12], `${f(sh)} + ${f(nw)} × ${m}/12.`, null, { unit: 'sh' }],
      ['In that case, what is basic EPS?', 'Khi đó EPS cơ bản là bao nhiêu?', R(e / wa * 100, 1), [e / (sh + nw) * 100, e / sh * 100, E / wa * 100], `${$(e)} ÷ ${f(wa)}. (The issue: ${f(nw)} shares, ${m} months before the year end.)`, `${$(e)} ÷ ${f(wa)}. (Phát hành ${f(nw)} cổ phiếu, ${m} tháng trước cuối năm.)`, cents],
      [`If there is instead a 1 for ${b} bonus issue during the year, what is basic EPS?`, `Nếu thay vào đó trong năm thưởng 1 cho ${b}, EPS cơ bản là bao nhiêu?`, R(e / (sh * (b + 1) / b) * 100, 1), [e / sh * 100, E / (sh * (b + 1) / b) * 100, e / (sh * (b + 1) / b) * 50], `${$(e)} ÷ (${f(sh)} × ${b + 1}/${b}).`, null, cents],
      ['With that bonus issue, what is last year\'s restated EPS?', 'Với đợt thưởng đó, EPS năm trước trình bày lại là bao nhiêu?', R(prior * b / (b + 1), 1), [prior, prior * (b + 1) / b, prior / 2], `${prior} × ${b}/${b + 1}. (Bonus 1 for ${b}.)`, `${prior} × ${b}/${b + 1}. (Thưởng 1 cho ${b}.)`, cents]]];
  });
  FAM('B12', 'dilute', () => {
    const sh = ri(20, 60) * 100 * k, e = R(sh * ri(30, 60) / 100), bd = ri(5, 20) * 100 * k, r = pick([5, 6, 8]), t = pick([20, 25, 30]), per = pick([40, 50]), ns = bd / 100 * per, sv = R(bd * r / 100 * (1 - t / 100)), op = ri(2, 8) * 100 * k, mp = pick([4, 5, 8]), xp = mp - pick([1, 2]), free = R(op * (mp - xp) / mp);
    return [`Earnings are ${$(e)} and there are ${f(sh)} ordinary shares. There is a ${$(bd)} convertible loan at ${r}%, convertible into ${per} shares for every $100. Directors hold options on ${f(op)} shares at $${xp}.00 when the average market price is $${mp}.00. Tax is ${t}%.`, `Lợi nhuận tính EPS ${$(e)}, có ${f(sh)} cổ phiếu phổ thông. Có khoản vay chuyển đổi ${$(bd)} lãi ${r}%, mỗi $100 đổi được ${per} cổ phiếu. Giám đốc giữ quyền chọn mua ${f(op)} cổ phiếu giá $${xp}.00, giá thị trường bình quân $${mp}.00. Thuế ${t}%.`, [
      ['How many new shares would come from the loan?', 'Khoản vay tạo ra bao nhiêu cổ phiếu mới?', ns, [bd / per, bd / 100, ns / 2], `${f(bd)} ÷ 100 × ${per}.`, null, { unit: 'sh' }],
      ['How much interest after tax would be saved on conversion?', 'Tiết kiệm bao nhiêu lãi vay sau thuế khi chuyển đổi?', sv, [R(bd * r / 100), R(bd * r / 100 * t / 100), sv * 2], `${$(bd)} × ${r}% × (100% − ${t}%).`],
      ['What is diluted EPS, taking only the loan into account?', 'EPS pha loãng khi chỉ xét khoản vay là bao nhiêu?', R((e + sv) / (sh + ns) * 100, 1), [e / (sh + ns) * 100, e / sh * 100, (e + bd * r / 100) / (sh + ns) * 100], `(${$(e)} + ${$(sv)}) ÷ (${f(sh)} + ${f(ns)}).`, null, cents],
      ['How many shares are treated as issued for nothing under the options?', 'Quyền chọn được coi là phát hành miễn phí bao nhiêu cổ phiếu?', free, [op, op - free === free ? op * 0.75 : op - free, R(op * (mp - xp) / xp)], `${f(op)} × (${mp} − ${xp})/${mp}.`, null, { unit: 'sh' }],
      ['What is diluted EPS, taking only the options into account?', 'EPS pha loãng khi chỉ xét quyền chọn là bao nhiêu?', R(e / (sh + free) * 100, 1), [e / (sh + op) * 100, e / sh * 100, (e + op * xp) / (sh + op) * 100], `${$(e)} ÷ (${f(sh)} + ${f(free)}).`, null, cents]]];
  });
  FAM('B12', 'rights', () => {
    const sh = ri(10, 40) * 100 * k, n = pick([3, 4, 5]), mp = pick([5, 6, 8, 10]), rp = mp - pick([1, 2]), t = (n * mp + rp) / (n + 1), e = R(sh * ri(40, 90) / 100), nw = R(sh * (n + 1) / n), wa = R(sh * mp / t * 6 / 12 + nw * 6 / 12), pr = ri(20, 50);
    return [`On 1 July a company with ${f(sh)} shares made a 1 for ${n} rights issue at $${rp}.00. The market price before the issue was $${mp}.00. The year ends 31 December. Earnings are ${$(e)}. EPS last year was ${pr} cents.`, `Ngày 1/7 công ty có ${f(sh)} cổ phiếu phát hành quyền mua 1 cho ${n} giá $${rp}.00. Giá thị trường trước đó $${mp}.00. Năm kết thúc 31/12. Lợi nhuận tính EPS ${$(e)}. EPS năm trước ${pr} cent.`, [
      ['What is the theoretical ex-rights price?', 'Giá lý thuyết sau quyền là bao nhiêu?', R(t, 2), [(mp + rp) / 2, rp, mp], `(${n} × ${mp} + 1 × ${rp}) ÷ ${n + 1}.`, null, { dp: 2 }],
      ['How much cash does the issue raise?', 'Đợt phát hành thu về bao nhiêu tiền?', R(sh / n * rp), [R(sh / n * mp), sh * rp, R(sh / n * t)], `${f(sh)} ÷ ${n} × $${rp}.00.`],
      ['What is the weighted average number of shares for EPS?', 'Số cổ phiếu bình quân để tính EPS là bao nhiêu?', wa, [R(sh / 2 + nw / 2), nw, sh], `${f(sh)} × ${mp}/${R(t, 4)} × 6/12 + ${f(nw)} × 6/12.`, null, { unit: 'sh', tol: 50 }],
      ['What is last year\'s EPS after restating?', 'EPS năm trước sau trình bày lại là bao nhiêu?', R(pr * t / mp, 1), [pr, pr * mp / t, pr * rp / mp], `${pr} × ${R(t, 4)}/${mp}.`, null, cents]]];
  });

  FAM('B13', 'yen', () => {
    const d = pick([1.2, 1.25, 1.5]), r1 = pick([1.6, 2]), r2 = pick([2.4, 2.5]), z = ri(4, 20) * 12 * k * 2;
    return [`A company buys goods for €${f(z)} on credit when $1 = €${r1.toFixed(2)}. At the year end $1 = €${r2.toFixed(2)}. The supplier is paid next year when $1 = €${d.toFixed(2)}. Half of the goods are still in inventory at the year end.`, `Công ty mua hàng €${f(z)} trả chậm khi $1 = €${r1.toFixed(2)}. Cuối năm $1 = €${r2.toFixed(2)}. Năm sau trả tiền khi $1 = €${d.toFixed(2)}. Cuối năm còn tồn một nửa số hàng.`, [
      ['At what amount is the purchase first recorded?', 'Lần mua ghi nhận ban đầu bao nhiêu?', R(z / r1), [z * r1, R(z / r2), R(z / d)], `€${f(z)} ÷ ${r1.toFixed(2)}.`],
      ['At what amount is the payable shown at the year end?', 'Khoản phải trả cuối năm là bao nhiêu?', R(z / r2), [R(z / r1), R(z / d), z], `€${f(z)} ÷ ${r2.toFixed(2)}.`],
      ['What exchange gain is recognised in the first year?', 'Năm đầu ghi nhận lãi tỷ giá bao nhiêu?', R(z / r1) - R(z / r2), [R(z / r1), R(z / d) - R(z / r2), R((r2 - r1) * z / 10)], `${$(R(z / r1))} − ${$(R(z / r2))}.`],
      ['What exchange loss is recognised in the second year?', 'Năm sau ghi nhận lỗ tỷ giá bao nhiêu?', R(z / d) - R(z / r2), [R(z / d) - R(z / r1), R(z / d), R(z / r1) - R(z / r2)], `${$(R(z / d))} − ${$(R(z / r2))}.`],
      ['At what amount is the unsold half shown in inventory at the year end?', 'Nửa hàng chưa bán trình bày trong tồn kho cuối năm bao nhiêu?', R(z / r1 / 2), [R(z / r2 / 2), R(z / r1), R(z / d / 2)], `€${f(z)} ÷ ${r1.toFixed(2)} ÷ 2. It is not retranslated.`, `€${f(z)} ÷ ${r1.toFixed(2)} ÷ 2. Không quy đổi lại.`]]];
  });
  FAM('B13', 'loan', () => {
    const z = ri(5, 25) * 60 * k, r0 = 2, r1 = pick([1.6, 1.5]), land = ri(2, 9) * 30 * k, fvl = R(land * 1.2), cash = ri(2, 9) * 12 * k;
    return [`On 1 January a company borrowed €${f(z)} and bought land abroad for €${f(land)}, when $1 = €2.00. It also opened a bank account with €${f(cash)}. At 31 December $1 = €${r1.toFixed(2)} and none of these amounts in euros has changed.`, `Ngày 1/1 công ty vay €${f(z)} và mua đất ở nước ngoài €${f(land)}, khi $1 = €2,00. Công ty cũng mở tài khoản €${f(cash)}. Ngày 31/12 $1 = €${r1.toFixed(2)}, các số euro không đổi.`, [
      ['At what amount is the loan shown at the year end?', 'Khoản vay cuối năm là bao nhiêu?', R(z / r1), [z / r0, z, R(z / 1.8)], `€${f(z)} ÷ ${r1.toFixed(2)}.`],
      ['What exchange loss arises on the loan?', 'Lỗ tỷ giá của khoản vay là bao nhiêu?', R(z / r1) - z / r0, [R(z / r1), z / r0, R(z * (r0 - r1) / 10)], `${$(R(z / r1))} − ${$(z / r0)}.`],
      ['What exchange gain arises on the bank account?', 'Lãi tỷ giá của tài khoản ngân hàng là bao nhiêu?', R(cash / r1) - cash / r0, [R(cash / r1), cash / r0, 2 * (R(cash / r1) - cash / r0)], `${$(R(cash / r1))} − ${$(cash / r0)}.`],
      ['At what amount is the land shown under the cost model?', 'Đất trình bày bao nhiêu theo mô hình giá gốc?', land / r0, [R(land / r1), land, R(land / 1.8)], `€${f(land)} ÷ 2.00.`],
      [`If the land were revalued to €${f(fvl)} at the year end, at what amount would it be shown?`, `Nếu cuối năm đất được đánh giá lại €${f(fvl)} thì trình bày bao nhiêu?`, R(fvl / r1), [fvl / r0, R(land / r1), fvl], `€${f(fvl)} ÷ ${r1.toFixed(2)}.`]]];
  });

  FAM('C1', 'store', () => {
    const rev = ri(20, 80) * 100 * k, gm = ri(25, 45), g = R(rev * gm / 100), cos = rev - g, op = R(rev * ri(6, 14) / 100), eq = R(rev * pick([0.3, 0.4])), debt = R(rev * pick([0.1, 0.15, 0.2])), int = R(debt * 0.08), inv = R(cos * ri(30, 80) / 365), rec = R(rev * ri(25, 60) / 365), pay = R(cos * ri(30, 60) / 365), csh = ri(2, 9) * 10 * k;
    const ca = inv + rec + csh;
    return [`${'A home store reports these figures.'}${U.table(null, [['Revenue', $(rev)], ['Cost of sales', $(cos)], ['Operating profit (no investment income)', $(op)], ['Finance costs', $(int)], ['Equity', $(eq)], ['Long-term loans', $(debt)], ['Inventory', $(inv)], ['Trade receivables', $(rec)], ['Trade payables (all current liabilities)', $(pay)], ['Cash', $(csh)]])[0]}`,
      `Cửa hàng đồ gia dụng có số liệu sau.${U.table(null, [['Doanh thu', $(rev)], ['Giá vốn', $(cos)], ['Lợi nhuận hoạt động (không có thu nhập đầu tư)', $(op)], ['Chi phí tài chính', $(int)], ['Vốn chủ', $(eq)], ['Vay dài hạn', $(debt)], ['Tồn kho', $(inv)], ['Phải thu khách hàng', $(rec)], ['Phải trả (toàn bộ nợ ngắn hạn)', $(pay)], ['Tiền', $(csh)]])[0]}`, [
        ['What is the gross margin?', 'Biên lợi nhuận gộp là bao nhiêu?', R(g / rev * 100, 1), [g / cos * 100, op / rev * 100, cos / rev * 100], `(${$(rev)} − ${$(cos)}) ÷ ${$(rev)}.`, null, pc],
        ['What is the operating margin?', 'Biên lợi nhuận hoạt động là bao nhiêu?', R(op / rev * 100, 1), [g / rev * 100, (op - int) / rev * 100, op / cos * 100], `${$(op)} ÷ ${$(rev)}.`, null, pc],
        ['What is ROCE?', 'ROCE là bao nhiêu?', R(op / (eq + debt) * 100, 1), [op / eq * 100, (op - int) / (eq + debt) * 100, op / (eq + debt + pay) * 100], `${$(op)} ÷ (${$(eq)} + ${$(debt)}).`, null, pc],
        ['What is net asset turnover?', 'Vòng quay tài sản thuần là bao nhiêu?', R(rev / (eq + debt), 2), [rev / eq, (eq + debt) / rev, cos / (eq + debt)], `${$(rev)} ÷ (${$(eq)} + ${$(debt)}).`, null, x2],
        ['What is the current ratio?', 'Hệ số thanh toán hiện hành là bao nhiêu?', R(ca / pay, 2), [(ca - inv) / pay, pay / ca, (inv + rec) / pay], `(${$(inv)} + ${$(rec)} + ${$(csh)}) ÷ ${$(pay)}.`, null, x2],
        ['What is the quick ratio?', 'Hệ số thanh toán nhanh là bao nhiêu?', R((rec + csh) / pay, 2), [ca / pay, rec / pay, csh / pay], `(${$(rec)} + ${$(csh)}) ÷ ${$(pay)}.`, null, x2],
        ['What are the receivables days?', 'Số ngày thu tiền là bao nhiêu?', R(rec / rev * 365), [R(rec / cos * 365), R(pay / cos * 365), R(rec / rev * 12)], `${$(rec)} ÷ ${$(rev)} × 365.`, null, days],
        ['What are the payables days?', 'Số ngày trả tiền là bao nhiêu?', R(pay / cos * 365), [R(pay / rev * 365), R(inv / cos * 365), R(rec / rev * 365)], `${$(pay)} ÷ ${$(cos)} × 365.`, null, days],
        ['What is gearing (debt ÷ equity)?', 'Đòn bẩy (nợ ÷ vốn chủ) là bao nhiêu?', R(debt / eq * 100, 1), [debt / (debt + eq) * 100, eq / debt * 10, (debt + pay) / eq * 100], `${$(debt)} ÷ ${$(eq)}.`, null, pc],
        ['What is interest cover?', 'Khả năng trả lãi là bao nhiêu lần?', R(op / int, 1), [(op - int) / int, g / int, int / op], `${$(op)} ÷ ${$(int)}.`, null, { unit: 'x', dp: 1 }]]];
  });
  FAM('C1', 'investor', () => {
    const sh = ri(10, 60) * 100 * k, eps = ri(20, 60), e = sh * eps / 100, dps = R(eps * pick([0.3, 0.4, 0.5])), mp = R(eps * ri(8, 20) / 100, 2);
    return [`A listed company has ${f(sh)} ordinary shares, earnings of ${$(e)} for ordinary shareholders, a dividend of ${dps} cents a share and a share price of $${mp.toFixed(2)}.`, `Công ty niêm yết có ${f(sh)} cổ phiếu phổ thông, lợi nhuận cho cổ đông phổ thông ${$(e)}, cổ tức ${dps} cent mỗi cổ phiếu, giá cổ phiếu $${mp.toFixed(2)}.`, [
      ['What is the P/E ratio?', 'P/E là bao nhiêu?', R(mp / eps * 100, 1), [eps / mp, mp / dps * 100, dps / eps * 100], `${mp.toFixed(2)} ÷ (${f(e)} ÷ ${f(sh)}).`, null, { unit: 'x', dp: 1 }],
      ['What is the dividend yield?', 'Tỷ suất cổ tức là bao nhiêu?', R(dps / mp, 1), [eps / mp, dps / eps * 100, mp / dps * 10], `(${dps} ÷ 100) ÷ ${mp.toFixed(2)}.`, null, pc],
      ['What is dividend cover?', 'Hệ số chi trả cổ tức là bao nhiêu lần?', R(eps / dps, 1), [dps / eps, mp / dps * 100, eps / dps + 1], `(${f(e)} ÷ ${f(sh)}) ÷ (${dps} ÷ 100).`, null, { unit: 'x', dp: 1 }],
      ['How much is paid out in total dividends?', 'Tổng cổ tức chi trả là bao nhiêu?', R(sh * dps / 100), [e, e - R(sh * dps / 100) === R(sh * dps / 100) ? e * 2 : e - R(sh * dps / 100), R(sh * mp)], `${f(sh)} × ${dps} ÷ 100.`]]];
  });

  FAM('C2', 'adjust', () => {
    const rev = ri(20, 60) * 100 * k, op = R(rev * 0.12), ce = R(rev * 0.6), one = ri(3, 9) * 10 * k, rc = ri(2, 6) * 10 * k, sale = ri(5, 15) * 10 * k, late = ri(5, 20) * 10 * k;
    return [`A company reports revenue of ${$(rev)}, operating profit of ${$(op)} and capital employed of ${$(ce)}. Profit includes a one-off insurance receipt of ${$(one)}. ${$(rc)} of repairs was wrongly capitalised this year (ignore depreciation on it). On the last day of the year it invoiced ${$(sale)} for goods that were delivered next month; their cost of ${$(sale / 2)} was charged to cost of sales. A shop costing ${$(late)} was bought with a new long-term loan on the last day.`, `Công ty báo cáo doanh thu ${$(rev)}, lợi nhuận hoạt động ${$(op)}, vốn sử dụng ${$(ce)}. Lợi nhuận gồm khoản bảo hiểm bất thường ${$(one)}. Chi phí sửa chữa ${$(rc)} bị vốn hóa nhầm trong năm (bỏ qua khấu hao). Ngày cuối năm xuất hóa đơn ${$(sale)} cho hàng giao tháng sau; giá vốn ${$(sale / 2)} đã ghi. Ngày cuối năm mua cửa hàng ${$(late)} bằng khoản vay dài hạn mới.`, [
      ['What is the operating margin without the insurance receipt (no other changes)?', 'Biên hoạt động khi bỏ khoản bảo hiểm (không đổi gì khác) là bao nhiêu?', R((op - one) / rev * 100, 1), [op / rev * 100, (op + one) / rev * 100, (op - one) / (rev - one) * 100], `(${$(op)} − ${$(one)}) ÷ ${$(rev)}.`, null, pc],
      ['What is operating profit after correcting only the repairs?', 'Lợi nhuận hoạt động khi chỉ sửa lỗi chi phí sửa chữa là bao nhiêu?', op - rc, [op + rc, op, op - one], `${$(op)} − ${$(rc)}.`],
      ['What is revenue after correcting the early invoice?', 'Doanh thu sau khi sửa hóa đơn ghi sớm là bao nhiêu?', rev - sale, [rev, rev - sale / 2, rev + sale], `${$(rev)} − ${$(sale)}.`],
      ['By how much does profit fall when the early invoice is corrected?', 'Lợi nhuận giảm bao nhiêu khi sửa hóa đơn ghi sớm?', sale / 2, [sale, sale / 4, sale * 1.5], `${$(sale)} − ${$(sale / 2)}.`],
      ['What would ROCE be if the new shop and its loan were left out (no other changes)?', 'ROCE là bao nhiêu nếu bỏ cửa hàng mới và khoản vay của nó (không đổi gì khác)?', R(op / (ce - late) * 100, 1), [op / ce * 100, op / (ce + late) * 100, (op - late / 10) / ce * 100], `${$(op)} ÷ (${$(ce)} − ${$(late)}).`, null, pc]]];
  });
  FAM('C2', 'policy', () => {
    const p = ri(30, 60) * 10 * k, ce = R(p * pick([4, 5, 6])), up = ri(4, 12) * 40 * k, inf = ri(3, 6), s1 = ri(20, 50) * 10 * k, s2 = R(s1 * (1 + ri(7, 12) / 100));
    return [`Rowan and Hazel run similar cinemas. Each has operating profit of ${$(p)} and capital employed of ${$(ce)}, using historical cost. Hazel is about to revalue its buildings upwards by ${$(up)}, with 40 years left. Rowan's sales were ${$(s1)} last year and ${$(s2)} this year, when ticket prices rose ${inf}%.`, `Rowan và Hazel kinh doanh rạp phim giống nhau. Mỗi bên có lợi nhuận hoạt động ${$(p)}, vốn sử dụng ${$(ce)} theo giá gốc. Hazel sắp đánh giá tăng nhà ${$(up)}, còn dùng 40 năm. Doanh thu Rowan năm trước ${$(s1)}, năm nay ${$(s2)}, giá vé tăng ${inf}%.`, [
      ['What is the ROCE of each company now?', 'ROCE hiện tại của mỗi công ty là bao nhiêu?', R(p / ce * 100, 1), [ce / p, p / (ce + up) * 100, (p - up / 40) / ce * 100], `${$(p)} ÷ ${$(ce)}.`, null, pc],
      ['By how much does the revaluation cut Hazel\'s profit each year?', 'Đánh giá lại làm lợi nhuận năm của Hazel giảm bao nhiêu?', up / 40, [up, up / 20, R(up * 0.1)], `${$(up)} ÷ 40.`],
      ['What is Hazel\'s ROCE straight after the revaluation, before any extra depreciation?', 'ROCE của Hazel ngay sau đánh giá lại, chưa tính khấu hao thêm, là bao nhiêu?', R(p / (ce + up) * 100, 1), [p / ce * 100, p / (ce - up) * 100, (p + up) / (ce + up) * 100], `${$(p)} ÷ (${$(ce)} + ${$(up)}).`, null, pc],
      ['What is Rowan\'s sales growth at last year\'s prices?', 'Tăng trưởng doanh thu của Rowan theo giá năm trước là bao nhiêu?', R((s2 / (1 + inf / 100) / s1 - 1) * 100, 1), [(s2 / s1 - 1) * 100, inf, (s2 / s1 - 1) * 100 + inf], `${$(s2)} ÷ ${(1 + inf / 100).toFixed(2)} ÷ ${$(s1)} − 1.`, null, Object.assign({ tol: 0.15 }, pc)]]];
  });

  FAM('C3', 'school', () => {
    const pup = ri(4, 12) * 100, st = R(pup / ri(14, 22)), sp = pup * ri(3, 6) * k, tch = R(sp * 0.65), adm = R(sp * 0.1), bud = R(sp * pick([0.96, 1.04])), ps = R(pup * pick([0.7, 0.8, 0.85]));
    return [`A state school has ${f(pup)} pupils and ${f(st)} teachers. It spent ${$(sp)} in the year: ${$(tch)} on teaching, ${$(adm)} on administration and the rest on buildings. Its budget was ${$(bud)}. ${f(ps)} pupils passed their main exams.`, `Trường công có ${f(pup)} học sinh, ${f(st)} giáo viên. Năm nay chi ${$(sp)}: giảng dạy ${$(tch)}, hành chính ${$(adm)}, còn lại cho nhà cửa. Ngân sách ${$(bud)}. ${f(ps)} học sinh đỗ kỳ thi chính.`, [
      ['What is the cost per pupil?', 'Chi phí mỗi học sinh là bao nhiêu?', sp / pup, [R(tch / pup), R(bud / pup), R(sp / ps)], `${$(sp)} ÷ ${f(pup)}.`],
      ['How many pupils are there per teacher?', 'Mỗi giáo viên có bao nhiêu học sinh?', R(pup / st, 1), [st / pup * 100, ps / st, pup / st + 5], `${f(pup)} ÷ ${f(st)}.`, null, { unit: '', dp: 1 }],
      ['What percentage of spending goes on teaching?', 'Bao nhiêu phần trăm chi tiêu cho giảng dạy?', R(tch / sp * 100, 1), [tch / bud * 100, adm / sp * 100, (tch + adm) / sp * 100], `${$(tch)} ÷ ${$(sp)}.`, null, pc],
      ['What is the pass rate?', 'Tỷ lệ đỗ là bao nhiêu?', R(ps / pup * 100, 1), [pup / ps * 50, 100 - ps / pup * 100, st / pup * 100], `${f(ps)} ÷ ${f(pup)}.`, null, pc],
      [`By how much is the school ${sp > bud ? 'over' : 'under'} budget, as a percentage of the budget?`, `Trường chi ${sp > bud ? 'vượt' : 'thấp hơn'} ngân sách bao nhiêu phần trăm?`, R(Math.abs(sp - bud) / bud * 100, 1), [Math.abs(sp - bud) / bud * 1000, 10, 7.5], `${sp > bud ? `(${$(sp)} − ${$(bud)})` : `(${$(bud)} − ${$(sp)})`} ÷ ${$(bud)}.`, null, pc]]];
  });
  FAM('C3', 'charity', () => {
    const i0 = ri(20, 60) * 10 * k, i1 = R(i0 * pick([0.9, 1.1, 1.2])), fr = R(i1 * 0.12), ad = R(i1 * 0.08), ca = R(i1 * 0.72), meals = ri(20, 60) * k, resv = R(i1 * 0.23), sp = fr + ad + ca;
    return [`A food charity received donations of ${$(i1)} (last year ${$(i0)}). It spent ${$(ca)} on meals, ${$(fr)} on fundraising and ${$(ad)} on administration. It served ${f(meals)} meals and has reserves of ${$(resv)}.`, `Tổ chức từ thiện phát bữa ăn nhận tài trợ ${$(i1)} (năm trước ${$(i0)}). Chi ${$(ca)} cho bữa ăn, ${$(fr)} gây quỹ, ${$(ad)} hành chính. Phục vụ ${f(meals)} bữa, quỹ dự trữ ${$(resv)}.`, [
      ['What percentage of donations was spent on meals?', 'Bao nhiêu phần trăm tiền tài trợ dùng cho bữa ăn?', R(ca / i1 * 100, 1), [ca / sp * 100, ca / i0 * 100, (ca + ad) / i1 * 100], `${$(ca)} ÷ ${$(i1)}.`, null, pc],
      ['How much income does each $1 of fundraising bring in?', 'Mỗi $1 gây quỹ đem về bao nhiêu thu nhập?', R(i1 / fr, 2), [fr / i1 * 10, i0 / fr, ca / fr], `${$(i1)} ÷ ${$(fr)}.`, null, { dp: 2 }],
      ['What is the surplus for the year?', 'Thặng dư trong năm là bao nhiêu?', i1 - sp, [i1 - ca, i1 - ca - fr, resv], `${$(i1)} − ${$(ca)} − ${$(fr)} − ${$(ad)}.`],
      ['What is the meal cost per meal served?', 'Chi phí bữa ăn cho mỗi bữa phục vụ là bao nhiêu?', R(ca / meals, 2), [sp / meals, i1 / meals, ca / meals * 2], `${$(ca)} ÷ ${f(meals)}.`, null, { dp: 2 }]]];
  });

  FAM('D1', 'group', () => {
    const own = pick([60, 75, 80]), o = own / 100, sc = ri(10, 40) * 10 * k, re0 = ri(10, 50) * 10 * k, fv = ri(2, 9) * 20 * k, na = sc + re0 + fv, nci = R(na * (1 - o) * 1.1 / k) * k, cost = R(na * o / k) * k + ri(5, 25) * 10 * k, gw = cost + nci - na, re1 = re0 + ri(10, 40) * 10 * k, life = pick([5, 10]), yrs = 2, dep = fv / life * yrs, imp = R(gw * 0.2 / k) * k, pre = ri(60, 150) * 10 * k, post = re1 - re0 - dep;
    return [`P bought ${own}% of S two years ago for ${$(cost)}. S then had share capital of ${$(sc)} and retained earnings of ${$(re0)}. S's plant was worth ${$(fv)} more than its carrying amount, with ${life} years left. The non-controlling interest was measured at its fair value of ${$(nci)}. Today S's retained earnings are ${$(re1)} and P's are ${$(pre)}. Goodwill has been impaired by ${$(imp)}.`, `P mua ${own}% S hai năm trước giá ${$(cost)}. Khi đó S có vốn cổ phần ${$(sc)}, lợi nhuận giữ lại ${$(re0)}. Máy của S có giá trị cao hơn sổ sách ${$(fv)}, còn dùng ${life} năm. NCI đo theo giá trị hợp lý ${$(nci)}. Hiện lợi nhuận giữ lại của S ${$(re1)}, của P ${$(pre)}. Goodwill đã suy giảm ${$(imp)}.`, [
      ['What were S\'s net assets at acquisition, at fair value?', 'Tài sản thuần của S khi mua theo giá trị hợp lý là bao nhiêu?', na, [sc + re0, na - fv * 2 > 0 ? na - fv * 2 : fv, sc + re1 + fv], `${$(sc)} + ${$(re0)} + ${$(fv)}.`],
      ['What was goodwill before impairment?', 'Goodwill trước suy giảm là bao nhiêu?', gw, [gw - imp, gw + fv, R(cost - na * o)], `${$(cost)} + ${$(nci)} − ${$(na)}.`],
      ['How much has S earned since acquisition, after the extra depreciation?', 'S lãi bao nhiêu từ ngày mua, sau khấu hao tăng thêm?', post, [re1 - re0, re1 - dep, post - imp > 0 ? post - imp : post + imp], `${$(re1)} − ${$(re0)} − ${yrs} × ${$(fv / life)}.`],
      ['What is the non-controlling interest today?', 'NCI hiện tại là bao nhiêu?', R(nci + (post - imp) * (1 - o)), [R(nci + post * (1 - o)), nci, R((sc + re1) * (1 - o))], `${$(nci)} + ${100 - own}% × (${$(post)} − ${$(imp)}).`],
      ['What are consolidated retained earnings?', 'Lợi nhuận giữ lại hợp nhất là bao nhiêu?', R(pre + (post - imp) * o), [R(pre + post * o), pre + re1, R(pre + post * o - imp)], `${$(pre)} + ${own}% × (${$(post)} − ${$(imp)}).`],
      ['By how much is the plant above its carrying amount in S\'s own books today?', 'Hiện máy trên BCTC hợp nhất cao hơn sổ của S bao nhiêu?', fv - dep, [fv, dep, fv - dep / 2], `${$(fv)} − ${$(dep)}.`]]];
  });
  FAM('D1', 'trade', () => {
    const s = ri(6, 24) * 12 * k, m = pick([20, 25]), h = pick([25, 50]), mu = pick([20, 25]), git = ri(1, 5) * 4 * k, bal = git + ri(3, 40) * k, own = 80, urpm = R(s * m / 100 * h / 100), urpk = R(s * mu / (100 + mu) * h / 100);
    return [`S, an ${own}% subsidiary, sold goods to its parent P for ${$(s)} this year. ${h}% are still in P's inventory. S shows ${$(bal)} owed by P, but P has just sent ${$(git)} that S has not yet received.`, `S, công ty con ${own}%, bán hàng cho công ty mẹ P ${$(s)} trong năm. Còn ${h}% trong kho của P. S ghi P còn nợ ${$(bal)}, nhưng P vừa gửi ${$(git)} mà S chưa nhận.`, [
      [`What is the unrealised profit if S's margin is ${m}%?`, `Lãi chưa thực hiện là bao nhiêu nếu biên lãi của S là ${m}%?`, urpm, [R(s * m / (100 + m) * h / 100), R(s * m / 100), R(s * h / 100)], `${$(s)} × ${m}% × ${h}%.`],
      [`What is the unrealised profit if S adds ${mu}% to cost?`, `Lãi chưa thực hiện là bao nhiêu nếu S cộng ${mu}% trên giá vốn?`, urpk, [R(s * mu / 100 * h / 100), R(s * mu / (100 + mu)), R(s * h / 100)], `${$(s)} × ${mu}/${100 + mu} × ${h}%.`],
      [`With a margin of ${m}%, how much of it reduces the non-controlling interest?`, `Với biên lãi ${m}%, NCI giảm bao nhiêu?`, R(urpm * 0.2), [urpm, R(urpm * 0.8), R(urpm * 0.5)], `${$(s)} × ${m}% × ${h}% × 20%.`],
      ['What balance does P show as owed to S?', 'P đang ghi nợ S bao nhiêu?', bal - git, [bal, bal + git, git], `${$(bal)} − ${$(git)}.`],
      ['How much cash in transit is added on consolidation?', 'Cộng bao nhiêu tiền đang chuyển khi hợp nhất?', git, [bal, bal - git === git ? git * 2 : bal - git, R(git * 0.8)], `The payment of ${$(git)} left P but has not reached S.`, `Khoản ${$(git)} đã rời P nhưng chưa đến S.`]]];
  });

  FAM('D2', 'pl', () => {
    const own = pick([60, 75, 80]), o = own / 100, m = pick([3, 4, 6, 8]), w = m / 12, pr = ri(50, 120) * 100 * k, sr = ri(20, 50) * 12 * 10 * k, pg = R(pr * 0.4), sg = R(sr * 0.3), pp = R(pr * 0.12), sp = R(sr * 0.1), ig = ri(2, 8) * 20 * k, u = R(ig * 0.2 * 0.5), imp = ri(1, 4) * 5 * k;
    return [`P bought ${own}% of S ${m} months before the year end. P's revenue is ${$(pr)}, gross profit ${$(pg)} and profit for the year ${$(pp)}. S's figures for the full year are revenue ${$(sr)}, gross profit ${$(sg)} and profit ${$(sp)}, earned evenly. Since then P has sold goods to S for ${$(ig)} at a 20% margin, and half are still in inventory. Goodwill (non-controlling interest at fair value) was impaired by ${$(imp)}.`, `P mua ${own}% S ${m} tháng trước cuối năm. Doanh thu P ${$(pr)}, lợi nhuận gộp ${$(pg)}, lợi nhuận năm ${$(pp)}. S cả năm: doanh thu ${$(sr)}, lợi nhuận gộp ${$(sg)}, lợi nhuận ${$(sp)}, đều trong năm. Từ đó P bán cho S ${$(ig)} hàng, biên 20%, còn tồn một nửa. Goodwill (NCI theo giá trị hợp lý) suy giảm ${$(imp)}.`, [
      ['What is consolidated revenue?', 'Doanh thu hợp nhất là bao nhiêu?', R(pr + sr * w - ig), [pr + sr - ig, R(pr + sr * w), R(pr + sr * w * o - ig)], `${$(pr)} + ${$(sr)} × ${m}/12 − ${$(ig)}.`],
      ['What is consolidated gross profit?', 'Lợi nhuận gộp hợp nhất là bao nhiêu?', R(pg + sg * w - u), [R(pg + sg * w), R(pg + sg * w - ig), pg + sg - u], `${$(pg)} + ${$(sg)} × ${m}/12 − ${$(u)}.`],
      ['What is consolidated profit for the year?', 'Lợi nhuận hợp nhất trong năm là bao nhiêu?', R(pp + sp * w - u - imp), [R(pp + sp * w), pp + sp - u - imp, R(pp + sp * w * o - u - imp)], `${$(pp)} + ${$(sp)} × ${m}/12 − ${$(u)} − ${$(imp)}.`],
      ['What profit belongs to the non-controlling interest?', 'Lợi nhuận thuộc NCI là bao nhiêu?', R((sp * w - imp) * (1 - o)), [R(sp * w * (1 - o)), R((sp * w - imp - u) * (1 - o)), R(sp * (1 - o))], `(${$(sp)} × ${m}/12 − ${$(imp)}) × ${100 - own}%.`]].map(a => a)];
  });
  FAM('D2', 'spread', () => {
    const own = pick([70, 75, 90]), pf = ri(20, 60) * 10 * k, oci = ri(2, 9) * 10 * k, fvd = ri(1, 4) * 5 * k, dv = ri(4, 9) * 10 * k, ln = ri(20, 60) * 10 * k, fee = ri(1, 5) * 12 * k, pinc = R(dv * own / 100) + R(ln * 0.05) + ri(1, 5) * 10 * k, pr = ri(60, 120) * 10 * k;
    return [`S is a ${own}% subsidiary held all year. Its profit is ${$(pf)} and it has a revaluation gain of ${$(oci)}. Fair value adjustments need ${$(fvd)} of extra depreciation. S paid a dividend of ${$(dv)}. P lent S ${$(ln)} at 5% and charges it a management fee of ${$(fee / 12)} a month. P's own investment income is ${$(pinc)}. Goodwill is not impaired.`, `S là công ty con ${own}% suốt năm, lợi nhuận ${$(pf)}, lãi đánh giá lại ${$(oci)}. Điều chỉnh giá trị hợp lý cần khấu hao thêm ${$(fvd)}. S trả cổ tức ${$(dv)}. P cho S vay ${$(ln)} lãi 5% và thu phí quản lý ${$(fee / 12)}/tháng. Thu nhập đầu tư riêng của P ${$(pinc)}. Goodwill không suy giảm.`, [
      ['What profit belongs to the non-controlling interest?', 'Lợi nhuận thuộc NCI là bao nhiêu?', R((pf - fvd) * (100 - own) / 100), [R(pf * (100 - own) / 100), R((pf - fvd) * own / 100), R((pf - dv) * (100 - own) / 100)], `(${$(pf)} − ${$(fvd)}) × ${100 - own}%.`],
      ['What total comprehensive income belongs to the non-controlling interest?', 'Tổng thu nhập toàn diện thuộc NCI là bao nhiêu?', R((pf - fvd + oci) * (100 - own) / 100), [R((pf - fvd) * (100 - own) / 100), R((pf + oci) * (100 - own) / 100), R((pf - fvd + oci) * own / 100)], `(${$(pf)} − ${$(fvd)} + ${$(oci)}) × ${100 - own}%.`],
      ['What consolidated investment income is shown?', 'Thu nhập đầu tư hợp nhất là bao nhiêu?', pinc - R(dv * own / 100) - R(ln * 0.05), [pinc, pinc - dv > 0 ? pinc - dv : pinc - R(ln * 0.05), pinc - R(dv * own / 100)], `${$(pinc)} − ${$(R(dv * own / 100))} − ${$(R(ln * 0.05))}.`],
      ['By how much are consolidated administrative expenses reduced for the management fee?', 'Chi phí quản lý hợp nhất giảm bao nhiêu do phí quản lý nội bộ?', fee, [fee / 12, R(fee * own / 100), fee / 2], `12 × ${$(fee / 12)}, removed from income and expense.`, `12 × ${$(fee / 12)}, loại khỏi cả thu nhập và chi phí.`]]];
  });

  FAM('D3', 'exit', () => {
    const own = pick([60, 75, 80]), cost = ri(30, 60) * 10 * k, na0 = R(cost * 0.85 / k) * k, nci0 = R(na0 * (100 - own) / 100 * 1.1 / k) * k, gw = cost + nci0 - na0, na1 = na0 + ri(8, 25) * 10 * k, imp = R(gw * 0.25 / k) * k, nci1 = R(nci0 + (na1 - na0 - imp) * (100 - own) / 100), cv = na1 + gw - imp - nci1, pr = Math.max(cv, cost) + ri(4, 20) * 10 * k;
    return [`P bought ${own}% of S for ${$(cost)} when S's net assets were ${$(na0)} and the non-controlling interest had a fair value of ${$(nci0)}. Goodwill has since been impaired by ${$(imp)}. P has now sold all its shares for ${$(pr)}, when S's net assets are ${$(na1)}. Ignore tax.`, `P mua ${own}% S giá ${$(cost)} khi tài sản thuần của S ${$(na0)}, giá trị hợp lý của NCI ${$(nci0)}. Goodwill đã suy giảm ${$(imp)}. Nay P bán hết cổ phần giá ${$(pr)}, tài sản thuần của S ${$(na1)}. Bỏ qua thuế.`, [
      ['How much goodwill is left at the date of sale?', 'Goodwill còn lại tại ngày bán là bao nhiêu?', gw - imp, [gw, imp, cost - na0], `${$(cost)} + ${$(nci0)} − ${$(na0)} − ${$(imp)}.`],
      ['What is the non-controlling interest at the date of sale?', 'NCI tại ngày bán là bao nhiêu?', nci1, [nci0, R(na1 * (100 - own) / 100), R(nci0 + (na1 - na0) * (100 - own) / 100)], `${$(nci0)} + ${100 - own}% × (${$(na1)} − ${$(na0)} − ${$(imp)}).`],
      ['What is the gain in P\'s own accounts?', 'Lãi trên BCTC riêng của P là bao nhiêu?', pr - cost, [pr - cv, pr - na1 > 0 ? pr - na1 : pr, pr], `${$(pr)} − ${$(cost)}.`],
      ['What is the gain in the group accounts?', 'Lãi trên BCTC hợp nhất là bao nhiêu?', pr - cv, [pr - cost, pr - cv + nci1, pr - cv + gw], `${$(pr)} − (${$(na1)} + ${$(gw - imp)} − ${$(nci1)}).`]]];
  });
  FAM('D3', 'year', () => {
    const m = pick([3, 4, 6, 8, 9]), pr = ri(50, 90) * 100 * k, sr = ri(10, 30) * 120 * k, sp = R(sr * 0.1), pp = R(pr * 0.1), g = ri(5, 20) * 10 * k, na0 = ri(40, 90) * 10 * k, dv = ri(1, 4) * 10 * k;
    return [`P owned 75% of S and sold the whole holding after ${m} months of the year. For the full year P has revenue of ${$(pr)} and profit of ${$(pp)} (before any gain on the sale); S has revenue of ${$(sr)} and profit of ${$(sp)}, earned evenly. S's net assets were ${$(na0)} at the start of the year and it paid a dividend of ${$(dv)} in the first month. P's profit does not include that dividend. The group gain on disposal is ${$(g)}. The sale is not a discontinued operation.`, `P giữ 75% S và bán hết sau ${m} tháng trong năm. Cả năm P có doanh thu ${$(pr)}, lợi nhuận ${$(pp)} (chưa gồm lãi bán); S có doanh thu ${$(sr)}, lợi nhuận ${$(sp)}, đều trong năm. Tài sản thuần của S đầu năm ${$(na0)}, tháng đầu S trả cổ tức ${$(dv)}. Lợi nhuận của P chưa gồm cổ tức này. Lãi thanh lý của tập đoàn ${$(g)}. Đây không phải hoạt động chấm dứt.`, [
      ['What is consolidated revenue?', 'Doanh thu hợp nhất là bao nhiêu?', R(pr + sr * m / 12), [pr + sr, pr, R(pr + sr * m / 12 * 0.75)], `${$(pr)} + ${$(sr)} × ${m}/12.`],
      ['What is consolidated profit for the year?', 'Lợi nhuận hợp nhất trong năm là bao nhiêu?', R(pp + sp * m / 12 + g), [R(pp + sp * m / 12), pp + sp + g, pp + g], `${$(pp)} + ${$(sp)} × ${m}/12 + ${$(g)}.`],
      ['What profit belongs to the non-controlling interest?', 'Lợi nhuận thuộc NCI là bao nhiêu?', R(sp * m / 12 * 0.25), [R(sp * 0.25), R(sp * m / 12 * 0.75), R((sp * m / 12 + g) * 0.25)], `${$(sp)} × ${m}/12 × 25%.`],
      ['What are S\'s net assets at the date of sale?', 'Tài sản thuần của S tại ngày bán là bao nhiêu?', R(na0 + sp * m / 12 - dv), [R(na0 + sp * m / 12), na0 + sp - dv, na0], `${$(na0)} + ${$(sp)} × ${m}/12 − ${$(dv)}.`]]];
  });

  FAM('D4', 'assoc', () => {
    const p = pick([25, 30, 40]), c = ri(20, 60) * 10 * k, m = pick([4, 6, 9]), pf = ri(10, 30) * 12 * k, dv = ri(1, 3) * 10 * k, im = ri(1, 4) * 2 * k, sh = R(pf * m / 12 * p / 100), y1 = c + sh - R(dv * p / 100) - im, pf2 = ri(10, 30) * 10 * k;
    return [`P, which has subsidiaries, bought ${p}% of A for ${$(c)} ${m} months before the year end and gained significant influence. A's profit for the whole year is ${$(pf)}, earned evenly. After the purchase A paid a total dividend of ${$(dv)}. The investment is impaired by ${$(im)} at the year end.`, `P (có công ty con) mua ${p}% A giá ${$(c)} ${m} tháng trước cuối năm, có ảnh hưởng đáng kể. Lợi nhuận cả năm của A ${$(pf)}, đều trong năm. Sau đó A trả tổng cổ tức ${$(dv)}. Cuối năm khoản đầu tư suy giảm ${$(im)}.`, [
      ['What is the group\'s share of A\'s profit before impairment?', 'Phần lãi của tập đoàn trong A trước suy giảm là bao nhiêu?', sh, [R(pf * p / 100), R(pf * m / 12), R((pf * m / 12 - dv) * p / 100)], `${$(pf)} × ${m}/12 × ${p}%.`],
      ['By how much does A\'s dividend reduce the investment?', 'Cổ tức của A làm khoản đầu tư giảm bao nhiêu?', R(dv * p / 100), [dv, R(dv * p / 100 * m / 12), R(dv * (100 - p) / 100)], `${$(dv)} × ${p}%.`],
      ['What is the investment in associate at the year end?', 'Khoản đầu tư vào công ty liên kết cuối năm là bao nhiêu?', y1, [y1 + im, c + sh, c + R((pf - dv) * p / 100) - im], `${$(c)} + ${$(sh)} − ${$(R(dv * p / 100))} − ${$(im)}.`],
      [`Next year A makes a profit of ${$(pf2)} and pays no dividend. What is the investment then?`, `Năm sau A lãi ${$(pf2)}, không trả cổ tức. Khi đó khoản đầu tư là bao nhiêu?`, y1 + R(pf2 * p / 100), [y1, y1 + pf2, c + R(pf2 * p / 100)], `${$(y1)} + ${$(pf2)} × ${p}%.`]]];
  });
  FAM('D4', 'sales', () => {
    const p = pick([20, 25, 40]), s = ri(6, 20) * 20 * k, mg = pick([20, 25, 30]), h = pick([25, 50]), u = R(s * mg / 100 * h / 100), pf = ri(20, 60) * 10 * k, ow = ri(2, 9) * 10 * k;
    return [`A group has a ${p}% associate that made a profit after tax of ${$(pf)}. During the year the <b>associate</b> sold goods to the parent for ${$(s)} at a margin of ${mg}%. ${h}% of them are still in the parent's inventory and the parent still owes ${$(ow)}.`, `Tập đoàn có công ty liên kết ${p}%, lợi nhuận sau thuế ${$(pf)}. Trong năm <b>công ty liên kết</b> bán hàng cho công ty mẹ ${$(s)}, biên ${mg}%. Còn ${h}% trong kho công ty mẹ và công ty mẹ còn nợ ${$(ow)}.`, [
      ['What is the total unrealised profit in the goods?', 'Tổng lãi chưa thực hiện trong số hàng là bao nhiêu?', u, [R(s * mg / 100), R(u * p / 100), R(s * mg / (100 + mg) * h / 100)], `${$(s)} × ${mg}% × ${h}%.`],
      ['How much of it does the group remove?', 'Tập đoàn loại bao nhiêu?', R(u * p / 100), [u, R(u * (100 - p) / 100), R(s * mg / 100 * p / 100)], `${$(u)} × ${p}%.`],
      ['What share of profit is shown for the associate?', 'Phần lãi từ công ty liên kết trình bày là bao nhiêu?', R(pf * p / 100 - u * p / 100), [R(pf * p / 100), R(pf * p / 100 - u), pf], `(${$(pf)} − ${$(u)}) × ${p}%.`],
      ['How much of the balance owed stays in the consolidated payables?', 'Bao nhiêu trong khoản nợ đó vẫn nằm trong phải trả hợp nhất?', ow, [R(ow * p / 100), R(ow * (100 - p) / 100), R(ow / 2)], `All ${$(ow)}: an associate is outside the group.`, `Toàn bộ ${$(ow)}: công ty liên kết ở ngoài tập đoàn.`]]];
  });

  FAM('D5', 'pnl', () => {
    const rev = ri(30, 90) * 100 * k, cos = R(rev * 0.55), dis = R(rev * 0.1), adm = R(rev * 0.12), inc = ri(1, 6) * 10 * k, int = ri(2, 9) * 10 * k, tax = R(rev * 0.04), oci = ri(3, 15) * 10 * k, dv = ri(3, 12) * 10 * k, re = ri(40, 120) * 10 * k, op = rev - cos - dis - adm, pb = op + inc, pf = pb - int - tax;
    return [`Trial balance extracts: revenue ${$(rev)}, cost of sales ${$(cos)}, distribution costs ${$(dis)}, administrative expenses ${$(adm)}, dividend income from shares ${$(inc)}, loan interest ${$(int)}, retained earnings brought forward ${$(re)} and dividends paid ${$(dv)}. The tax charge is ${$(tax)} and there is a property revaluation gain of ${$(oci)}. The company makes furniture.`, `Trích bảng cân đối thử: doanh thu ${$(rev)}, giá vốn ${$(cos)}, chi phí bán hàng ${$(dis)}, chi phí quản lý ${$(adm)}, cổ tức nhận từ cổ phiếu ${$(inc)}, lãi vay ${$(int)}, lợi nhuận giữ lại đầu kỳ ${$(re)}, cổ tức đã trả ${$(dv)}. Chi phí thuế ${$(tax)}, lãi đánh giá lại nhà ${$(oci)}. Công ty sản xuất đồ gỗ.`, [
      ['What is operating profit?', 'Lợi nhuận hoạt động là bao nhiêu?', op, [pb, rev - cos, op - int], `${$(rev)} − ${$(cos)} − ${$(dis)} − ${$(adm)}.`],
      ['What is profit before financing and income taxes?', 'Lợi nhuận trước tài chính và thuế là bao nhiêu?', pb, [op, pb - int, op - inc], `${$(op)} + ${$(inc)}.`],
      ['What is profit for the year?', 'Lợi nhuận trong năm là bao nhiêu?', pf, [pb - int, pf - dv, pf + oci], `${$(pb)} − ${$(int)} − ${$(tax)}.`],
      ['What is total comprehensive income?', 'Tổng thu nhập toàn diện là bao nhiêu?', pf + oci, [pf, pf - oci, pf + oci - dv], `${$(pf)} + ${$(oci)}.`],
      ['What are retained earnings at the end of the year?', 'Lợi nhuận giữ lại cuối năm là bao nhiêu?', re + pf - dv, [re + pf, re + pf + oci - dv, re - dv], `${$(re)} + ${$(pf)} − ${$(dv)}.`]]];
  });
  FAM('D5', 'tb', () => {
    const o = ri(10, 40) * 10 * k, pu = ri(60, 150) * 10 * k, cl = ri(10, 40) * 10 * k, dmg = ri(1, 5) * 4 * k, plant = ri(20, 60) * 20 * k, ac = R(plant * 0.4), ln = ri(20, 60) * 10 * k, half = R(ln * 0.06 / 2), sus = ri(20, 60) * 10 * k, nom = ri(4, 10) * 10 * k;
    return [`Notes to a trial balance: opening inventory ${$(o)}; purchases ${$(pu)}; closing inventory cost ${$(cl)}, including damaged goods that cost ${$(dmg)} and will sell for half of that. Plant cost ${$(plant)}, accumulated depreciation ${$(ac)}; depreciation is 20% reducing balance, charged to cost of sales. A 6% loan of ${$(ln)} was held all year, but only ${$(half)} of interest has been paid. ${$(sus)} from issuing ${f(nom)} shares of $1 each is still in a suspense account.`, `Ghi chú bảng cân đối thử: tồn đầu kỳ ${$(o)}; mua hàng ${$(pu)}; tồn cuối kỳ theo giá gốc ${$(cl)}, trong đó hàng hỏng giá gốc ${$(dmg)} chỉ bán được một nửa. Máy nguyên giá ${$(plant)}, khấu hao lũy kế ${$(ac)}; khấu hao 20% số dư giảm dần, ghi vào giá vốn. Khoản vay 6% ${$(ln)} giữ cả năm nhưng mới trả lãi ${$(half)}. ${$(sus)} thu từ phát hành ${f(nom)} cổ phiếu mệnh giá $1 còn nằm ở tài khoản treo.`, [
      ['At what amount is closing inventory shown?', 'Tồn cuối kỳ trình bày bao nhiêu?', cl - dmg / 2, [cl, cl - dmg, cl + dmg / 2], `${$(cl)} − ${$(dmg / 2)}.`],
      ['What is depreciation for the year?', 'Khấu hao trong năm là bao nhiêu?', R((plant - ac) * 0.2), [R(plant * 0.2), R(ac * 0.2), plant - ac], `(${$(plant)} − ${$(ac)}) × 20%.`],
      ['What is cost of sales?', 'Giá vốn là bao nhiêu?', R(o + pu - cl + dmg / 2 + (plant - ac) * 0.2), [o + pu - cl, R(o + pu - cl + dmg / 2), R(o + pu - cl + (plant - ac) * 0.2)], `${$(o)} + ${$(pu)} − ${$(cl - dmg / 2)} + ${$(R((plant - ac) * 0.2))}.`],
      ['What accrued interest is shown at the year end?', 'Lãi vay phải trả cuối năm là bao nhiêu?', R(ln * 0.06) - half, [R(ln * 0.06), R(half / 2), R(ln * 0.06) + half], `${$(ln)} × 6% − ${$(half)}.`],
      ['How much of the suspense account goes to share premium?', 'Bao nhiêu trong tài khoản treo chuyển vào thặng dư vốn cổ phần?', sus - nom, [sus, nom, sus + nom], `${$(sus)} − ${f(nom)} × $1.`]]];
  });

  FAM('D6', 'flows', () => {
    const op = ri(20, 80) * 10 * k, dep = ri(4, 15) * 10 * k, ls = ri(1, 5) * 4 * k, di = pick([-1, 1]) * ri(1, 6) * 5 * k, dr = pick([-1, 1]) * ri(1, 6) * 4 * k, dp = pick([-1, 1]) * ri(1, 5) * 3 * k, ca = ri(3, 9) * 10 * k, t0 = ri(3, 8) * 10 * k, tc = ri(8, 14) * 10 * k, t1 = ri(3, 8) * 10 * k, sc0 = ri(20, 50) * 10 * k, sp0 = ri(5, 15) * 10 * k, is = ri(5, 15) * 10 * k, pr = ri(2, 9) * 10 * k;
    const w = x => (x > 0 ? ['rose', 'tăng'] : ['fell', 'giảm']), a = Math.abs, cg = op + dep + ls - di - dr + dp;
    return [`Operating profit is ${$(op)} after depreciation of ${$(dep)} and a loss of ${$(ls)} on selling a van carried at ${$(ca)}. Inventory ${w(di)[0]} by ${$(a(di))}, receivables ${w(dr)[0]} by ${$(a(dr))} and payables ${w(dp)[0]} by ${$(a(dp))}. Tax payable was ${$(t0)} at the start and ${$(t1)} at the end; the tax charge was ${$(tc)}. Share capital and premium together rose from ${$(sc0 + sp0)} to ${$(sc0 + sp0 + is + pr)}. Part of the rise, ${$(pr)}, was a bonus issue made from retained earnings.`, `Lợi nhuận hoạt động ${$(op)}, sau khấu hao ${$(dep)} và lỗ ${$(ls)} khi bán xe có giá trị ghi sổ ${$(ca)}. Tồn kho ${w(di)[1]} ${$(a(di))}, phải thu ${w(dr)[1]} ${$(a(dr))}, phải trả ${w(dp)[1]} ${$(a(dp))}. Thuế phải nộp đầu năm ${$(t0)}, cuối năm ${$(t1)}; chi phí thuế ${$(tc)}. Vốn cổ phần và thặng dư tăng từ ${$(sc0 + sp0)} lên ${$(sc0 + sp0 + is + pr)}, trong đó ${$(pr)} là cổ phiếu thưởng từ lợi nhuận giữ lại.`, [
      ['What is cash generated from operations before tax?', 'Tiền tạo ra từ hoạt động kinh doanh trước thuế là bao nhiêu?', cg, [cg - 2 * ls, op + dep + ls, cg + 2 * di], `${$(op)} + ${$(dep)} + ${$(ls)} ${di > 0 ? '−' : '+'} ${$(a(di))} ${dr > 0 ? '−' : '+'} ${$(a(dr))} ${dp > 0 ? '+' : '−'} ${$(a(dp))}.`],
      ['What was received for the van?', 'Bán xe thu được bao nhiêu?', ca - ls, [ca + ls, ca, ls], `${$(ca)} − ${$(ls)}.`],
      ['How much tax was paid?', 'Đã nộp bao nhiêu thuế?', t0 + tc - t1, [tc, tc - t0 + t1 === t0 + tc - t1 ? tc + 5000 : tc - t0 + t1, t0 + tc], `${$(t0)} + ${$(tc)} − ${$(t1)}.`],
      ['How much cash came from issuing shares?', 'Thu bao nhiêu tiền từ phát hành cổ phiếu?', is, [is + pr, pr === is ? pr * 2 : pr, sc0], `${$(is + pr)} − ${$(pr)}.`]]];
  });
  FAM('D6', 'balances', () => {
    const l0 = ri(20, 60) * 10 * k, nl = ri(5, 15) * 10 * k, pay = ri(3, 9) * 10 * k, l1 = l0 + nl - pay, i0 = ri(1, 5) * k, ic = ri(10, 30) * k, i1 = ri(1, 5) * k, re0 = ri(40, 90) * 10 * k, pf = ri(15, 40) * 10 * k, dv = ri(4, 12) * 10 * k, re1 = re0 + pf - dv, p0 = ri(60, 150) * 10 * k, dep = ri(5, 15) * 10 * k, dsp = ri(2, 6) * 10 * k, rv = ri(2, 8) * 10 * k, buy = ri(15, 50) * 10 * k, p1 = p0 - dep - dsp + rv + buy;
    return [`${'Balances at the start and end of the year:'}${U.table(['', 'Start', 'End'], [['Property, plant and equipment', $(p0), $(p1)], ['Lease liabilities (current and non-current)', $(l0), $(l1)], ['Interest payable', $(i0), $(i1)], ['Retained earnings', $(re0), $(re1)]])[0]}Profit for the year was ${$(pf)}, depreciation ${$(dep)}, interest cost ${$(ic)} and the revaluation gain ${$(rv)}. Assets carried at ${$(dsp)} were sold. New leases of ${$(nl)} began, but those assets are shown in a separate line.`,
      `Số dư đầu năm và cuối năm:${U.table(['', 'Đầu năm', 'Cuối năm'], [['TSCĐ hữu hình', $(p0), $(p1)], ['Nợ thuê (ngắn và dài hạn)', $(l0), $(l1)], ['Lãi vay phải trả', $(i0), $(i1)], ['Lợi nhuận giữ lại', $(re0), $(re1)]])[0]}Lợi nhuận năm ${$(pf)}, khấu hao ${$(dep)}, chi phí lãi vay ${$(ic)}, lãi đánh giá lại ${$(rv)}. Đã bán tài sản có giá trị ghi sổ ${$(dsp)}. Hợp đồng thuê mới ${$(nl)}, nhưng tài sản đó trình bày ở dòng riêng.`, [
        ['What was paid for property, plant and equipment?', 'Đã trả bao nhiêu tiền mua TSCĐ?', buy, [buy + rv, buy + nl, a_(p1 - p0) || buy * 2], `${$(p1)} − (${$(p0)} − ${$(dep)} − ${$(dsp)} + ${$(rv)}).`],
        ['How much of the lease liabilities was repaid?', 'Đã trả bao nhiêu nợ gốc thuê?', pay, [a_(l1 - l0) || pay * 2, nl === pay ? nl * 2 : nl, pay + ic], `${$(l0)} + ${$(nl)} − ${$(l1)}.`],
        ['How much interest was paid?', 'Đã trả bao nhiêu lãi vay?', i0 + ic - i1, [ic === i0 + ic - i1 ? ic + 2000 : ic, i0 + ic, ic + i0 + i1], `${$(i0)} + ${$(ic)} − ${$(i1)}.`],
        ['What dividend was paid?', 'Đã trả bao nhiêu cổ tức?', dv, [pf - dv === dv ? dv * 2 : pf - dv, pf, dv + rv], `${$(re0)} + ${$(pf)} − ${$(re1)}.`]]];
    function a_(x) { return Math.abs(x); }
  });
})();
