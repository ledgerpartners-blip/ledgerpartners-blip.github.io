/* Section C: long 20-mark questions. Original scenarios; figures are generated each time.
   A question is plain data (so a half-finished answer can be saved):
   { docs: [text | table], parts: [sheet | choice | write] }, marks add up to 20. */
(function () {
  const FR = window.FR, U = FR.U;
  const T = (en, vi) => ({ en, vi });
  const f = n => U.fmt(n);
  const ri = U.ri, R = Math.round;

  /* ---------- builders ---------- */
  const text = (en, vi) => ({ k: 'text', x: T(en, vi) });
  const list = items => ({ k: 'list', items: items.map(i => T(i[0], i[1])) });
  const table = (head, rows, title) => ({ k: 'table', title, head, rows });
  const H = (en, vi) => ({ h: T(en, vi) });
  /* input row */
  const I = (id, en, vi, ans, marks, work, extra) => ({ id, label: T(en, vi), c: [Object.assign({ id, ans, marks, work: work && T(work[0], work[1]) }, extra)] });
  /* given figure, already filled in */
  const G = (id, en, vi, val) => ({ id, label: T(en, vi), c: [{ id, given: val }] });
  /* total row, calculated like a spreadsheet formula */
  const S = (id, en, vi, add, sub = []) => ({ id, label: T(en, vi), bold: true, c: [{ id, add, sub }] });
  const sheet = (title, rows, cols) => ({ k: 'sheet', title, cols: cols || ['$'], rows });
  const C = (id, q, right, wrong, marks, why) => {
    const order = U.shuffle([0, 1, 2, 3]), all = [right].concat(wrong);
    return { k: 'choice', id, q: T(q[0], q[1]), opts: order.map(i => T(all[i][0], all[i][1])), ans: order.indexOf(0), marks, why: why && T(why[0], why[1]) };
  };

  /* ---------- 1. Single entity: revaluation, loan notes, tax ---------- */
  function single1() {
    const t = 20, n = ri(20, 25, 5);
    const rev = ri(2400, 3200, 40) * 1000, adv = ri(30, 60, 5) * 1000;
    const oi = ri(120, 180, 5) * 1000, pur = ri(1200, 1500, 20) * 1000, ci = ri(160, 220, 5) * 1000;
    const nc = ri(20, 30, 2) * 1000, nrv = nc - ri(5, 9) * 1000, inv = ci - (nc - nrv);
    const dist = ri(140, 200, 5) * 1000, admin = ri(180, 260, 5) * 1000, div = ri(40, 80, 10) * 1000;
    const land = ri(300, 400, 50) * 1000, landFV = land + ri(50, 100, 10) * 1000;
    const bc = ri(800, 1000, 50) * 1000, bad = bc * 0.2, bfv = (Math.ceil(bc * 0.8 / 1000 / n) + ri(1, 6)) * n * 1000, bdep = bfv / n;
    const pc = ri(500, 700, 20) * 1000, pad = pc * 0.3, pdep = R((pc - pad) * 0.2);
    const nom = ri(400, 800, 100) * 1000, net = nom * 0.95, coupon = nom * 0.08, fc = R(net * 0.095);
    const est = ri(120, 180, 5) * 1000, under = ri(4, 12) * 1000;
    const surplus = landFV + bfv - (land + bc - bad), oci = surplus * (1 - t / 100), dtRev = surplus * t / 100;
    const dtOpen = ri(30, 50, 5) * 1000, dtPL = ri(6, 20, 2) * 1000, dtClose = dtOpen + dtRev + dtPL, td = dtClose * 100 / t;
    const sc = ri(8, 10) * 100000, rec = ri(200, 280, 5) * 1000, pay = ri(150, 220, 5) * 1000, cash = ri(150, 260, 5) * 1000;

    const dr = [['Purchases', 'Mua hàng', pur], ['Inventory at 1 January 20X5', 'Tồn kho 1/1/20X5', oi], ['Distribution costs', 'Chi phí bán hàng', dist], ['Administrative expenses', 'Chi phí quản lý', admin], ['Loan interest paid', 'Lãi vay đã trả', coupon], ['Dividends paid', 'Cổ tức đã trả', div], ['Land at cost', 'Đất (giá gốc)', land], ['Buildings at cost', 'Nhà xưởng (giá gốc)', bc], ['Plant at cost', 'Máy móc (giá gốc)', pc], ['Current tax (balance from prior year)', 'Thuế hiện hành (số dư năm trước)', under], ['Trade receivables', 'Phải thu khách hàng', rec], ['Cash', 'Tiền', cash]];
    const cr = [['Revenue', 'Doanh thu', rev], ['Ordinary share capital', 'Vốn cổ phần thường', sc], ['8% loan notes (net proceeds)', 'Trái phiếu 8% (số thu ròng)', net], ['Accumulated depreciation: buildings', 'Khấu hao lũy kế: nhà xưởng', bad], ['Accumulated depreciation: plant', 'Khấu hao lũy kế: máy móc', pad], ['Deferred tax at 1 January 20X5', 'Thuế hoãn lại 1/1/20X5', dtOpen], ['Trade payables', 'Phải trả người bán', pay]];
    const sum = a => a.reduce((x, r) => x + r[2], 0);
    const re0 = sum(dr) - sum(cr);
    if (re0 < 20000) return single1();
    cr.push(['Retained earnings at 1 January 20X5', 'Lợi nhuận giữ lại 1/1/20X5', re0]);

    const revenue = rev - adv, cos = oi + pur - inv + bdep + pdep, pbt = revenue - cos - dist - admin - fc;
    const tax = est + under + dtPL, profit = pbt - tax;
    const ppe = landFV + bfv - bdep + pc - pad - pdep, loan = net + fc - coupon, re1 = re0 + profit - div;
    if (profit < 50000 || re1 < 20000) return single1();

    return {
      title: T('Lotus Homeware Co: financial statements', 'Lotus Homeware: lập báo cáo tài chính'),
      docs: [
        text('Prepare the statement of profit or loss and other comprehensive income for the year ended 31 December 20X5 and the statement of financial position at that date.', 'Lập báo cáo lãi lỗ và thu nhập toàn diện khác cho năm kết thúc 31/12/20X5 và báo cáo tình hình tài chính tại ngày đó.'),
        table([T('Trial balance at 31 December 20X5', 'Bảng cân đối thử 31/12/20X5'), 'Dr $', 'Cr $'], dr.map(r => [T(r[0], r[1]), r[2], '']).concat(cr.map(r => [T(r[0], r[1]), '', r[2]]))),
        list([
          [`Inventory at 31 December 20X5 cost $${f(ci)}. It includes goods costing $${f(nc)} that can only be sold for $${f(nrv)} after selling costs.`, `Tồn kho 31/12/20X5 theo giá gốc $${f(ci)}, trong đó có lô hàng giá gốc $${f(nc)} chỉ bán được $${f(nrv)} sau chi phí bán.`],
          [`Revenue includes $${f(adv)} received for goods that will be delivered in February 20X6.`, `Doanh thu có $${f(adv)} thu trước cho hàng sẽ giao vào tháng 2/20X6.`],
          [`On 1 January 20X5 the property was revalued for the first time: land $${f(landFV)}, buildings $${f(bfv)}. The buildings then had ${n} years of useful life left. No transfer is made from the revaluation surplus to retained earnings.`, `Ngày 1/1/20X5 bất động sản được đánh giá lại lần đầu: đất $${f(landFV)}, nhà xưởng $${f(bfv)}. Nhà xưởng còn dùng được ${n} năm. Công ty không chuyển thặng dư sang lợi nhuận giữ lại hằng năm.`],
          ['Plant is depreciated at 20% a year, reducing balance. All depreciation is charged to cost of sales.', 'Máy móc khấu hao 20%/năm theo số dư giảm dần. Toàn bộ khấu hao tính vào giá vốn.'],
          [`The loan notes (nominal $${f(nom)}) were issued on 1 January 20X5. Their effective interest rate is 9.5%.`, `Trái phiếu (mệnh giá $${f(nom)}) phát hành ngày 1/1/20X5, lãi suất thực tế 9.5%.`],
          [`Current tax for 20X5 is estimated at $${f(est)}. At 31 December 20X5 taxable temporary differences, including those from the revaluation, are $${f(td)}. The tax rate is ${t}%.`, `Thuế hiện hành ước tính cho 20X5 là $${f(est)}. Tại 31/12/20X5 chênh lệch tạm thời chịu thuế (gồm cả phần từ đánh giá lại) là $${f(td)}. Thuế suất ${t}%.`]
        ])
      ],
      parts: [
        sheet(T('Statement of profit or loss and other comprehensive income (enter expenses as positive figures)', 'Báo cáo lãi lỗ và thu nhập toàn diện (chi phí nhập số dương)'), [
          I('rev', 'Revenue', 'Doanh thu', revenue, 1, [`${f(rev)} − ${f(adv)} received in advance`, `${f(rev)} − ${f(adv)} thu trước`]),
          I('cos', 'Cost of sales', 'Giá vốn hàng bán', cos, 4, [`${f(oi)} opening + ${f(pur)} purchases − ${f(inv)} closing (cost ${f(ci)} less write-down ${f(nc - nrv)}) + ${f(bdep)} buildings + ${f(pdep)} plant depreciation`, `${f(oi)} tồn đầu + ${f(pur)} mua − ${f(inv)} tồn cuối (giá gốc ${f(ci)} trừ giảm giá ${f(nc - nrv)}) + khấu hao nhà ${f(bdep)} + máy ${f(pdep)}`], { abs: true }),
          S('gp', 'Gross profit', 'Lợi nhuận gộp', ['rev'], ['cos']),
          I('dist', 'Distribution costs', 'Chi phí bán hàng', dist, 0.5, ['From the trial balance', 'Lấy từ bảng cân đối thử'], { abs: true }),
          I('adm', 'Administrative expenses', 'Chi phí quản lý', admin, 0.5, ['From the trial balance', 'Lấy từ bảng cân đối thử'], { abs: true }),
          S('op', 'Operating profit', 'Lợi nhuận hoạt động', ['gp'], ['dist', 'adm']),
          S('pbf', 'Profit before financing and income taxes', 'Lợi nhuận trước tài chính và thuế', ['op']),
          I('fc', 'Finance costs', 'Chi phí tài chính', fc, 2, [`${f(net)} × 9.5% effective rate, not the ${f(coupon)} coupon paid`, `${f(net)} × lãi thực tế 9.5%, không phải lãi coupon ${f(coupon)}`], { abs: true }),
          S('pbt', 'Profit before tax', 'Lợi nhuận trước thuế', ['pbf'], ['fc']),
          I('tax', 'Income tax expense', 'Chi phí thuế thu nhập', tax, 3, [`Current ${f(est)} + under-provision ${f(under)} + deferred ${f(dtPL)} (closing ${f(dtClose)} − opening ${f(dtOpen)} − ${f(dtRev)} on revaluation, which goes to OCI)`, `Thuế hiện hành ${f(est)} + thiếu năm trước ${f(under)} + hoãn lại ${f(dtPL)} (cuối kỳ ${f(dtClose)} − đầu kỳ ${f(dtOpen)} − ${f(dtRev)} của đánh giá lại, ghi vào OCI)`], { abs: true }),
          S('pfy', 'Profit for the year', 'Lợi nhuận trong năm', ['pbt'], ['tax']),
          I('oci', 'Other comprehensive income: revaluation gain (net of tax)', 'Thu nhập toàn diện khác: lãi đánh giá lại (sau thuế)', oci, 1.5, [`Gain ${f(surplus)} (new ${f(landFV + bfv)} − carrying ${f(land + bc - bad)}) less ${t}% tax`, `Lãi ${f(surplus)} (giá mới ${f(landFV + bfv)} − giá trị còn lại ${f(land + bc - bad)}) trừ thuế ${t}%`]),
          S('tci', 'Total comprehensive income', 'Tổng thu nhập toàn diện', ['pfy', 'oci'])
        ]),
        sheet(T('Statement of financial position at 31 December 20X5', 'Báo cáo tình hình tài chính 31/12/20X5'), [
          H('Assets', 'Tài sản'),
          I('ppe', 'Property, plant and equipment', 'TSCĐ hữu hình', ppe, 2, [`Property ${f(landFV + bfv)} − ${f(bdep)} + plant ${f(pc)} − ${f(pad)} − ${f(pdep)}`, `Bất động sản ${f(landFV + bfv)} − ${f(bdep)} + máy ${f(pc)} − ${f(pad)} − ${f(pdep)}`]),
          I('inv', 'Inventory', 'Hàng tồn kho', inv, 0.5, ['Lower of cost and net realisable value', 'Thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện']),
          I('rec', 'Trade receivables', 'Phải thu khách hàng', rec, 0.5, ['No adjustment', 'Không điều chỉnh']),
          G('cash', 'Cash', 'Tiền', cash),
          S('ta', 'Total assets', 'Tổng tài sản', ['ppe', 'inv', 'rec', 'cash']),
          H('Equity and liabilities', 'Vốn chủ sở hữu và nợ phải trả'),
          G('sc', 'Share capital', 'Vốn cổ phần', sc),
          I('rs', 'Revaluation surplus', 'Thặng dư đánh giá lại', oci, 0.5, ['The net gain reported in OCI', 'Khoản lãi sau thuế ghi ở OCI']),
          I('re', 'Retained earnings', 'Lợi nhuận giữ lại', re1, 1.5, [`${f(re0)} + profit ${f(profit)} − dividends ${f(div)}`, `${f(re0)} + lãi ${f(profit)} − cổ tức ${f(div)}`], { own: { k: re0 - div, add: ['pfy'] } }),
          I('loan', '8% loan notes', 'Trái phiếu 8%', loan, 1, [`${f(net)} + ${f(fc)} finance cost − ${f(coupon)} paid`, `${f(net)} + chi phí lãi ${f(fc)} − đã trả ${f(coupon)}`]),
          I('dtl', 'Deferred tax', 'Thuế hoãn lại phải trả', dtClose, 0.5, [`${f(td)} × ${t}%`, `${f(td)} × ${t}%`]),
          G('pay', 'Trade payables', 'Phải trả người bán', pay),
          I('cl', 'Contract liability', 'Nợ phải trả theo hợp đồng', adv, 0.5, ['Cash received before the goods are delivered', 'Tiền thu trước khi giao hàng']),
          I('ct', 'Current tax payable', 'Thuế thu nhập phải nộp', est, 0.5, ['This year\'s estimate only', 'Chỉ số ước tính năm nay']),
          S('tel', 'Total equity and liabilities', 'Tổng vốn chủ và nợ phải trả', ['sc', 'rs', 're', 'loan', 'dtl', 'pay', 'cl', 'ct'])
        ])
      ],
      balance: ['ta', 'tel']
    };
  }

  /* ---------- 2. Single entity: financing component, lease, grant, bonus issue ---------- */
  function single2() {
    const rev = ri(1800, 2600, 40) * 1000, S0 = 121 * ri(8, 14) * 100, pv = S0 / 1.21, fi = pv * 0.1;
    const oi = ri(90, 140, 5) * 1000, pur = ri(800, 1100, 20) * 1000, ci = ri(110, 170, 5) * 1000, admin = ri(150, 220, 5) * 1000;
    const L = ri(60, 90, 5) * 1000, lpv = L * 3.993, lfc = R(lpv * 0.08), ldep = R(lpv / 5), lcl = lpv + lfc - L, lnc = R(lcl * 1.08 - L), lcur = lcl - lnc;
    const grant = ri(10, 20) * 5000, gi = grant / 5;
    const pc = ri(600, 900, 25) * 1000, pad = pc * 0.4, pdep = pc / 5;
    const sc = ri(5, 8) * 100000, sp = sc * 0.3, bonus = sc / 5;
    const est = ri(60, 110, 5) * 1000, over = ri(3, 9) * 1000;
    const rec = ri(260, 360, 10) * 1000, pay = ri(120, 180, 5) * 1000, cash = ri(80, 160, 5) * 1000, land = ri(1300, 1700, 50) * 1000;
    const dr = [['Purchases', 'Mua hàng', pur], ['Inventory at 1 January 20X5', 'Tồn kho 1/1/20X5', oi], ['Administrative expenses', 'Chi phí quản lý', admin], ['Lease payment made 31 December 20X5 (suspense account)', 'Tiền thuê trả ngày 31/12/20X5 (tài khoản tạm)', L], ['Plant at cost', 'Máy móc (giá gốc)', pc], ['Land at cost', 'Đất (giá gốc)', land], ['Trade receivables', 'Phải thu khách hàng', rec], ['Cash', 'Tiền', cash]];
    const cr = [['Revenue', 'Doanh thu', rev], ['Ordinary share capital ($1 shares)', 'Vốn cổ phần thường (mệnh giá $1)', sc], ['Share premium', 'Thặng dư vốn cổ phần', sp], ['Accumulated depreciation: plant at 1 January', 'Khấu hao lũy kế máy móc đầu năm', pad], ['Government grant received', 'Trợ cấp chính phủ đã nhận', grant], ['Current tax (balance from prior year)', 'Thuế hiện hành (số dư năm trước)', over], ['Trade payables', 'Phải trả người bán', pay]];
    const sum = a => a.reduce((x, r) => x + r[2], 0);
    const re0 = sum(dr) - sum(cr);
    if (re0 < 20000) return single2();
    cr.push(['Retained earnings at 1 January 20X5', 'Lợi nhuận giữ lại 1/1/20X5', re0]);
    const revenue = rev - S0 + pv, cos = oi + pur - ci + pdep + ldep, tax = est - over;
    const profit = revenue - cos - admin + gi + fi - lfc - tax, rou = lpv - ldep, recv = rec - S0 + pv + fi;
    return {
      title: T('Harbour Tech Co: financial statements', 'Harbour Tech: lập báo cáo tài chính'),
      docs: [
        text('Prepare the statement of profit or loss for the year ended 31 December 20X5 and the statement of financial position at that date.', 'Lập báo cáo lãi lỗ cho năm kết thúc 31/12/20X5 và báo cáo tình hình tài chính tại ngày đó.'),
        table([T('Trial balance at 31 December 20X5', 'Bảng cân đối thử 31/12/20X5'), 'Dr $', 'Cr $'], dr.map(r => [T(r[0], r[1]), r[2], '']).concat(cr.map(r => [T(r[0], r[1]), '', r[2]]))),
        list([
          [`Closing inventory is $${f(ci)}.`, `Tồn kho cuối kỳ $${f(ci)}.`],
          [`Revenue and receivables include $${f(S0)} for goods delivered on 1 January 20X5, payable in full on 31 December 20X6. The customer's borrowing rate is 10%.`, `Doanh thu và phải thu có $${f(S0)} cho hàng giao ngày 1/1/20X5, khách trả toàn bộ vào 31/12/20X6. Lãi suất đi vay của khách là 10%.`],
          [`On 1 January 20X5 the company leased equipment for 5 years, paying $${f(L)} at the end of each year. The interest rate is 8% and the 5-year annuity factor is 3.993. The equipment has no value to the company after the lease.`, `Ngày 1/1/20X5 công ty thuê thiết bị 5 năm, trả $${f(L)} vào cuối mỗi năm. Lãi suất 8%, hệ số niên kim 5 năm là 3.993. Hết hạn thuê công ty không còn dùng thiết bị.`],
          [`Plant is depreciated at 20% a year on cost. The grant relates to plant bought on 1 January 20X5 with a 5-year life; the company uses the deferred income method. All depreciation is charged to cost of sales.`, `Máy móc khấu hao 20% giá gốc mỗi năm. Trợ cấp dành cho máy mua ngày 1/1/20X5 dùng 5 năm; công ty ghi theo phương pháp thu nhập chưa thực hiện. Khấu hao tính vào giá vốn.`],
          [`On 31 December 20X5 a bonus issue of 1 share for every 5 held was made from share premium. It has not been recorded.`, `Ngày 31/12/20X5 phát hành cổ phiếu thưởng 1:5 từ thặng dư vốn, chưa ghi sổ.`],
          [`Current tax for 20X5 is estimated at $${f(est)}. There is no deferred tax.`, `Thuế hiện hành ước tính cho 20X5 là $${f(est)}. Không có thuế hoãn lại.`]
        ])
      ],
      parts: [
        sheet(T('Statement of profit or loss (enter expenses as positive figures)', 'Báo cáo lãi lỗ (chi phí nhập số dương)'), [
          I('rev', 'Revenue', 'Doanh thu', revenue, 2, [`${f(rev)} − ${f(S0)} + present value ${f(pv)} (${f(S0)} ÷ 1.1²)`, `${f(rev)} − ${f(S0)} + giá trị hiện tại ${f(pv)} (${f(S0)} ÷ 1.1²)`]),
          I('cos', 'Cost of sales', 'Giá vốn hàng bán', cos, 3, [`${f(oi)} + ${f(pur)} − ${f(ci)} + plant ${f(pdep)} + right-of-use depreciation ${f(ldep)}`, `${f(oi)} + ${f(pur)} − ${f(ci)} + khấu hao máy ${f(pdep)} + tài sản thuê ${f(ldep)}`], { abs: true }),
          S('gp', 'Gross profit', 'Lợi nhuận gộp', ['rev'], ['cos']),
          G('adm', 'Administrative expenses', 'Chi phí quản lý', admin),
          I('oth', 'Other operating income (grant released)', 'Thu nhập hoạt động khác (phân bổ trợ cấp)', gi, 1.5, [`${f(grant)} ÷ 5 years`, `${f(grant)} ÷ 5 năm`]),
          I('fi', 'Interest income on the customer receivable', 'Thu nhập lãi từ khoản phải thu khách hàng', fi, 1.5, [`${f(pv)} × 10%. It comes from selling goods, so it stays in operating profit.`, `${f(pv)} × 10%. Khoản này đến từ việc bán hàng nên nằm trong lợi nhuận hoạt động.`]),
          S('op', 'Operating profit', 'Lợi nhuận hoạt động', ['gp', 'oth', 'fi'], ['adm']),
          S('pbf', 'Profit before financing and income taxes', 'Lợi nhuận trước tài chính và thuế', ['op']),
          I('fc', 'Finance costs', 'Chi phí tài chính', lfc, 1.5, [`Lease: ${f(lpv)} × 8%`, `Thuê tài sản: ${f(lpv)} × 8%`], { abs: true }),
          S('pbt', 'Profit before tax', 'Lợi nhuận trước thuế', ['pbf'], ['fc']),
          I('tax', 'Income tax expense', 'Chi phí thuế thu nhập', tax, 1.5, [`${f(est)} − over-provision ${f(over)}`, `${f(est)} − thừa năm trước ${f(over)}`], { abs: true }),
          S('pfy', 'Profit for the year', 'Lợi nhuận trong năm', ['pbt'], ['tax'])
        ]),
        sheet(T('Statement of financial position at 31 December 20X5', 'Báo cáo tình hình tài chính 31/12/20X5'), [
          H('Assets', 'Tài sản'),
          I('ppe', 'Plant', 'Máy móc', pc - pad - pdep, 1, [`${f(pc)} − ${f(pad)} − ${f(pdep)}`, `${f(pc)} − ${f(pad)} − ${f(pdep)}`]),
          G('land', 'Land (not depreciated)', 'Đất (không khấu hao)', land),
          I('rou', 'Right-of-use asset', 'Tài sản quyền sử dụng', rou, 1, [`${f(lpv)} (${f(L)} × 3.993) − ${f(ldep)}`, `${f(lpv)} (${f(L)} × 3.993) − ${f(ldep)}`]),
          G('inv', 'Inventory', 'Hàng tồn kho', ci),
          I('rec', 'Trade receivables', 'Phải thu khách hàng', recv, 1.5, [`${f(rec)} − ${f(S0)} + ${f(pv)} + interest ${f(fi)}`, `${f(rec)} − ${f(S0)} + ${f(pv)} + lãi ${f(fi)}`]),
          G('cash', 'Cash', 'Tiền', cash),
          S('ta', 'Total assets', 'Tổng tài sản', ['ppe', 'land', 'rou', 'inv', 'rec', 'cash']),
          H('Equity and liabilities', 'Vốn chủ sở hữu và nợ phải trả'),
          I('sc', 'Share capital', 'Vốn cổ phần', sc + bonus, 1, [`${f(sc)} + bonus ${f(bonus)}`, `${f(sc)} + cổ phiếu thưởng ${f(bonus)}`]),
          I('sp', 'Share premium', 'Thặng dư vốn cổ phần', sp - bonus, 1, [`${f(sp)} − ${f(bonus)} used for the bonus issue`, `${f(sp)} − ${f(bonus)} dùng cho cổ phiếu thưởng`]),
          I('re', 'Retained earnings', 'Lợi nhuận giữ lại', re0 + profit, 1.5, [`${f(re0)} + profit ${f(profit)}`, `${f(re0)} + lãi ${f(profit)}`], { own: { k: re0, add: ['pfy'] } }),
          I('lnc', 'Lease liability (non-current)', 'Nợ thuê dài hạn', lnc, 1, [`Year-end ${f(lcl)} × 1.08 − ${f(L)}: what will still be owed after next year's payment`, `Số dư cuối năm ${f(lcl)} × 1.08 − ${f(L)}: phần còn nợ sau lần trả năm sau`]),
          I('lcu', 'Lease liability (current)', 'Nợ thuê ngắn hạn', lcur, 0.5, [`${f(lcl)} − ${f(lnc)}`, `${f(lcl)} − ${f(lnc)}`]),
          I('di', 'Deferred income (grant)', 'Thu nhập chưa thực hiện (trợ cấp)', grant - gi, 0.5, [`${f(grant)} − ${f(gi)}`, `${f(grant)} − ${f(gi)}`]),
          G('pay', 'Trade payables', 'Phải trả người bán', pay),
          G('ct', 'Current tax payable', 'Thuế thu nhập phải nộp', est),
          S('tel', 'Total equity and liabilities', 'Tổng vốn chủ và nợ phải trả', ['sc', 'sp', 're', 'lnc', 'lcu', 'di', 'pay', 'ct'])
        ])
      ],
      balance: ['ta', 'tel']
    };
  }

  /* ---------- 3. Consolidated statement of financial position ---------- */
  function groupSFP() {
    const scP = ri(8, 12) * 100000, spP = ri(2, 4) * 100000, scS = ri(2, 4) * 100000;
    const qty = scS * 0.8, price = ri(22, 34) / 10, issued = qty / 4, cashPaid = ri(300, 450, 10) * 1000;
    const D = 1331 * ri(8, 16) * 10, pvD = D / 1.331, unwind = D - pvD;
    const reAcq = ri(120, 220, 10) * 1000, reNow = reAcq + ri(150, 260, 10) * 1000, F = ri(8, 20) * 5000, fvDep = F * 3 / 5;
    const nciFV = ri(20, 26) * scS / 100, Gi = ri(2, 6) * 5000, held = ri(20, 40, 5) * 1000, urp = held / 5, ic = ri(15, 40, 5) * 1000;
    const costA = ri(120, 200, 10) * 1000, profA = ri(60, 140, 10) * 1000;
    const p = { inv: ri(180, 260, 5) * 1000, rec: ri(160, 240, 5) * 1000, cash: ri(60, 120, 5) * 1000, loan: ri(200, 400, 50) * 1000, pay: ri(150, 230, 5) * 1000 };
    const s = { inv: ri(90, 140, 5) * 1000, rec: ri(80, 130, 5) * 1000, cash: ri(20, 60, 5) * 1000, loan: ri(50, 150, 25) * 1000, pay: ri(70, 120, 5) * 1000 };
    s.ppe = scS + reNow + s.loan + s.pay - s.inv - s.rec - s.cash;
    p.ppe = ri(1200, 1700, 20) * 1000;
    const reP = p.ppe + cashPaid + costA + p.inv + p.rec + p.cash - scP - spP - p.loan - p.pay;
    if (s.ppe < 100000 || reP < 100000) return groupSFP();
    const NA = scS + reAcq + F, cons = cashPaid + issued * price + pvD, gw = cons + nciFV - NA - Gi;
    if (gw < 30000) return groupSFP();
    const post = reNow - reAcq - fvDep - urp, nci = nciFV + 0.2 * post - 0.2 * Gi;
    const gre = reP - unwind + 0.8 * post - 0.8 * Gi + 0.3 * profA;
    const row = (en, vi, a, b) => [T(en, vi), a, b];
    return {
      title: T('Mekong Group: consolidated statement of financial position', 'Tập đoàn Mekong: BCTHTC hợp nhất'),
      docs: [
        text('Prepare the consolidated statement of financial position of Mekong Co (P) at 31 December 20X5.', 'Lập báo cáo tình hình tài chính hợp nhất của Mekong (P) tại 31/12/20X5.'),
        table([T('Statements at 31 December 20X5', 'Số liệu riêng 31/12/20X5'), 'Mekong (P) $', 'Sen (S) $'], [
          row('Property, plant and equipment', 'TSCĐ hữu hình', p.ppe, s.ppe), row('Investment in Sen (cash paid)', 'Đầu tư vào Sen (tiền đã trả)', cashPaid, ''), row('Investment in Truc (associate), at cost', 'Đầu tư vào Trúc (liên kết), giá gốc', costA, ''),
          row('Inventory', 'Hàng tồn kho', p.inv, s.inv), row('Trade receivables', 'Phải thu khách hàng', p.rec, s.rec), row('Cash', 'Tiền', p.cash, s.cash),
          row('Share capital ($1 shares)', 'Vốn cổ phần (mệnh giá $1)', scP, scS), row('Share premium', 'Thặng dư vốn cổ phần', spP, ''), row('Retained earnings', 'Lợi nhuận giữ lại', reP, reNow),
          row('Loans', 'Nợ vay', p.loan, s.loan), row('Trade payables', 'Phải trả người bán', p.pay, s.pay)
        ]),
        list([
          [`On 1 January 20X3 P bought 80% of S, when S's retained earnings were $${f(reAcq)}. P paid the cash shown, and also agreed (i) to issue 1 share for every 4 S shares acquired, P's share price then being $${price.toFixed(2)}, and (ii) to pay a further $${f(D)} on 1 January 20X6. P's cost of capital is 10%. Neither (i) nor (ii) has been recorded.`, `Ngày 1/1/20X3 P mua 80% của S, lúc đó lợi nhuận giữ lại của S là $${f(reAcq)}. P đã trả phần tiền ghi ở trên, đồng thời cam kết (i) phát hành 1 cổ phiếu cho mỗi 4 cổ phiếu S mua được, giá cổ phiếu P khi đó $${price.toFixed(2)}, và (ii) trả thêm $${f(D)} vào ngày 1/1/20X6. Chi phí vốn của P là 10%. Cả (i) và (ii) chưa được ghi sổ.`],
          [`At acquisition the fair value of S's plant exceeded its carrying amount by $${f(F)}; its remaining life was 5 years.`, `Tại ngày mua, giá trị hợp lý máy móc của S cao hơn giá trị ghi sổ $${f(F)}; còn dùng được 5 năm.`],
          [`NCI is measured at fair value, $${f(nciFV)} at acquisition. Goodwill has been impaired by $${f(Gi)}.`, `NCI đo theo giá trị hợp lý, $${f(nciFV)} tại ngày mua. Goodwill đã suy giảm $${f(Gi)}.`],
          [`P holds goods bought from S for $${f(held)}. S adds a mark-up of 25% on cost.`, `P còn tồn lô hàng mua của S giá $${f(held)}. S cộng lãi 25% trên giá vốn.`],
          [`P's receivables include $${f(ic)} owed by S, which agrees with S's payables.`, `Phải thu của P có $${f(ic)} S đang nợ, khớp với phải trả của S.`],
          [`On 1 January 20X5 P bought 30% of Truc Co, which earned a profit of $${f(profA)} in 20X5 and paid no dividend.`, `Ngày 1/1/20X5 P mua 30% công ty Trúc; năm 20X5 Trúc lãi $${f(profA)} và không chia cổ tức.`]
        ])
      ],
      parts: [sheet(T('Consolidated statement of financial position at 31 December 20X5', 'BCTHTC hợp nhất 31/12/20X5'), [
        H('Assets', 'Tài sản'),
        I('gw', 'Goodwill', 'Lợi thế thương mại', gw, 4, [`Consideration ${f(cons)} (cash ${f(cashPaid)} + shares ${f(issued)} × ${price.toFixed(2)} + deferred ${f(D)} ÷ 1.1³) + NCI ${f(nciFV)} − net assets ${f(NA)} (${f(scS)} + ${f(reAcq)} + ${f(F)}) − impairment ${f(Gi)}`, `Giá phí ${f(cons)} (tiền ${f(cashPaid)} + cổ phiếu ${f(issued)} × ${price.toFixed(2)} + trả chậm ${f(D)} ÷ 1.1³) + NCI ${f(nciFV)} − tài sản thuần ${f(NA)} (${f(scS)} + ${f(reAcq)} + ${f(F)}) − suy giảm ${f(Gi)}`]),
        I('ppe', 'Property, plant and equipment', 'TSCĐ hữu hình', p.ppe + s.ppe + F - fvDep, 2, [`${f(p.ppe)} + ${f(s.ppe)} + ${f(F)} − 3 years' depreciation ${f(fvDep)}`, `${f(p.ppe)} + ${f(s.ppe)} + ${f(F)} − khấu hao 3 năm ${f(fvDep)}`]),
        I('ia', 'Investment in associate', 'Đầu tư vào công ty liên kết', costA + 0.3 * profA, 1.5, [`${f(costA)} + 30% × ${f(profA)}`, `${f(costA)} + 30% × ${f(profA)}`]),
        I('inv', 'Inventory', 'Hàng tồn kho', p.inv + s.inv - urp, 1, [`${f(p.inv)} + ${f(s.inv)} − unrealised profit ${f(urp)} (${f(held)} × 25/125)`, `${f(p.inv)} + ${f(s.inv)} − lãi chưa thực hiện ${f(urp)} (${f(held)} × 25/125)`]),
        I('rec', 'Trade receivables', 'Phải thu khách hàng', p.rec + s.rec - ic, 0.5, [`${f(p.rec)} + ${f(s.rec)} − ${f(ic)} intragroup`, `${f(p.rec)} + ${f(s.rec)} − ${f(ic)} nội bộ`]),
        I('cash', 'Cash', 'Tiền', p.cash + s.cash, 0.5, [`${f(p.cash)} + ${f(s.cash)}`, `${f(p.cash)} + ${f(s.cash)}`]),
        S('ta', 'Total assets', 'Tổng tài sản', ['gw', 'ppe', 'ia', 'inv', 'rec', 'cash']),
        H('Equity and liabilities', 'Vốn chủ sở hữu và nợ phải trả'),
        I('sc', 'Share capital', 'Vốn cổ phần', scP + issued, 1, [`${f(scP)} + ${f(issued)} new shares. Only the parent's capital appears.`, `${f(scP)} + ${f(issued)} cổ phiếu mới. Chỉ tính vốn của công ty mẹ.`]),
        I('sp', 'Share premium', 'Thặng dư vốn cổ phần', spP + issued * (price - 1), 1, [`${f(spP)} + ${f(issued)} × ${(price - 1).toFixed(2)}`, `${f(spP)} + ${f(issued)} × ${(price - 1).toFixed(2)}`]),
        I('re', 'Retained earnings', 'Lợi nhuận giữ lại', gre, 4, [`P ${f(reP)} − unwinding ${f(unwind)} + 80% × S post-acquisition ${f(post)} (${f(reNow - reAcq)} − ${f(fvDep)} − ${f(urp)}) − 80% × ${f(Gi)} + 30% × ${f(profA)}`, `P ${f(reP)} − lãi chiết khấu ${f(unwind)} + 80% × lãi sau mua của S ${f(post)} (${f(reNow - reAcq)} − ${f(fvDep)} − ${f(urp)}) − 80% × ${f(Gi)} + 30% × ${f(profA)}`]),
        I('nci', 'Non-controlling interest', 'Lợi ích không kiểm soát', nci, 2.5, [`${f(nciFV)} + 20% × ${f(post)} − 20% × ${f(Gi)}`, `${f(nciFV)} + 20% × ${f(post)} − 20% × ${f(Gi)}`]),
        I('def', 'Deferred consideration', 'Khoản trả chậm cho việc mua', D, 1, [`${f(pvD)} unwound for 3 years = ${f(D)}, due tomorrow`, `${f(pvD)} cộng lãi 3 năm = ${f(D)}, đến hạn ngày mai`]),
        I('loan', 'Loans', 'Nợ vay', p.loan + s.loan, 0.5, [`${f(p.loan)} + ${f(s.loan)}`, `${f(p.loan)} + ${f(s.loan)}`]),
        I('pay', 'Trade payables', 'Phải trả người bán', p.pay + s.pay - ic, 0.5, [`${f(p.pay)} + ${f(s.pay)} − ${f(ic)}`, `${f(p.pay)} + ${f(s.pay)} − ${f(ic)}`]),
        S('tel', 'Total equity and liabilities', 'Tổng vốn chủ và nợ phải trả', ['sc', 'sp', 're', 'nci', 'def', 'loan', 'pay'])
      ])],
      balance: ['ta', 'tel']
    };
  }

  /* ---------- 4. Consolidated statement of profit or loss ---------- */
  function groupPL() {
    const k = (a, b) => ri(a, b, 4) * 1000;
    const P = { rev: k(3000, 4000), cos: k(1800, 2200), dist: k(160, 240), adm: k(240, 320), fc: k(40, 80), tax: k(120, 200) };
    const S1 = { rev: k(1600, 2000), cos: k(900, 1100), dist: k(80, 120), adm: k(120, 160), fc: k(16, 40), tax: k(60, 100) };
    const A = { pat: ri(100, 300, 10) * 1000 };
    const dS = ri(40, 80, 4) * 1000, dA = ri(30, 60, 5) * 1000, oth = ri(10, 40, 2) * 1000;
    P.inc = 0.75 * dS + 0.4 * dA + oth;
    const ic = ri(120, 240, 20) * 1000, held = ri(30, 60, 10) * 1000, urp = held * 0.2, F = ri(8, 24) * 10000, fvd = F / 5 * 0.75, Gi = ri(2, 8) * 5000;
    const m = 0.75, pat = x => x.rev - x.cos - x.dist - x.adm - x.fc - x.tax;
    const sPat = pat(S1);
    const rev = P.rev + S1.rev * m - ic, cos = P.cos + S1.cos * m - ic + urp + fvd, dist = P.dist + S1.dist * m, adm = P.adm + S1.adm * m + Gi;
    const fc = P.fc + S1.fc * m, tax = P.tax + S1.tax * m, share = 0.4 * A.pat;
    const profit = rev - cos - dist - adm + oth - fc + share - tax, nci = 0.25 * (sPat * m - urp - fvd - Gi);
    if (sPat < 150000 || pat(P) + P.inc < 150000) return groupPL();
    const row = (en, vi, a, b) => [T(en, vi), a, b];
    return {
      title: T('Bamboo Group: consolidated profit or loss', 'Tập đoàn Bamboo: báo cáo lãi lỗ hợp nhất'),
      docs: [
        text('Prepare the consolidated statement of profit or loss of Bamboo Co (P) for the year ended 31 December 20X5, showing the profit attributable to each group of owners.', 'Lập báo cáo lãi lỗ hợp nhất của Bamboo (P) cho năm kết thúc 31/12/20X5, có phân chia lợi nhuận cho từng nhóm chủ sở hữu.'),
        table([T('Year ended 31 December 20X5', 'Năm kết thúc 31/12/20X5'), 'Bamboo (P) $', 'Orchid (S) $'], [
          row('Revenue', 'Doanh thu', P.rev, S1.rev), row('Cost of sales', 'Giá vốn', P.cos, S1.cos), row('Distribution costs', 'Chi phí bán hàng', P.dist, S1.dist), row('Administrative expenses', 'Chi phí quản lý', P.adm, S1.adm),
          row('Investment income', 'Thu nhập đầu tư', P.inc, ''), row('Finance costs', 'Chi phí tài chính', P.fc, S1.fc), row('Income tax expense', 'Chi phí thuế', P.tax, S1.tax), row('Profit for the year', 'Lợi nhuận trong năm', pat(P) + P.inc, sPat)
        ]),
        list([
          [`P bought 75% of S on 1 April 20X5. S's income and expenses arise evenly through the year. NCI is measured at fair value.`, `P mua 75% của S ngày 1/4/20X5. Thu nhập và chi phí của S phát sinh đều trong năm. NCI đo theo giá trị hợp lý.`],
          [`At acquisition the fair value of S's plant exceeded its carrying amount by $${f(F)}; remaining life 5 years, depreciation in cost of sales.`, `Tại ngày mua, giá trị hợp lý máy móc của S cao hơn ghi sổ $${f(F)}; còn 5 năm, khấu hao tính vào giá vốn.`],
          [`After 1 April, S sold goods to P for $${f(ic)}. P still held $${f(held)} of them at the year end. S's gross margin on these sales is 20%.`, `Sau ngày 1/4, S bán cho P lô hàng $${f(ic)}. Cuối năm P còn tồn $${f(held)}. Lãi gộp của S trên giá bán là 20%.`],
          [`Goodwill impairment for the year is $${f(Gi)} (charge to administrative expenses).`, `Suy giảm goodwill trong năm $${f(Gi)} (tính vào chi phí quản lý).`],
          [`After acquisition S paid a dividend of $${f(dS)}. P has also held 40% of Fern Co for several years; Fern's profit for 20X5 was $${f(A.pat)} and it paid a dividend of $${f(dA)}. Both dividends are in P's investment income.`, `Sau ngày mua, S trả cổ tức $${f(dS)}. P còn nắm 40% công ty Fern từ nhiều năm; Fern lãi $${f(A.pat)} trong 20X5 và trả cổ tức $${f(dA)}. Cả hai khoản cổ tức nằm trong thu nhập đầu tư của P.`]
        ])
      ],
      parts: [sheet(T('Consolidated statement of profit or loss (enter expenses as positive figures)', 'Báo cáo lãi lỗ hợp nhất (chi phí nhập số dương)'), [
        I('rev', 'Revenue', 'Doanh thu', rev, 2, [`${f(P.rev)} + ${f(S1.rev)} × 9/12 − ${f(ic)} intragroup`, `${f(P.rev)} + ${f(S1.rev)} × 9/12 − ${f(ic)} nội bộ`]),
        I('cos', 'Cost of sales', 'Giá vốn hàng bán', cos, 4, [`${f(P.cos)} + ${f(S1.cos)} × 9/12 − ${f(ic)} + unrealised profit ${f(urp)} + fair value depreciation ${f(fvd)}`, `${f(P.cos)} + ${f(S1.cos)} × 9/12 − ${f(ic)} + lãi chưa thực hiện ${f(urp)} + khấu hao phần đánh giá ${f(fvd)}`], { abs: true }),
        S('gp', 'Gross profit', 'Lợi nhuận gộp', ['rev'], ['cos']),
        I('dist', 'Distribution costs', 'Chi phí bán hàng', dist, 1, [`${f(P.dist)} + ${f(S1.dist)} × 9/12`, `${f(P.dist)} + ${f(S1.dist)} × 9/12`], { abs: true }),
        I('adm', 'Administrative expenses', 'Chi phí quản lý', adm, 2, [`${f(P.adm)} + ${f(S1.adm)} × 9/12 + impairment ${f(Gi)}`, `${f(P.adm)} + ${f(S1.adm)} × 9/12 + suy giảm ${f(Gi)}`], { abs: true }),
        S('op', 'Operating profit', 'Lợi nhuận hoạt động', ['gp'], ['dist', 'adm']),
        I('ass', 'Share of profit of associate', 'Phần lãi từ công ty liên kết', share, 2, [`40% × ${f(A.pat)}`, `40% × ${f(A.pat)}`]),
        I('inc', 'Investment income', 'Thu nhập đầu tư', oth, 2, [`${f(P.inc)} − 75% × ${f(dS)} − 40% × ${f(dA)}`, `${f(P.inc)} − 75% × ${f(dS)} − 40% × ${f(dA)}`]),
        S('pbf', 'Profit before financing and income taxes', 'Lợi nhuận trước tài chính và thuế', ['op', 'ass', 'inc']),
        I('fc', 'Finance costs', 'Chi phí tài chính', fc, 1, [`${f(P.fc)} + ${f(S1.fc)} × 9/12`, `${f(P.fc)} + ${f(S1.fc)} × 9/12`], { abs: true }),
        S('pbt', 'Profit before tax', 'Lợi nhuận trước thuế', ['pbf'], ['fc']),
        I('tax', 'Income tax expense', 'Chi phí thuế thu nhập', tax, 1, [`${f(P.tax)} + ${f(S1.tax)} × 9/12`, `${f(P.tax)} + ${f(S1.tax)} × 9/12`], { abs: true }),
        S('pfy', 'Profit for the year', 'Lợi nhuận trong năm', ['pbt'], ['tax']),
        H('Attributable to', 'Phân chia cho'),
        I('nci', 'Non-controlling interest', 'Cổ đông không kiểm soát', nci, 4, [`25% × (${f(sPat)} × 9/12 − ${f(urp)} − ${f(fvd)} − ${f(Gi)})`, `25% × (${f(sPat)} × 9/12 − ${f(urp)} − ${f(fvd)} − ${f(Gi)})`]),
        I('own', 'Owners of the parent', 'Cổ đông công ty mẹ', profit - nci, 1, [`${f(profit)} − ${f(nci)}`, `${f(profit)} − ${f(nci)}`], { own: { k: 0, add: ['pfy'], sub: ['nci'] } })
      ])]
    };
  }

  /* ---------- 5. Statement of cash flows, indirect method ---------- */
  function cashflow() {
    const k = (a, b, s = 5) => ri(a, b, s) * 1000;
    const o = { ppe: k(1200, 1600, 20), inv: k(200, 300), rec: k(160, 260), cash: k(120, 220), sc: k(400, 600, 50), sp: k(100, 200, 10), rs: k(40, 80), loan: k(300, 500, 25), pay: k(140, 220), intp: k(8, 16, 1), tax: k(70, 110) };
    const add = k(280, 420, 10), dca = k(60, 100), pro = dca + (Math.random() < 0.5 ? 1 : -1) * k(8, 24, 2), dep = k(150, 220), rg = k(30, 90);
    const dInv = k(20, 80), dRec = k(-40, 50) || 10000, dPay = k(-30, 60) || 15000;
    const op = k(380, 520), fc = k(36, 56, 2), taxE = k(80, 130), newSC = k(100, 200, 50), newSP = newSC * 0.4, dLoan = (Math.random() < 0.5 ? 1 : -1) * k(50, 150, 25), dv = k(60, 120);
    const n = { ppe: o.ppe + add - dca - dep + rg, inv: o.inv + dInv, rec: o.rec + dRec, sc: o.sc + newSC, sp: o.sp + newSP, rs: o.rs + rg, loan: o.loan + dLoan, pay: o.pay + dPay, intp: o.intp + ri(-6, 8, 2) * 1000, tax: o.tax + ri(-20, 30, 5) * 1000 };
    const gain = pro - dca, pbt = op - fc, profit = pbt - taxE, intPaid = o.intp + fc - n.intp, taxPaid = o.tax + taxE - n.tax;
    const cgo = op + dep - gain - dInv - dRec + dPay, cfo = cgo - taxPaid, cfi = pro - add, cff = newSC + newSP + dLoan - dv - intPaid, change = cfo + cfi + cff;
    n.cash = o.cash + change;
    const assets = x => x.ppe + x.inv + x.rec + x.cash, other = x => x.sc + x.sp + x.rs + x.loan + x.pay + x.intp + x.tax;
    o.re = assets(o) - other(o); n.re = o.re + profit - dv;
    if (n.cash < 10000 || o.re < 50000) return cashflow();
    const row = (en, vi, key) => [T(en, vi), n[key], o[key]];
    const signed = { signed: true };
    return {
      title: T('Red Kite Co: statement of cash flows', 'Red Kite: báo cáo lưu chuyển tiền tệ'),
      docs: [
        text('Prepare the statement of cash flows for the year ended 31 December 20X5 using the indirect method. Show cash going out as a negative figure.', 'Lập báo cáo lưu chuyển tiền tệ năm kết thúc 31/12/20X5 theo phương pháp gián tiếp. Dòng tiền chi ra nhập số âm.'),
        table([T('Statement of financial position at 31 December', 'BCTHTC tại 31/12'), '20X5 $', '20X4 $'], [
          row('Property, plant and equipment', 'TSCĐ hữu hình', 'ppe'), row('Inventory', 'Hàng tồn kho', 'inv'), row('Trade receivables', 'Phải thu', 'rec'), row('Cash and cash equivalents', 'Tiền', 'cash'),
          row('Share capital', 'Vốn cổ phần', 'sc'), row('Share premium', 'Thặng dư vốn', 'sp'), row('Revaluation surplus', 'Thặng dư đánh giá lại', 'rs'), row('Retained earnings', 'Lợi nhuận giữ lại', 're'),
          row('Loans', 'Nợ vay', 'loan'), row('Trade payables', 'Phải trả người bán', 'pay'), row('Interest payable', 'Lãi phải trả', 'intp'), row('Current tax payable', 'Thuế phải nộp', 'tax')
        ]),
        table([T('Profit or loss for 20X5', 'Lãi lỗ năm 20X5'), '$'], [[T('Operating profit', 'Lợi nhuận hoạt động'), op], [T('Finance costs', 'Chi phí tài chính'), -fc], [T('Profit before tax', 'Lợi nhuận trước thuế'), pbt], [T('Income tax expense', 'Chi phí thuế'), -taxE], [T('Profit for the year', 'Lợi nhuận trong năm'), profit]]),
        list([
          [`Plant with a carrying amount of $${f(dca)} was sold for $${f(pro)} cash.`, `Máy có giá trị còn lại $${f(dca)} được bán thu tiền $${f(pro)}.`],
          [`Depreciation for the year was $${f(dep)}. Property was revalued upwards by $${f(rg)} (ignore tax on it).`, `Khấu hao trong năm $${f(dep)}. Bất động sản được đánh giá tăng $${f(rg)} (bỏ qua thuế).`],
          ['All additions to property, plant and equipment were paid in cash. Some dividends were paid during the year.', 'Tài sản cố định mua thêm đều trả bằng tiền. Trong năm có trả cổ tức.']
        ])
      ],
      parts: [sheet(T('Statement of cash flows for 20X5', 'Báo cáo lưu chuyển tiền tệ 20X5'), [
        H('Operating activities', 'Hoạt động kinh doanh'),
        I('op', 'Operating profit', 'Lợi nhuận hoạt động', op, 1, ['From profit or loss. IAS 7 now starts from operating profit.', 'Lấy từ báo cáo lãi lỗ. IAS 7 hiện bắt đầu từ lợi nhuận hoạt động.'], signed),
        I('dep', 'Depreciation', 'Khấu hao', dep, 1, ['Non-cash expense, added back', 'Chi phí không bằng tiền, cộng lại'], signed),
        I('gain', '(Gain) / loss on disposal', '(Lãi) / lỗ thanh lý', -gain, 2, [`Proceeds ${f(pro)} − carrying amount ${f(dca)}; a gain is deducted, a loss added`, `Tiền thu ${f(pro)} − giá trị còn lại ${f(dca)}; lãi thì trừ, lỗ thì cộng`], signed),
        I('dinv', '(Increase) / decrease in inventory', '(Tăng) / giảm tồn kho', -dInv, 1, [`${f(o.inv)} − ${f(n.inv)}`, `${f(o.inv)} − ${f(n.inv)}`], signed),
        I('drec', '(Increase) / decrease in receivables', '(Tăng) / giảm phải thu', -dRec, 1, [`${f(o.rec)} − ${f(n.rec)}`, `${f(o.rec)} − ${f(n.rec)}`], signed),
        I('dpay', 'Increase / (decrease) in payables', 'Tăng / (giảm) phải trả', dPay, 1, [`${f(n.pay)} − ${f(o.pay)}`, `${f(n.pay)} − ${f(o.pay)}`], signed),
        S('cgo', 'Cash generated from operations', 'Tiền tạo ra từ hoạt động', ['op', 'dep', 'gain', 'dinv', 'drec', 'dpay']),
        I('tax', 'Income tax paid', 'Thuế đã nộp', -taxPaid, 2.5, [`${f(o.tax)} + ${f(taxE)} − ${f(n.tax)}`, `${f(o.tax)} + ${f(taxE)} − ${f(n.tax)}`], signed),
        S('cfo', 'Net cash from operating activities', 'Lưu chuyển tiền thuần từ hoạt động kinh doanh', ['cgo', 'tax']),
        H('Investing activities', 'Hoạt động đầu tư'),
        I('buy', 'Purchase of property, plant and equipment', 'Mua TSCĐ', -add, 3, [`${f(n.ppe)} − ${f(o.ppe)} + ${f(dca)} disposal + ${f(dep)} depreciation − ${f(rg)} revaluation = ${f(add)}`, `${f(n.ppe)} − ${f(o.ppe)} + thanh lý ${f(dca)} + khấu hao ${f(dep)} − đánh giá ${f(rg)} = ${f(add)}`], signed),
        I('sale', 'Proceeds from sale of plant', 'Tiền thu thanh lý', pro, 1, ['Given in the notes', 'Cho trong thuyết minh'], signed),
        S('cfi', 'Net cash from investing activities', 'Lưu chuyển tiền thuần từ đầu tư', ['buy', 'sale']),
        H('Financing activities', 'Hoạt động tài chính'),
        I('int', 'Interest paid', 'Lãi đã trả', -intPaid, 2, [`${f(o.intp)} + ${f(fc)} − ${f(n.intp)}`, `${f(o.intp)} + ${f(fc)} − ${f(n.intp)}`], signed),
        I('iss', 'Proceeds from issue of shares', 'Tiền phát hành cổ phiếu', newSC + newSP, 1.5, [`Capital +${f(newSC)} and premium +${f(newSP)}`, `Vốn +${f(newSC)} và thặng dư +${f(newSP)}`], signed),
        I('loan', 'Loans raised / (repaid)', 'Vay thêm / (trả nợ vay)', dLoan, 1, [`${f(n.loan)} − ${f(o.loan)}`, `${f(n.loan)} − ${f(o.loan)}`], signed),
        I('div', 'Dividends paid', 'Cổ tức đã trả', -dv, 1.5, [`${f(o.re)} + ${f(profit)} profit − ${f(n.re)}`, `${f(o.re)} + lãi ${f(profit)} − ${f(n.re)}`], signed),
        S('cff', 'Net cash from financing activities', 'Lưu chuyển tiền thuần từ tài chính', ['int', 'iss', 'loan', 'div']),
        S('chg', 'Net change in cash', 'Thay đổi tiền thuần', ['cfo', 'cfi', 'cff']),
        I('open', 'Cash at 1 January', 'Tiền đầu năm', o.cash, 0.5, ['The 20X4 balance', 'Số dư 20X4'], signed),
        S('close', 'Cash at 31 December', 'Tiền cuối năm', ['chg', 'open'])
      ])],
      check: { id: 'close', val: n.cash, label: T('Cash in the statement of financial position', 'Tiền trên BCTHTC') }
    };
  }

  /* ---------- Ratios used by the two interpretation questions ---------- */
  const ratios = x => {
    const cos = x.rev - x.gp, ca = x.inv + x.rec + x.cash, ce = x.eq + x.loan;
    return {
      gm: x.gp / x.rev * 100, om: x.op / x.rev * 100, roce: x.op / ce * 100, at: x.rev / ce,
      cur: ca / x.pay, inv: x.inv / cos * 365, rec: x.rec / x.rev * 365, gear: x.loan / x.eq * 100
    };
  };
  const RATIOS = [
    ['gm', 'Gross profit margin (%)', 'Biên lợi nhuận gộp (%)', 1, 'gross profit ÷ revenue', 'lợi nhuận gộp ÷ doanh thu'],
    ['om', 'Operating profit margin (%)', 'Biên lợi nhuận hoạt động (%)', 1, 'operating profit ÷ revenue', 'lợi nhuận hoạt động ÷ doanh thu'],
    ['roce', 'Return on capital employed (%)', 'ROCE (%)', 1, 'operating profit ÷ (equity + loans)', 'lợi nhuận hoạt động ÷ (vốn chủ + vay)'],
    ['at', 'Net asset turnover (times, 2 dp)', 'Vòng quay tài sản thuần (lần, 2 số lẻ)', 2, 'revenue ÷ (equity + loans)', 'doanh thu ÷ (vốn chủ + vay)'],
    ['cur', 'Current ratio (: 1, 2 dp)', 'Hệ số thanh toán hiện hành (2 số lẻ)', 2, 'current assets ÷ current liabilities', 'tài sản ngắn hạn ÷ nợ ngắn hạn'],
    ['inv', 'Inventory days', 'Số ngày tồn kho', 0, 'inventory ÷ cost of sales × 365', 'tồn kho ÷ giá vốn × 365'],
    ['rec', 'Receivables days', 'Số ngày phải thu', 0, 'receivables ÷ revenue × 365', 'phải thu ÷ doanh thu × 365'],
    ['gear', 'Gearing: debt ÷ equity (%)', 'Đòn bẩy: nợ vay ÷ vốn chủ (%)', 1, 'loans ÷ equity', 'nợ vay ÷ vốn chủ']
  ];
  const ratioSheet = (a, b, cols) => {
    const ra = ratios(a), rb = ratios(b);
    return sheet(T('(a) Calculate the ratios (8 marks)', '(a) Tính các tỷ số (8 điểm)'), RATIOS.map(r => ({
      label: T(r[1], r[2]),
      c: [ra, rb].map((v, i) => ({ id: r[0] + i, ans: U.round(v[r[0]], r[3]), dp: r[3], tol: r[3] === 2 ? 0.015 : r[3] === 1 ? 0.15 : 1, marks: 0.5, work: i ? null : T(r[4], r[5]) }))
    })), cols);
  };
  const statements = (a, b, cols, title) => table([title].concat(cols), [
    ['Revenue', 'Doanh thu', 'rev'], ['Gross profit', 'Lợi nhuận gộp', 'gp'], ['Operating profit', 'Lợi nhuận hoạt động', 'op'], ['Non-current assets', 'Tài sản dài hạn', 'nca'],
    ['Inventory', 'Hàng tồn kho', 'inv'], ['Trade receivables', 'Phải thu', 'rec'], ['Cash', 'Tiền', 'cash'], ['Trade and other payables (current)', 'Nợ ngắn hạn', 'pay'], ['Loans (non-current)', 'Nợ vay dài hạn', 'loan'], ['Equity', 'Vốn chủ sở hữu', 'eq']
  ].map(r => [T(r[0], r[1]), a[r[2]], b[r[2]]]));
  const company = o => {
    const rev = U.nice(o.rev, 1000), gp = U.nice(rev * o.gm, 1000), cos = rev - gp;
    const x = { rev, gp, op: U.nice(rev * o.om, 1000), inv: U.nice(cos * o.invD / 365, 100), rec: U.nice(rev * o.recD / 365, 100), cash: U.nice(o.cash, 100), pay: U.nice(cos * o.payD / 365, 100), loan: U.nice(o.loan, 1000), nca: U.nice(o.nca, 1000) };
    x.eq = x.nca + x.inv + x.rec + x.cash - x.pay - x.loan;
    return x;
  };

  /* ---------- 6. One company, two years ---------- */
  const STORIES = [
    { key: 'volume',
      news: ['During 20X5 Kim Long Co opened a second warehouse and launched a campaign to win market share.', 'Trong 20X5 Kim Long mở thêm một kho và chạy chiến dịch giành thị phần.'],
      margin: ['Selling prices were cut to win volume: revenue rose sharply but each sale earns less, so both margins fell.', 'Giá bán giảm để lấy sản lượng: doanh thu tăng mạnh nhưng mỗi đơn lãi ít đi, nên cả hai biên đều giảm.'],
      roce: ['ROCE fell: a large investment raised capital employed while the margin on sales dropped.', 'ROCE giảm: khoản đầu tư lớn làm vốn sử dụng tăng trong khi biên lợi nhuận giảm.'],
      wc: ['Liquidity is under strain: more stock is held for the new warehouse, cash has drained and suppliers are being paid more slowly.', 'Thanh khoản căng: tồn kho nhiều hơn cho kho mới, tiền cạn dần và nhà cung cấp bị trả chậm hơn.'],
      gear: ['Gearing rose steeply: the expansion was financed mainly by new borrowing.', 'Đòn bẩy tăng mạnh: việc mở rộng chủ yếu dùng vốn vay mới.'],
      end: ['Growth has been bought at the cost of profitability and liquidity; the company should check it can meet interest and supplier payments.', 'Tăng trưởng đổi bằng khả năng sinh lời và thanh khoản; công ty cần kiểm tra khả năng trả lãi và trả nhà cung cấp.'] },
    { key: 'premium',
      news: ['During 20X5 Kim Long Co dropped its cheapest lines, moved into premium products and started a brand advertising campaign.', 'Trong 20X5 Kim Long bỏ dòng giá rẻ, chuyển sang hàng cao cấp và chạy quảng cáo thương hiệu.'],
      margin: ['Premium pricing lifted the gross margin strongly; advertising absorbed part of the gain before operating profit, and revenue slipped.', 'Giá cao cấp làm biên gộp tăng mạnh; quảng cáo ăn mất một phần trước lợi nhuận hoạt động, còn doanh thu giảm nhẹ.'],
      roce: ['ROCE rose because the margin improved, even though each dollar of capital now produces less revenue.', 'ROCE tăng nhờ biên lợi nhuận cải thiện, dù mỗi đồng vốn tạo ra ít doanh thu hơn.'],
      wc: ['Much more cash is tied up: a premium range moves slowly and customers are being given longer to pay.', 'Vốn bị chôn nhiều hơn: hàng cao cấp quay chậm và khách được trả chậm lâu hơn.'],
      gear: ['Borrowing is unchanged in amount, so gearing has stayed about the same or eased slightly.', 'Số tiền vay không đổi nên đòn bẩy gần như giữ nguyên hoặc giảm nhẹ.'],
      end: ['The new strategy is more profitable, but stock and credit control need attention before the cash runs low.', 'Chiến lược mới sinh lời hơn, nhưng cần kiểm soát tồn kho và công nợ trước khi cạn tiền.'] },
    { key: 'efficiency',
      news: ['During 20X5 Kim Long Co installed a new ordering and credit control system, cut overheads and issued shares.', 'Trong 20X5 Kim Long lắp hệ thống đặt hàng và kiểm soát công nợ mới, cắt giảm chi phí chung và phát hành cổ phiếu.'],
      margin: ['Gross margin is almost unchanged, but lower overheads lifted the operating margin.', 'Biên gộp gần như không đổi, nhưng cắt giảm chi phí chung làm biên hoạt động tăng.'],
      roce: ['ROCE rose because overhead savings increased profit while assets were used at least as hard as before.', 'ROCE tăng vì tiết kiệm chi phí làm lãi tăng trong khi tài sản được dùng hiệu quả ít nhất như trước.'],
      wc: ['Working capital is tighter and healthier: stock turns faster and customers pay sooner, releasing cash.', 'Vốn lưu động gọn và khỏe hơn: hàng quay nhanh, khách trả sớm, giải phóng tiền.'],
      gear: ['Gearing fell sharply: much of the debt was repaid using money from the share issue and operations.', 'Đòn bẩy giảm mạnh: phần lớn nợ được trả bằng tiền phát hành cổ phiếu và từ hoạt động.'],
      end: ['Performance and financial position both improved; the question is whether the cost savings can be kept up.', 'Kết quả và tình hình tài chính đều tốt lên; câu hỏi là khoản tiết kiệm chi phí có duy trì được không.'] }
  ];
  const AREAS = [
    ['margin', 'Which explanation of the profit margins fits the figures?', 'Giải thích nào về biên lợi nhuận khớp với số liệu?'],
    ['roce', 'Which explanation of ROCE fits?', 'Giải thích nào về ROCE khớp?'],
    ['wc', 'Which explanation of working capital and liquidity fits?', 'Giải thích nào về vốn lưu động và thanh khoản khớp?'],
    ['gear', 'Which explanation of gearing fits?', 'Giải thích nào về đòn bẩy khớp?']
  ];
  const GENERIC = {
    margin: ['Margins moved only because of inflation, which changes all costs and prices equally.', 'Biên lợi nhuận đổi chỉ do lạm phát làm mọi giá và chi phí tăng đều nhau.'],
    roce: ['ROCE cannot be compared between years because revenue is different.', 'Không thể so ROCE giữa hai năm vì doanh thu khác nhau.'],
    wc: ['Liquidity depends only on the cash balance, so inventory and receivables make no difference.', 'Thanh khoản chỉ phụ thuộc số dư tiền, tồn kho và phải thu không ảnh hưởng.'],
    gear: ['Gearing rose because equity includes more retained profit, which counts as debt.', 'Đòn bẩy tăng vì lợi nhuận giữ lại nhiều hơn và được tính là nợ.']
  };
  function twoYears() {
    const s = U.ri(0, 2), st = STORIES[s], j = (v, d) => v + (Math.random() - 0.5) * d;
    const rev = ri(1800, 2600, 100) * 1000, k = rev / 2000000;
    const b = { rev, gm: j(0.36, 0.03), om: j(0.14, 0.01), invD: j(55, 6), recD: j(45, 4), payD: j(50, 4), cash: j(120000, 20000) * k, loan: j(300000, 40000) * k, nca: j(900000, 80000) * k };
    let c;
    if (st.key === 'volume') c = Object.assign({}, b, { rev: rev * j(1.26, 0.06), gm: b.gm - j(0.07, 0.015), om: b.om - j(0.05, 0.01), invD: b.invD + j(24, 6), payD: b.payD + j(22, 6), cash: b.cash * 0.15, loan: b.loan * j(2.4, 0.3), nca: b.nca * j(1.5, 0.1) });
    else if (st.key === 'premium') c = Object.assign({}, b, { rev: rev * j(0.93, 0.02), gm: b.gm + j(0.09, 0.015), om: b.om + j(0.045, 0.008), invD: b.invD + j(32, 6), recD: b.recD + j(24, 4), cash: b.cash * 0.3, loan: b.loan, nca: b.nca });
    else c = Object.assign({}, b, { rev: rev * j(1.04, 0.02), gm: b.gm + j(0, 0.004), om: b.om + j(0.04, 0.008), invD: b.invD - j(20, 4), recD: b.recD - j(15, 3), cash: b.cash * j(1.5, 0.2), loan: b.loan * j(0.35, 0.08), nca: b.nca * 0.96 });
    const y4 = company(b), y5 = company(c), others = [0, 1, 2].filter(i => i !== s);
    const cols = ['20X5', '20X4'];
    const choice = (id, q, key, marks) => C(id, q, st[key], [STORIES[others[0]][key], STORIES[others[1]][key], GENERIC[key]], marks);
    return {
      story: st.key,
      title: T('Kim Long Co: how did the year go?', 'Kim Long: một năm kinh doanh ra sao?'),
      docs: [text(`You are asked to report to a lender on Kim Long Co. ${st.news[0]}`, `Bạn được yêu cầu báo cáo cho bên cho vay về Kim Long. ${st.news[1]}`), statements(y5, y4, ['20X5 $', '20X4 $'], T('Summary figures', 'Số liệu tóm tắt'))],
      parts: [ratioSheet(y5, y4, cols)].concat(
        AREAS.map((a, i) => choice(a[0], [`(b${i + 1}) ${a[1]}`, `(b${i + 1}) ${a[2]}`], a[0], 2.5)),
        [C('end', ['(c) Which overall conclusion would you give the lender?', '(c) Bạn đưa ra kết luận tổng thể nào cho bên cho vay?'], st.end, [STORIES[others[0]].end, STORIES[others[1]].end, ['No conclusion is possible from ratios, so the lender should ignore them.', 'Tỷ số không cho kết luận nào nên bên cho vay cứ bỏ qua.']], 2),
          { k: 'write', id: 'w', q: T('Practise your written answer: explain the year to the lender in your own words (not scored).', 'Luyện viết: giải thích cho bên cho vay bằng lời của bạn (không tính điểm).'),
            guide: [st.margin, st.roce, st.wc, st.gear, st.end, ['Each point states the ratio movement, a likely cause from the scenario, and why the lender should care.', 'Mỗi ý nêu biến động tỷ số, nguyên nhân hợp lý từ tình huống, và vì sao bên cho vay cần quan tâm.']].map(g => T(g[0], g[1])) }])
    };
  }

  /* ---------- 7. Two acquisition targets ---------- */
  function twoTargets() {
    const j = (v, d) => v + (Math.random() - 0.5) * d, swap = Math.random() < 0.5;
    const names = swap ? ['Delta', 'Cedar'] : ['Cedar', 'Delta'], V = names[0], Q = names[1];
    const rev = ri(2400, 3200, 100) * 1000, k = rev / 2800000, surplus = U.nice(400000 * k, 10000);
    const vol = company({ rev, gm: j(0.22, 0.02), om: j(0.09, 0.008), invD: j(30, 4), recD: j(18, 4), payD: j(62, 6), cash: 90000 * k, loan: j(180000, 20000) * k, nca: 700000 * k });
    const pre = company({ rev: rev * 0.62, gm: j(0.48, 0.03), om: j(0.17, 0.012), invD: j(115, 10), recD: j(62, 6), payD: j(45, 5), cash: 110000 * k, loan: j(640000, 40000) * k, nca: 900000 * k + surplus });
    const A = swap ? pre : vol, B = swap ? vol : pre, cols = names.map(n => n);
    return {
      story: swap ? 'swap' : 'plain',
      title: T('Cedar or Delta: which to buy?', 'Cedar hay Delta: nên mua công ty nào?'),
      docs: [
        text(`A client is choosing between two retailers, Cedar Co and Delta Co, to acquire. Both report under IFRS for the year ended 31 December 20X5. ${Q} Co revalued its property this year, adding $${f(surplus)} to non-current assets and equity; ${V} Co uses the cost model.`, `Khách hàng đang chọn mua một trong hai nhà bán lẻ Cedar và Delta. Cả hai lập BCTC theo IFRS cho năm kết thúc 31/12/20X5. Năm nay ${Q} đánh giá lại bất động sản, làm tăng tài sản dài hạn và vốn chủ $${f(surplus)}; ${V} dùng mô hình giá gốc.`),
        statements(A, B, names.map(n => n + ' $'), T('Summary figures', 'Số liệu tóm tắt'))
      ],
      parts: [ratioSheet(A, B, cols),
        C('margin', ['(b1) What best explains the difference in margins?', '(b1) Điều gì giải thích tốt nhất chênh lệch biên lợi nhuận?'],
          [`${Q} sells at a much higher mark-up, typical of a specialist retailer; ${V} competes on price and volume.`, `${Q} bán với mức lãi cao hơn nhiều, kiểu cửa hàng chuyên biệt; ${V} cạnh tranh bằng giá và sản lượng.`],
          [[`${V} sells at a much higher mark-up, typical of a specialist retailer; ${Q} competes on price and volume.`, `${V} bán với mức lãi cao hơn nhiều, kiểu cửa hàng chuyên biệt; ${Q} cạnh tranh bằng giá và sản lượng.`], ['The revaluation raised the gross margin of the company that revalued.', 'Việc đánh giá lại làm tăng biên gộp của công ty đã đánh giá lại.'], ['The company with more revenue must have the higher margin.', 'Công ty doanh thu lớn hơn chắc chắn có biên cao hơn.']], 2.5),
        C('at', ['(b2) What best explains the difference in asset turnover and ROCE?', '(b2) Điều gì giải thích tốt nhất chênh lệch vòng quay tài sản và ROCE?'],
          [`${V} generates far more revenue from each dollar of capital; ${Q}'s turnover is held down by slow stock, long credit and the revalued property.`, `${V} tạo ra doanh thu trên mỗi đồng vốn cao hơn hẳn; vòng quay của ${Q} bị kéo xuống do hàng quay chậm, cho nợ lâu và bất động sản đã đánh giá lại.`],
          [[`${Q} uses its capital harder, as its higher margin shows.`, `${Q} dùng vốn hiệu quả hơn, thể hiện qua biên lợi nhuận cao.`], ['Asset turnover depends only on the selling price, not on the assets held.', 'Vòng quay tài sản chỉ phụ thuộc giá bán, không phụ thuộc tài sản.'], [`The revaluation flatters ${Q}'s ROCE by increasing its profit.`, `Đánh giá lại làm ROCE của ${Q} đẹp hơn vì tăng lợi nhuận.`]], 2.5),
        C('wc', ['(b3) What best describes working capital?', '(b3) Mô tả nào đúng nhất về vốn lưu động?'],
          [`${V} is paid quickly, turns stock fast and relies on supplier credit; ${Q} has much more money tied up in stock and receivables.`, `${V} thu tiền nhanh, hàng quay nhanh và dựa vào tín dụng nhà cung cấp; ${Q} bị chôn nhiều tiền hơn ở tồn kho và phải thu.`],
          [[`${Q} is paid quickly and turns stock fast; ${V} has more money tied up.`, `${Q} thu tiền nhanh và hàng quay nhanh; ${V} mới là bên bị chôn vốn.`], ['A higher current ratio always means better management of working capital.', 'Hệ số thanh toán hiện hành càng cao luôn có nghĩa quản lý vốn lưu động càng tốt.'], ['Inventory days cannot be compared between two retailers.', 'Không thể so số ngày tồn kho giữa hai nhà bán lẻ.']], 2.5),
        C('gear', ['(b4) What should the client note about gearing?', '(b4) Khách hàng cần lưu ý gì về đòn bẩy?'],
          [`${Q} is more highly geared even after the revaluation has enlarged its equity; without it the gap would be wider.`, `${Q} đòn bẩy cao hơn ngay cả khi đánh giá lại đã làm vốn chủ phình ra; nếu không có, khoảng cách còn lớn hơn.`],
          [[`${V} is more highly geared, so ${Q} is the safer choice.`, `${V} đòn bẩy cao hơn nên ${Q} an toàn hơn.`], [`Without the revaluation ${Q}'s gearing would be lower.`, `Nếu không đánh giá lại, đòn bẩy của ${Q} sẽ thấp hơn.`], ['Gearing is irrelevant to a buyer because the loans disappear on acquisition.', 'Đòn bẩy không liên quan bên mua vì khoản vay biến mất khi mua lại.']], 2.5),
        C('end', ['(c) Which warning belongs in your report?', '(c) Cảnh báo nào nên có trong báo cáo của bạn?'],
          ['The companies use different models and accounting policies, so the ratios should be adjusted and backed by further information before a decision.', 'Hai công ty khác mô hình kinh doanh và chính sách kế toán, nên cần điều chỉnh tỷ số và thu thập thêm thông tin trước khi quyết định.'],
          [['Both follow IFRS, so the ratios are fully comparable.', 'Cả hai theo IFRS nên tỷ số so sánh được hoàn toàn.'], ['The one with the higher gross margin should always be bought.', 'Nên luôn mua công ty có biên gộp cao hơn.'], ['One year of figures is enough to predict future returns.', 'Số liệu một năm là đủ để dự báo lợi nhuận tương lai.']], 2),
        { k: 'write', id: 'w', q: T('Practise your written answer: compare the two companies and advise the client (not scored).', 'Luyện viết: so sánh hai công ty và tư vấn cho khách hàng (không tính điểm).'),
          guide: [[`${V}: thin margin, fast turnover, low borrowing.`, `${V}: biên mỏng, quay nhanh, vay ít.`], [`${Q}: rich margin, slow turnover, more borrowing.`, `${Q}: biên dày, quay chậm, vay nhiều.`], [`Remove the $${f(surplus)} revaluation from ${Q} before comparing ROCE and gearing: ROCE rises and gearing worsens.`, `Loại khoản đánh giá lại $${f(surplus)} khỏi ${Q} trước khi so ROCE và đòn bẩy: ROCE tăng, đòn bẩy xấu đi.`], ['Limits: one year only, year-end balances, no notes on leases, related parties or one-off items.', 'Hạn chế: chỉ một năm, số dư cuối kỳ, không có thuyết minh về thuê tài sản, bên liên quan hay khoản bất thường.'], ['Ask for cash flow statements, several years of accounts and the price asked.', 'Đề nghị có báo cáo lưu chuyển tiền tệ, số liệu nhiều năm và giá chào bán.']].map(g => T(g[0], g[1])) }
      ]
    };
  }

  FR.long = [
    { id: 'L1', kind: 'prep', name: T('Single company: revaluation, loan notes, tax', 'Công ty đơn: đánh giá lại, trái phiếu, thuế'), gen: single1 },
    { id: 'L2', kind: 'prep', name: T('Single company: revenue, lease, grant', 'Công ty đơn: doanh thu, thuê tài sản, trợ cấp'), gen: single2 },
    { id: 'L3', kind: 'prep', name: T('Consolidated financial position', 'BCTHTC hợp nhất'), gen: groupSFP },
    { id: 'L4', kind: 'prep', name: T('Consolidated profit or loss', 'Báo cáo lãi lỗ hợp nhất'), gen: groupPL },
    { id: 'L5', kind: 'prep', name: T('Statement of cash flows', 'Báo cáo lưu chuyển tiền tệ'), gen: cashflow },
    { id: 'L6', kind: 'interp', name: T('Interpretation: one company, two years', 'Phân tích: một công ty, hai năm'), gen: twoYears },
    { id: 'L7', kind: 'interp', name: T('Interpretation: two acquisition targets', 'Phân tích: hai công ty mục tiêu'), gen: twoTargets }
  ];
  ['single', 'single', 'group', 'group', 'cash', 'interp', 'interp'].forEach((g, i) => { FR.long[i].group = g; });
  /* Every long question comes in numbered sets with fixed figures; without a set the figures are new */
  FR.LONG_SETS = 5;
  FR.LONG_GROUPS = [['single', T('One company', 'Một công ty')], ['group', T('Group accounts', 'BCTC hợp nhất')], ['cash', T('Cash flows', 'Lưu chuyển tiền tệ')], ['interp', T('Interpretation', 'Phân tích')]];
  const seedOf = x => { let h = 2166136261; for (let i = 0; i < x.length; i++) h = Math.imul(h ^ x.charCodeAt(i), 16777619); return h >>> 0; };
  FR.makeLong = (id, set) => {
    const d = FR.long.find(x => x.id === id), q = set ? FR.seeded(seedOf(`long-${id}.${set}`), d.gen) : d.gen();
    q.id = id; if (set) q.set = set; return q;
  };
  /* builders for the second file of long questions */
  FR.LB = { T, text, list, table, H, I, G, S, sheet, C, ratios, ratioSheet, statements, company };

  /* ---------- Marking ---------- */
  const cellsOf = q => q.parts.filter(p => p.k === 'sheet').flatMap(p => p.rows.filter(r => r.c).flatMap(r => r.c.map(c => ({ c, r }))));
  /* Numbers as the sheet sees them: typed, given, or calculated by a total row */
  FR.longValues = function (q, typed) {
    const v = {}, filled = {};
    cellsOf(q).forEach(({ c }) => {
      if (c.given != null) { v[c.id] = c.given; filled[c.id] = true; return; }
      if (c.add) { const get = k => v[k] || 0; v[c.id] = c.add.reduce((a, k) => a + get(k), 0) - (c.sub || []).reduce((a, k) => a + get(k), 0); filled[c.id] = c.add.concat(c.sub || []).some(k => filled[k]); return; }
      const n = FR.parseNum(typed[c.id], c.dp || 0);
      if (isFinite(n)) { v[c.id] = c.abs ? Math.abs(n) : n; filled[c.id] = true; }
    });
    return { v, filled };
  };
  FR.markLong = function (q, typed) {
    const { v, filled } = FR.longValues(q, typed), res = {};
    let score = 0;
    cellsOf(q).forEach(({ c }) => {
      if (c.ans == null) return;
      const tol = c.tol != null ? c.tol : 1.01;
      let ok = filled[c.id] && Math.abs(v[c.id] - c.ans) <= tol, own = false;
      /* follow-through: right method applied to the student's own earlier figures */
      if (!ok && c.own && filled[c.id]) {
        const refs = c.own.add.concat(c.own.sub || []);
        if (refs.every(k => filled[k])) {
          const want = c.own.k + c.own.add.reduce((a, k) => a + v[k], 0) - (c.own.sub || []).reduce((a, k) => a + v[k], 0);
          if (Math.abs(v[c.id] - want) <= tol) ok = own = true;
        }
      }
      res[c.id] = { ok, own };
      if (ok) score += c.marks;
    });
    q.parts.filter(p => p.k === 'choice').forEach(p => { const ok = typed[p.id] === p.ans; res[p.id] = { ok }; if (ok) score += p.marks; });
    return { score: Math.round(score * 2) / 2, total: 20, res };
  };
})();
