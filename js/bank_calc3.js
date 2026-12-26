/* Ledger & Partners: more calculation families (original content). Same layout as bank_calc2.js. */
(function () {
  const FR = window.FR, { U } = FR, FAM = FR.family, $ = U.money, f = U.fmt, R = U.round, ri = U.ri, pick = U.pick, k = 1000, A = Math.abs;
  const pc = { unit: '%', dp: 1 }, cents = { unit: 'c', dp: 1 }, sh = { unit: 'sh' };

  FAM('A1', 'elements', () => {
    const v = ri(20, 60) * k, dep = ri(2, 8) * k, ln = ri(5, 15) * k, inv = ri(3, 9) * k, own = ri(20, 50) * k, sal = ri(30, 80) * k, wg = ri(8, 20) * k, sk = ri(4, 9) * k;
    return [`A new café has a coffee machine worth ${$(v)}, inventory of ${$(inv)} and a bank loan of ${$(ln)}. It has taken a deposit of ${$(dep)} for a party next month. It has spent ${$(sk)} on training staff and thinks their skills are worth as much. In the year it earned sales of ${$(sal)} and paid wages of ${$(wg)}. The owner put in ${$(own)}.`, `Quán cà phê mới có máy pha trị giá ${$(v)}, tồn kho ${$(inv)} và khoản vay ngân hàng ${$(ln)}. Quán nhận cọc ${$(dep)} cho buổi tiệc tháng sau. Quán chi ${$(sk)} đào tạo và cho rằng kỹ năng nhân viên đáng giá chừng đó. Trong năm có doanh thu ${$(sal)}, trả lương ${$(wg)}. Chủ góp ${$(own)}.`, [
      ['Counting only the machine, inventory and training where they qualify, what total assets are recognised?', 'Chỉ xét máy, tồn kho và đào tạo nếu đủ điều kiện, tổng tài sản được ghi nhận là bao nhiêu?', v + inv, [v + inv + sk, v, v + inv + dep], `${$(v)} + ${$(inv)}. Staff skills are not controlled.`, `${$(v)} + ${$(inv)}. Kỹ năng nhân viên không thuộc quyền kiểm soát.`],
      ['What total liabilities are recognised?', 'Tổng nợ phải trả được ghi nhận là bao nhiêu?', ln + dep, [ln, dep, ln + own], `${$(ln)} + ${$(dep)}. The party still has to be given.`, `${$(ln)} + ${$(dep)}. Vẫn còn nghĩa vụ tổ chức tiệc.`],
      ['Of the amounts listed, what is income?', 'Trong các khoản trên, thu nhập là bao nhiêu?', sal, [sal + dep, sal + own, sal - wg], `Sales of ${$(sal)}. Money from the owner is never income.`, `Doanh thu ${$(sal)}. Tiền chủ góp không phải thu nhập.`],
      ['What total expense arises from wages and training?', 'Tổng chi phí từ lương và đào tạo là bao nhiêu?', wg + sk, [wg, sk, wg + sk + ln], `${$(wg)} + ${$(sk)}.`]]];
  });
  FAM('A1', 'accruals', () => {
    const cs = ri(40, 90) * k, r0 = ri(3, 9) * k, r1 = ri(3, 9) * k + 500, rp = ri(12, 30) * k, pp0 = ri(1, 4) * k, pp1 = ri(1, 4) * k + 200, ep = ri(4, 12) * k, ac0 = ri(4, 9) * 100, ac1 = ri(4, 9) * 100 + 50;
    return [`In 20X5 a shop received ${$(cs)} from customers and paid ${$(rp)} for rent and ${$(ep)} for electricity. Customers owed ${$(r0)} at the start and ${$(r1)} at the end. Rent paid in advance was ${$(pp0)} at the start and ${$(pp1)} at the end. Electricity owed was ${$(ac0)} at the start and ${$(ac1)} at the end.`, `Năm 20X5 cửa hàng thu ${$(cs)} từ khách, trả ${$(rp)} tiền thuê và ${$(ep)} tiền điện. Khách nợ ${$(r0)} đầu năm, ${$(r1)} cuối năm. Tiền thuê trả trước ${$(pp0)} đầu năm, ${$(pp1)} cuối năm. Tiền điện còn nợ ${$(ac0)} đầu năm, ${$(ac1)} cuối năm.`, [
      ['What is revenue under the accrual basis?', 'Doanh thu theo cơ sở dồn tích là bao nhiêu?', cs - r0 + r1, [cs, cs + r0 - r1, cs + r1], `${$(cs)} − ${$(r0)} + ${$(r1)}.`],
      ['What is the rent expense?', 'Chi phí thuê là bao nhiêu?', rp + pp0 - pp1, [rp, rp - pp0 + pp1, rp + pp0], `${$(rp)} + ${$(pp0)} − ${$(pp1)}.`],
      ['What is the electricity expense?', 'Chi phí điện là bao nhiêu?', ep - ac0 + ac1, [ep, ep + ac0 - ac1, ep + ac1], `${$(ep)} − ${$(ac0)} + ${$(ac1)}.`],
      ['What would these three items give as a surplus on a pure cash basis?', 'Theo cơ sở tiền thuần túy, ba khoản này cho thặng dư bao nhiêu?', cs - rp - ep, [cs - rp, cs - r0 + r1 - rp - ep, cs - ep], `${$(cs)} − ${$(rp)} − ${$(ep)}.`]]];
  });

  FAM('B1', 'factory', () => {
    const l = ri(20, 60) * 10 * k, b = ri(30, 90) * 20 * k, arch = ri(2, 9) * 10 * k, wst = ri(1, 6) * 5 * k, open = ri(1, 6) * 5 * k, loan = ri(10, 40) * 50 * k, r = pick([6, 8, 9]), m = pick([4, 8, 10]), bc = R(loan * r / 100 * m / 12), tot = b + arch + bc;
    return [`A company bought land for ${$(l)} and built a factory. It paid ${$(b)} to builders and ${$(arch)} to architects. Another ${$(wst)} was wasted when materials were stolen, and the opening ceremony cost ${$(open)}. A loan of ${$(loan)} at ${r}% was used only for this factory. Building took ${m} months; the loan was still outstanding at the end of the 12-month year. The factory will last 40 years.`, `Công ty mua đất ${$(l)} và xây nhà máy. Trả nhà thầu ${$(b)}, kiến trúc sư ${$(arch)}. Mất ${$(wst)} do vật liệu bị trộm, lễ khánh thành ${$(open)}. Khoản vay ${$(loan)} lãi ${r}% chỉ dùng cho nhà máy này. Xây trong ${m} tháng; đến hết năm 12 tháng vẫn còn nợ. Nhà máy dùng 40 năm.`, [
      ['How much borrowing cost is capitalised?', 'Vốn hóa bao nhiêu chi phí vay?', bc, [R(loan * r / 100), R(loan * r / 100 * (12 - m) / 12), R(bc / 2)], `${$(loan)} × ${r}% × ${m}/12.`],
      ['How much interest is expensed in the year?', 'Bao nhiêu lãi vay ghi vào lãi lỗ trong năm?', R(loan * r / 100) - bc, [R(loan * r / 100), bc, 0.5 * (R(loan * r / 100) - bc)], `${$(R(loan * r / 100))} − ${$(bc)}.`],
      ['What is the cost of the factory building, without the land?', 'Nguyên giá nhà máy, không gồm đất, là bao nhiêu?', tot, [tot + wst + open, tot + l, b + arch], `${$(b)} + ${$(arch)} + ${$(bc)}.`],
      ['What other costs are expensed, apart from interest?', 'Ngoài lãi vay, chi phí nào khác ghi vào lãi lỗ, tổng bao nhiêu?', wst + open, [open, wst, wst + open + arch], `${$(wst)} + ${$(open)}.`],
      ['What is a full year of depreciation on the factory and land?', 'Khấu hao một năm đủ của nhà máy và đất là bao nhiêu?', R(tot / 40), [R((tot + l) / 40), R((b + arch) / 40), R(tot / 20)], `${$(tot)} ÷ 40. Land is not depreciated.`, `${$(tot)} ÷ 40. Đất không khấu hao.`]]];
  });
  FAM('B1', 'flats', () => {
    const c = ri(20, 60) * 40 * k, g1 = ri(2, 9) * 20 * k, v1 = c + g1, g2 = ri(2, 6) * 10 * k, v2 = v1 - g2, rent = ri(6, 15) * 10 * k, rep = ri(1, 4) * 5 * k, sold = v2 + ri(2, 8) * 5 * k;
    return [`On 1 January 20X5 a company bought flats to rent out for ${$(c)} (life 40 years). Fair value was ${$(v1)} on 31 December 20X5 and ${$(v2)} on 31 December 20X6. Rent is ${$(rent)} and repairs ${$(rep)} each year. The flats were sold on 1 January 20X7 for ${$(sold)}.`, `Ngày 1/1/20X5 công ty mua căn hộ cho thuê ${$(c)} (dùng 40 năm). Giá trị hợp lý ${$(v1)} ngày 31/12/20X5 và ${$(v2)} ngày 31/12/20X6. Mỗi năm thu ${$(rent)} tiền thuê, sửa chữa ${$(rep)}. Bán ngày 1/1/20X7 giá ${$(sold)}.`, [
      ['Under the fair value model, what is the total effect on 20X5 profit?', 'Theo mô hình giá trị hợp lý, tổng ảnh hưởng lên lợi nhuận 20X5 là bao nhiêu?', g1 + rent - rep, [rent - rep, g1 + rent, g1 + rent - rep - c / 40], `${$(g1)} + ${$(rent)} − ${$(rep)}.`],
      ['Under the cost model, what is the total effect on 20X5 profit?', 'Theo mô hình giá gốc, tổng ảnh hưởng lên lợi nhuận 20X5 là bao nhiêu?', rent - rep - c / 40, [rent - rep, g1 + rent - rep, rent - c / 40], `${$(rent)} − ${$(rep)} − ${$(c)} ÷ 40.`, null],
      ['Under the fair value model, what loss is recorded for 20X6 on the flats?', 'Theo mô hình giá trị hợp lý, lỗ giá trị năm 20X6 là bao nhiêu?', g2, [g2 + c / 40, g1, A(g1 - g2) || g2 * 2], `${$(v1)} − ${$(v2)}.`],
      ['Under the fair value model, what is the gain on sale?', 'Theo mô hình giá trị hợp lý, lãi khi bán là bao nhiêu?', sold - v2, [sold - c || c, sold, sold - c * 38 / 40], `${$(sold)} − ${$(v2)}.`],
      ['Under the cost model, what are the flats carried at on 31 December 20X6?', 'Theo mô hình giá gốc, giá trị ghi sổ ngày 31/12/20X6 là bao nhiêu?', c * 38 / 40, [v2, c, c * 39 / 40], `${$(c)} × 38/40.`]]];
  });

  FAM('B2', 'drug', () => {
    const a = ri(5, 20) * 10 * k, b = ri(10, 40) * 10 * k, mach = ri(5, 20) * 10 * k, c = b + mach / 5, u = ri(20, 50) * k, y1 = R(u * 0.2), rv = ri(1, 4) * 10 * k, leg = ri(1, 6) * 5 * k;
    return [`During 20X5 a drug company spent ${$(a)} looking for new substances. It also spent ${$(b)} on developing an approved medicine, all after every criterion was met. A machine costing ${$(mach)} (life 5 years) was used all year only on that development work. In 20X6 it paid ${$(leg)} to register a patent on the medicine and began sales. It expects to sell ${f(u)} boxes in total and sold ${f(y1)} in 20X6.`, `Năm 20X5 công ty dược chi ${$(a)} tìm hoạt chất mới và ${$(b)} phát triển một loại thuốc đã được duyệt, tất cả sau khi đủ mọi tiêu chí. Máy ${$(mach)} (dùng 5 năm) cả năm chỉ phục vụ việc phát triển này. Năm 20X6 công ty trả ${$(leg)} đăng ký bằng sáng chế cho thuốc và bắt đầu bán. Dự kiến bán tổng ${f(u)} hộp, năm 20X6 bán ${f(y1)}.`, [
      ['What is expensed as research in 20X5?', 'Chi phí nghiên cứu ghi vào lãi lỗ năm 20X5 là bao nhiêu?', a, [a + b, b, a + mach / 5], `The search for new substances: ${$(a)}.`, `Việc tìm hoạt chất mới: ${$(a)}.`],
      ['How much is capitalised as development in 20X5?', 'Vốn hóa bao nhiêu chi phí phát triển năm 20X5?', c, [b, b + mach, c + a], `${$(b)} + ${$(mach)} ÷ 5.`],
      ['What does the intangible asset cost in total once the patent is registered?', 'Tổng nguyên giá tài sản vô hình sau khi đăng ký bằng sáng chế là bao nhiêu?', c + leg, [c, c + leg + a, b + leg], `${$(c)} + ${$(leg)}.`],
      ['What is amortisation in 20X6, based on units sold?', 'Phân bổ năm 20X6 theo số lượng bán là bao nhiêu?', R((c + leg) * 0.2), [R((c + leg) / 10), R(c * 0.2), R((c + leg) * 0.8)], `${$(c + leg)} × ${f(y1)}/${f(u)}.`],
      ['What is the carrying amount of the machine at the end of 20X5?', 'Giá trị ghi sổ của máy cuối năm 20X5 là bao nhiêu?', mach * 0.8, [mach, mach / 5, 0], `${$(mach)} × 4/5.`]]];
  });

  FAM('B3', 'reval', () => {
    const c = ri(20, 50) * 20 * k, up = ri(3, 9) * 10 * k, v = c + up, fall = up + ri(3, 9) * 10 * k, life = pick([10, 20]), small = R(up * 0.6 / k) * k, prof = ri(30, 60) * 10 * k;
    return [`A theatre carried at ${$(v)} has a revaluation surplus of ${$(up)} and ${life} years left. Damage in a storm cuts its recoverable amount to ${$(v - fall)}. Profit before this is ${$(prof)}. No transfers are made from the surplus. Ignore tax.`, `Nhà hát có giá trị ghi sổ ${$(v)}, thặng dư đánh giá lại ${$(up)}, còn dùng ${life} năm. Bão làm giá trị có thể thu hồi còn ${$(v - fall)}. Lợi nhuận trước khoản này ${$(prof)}. Không chuyển thặng dư. Bỏ qua thuế.`, [
      ['What is the total impairment loss?', 'Tổng lỗ suy giảm là bao nhiêu?', fall, [fall - up, up, v - fall], `${$(v)} − ${$(v - fall)}.`],
      ['How much goes to other comprehensive income?', 'Ghi vào OCI bao nhiêu?', up, [fall, fall - up, up / 2], `The surplus on this asset: ${$(up)}.`, `Thặng dư của tài sản này: ${$(up)}.`],
      ['What is profit after the impairment?', 'Lợi nhuận sau suy giảm là bao nhiêu?', prof - fall + up, [prof - fall, prof - up, prof], `${$(prof)} − (${$(fall)} − ${$(up)}).`],
      ['What is depreciation in the next full year?', 'Khấu hao năm đủ tiếp theo là bao nhiêu?', R((v - fall) / life), [R(v / life), R(c / life), R(fall / life)], `${$(v - fall)} ÷ ${life}.`],
      [`If the loss had been only ${$(small)}, what surplus would be left?`, `Nếu lỗ chỉ là ${$(small)} thì thặng dư còn lại bao nhiêu?`, up - small, [small, up, 0], `${$(up)} − ${$(small)}.`]]];
  });

  FAM('B4', 'software', () => {
    const lic = ri(20, 60) * k, sup = ri(5, 15) * 2 * k, tr = ri(2, 6) * k, tot = lic + sup + tr, pr = R(tot * 0.9), y = 2, bon = ri(2, 6) * k;
    return [`A software firm sells a package for ${$(pr)}: a program usually sold for ${$(lic)}, two years of support usually ${$(sup)} and a training day usually ${$(tr)}. The program and training were delivered on 1 July. Support started that day. The customer paid the full price on 1 July. The year ends 31 December.`, `Công ty phần mềm bán gói ${$(pr)}: phần mềm giá lẻ ${$(lic)}, hai năm hỗ trợ giá lẻ ${$(sup)}, một ngày đào tạo giá lẻ ${$(tr)}. Phần mềm và đào tạo được giao ngày 1/7, hỗ trợ bắt đầu cùng ngày. Khách trả đủ ngày 1/7. Năm kết thúc 31/12.`, [
      ['What discount does the package give?', 'Gói này giảm giá bao nhiêu?', tot - pr, [pr, R(tot * 0.2), sup], `${$(tot)} − ${$(pr)}.`],
      ['How much revenue comes from the program?', 'Doanh thu từ phần mềm là bao nhiêu?', R(lic * 0.9), [lic, R(pr / 3), R(lic * 0.8)], `${$(pr)} × ${f(lic)}/${f(tot)}.`],
      ['How much support revenue is recognised this year?', 'Doanh thu hỗ trợ ghi nhận năm nay là bao nhiêu?', R(sup * 0.9 / 4), [R(sup * 0.9), R(sup * 0.9 / 2), R(sup / 4)], `${$(pr)} × ${f(sup)}/${f(tot)} × 6/24.`],
      ['What is total revenue this year?', 'Tổng doanh thu năm nay là bao nhiêu?', R((lic + tr) * 0.9 + sup * 0.9 / 4), [pr, R((lic + tr) * 0.9), R(lic + tr + sup / 4)], `${$(R((lic + tr) * 0.9))} + ${$(R(sup * 0.9 / 4))}.`],
      ['What contract liability is there at the year end?', 'Nợ phải trả theo hợp đồng cuối năm là bao nhiêu?', R(sup * 0.9 * 0.75), [R(sup * 0.75), R(sup * 0.9 / 4), R(sup * 0.9)], `${$(pr)} × ${f(sup)}/${f(tot)} × 18/24.`],
      ['How much of that contract liability is current?', 'Phần ngắn hạn của khoản đó là bao nhiêu?', R(sup * 0.9 / 2), [R(sup * 0.9 * 0.75), R(sup * 0.9 / 4), R(sup / 2)], `12 of the 18 months left: ${$(pr)} × ${f(sup)}/${f(tot)} × 12/24.`, `12 trong 18 tháng còn lại: ${$(pr)} × ${f(sup)}/${f(tot)} × 12/24.`]]];
  });
  FAM('B4', 'market', () => {
    const n = ri(4, 20) * 100, p = ri(20, 60), cm = pick([10, 15, 20]), own = ri(5, 25) * k, oc = R(own * 0.6), cr = ri(20, 60) * k, cp = R(cr * 1.1), late = ri(1, 5) * k;
    return [`An online shop sold ${f(n)} lamps for other makers at ${$(p)} each and keeps ${cm}% commission. The makers set the price and handle returns. It also sold its own goods for ${$(own)} (cost ${$(oc)}). A customer bought furniture and will pay ${$(cp)} in one year; the cash price is ${$(cr)}. Another ${$(late)} was received for orders that will be sent next month.`, `Cửa hàng online bán hộ ${f(n)} đèn cho nhà sản xuất, giá ${$(p)}, giữ hoa hồng ${cm}%. Nhà sản xuất định giá và xử lý trả hàng. Cửa hàng cũng bán hàng của mình được ${$(own)} (giá vốn ${$(oc)}). Một khách mua nội thất, sau một năm trả ${$(cp)}; giá trả ngay ${$(cr)}. Nhận thêm ${$(late)} cho đơn hàng tháng sau mới gửi.`, [
      ['What revenue comes from the lamps?', 'Doanh thu từ đèn là bao nhiêu?', R(n * p * cm / 100), [n * p, R(n * p * (100 - cm) / 100), R(n * p * cm / 200)], `${f(n)} × ${$(p)} × ${cm}%.`],
      ['How much must be passed on to the makers?', 'Phải chuyển cho nhà sản xuất bao nhiêu?', R(n * p * (100 - cm) / 100), [n * p, R(n * p * cm / 100), 0], `${f(n)} × ${$(p)} × ${100 - cm}%.`],
      ['What revenue is recognised for the furniture?', 'Doanh thu nội thất ghi nhận là bao nhiêu?', cr, [cp, cp - cr, R(cr * 0.9)], `The cash price, ${$(cr)}. The rest is interest.`, `Giá trả ngay ${$(cr)}. Phần còn lại là lãi.`],
      ['What finance income arises over the year on the furniture?', 'Thu nhập tài chính trong năm từ khoản nội thất là bao nhiêu?', cp - cr, [cp, cr, R((cp - cr) / 2)], `${$(cp)} − ${$(cr)}.`],
      ['What is total revenue from all four items now?', 'Tổng doanh thu hiện tại từ cả bốn khoản là bao nhiêu?', R(n * p * cm / 100) + own + cr, [n * p + own + cr, R(n * p * cm / 100) + own + cr + late, R(n * p * cm / 100) + own + cp], `${$(R(n * p * cm / 100))} + ${$(own)} + ${$(cr)}.`]]];
  });

  FAM('B5', 'jobs', () => {
    const j = ri(10, 40), g = ri(2, 6) * k * 3, t = j * g, w = ri(15, 30) * k, m = pick([3, 6, 9]), lost = ri(1, 4), eq = ri(4, 12) * 10 * k, eg = R(eq * 0.4);
    return [`On 1 January 20X5 the government agreed to pay a firm ${$(g)} for each of ${j} new jobs, spread evenly over three years, as long as the jobs last. Each worker costs ${$(w)} a year. All ${j} started on that day. On the same date it received ${$(eg)} towards equipment costing ${$(eq)} with a life of 8 years, shown by the netting method.`, `Ngày 1/1/20X5 nhà nước đồng ý trả ${$(g)} cho mỗi việc làm mới trong ${j} việc, phân đều ba năm, miễn là việc làm được duy trì. Mỗi nhân viên tốn ${$(w)}/năm. Cả ${j} người bắt đầu ngay ngày đó. Cùng ngày công ty nhận ${$(eg)} hỗ trợ mua thiết bị ${$(eq)}, dùng 8 năm, theo phương pháp ghi giảm tài sản.`, [
      ['What is the total grant for jobs?', 'Tổng trợ cấp việc làm là bao nhiêu?', t, [g, t / 3, t + eg], `${j} × ${$(g)}.`],
      ['How much job grant is recognised in 20X5?', 'Trợ cấp việc làm ghi nhận năm 20X5 là bao nhiêu?', t / 3, [t, t / 2, g], `${$(t)} ÷ 3.`],
      ['What is the net wage cost for these jobs in 20X5?', 'Chi phí lương thuần của các việc làm này năm 20X5 là bao nhiêu?', j * w - t / 3, [j * w, j * w - t, j * w + t / 3], `${j} × ${$(w)} − ${$(t / 3)}.`],
      ['What is depreciation on the equipment in 20X5?', 'Khấu hao thiết bị năm 20X5 là bao nhiêu?', (eq - eg) / 8, [eq / 8, eg / 8, eq - eg], `(${$(eq)} − ${$(eg)}) ÷ 8.`],
      ['What is the equipment carried at on 31 December 20X5?', 'Giá trị ghi sổ thiết bị ngày 31/12/20X5 là bao nhiêu?', (eq - eg) * 7 / 8, [eq * 7 / 8, eq - eg, eq - eg - eq / 8], `(${$(eq)} − ${$(eg)}) × 7/8.`]]];
  });

  FAM('B6', 'conv', () => {
    const F = ri(10, 60) * 50 * k, c = pick([4, 5, 6]), m = c + pick([2, 3, 4]), a = U.af(m / 100, 3), d = U.df(m / 100, 3), pi = R(F * c / 100 * a), pp = R(F * d), L = pi + pp, i1 = R(L * m / 100);
    return [`On 1 January 20X5 a company issued ${c}% convertible loan notes at par for ${$(F)}. They can be redeemed at par after three years or changed into shares. Similar notes without conversion pay ${m}%. At ${m}% the three-year annuity factor is ${a} and the year 3 factor is ${d}.`, `Ngày 1/1/20X5 công ty phát hành trái phiếu chuyển đổi ${c}% theo mệnh giá ${$(F)}. Sau ba năm hoàn trả theo mệnh giá hoặc đổi thành cổ phiếu. Trái phiếu tương tự không chuyển đổi có lãi ${m}%. Với ${m}%, hệ số niên kim ba năm ${a}, hệ số năm 3 là ${d}.`, [
      ['What is the present value of the interest payments?', 'Giá trị hiện tại của các khoản lãi là bao nhiêu?', pi, [R(F * c / 100 * 3), R(F * m / 100 * a), R(F * c / 100)], `${$(F)} × ${c}% × ${a}.`],
      ['What is the present value of the repayment?', 'Giá trị hiện tại của khoản hoàn trả gốc là bao nhiêu?', pp, [F, R(F * a / 3), F - pi], `${$(F)} × ${d}.`],
      ['What is the liability part at issue?', 'Phần nợ khi phát hành là bao nhiêu?', L, [F, pp, F - L], `${$(pi)} + ${$(pp)}.`],
      ['What is the equity part?', 'Phần vốn chủ là bao nhiêu?', F - L, [L, pi, F - pp], `${$(F)} − ${$(L)}.`],
      ['What is the finance cost for 20X5?', 'Chi phí tài chính năm 20X5 là bao nhiêu?', i1, [R(F * c / 100), R(F * m / 100), R(L * c / 100)], `${$(L)} × ${m}%.`],
      ['What is the liability at 31 December 20X5?', 'Phần nợ ngày 31/12/20X5 là bao nhiêu?', L + i1 - R(F * c / 100), [L + i1, L, F], `${$(L)} + ${$(i1)} − ${$(R(F * c / 100))}.`]]];
  });
  FAM('B6', 'credit', () => {
    const a = ri(20, 60) * k * 10, b = ri(5, 20) * k * 10, c = ri(1, 5) * k * 10, o = ri(5, 30) * 200, wo = ri(1, 6) * k, need = R(a * 0.01 + b * 0.05 + c * 0.4), fac = R((a + b + c) * 0.9);
    return [`At the year end customers owe ${$(a)} that is not yet due, ${$(b)} up to 60 days late and ${$(c)} more than 60 days late. The company expects to lose 1%, 5% and 40% of these. The allowance brought forward was ${$(o)}. A further debt of ${$(wo)}, not in these figures, was found to be lost for good and nothing had been set aside for it.`, `Cuối năm khách nợ ${$(a)} chưa đến hạn, ${$(b)} trễ đến 60 ngày và ${$(c)} trễ trên 60 ngày. Công ty dự kiến mất 1%, 5% và 40% các khoản này. Dự phòng đầu kỳ ${$(o)}. Có thêm khoản nợ ${$(wo)}, chưa gồm trong số trên, xác định mất hẳn và chưa được lập dự phòng.`, [
      ['What allowance is needed at the year end?', 'Cần dự phòng bao nhiêu vào cuối năm?', need, [R((a + b + c) * 0.05), R(c * 0.4), need + wo], `${$(a)} × 1% + ${$(b)} × 5% + ${$(c)} × 40%.`],
      ['At what amount are receivables shown?', 'Phải thu trình bày bao nhiêu?', a + b + c - need, [a + b + c, a + b, a + b + c - o], `${$(a + b + c)} − ${$(need)}.`],
      [`What is the total charge${need + wo - o < 0 ? ' (enter a credit as a negative)' : ''} to profit or loss?`, `Tổng chi phí ghi vào lãi lỗ là bao nhiêu${need + wo - o < 0 ? ' (khoản ghi có nhập số âm)' : ''}?`, need - o + wo, [need + wo, need, wo], `${$(need)} − ${$(o)} + ${$(wo)}.`],
      [`The company could sell all these receivables to a bank for ${$(fac)} with no recourse. What amount would then be derecognised, before any allowance?`, `Công ty có thể bán toàn bộ khoản phải thu này cho ngân hàng lấy ${$(fac)}, không truy đòi. Khi đó dừng ghi nhận bao nhiêu, trước dự phòng?`, a + b + c, [fac, a + b + c - fac, 0], `All of them: ${$(a)} + ${$(b)} + ${$(c)}.`, `Toàn bộ: ${$(a)} + ${$(b)} + ${$(c)}.`]]];
  });

  FAM('B7', 'slb', () => {
    const ca = ri(20, 50) * 40 * k, fv = ca + ri(5, 20) * 40 * k, sh_ = pick([0.25, 0.4, 0.5]), L = fv * sh_, r = pick([5, 6, 8]), g = fv - ca, n = pick([5, 10]);
    return [`A hotel chain sold a hotel carried at ${$(ca)} for its fair value of ${$(fv)} and leased it back for ${n} years. The sale meets IFRS 15. The present value of the lease payments is ${$(L)} at ${r}%.`, `Chuỗi khách sạn bán một khách sạn giá trị ghi sổ ${$(ca)} theo giá trị hợp lý ${$(fv)} và thuê lại ${n} năm. Giao dịch bán đạt IFRS 15. Giá trị hiện tại các khoản thuê ${$(L)} với lãi suất ${r}%.`, [
      ['What proportion of the hotel\'s value does the seller keep?', 'Bên bán giữ lại bao nhiêu phần trăm giá trị khách sạn?', sh_ * 100, [100 - sh_ * 100 === sh_ * 100 ? 75 : 100 - sh_ * 100, R(L / ca * 100, 1), 100], `${$(L)} ÷ ${$(fv)}.`, null, pc],
      ['At what amount is the right-of-use asset recorded?', 'Tài sản quyền sử dụng ghi bao nhiêu?', ca * sh_, [L, ca, ca - ca * sh_ === ca * sh_ ? fv : ca - ca * sh_], `${$(ca)} × ${f(L)}/${f(fv)}.`],
      ['What gain is recognised at once?', 'Lãi ghi nhận ngay là bao nhiêu?', g * (1 - sh_), [g, g * sh_ === g * (1 - sh_) ? g * 1.5 : g * sh_, fv - L], `(${$(fv)} − ${$(ca)}) × (1 − ${f(L)}/${f(fv)}).`],
      ['What is depreciation on the right-of-use asset in the first year?', 'Khấu hao tài sản quyền sử dụng năm đầu là bao nhiêu?', R(ca * sh_ / n), [R(L / n), R(ca / n), R(ca * sh_ / n / 2)], `${$(ca * sh_)} ÷ ${n}.`],
      ['What is first-year interest on the lease liability, if payments are at the end of each year?', 'Lãi năm đầu của nợ thuê là bao nhiêu nếu trả cuối mỗi năm?', R(L * r / 100), [R(fv * r / 100), R(ca * sh_ * r / 100), R(L * r / 200)], `${$(L)} × ${r}%.`],
      ['Had the sale not met IFRS 15, what loan would be recorded?', 'Nếu giao dịch bán không đạt IFRS 15, khoản vay ghi bao nhiêu?', fv, [ca, L, g], `The full proceeds of ${$(fv)}.`, `Toàn bộ tiền nhận ${$(fv)}.`]]];
  });

  FAM('B8', 'claims', () => {
    const n = ri(2, 9) * k, p1 = ri(5, 10), p2 = ri(1, 4), c1 = ri(2, 6) * 10, c2 = ri(10, 25) * 10, wt = R(n * (p1 * c1 + p2 * c2) / 100), cl = ri(2, 9) * 10 * k, lf = ri(1, 5) * k, ins = R(cl * 0.7), dr = ri(3, 9) * 10 * k;
    return [`A bicycle maker sold ${f(n)} bikes with a one-year warranty. It expects ${p1}% to need a small repair of ${$(c1)} and ${p2}% a large one of ${$(c2)}. An injured rider will probably win ${$(cl)}, with ${$(lf)} of legal fees still to be paid for the case. An insurer has confirmed that it will refund ${$(ins)}. After the year end, a fire caused ${$(dr)} of damage.`, `Hãng xe đạp bán ${f(n)} xe bảo hành một năm. Dự kiến ${p1}% cần sửa nhỏ ${$(c1)} và ${p2}% cần sửa lớn ${$(c2)}. Một khách bị thương nhiều khả năng thắng kiện ${$(cl)}, còn phải trả ${$(lf)} phí luật sư cho vụ này. Bảo hiểm đã xác nhận hoàn ${$(ins)}. Sau cuối năm, hỏa hoạn gây thiệt hại ${$(dr)}.`, [
      ['What warranty provision is needed?', 'Cần dự phòng bảo hành bao nhiêu?', wt, [R(n * p1 * c1 / 100), R(n * (c1 + c2) * p1 / 100), R(wt / 2)], `${f(n)} × ${p1}% × ${$(c1)} + ${f(n)} × ${p2}% × ${$(c2)}.`],
      ['What provision is needed for the injury case, with its fees?', 'Cần dự phòng bao nhiêu cho vụ thương tích, gồm phí?', cl + lf, [cl, cl + lf - ins, lf], `${$(cl)} + ${$(lf)}. The refund is not deducted.`, `${$(cl)} + ${$(lf)}. Không trừ khoản hoàn bảo hiểm.`],
      ['What asset is recorded for the insurer?', 'Ghi tài sản bao nhiêu cho khoản bảo hiểm?', ins, [0, cl, cl - ins], `The confirmed refund of ${$(ins)}.`, `Khoản hoàn đã xác nhận ${$(ins)}.`],
      ['What is the net charge to profit or loss for the injury case?', 'Chi phí thuần ghi vào lãi lỗ của vụ thương tích là bao nhiêu?', cl + lf - ins, [cl + lf, cl - ins, cl], `${$(cl + lf)} − ${$(ins)}.`],
      ['What are total provisions at the year end?', 'Tổng dự phòng cuối năm là bao nhiêu?', wt + cl + lf, [wt + cl + lf + dr, wt + cl + lf - ins, wt + cl], `${$(wt)} + ${$(cl + lf)}. The fire came later and is only disclosed.`, `${$(wt)} + ${$(cl + lf)}. Hỏa hoạn xảy ra sau, chỉ thuyết minh.`]]];
  });

  FAM('B9', 'mill', () => {
    const c = ri(20, 60) * k, dm = ri(3, 9) * k, rp = ri(3, 9) * 100, sp = dm - ri(4, 15) * 100, cons = ri(2, 6) * k, held = ri(1, 5) * k, tr = ri(2, 9) * k, o = ri(20, 50) * k, pu = ri(100, 300) * k, down = dm - sp + rp;
    const cl = c - down + cons - held + tr;
    return [`A count finds inventory costing ${$(c)}. This includes damaged cloth that cost ${$(dm)} and can be sold for ${$(sp)} after repairs of ${$(rp)}, and goods of ${$(held)} that belong to another trader. It leaves out goods costing ${$(cons)} sent to a shop on sale or return and still unsold, and goods of ${$(tr)} that already belong to the company but are on a ship. Opening inventory was ${$(o)}. Purchases, including the goods at sea, were ${$(pu)}.`, `Kiểm kê thấy hàng giá gốc ${$(c)}. Trong đó có vải hỏng giá gốc ${$(dm)}, bán được ${$(sp)} sau khi sửa ${$(rp)}, và hàng ${$(held)} của người khác. Chưa tính hàng ${$(cons)} gửi cửa hàng theo kiểu bán hoặc trả, chưa bán, và hàng ${$(tr)} đã thuộc công ty đang trên tàu. Tồn đầu kỳ ${$(o)}. Mua hàng, gồm cả hàng trên tàu, ${$(pu)}.`, [
      ['What is the net realisable value of the damaged cloth?', 'NRV của vải hỏng là bao nhiêu?', sp - rp, [sp, dm, sp + rp], `${$(sp)} − ${$(rp)}.`],
      ['What write-down is needed on the cloth?', 'Cần ghi giảm vải bao nhiêu?', down, [dm - sp, rp, sp - rp === down ? dm : sp - rp], `${$(dm)} − (${$(sp)} − ${$(rp)}).`],
      ['What is the correct closing inventory?', 'Tồn kho cuối kỳ đúng là bao nhiêu?', cl, [c, cl - tr, cl + held], `${$(c)} − ${$(down)} − ${$(held)} + ${$(cons)} + ${$(tr)}.`],
      ['What is cost of sales?', 'Giá vốn là bao nhiêu?', o + pu - cl, [o + pu, o + pu - c, pu - cl], `${$(o)} + ${$(pu)} − ${$(cl)}.`]]];
  });

  FAM('B10', 'mixed', () => {
    const r = pick([20, 25, 30]), pv = ri(3, 12) * 20 * k, ii = ri(2, 9) * 10 * k, dc = ri(4, 15) * 20 * k, ls = ri(3, 9) * 10 * k, rv = ri(4, 12) * 20 * k, q = x => R(x * r / 100);
    return [`At the first year end a new company has: a warranty provision of ${$(pv)}, allowed for tax when paid; interest receivable of ${$(ii)}, taxed when received; development costs of ${$(dc)} capitalised but already deducted for tax; a property revalued upwards by ${$(rv)}; and tax losses of ${$(ls)} that can be set against probable future profits. The tax rate is ${r}%.`, `Cuối năm đầu, công ty mới có: dự phòng bảo hành ${$(pv)}, được trừ thuế khi chi; lãi phải thu ${$(ii)}, chịu thuế khi nhận; chi phí phát triển ${$(dc)} đã vốn hóa nhưng đã trừ thuế; nhà đánh giá tăng ${$(rv)}; lỗ tính thuế ${$(ls)} có thể bù vào lợi nhuận tương lai có khả năng xảy ra. Thuế suất ${r}%.`, [
      ['What deferred tax asset comes from the provision?', 'Tài sản thuế hoãn lại từ dự phòng là bao nhiêu?', q(pv), [pv, q(pv + ii), pv - q(pv)], `${$(pv)} × ${r}%.`],
      ['What deferred tax liability comes from the interest and development costs together?', 'Thuế hoãn lại phải trả từ lãi phải thu và chi phí phát triển cộng lại là bao nhiêu?', q(ii + dc), [q(dc), q(ii), ii + dc], `(${$(ii)} + ${$(dc)}) × ${r}%.`],
      ['What deferred tax goes to other comprehensive income?', 'Thuế hoãn lại ghi vào OCI là bao nhiêu?', q(rv), [rv, q(rv + dc), rv - q(rv)], `${$(rv)} × ${r}%.`],
      ['What deferred tax asset comes from the losses?', 'Tài sản thuế hoãn lại từ lỗ là bao nhiêu?', q(ls), [ls, 0, q(ls + pv)], `${$(ls)} × ${r}%.`],
      ['What total deferred tax liability is there, before any offset against assets?', 'Tổng thuế hoãn lại phải trả trước khi bù trừ với tài sản là bao nhiêu?', q(ii + dc + rv), [q(ii + dc + rv - pv - ls), q(ii + dc), q(rv)], `(${$(ii)} + ${$(dc)} + ${$(rv)}) × ${r}%.`]]];
  });

  FAM('B11', 'stop', () => {
    const rv = ri(20, 60) * 10 * k, ex = rv + ri(3, 12) * 10 * k, ca = ri(20, 50) * 10 * k, fv = ca - ri(3, 12) * 10 * k, cs = ri(1, 4) * 5 * k, tx = pick([20, 25]), cont = ri(60, 150) * 10 * k, ls = ex - rv, rd = ca - fv + cs, bt = ls + rd;
    return [`A company is closing its only ferry business and selling its assets. In the year the ferries earned revenue of ${$(rv)} with costs of ${$(ex)}. Their assets are carried at ${$(ca)} and will be sold for ${$(fv)}, with selling costs of ${$(cs)}. The sale meets the held for sale rules. Profit after tax of the other businesses is ${$(cont)}. Losses save tax at ${tx}%.`, `Công ty đóng mảng phà duy nhất và bán tài sản. Trong năm mảng phà có doanh thu ${$(rv)}, chi phí ${$(ex)}. Tài sản có giá trị ghi sổ ${$(ca)}, sẽ bán ${$(fv)}, chi phí bán ${$(cs)}, đủ điều kiện giữ để bán. Lợi nhuận sau thuế của các mảng khác ${$(cont)}. Khoản lỗ giúp giảm thuế ${tx}%.`, [
      ['What is the trading loss of the ferries before tax?', 'Lỗ kinh doanh trước thuế của mảng phà là bao nhiêu?', ls, [ex, rv, ls + rd], `${$(ex)} − ${$(rv)}.`],
      ['What write-down is needed on the assets?', 'Cần ghi giảm tài sản bao nhiêu?', rd, [ca - fv, cs, fv - cs], `${$(ca)} − (${$(fv)} − ${$(cs)}).`],
      ['What single loss after tax is shown for the discontinued operation?', 'Lỗ sau thuế của hoạt động chấm dứt trình bày một số là bao nhiêu?', R(bt * (100 - tx) / 100), [bt, R(ls * (100 - tx) / 100), R(bt * tx / 100)], `(${$(ls)} + ${$(rd)}) × ${100 - tx}%.`],
      ['What is profit for the year?', 'Lợi nhuận trong năm là bao nhiêu?', cont - R(bt * (100 - tx) / 100), [cont, cont - bt, cont - R(ls * (100 - tx) / 100)], `${$(cont)} − ${$(R(bt * (100 - tx) / 100))}.`],
      ['At what amount are the ferry assets shown?', 'Tài sản mảng phà trình bày bao nhiêu?', fv - cs, [fv, ca, ca - cs], `${$(fv)} − ${$(cs)}.`]]];
  });

  FAM('B12', 'group', () => {
    const n = ri(20, 80) * 50 * k, tp = R(n * ri(40, 80) / 100), nci = R(tp * 0.1), rp = ri(2, 6) * 10 * k, e = tp - nci, buy = n * 0.1, m = pick([3, 6, 9]), w = n - buy * m / 12, pps = pick([3, 4, 6]), nx = n * 0.2, dps = ri(5, 15);
    return [`A group made a profit after tax of ${$(tp)}, of which ${$(nci)} belongs to the non-controlling interest. Redeemable preference dividends of ${$(rp)} were already charged in finance costs. There were ${f(n)} ordinary shares at the start of the year. The share price is $${pps}.00 and the ordinary dividend was ${dps} cents a share.`, `Tập đoàn có lợi nhuận sau thuế ${$(tp)}, trong đó ${$(nci)} thuộc NCI. Cổ tức ưu đãi hoàn lại ${$(rp)} đã ghi trong chi phí tài chính. Đầu năm có ${f(n)} cổ phiếu phổ thông. Giá cổ phiếu $${pps}.00, cổ tức phổ thông ${dps} cent mỗi cổ phiếu.`, [
      ['What earnings are used for basic EPS?', 'Lợi nhuận dùng tính EPS cơ bản là bao nhiêu?', e, [tp, e - rp, tp + rp], `${$(tp)} − ${$(nci)}.`],
      ['With no change in shares, what is basic EPS?', 'Nếu số cổ phiếu không đổi, EPS cơ bản là bao nhiêu?', R(e / n * 100, 1), [tp / n * 100, (e - rp) / n * 100, e / n * 50], `${$(e)} ÷ ${f(n)}.`, null, cents],
      [`If ${f(buy)} shares are bought back with ${m} months of the year left, what is the weighted average number?`, `Nếu mua lại ${f(buy)} cổ phiếu khi năm còn ${m} tháng, số bình quân là bao nhiêu?`, w, [n - buy, n, n + buy * m / 12], `${f(n)} − ${f(buy)} × ${m}/12.`, null, sh],
      [`If instead ${f(nx)} shares were issued at the start of the year to buy a company, what is basic EPS?`, `Nếu thay vào đó phát hành ${f(nx)} cổ phiếu đầu năm để mua công ty, EPS cơ bản là bao nhiêu?`, R(e / (n + nx) * 100, 1), [e / n * 100, tp / (n + nx) * 100, e / nx * 10], `${$(e)} ÷ (${f(n)} + ${f(nx)}).`, null, cents]]];
  });

  FAM('B13', 'trade', () => {
    const u = ri(5, 30) * 4 * k, r0 = 0.5, r1 = pick([0.6, 0.55]), r2 = pick([0.45, 0.4]), c = R(u * r0 * 0.6), dep = u * 0.25;
    return [`A company sold goods to a customer abroad for 〒${f(u)} when 〒1 = $${r0.toFixed(2)}. The goods cost ${$(c)}. The customer paid a quarter of the price at once and still owed the rest at the year end, when 〒1 = $${r1.toFixed(2)}. It paid next year when 〒1 = $${r2.toFixed(2)}.`, `Công ty bán hàng cho khách nước ngoài 〒${f(u)} khi 〒1 = $${r0.toFixed(2)}. Giá vốn ${$(c)}. Khách trả ngay một phần tư, phần còn lại đến cuối năm vẫn nợ, khi đó 〒1 = $${r1.toFixed(2)}. Năm sau khách trả khi 〒1 = $${r2.toFixed(2)}.`, [
      ['What revenue is recognised?', 'Doanh thu ghi nhận là bao nhiêu?', R(u * r0), [R(u * r1), u, R(u * 0.75 * r0)], `${f(u)} × ${r0.toFixed(2)}.`],
      ['What is the receivable at the year end?', 'Khoản phải thu cuối năm là bao nhiêu?', R(u * 0.75 * r1), [R(u * 0.75 * r0), R(u * r1), R(dep * r1)], `${f(u * 0.75)} × ${r1.toFixed(2)}.`],
      ['What exchange gain is recognised in the first year?', 'Lãi tỷ giá năm đầu là bao nhiêu?', R(u * 0.75 * (r1 - r0)), [R(u * (r1 - r0)), R(u * 0.75 * r1), R(dep * (r1 - r0))], `${f(u * 0.75)} × (${r1.toFixed(2)} − ${r0.toFixed(2)}).`],
      ['What exchange loss is recognised in the second year?', 'Lỗ tỷ giá năm sau là bao nhiêu?', R(u * 0.75 * (r1 - r2)), [R(u * 0.75 * (r0 - r2)), R(u * (r1 - r2)), R(u * 0.75 * r2)], `${f(u * 0.75)} × (${r1.toFixed(2)} − ${r2.toFixed(2)}).`],
      ['What is the total effect of this sale on profit over both years?', 'Tổng ảnh hưởng của lần bán này lên lợi nhuận cả hai năm là bao nhiêu?', R(u * r0) - c + R(u * 0.75 * (r2 - r0)), [R(u * r0) - c, R(u * r2) - c || c, R(u * r1) - c], `${$(R(u * r0))} − ${$(c)} − ${f(u * 0.75)} × (${r0.toFixed(2)} − ${r2.toFixed(2)}).`]]];
  });

  FAM('C1', 'trend', () => {
    const r1 = ri(20, 60) * 50 * k, g = pick([5, 10, 20]), r2 = r1 * (100 + g) / 100, m1 = ri(30, 40), m2 = m1 - ri(2, 6), g1 = R(r1 * m1 / 100), g2 = R(r2 * m2 / 100), o1 = R(r1 * 0.12), o2 = R(r2 * 0.1), c1 = R(r1 * 0.8), c2 = R(r2 * 0.9);
    return [`A restaurant group reports:${U.table(['', '20X5', '20X6'], [['Revenue', $(r1), $(r2)], ['Gross profit', $(g1), $(g2)], ['Operating profit', $(o1), $(o2)], ['Capital employed', $(c1), $(c2)]])[0]}`, `Tập đoàn nhà hàng báo cáo:${U.table(['', '20X5', '20X6'], [['Doanh thu', $(r1), $(r2)], ['Lợi nhuận gộp', $(g1), $(g2)], ['Lợi nhuận hoạt động', $(o1), $(o2)], ['Vốn sử dụng', $(c1), $(c2)]])[0]}`, [
      ['By what percentage did revenue grow?', 'Doanh thu tăng bao nhiêu phần trăm?', g, [R(g / (100 + g) * 100, 1), g + 5, R(r1 / r2 * 100, 1)], `${$(r2)} ÷ ${$(r1)} − 1.`, null, pc],
      ['What was the gross margin in 20X6?', 'Biên lợi nhuận gộp năm 20X6 là bao nhiêu?', R(g2 / r2 * 100, 1), [g1 / r1 * 100, o2 / r2 * 100, g2 / r1 * 100], `${$(g2)} ÷ ${$(r2)}.`, null, pc],
      ['What was ROCE in 20X6?', 'ROCE năm 20X6 là bao nhiêu?', R(o2 / c2 * 100, 1), [o1 / c1 * 100, g2 / c2 * 100, o2 / r2 * 100], `${$(o2)} ÷ ${$(c2)}.`, null, pc],
      ['What were operating expenses (between gross and operating profit) as a percentage of revenue in 20X6?', 'Chi phí hoạt động (giữa lợi nhuận gộp và hoạt động) chiếm bao nhiêu phần trăm doanh thu năm 20X6?', R((g2 - o2) / r2 * 100, 1), [(g1 - o1) / r1 * 100, (r2 - o2) / r2 * 100, g2 / r2 * 100], `(${$(g2)} − ${$(o2)}) ÷ ${$(r2)}.`, null, pc],
      ['What would operating profit have been in 20X6 at the 20X5 operating margin?', 'Lợi nhuận hoạt động 20X6 sẽ là bao nhiêu nếu giữ biên hoạt động 20X5?', R(r2 * 0.12), [o2, o1, R(r1 * 0.1)], `${$(r2)} × ${$(o1)} ÷ ${$(r1)}.`]]];
  });

  FAM('C2', 'close', () => {
    const inv = ri(10, 30) * 10 * k, rec = ri(10, 40) * 10 * k, cash = ri(2, 9) * 10 * k, pay = ri(15, 40) * 10 * k, push = R(pay * 0.3 / k) * k, fac = R(rec * 0.5), od = ri(2, 8) * 10 * k, ca = inv + rec + cash;
    return [`At 31 December a company shows inventory ${$(inv)}, receivables ${$(rec)}, cash ${$(cash)} and payables ${$(pay)} (its only current liabilities). In the last week it held back payments of ${$(push)} to suppliers that would normally have been made, and it sold ${$(fac)} of other receivables to a bank with full recourse for that amount, wrongly treating this as a sale. The cash balance is after both actions.`, `Ngày 31/12 công ty có tồn kho ${$(inv)}, phải thu ${$(rec)}, tiền ${$(cash)} và phải trả ${$(pay)} (toàn bộ nợ ngắn hạn). Tuần cuối công ty giữ lại ${$(push)} đáng ra trả nhà cung cấp, và bán ${$(fac)} phải thu khác cho ngân hàng có truy đòi toàn bộ, thu đúng số đó và ghi nhầm là bán. Số dư tiền là sau cả hai việc.`, [
      ['What is the reported current ratio?', 'Hệ số thanh toán hiện hành theo báo cáo là bao nhiêu?', R(ca / pay, 2), [(ca - inv) / pay, pay / ca, (inv + cash) / pay], `(${$(inv)} + ${$(rec)} + ${$(cash)}) ÷ ${$(pay)}.`, null, { unit: 'x', dp: 2 }],
      ['What would the cash balance have been without the delayed payments? (Enter an overdraft as a negative.)', 'Số dư tiền sẽ là bao nhiêu nếu không hoãn trả? (Thấu chi nhập số âm.)', cash - push, [cash, cash + push, cash - push - fac], `${$(cash)} − ${$(push)}.`],
      ['What should receivables be after correcting the sale to the bank?', 'Phải thu đúng sau khi sửa giao dịch với ngân hàng là bao nhiêu?', rec + fac, [rec, rec - fac, fac], `${$(rec)} + ${$(fac)}.`],
      ['What is the current ratio after correcting only the sale to the bank (the loan is current)?', 'Hệ số thanh toán hiện hành sau khi chỉ sửa giao dịch ngân hàng (khoản vay ngắn hạn) là bao nhiêu?', R((ca + fac) / (pay + fac), 2), [ca / (pay + fac), (ca + fac) / pay, ca / pay], `(${$(ca)} + ${$(fac)}) ÷ (${$(pay)} + ${$(fac)}).`, null, { unit: 'x', dp: 2 }]]];
  });
  FAM('C2', 'related', () => {
    const s = ri(20, 60) * 10 * k, mk = pick([10, 20, 25]), op = ri(40, 90) * 10 * k, rent = ri(2, 6) * 12 * k, mr = R(rent * 1.5), rev = s * 6, loan = ri(20, 60) * 10 * k;
    return [`Kestrel has revenue of ${$(rev)} and operating profit of ${$(op)}. It bought goods for ${$(s)} from its parent, which charged ${mk}% <b>less</b> than the market price. All the goods were sold. The parent also lets it use a warehouse for ${$(rent)} a year when the market rent is ${$(mr)}, and lent it ${$(loan)} without interest when the market rate is 6%. A buyer wants to know how it would do alone.`, `Kestrel có doanh thu ${$(rev)}, lợi nhuận hoạt động ${$(op)}. Công ty mua hàng ${$(s)} từ công ty mẹ, giá <b>thấp hơn</b> thị trường ${mk}%. Hàng đã bán hết. Công ty mẹ cho dùng kho ${$(rent)}/năm trong khi giá thị trường ${$(mr)}, và cho vay ${$(loan)} không lãi trong khi lãi thị trường 6%. Bên mua muốn biết nếu hoạt động độc lập thì sao.`, [
      ['What would the goods have cost at market price?', 'Số hàng đó theo giá thị trường là bao nhiêu?', R(s / (1 - mk / 100)), [R(s * (1 + mk / 100)), s, R(s * (1 - mk / 100))], `${$(s)} ÷ ${100 - mk}%.`],
      ['What would operating profit be at a market rent only (no other change)?', 'Lợi nhuận hoạt động là bao nhiêu nếu chỉ đổi sang giá thuê thị trường?', op - mr + rent, [op - mr, op + mr - rent, op], `${$(op)} − (${$(mr)} − ${$(rent)}).`],
      ['How much interest would it pay in a year on a normal loan?', 'Mỗi năm phải trả bao nhiêu lãi nếu vay bình thường?', R(loan * 0.06), [0, R(loan * 0.6), R(loan * 0.03)], `${$(loan)} × 6%.`],
      ['What is the reported operating margin?', 'Biên hoạt động theo báo cáo là bao nhiêu?', R(op / rev * 100, 1), [op / s * 10, (op - rent) / rev * 100, (op + rent) / rev * 100], `${$(op)} ÷ ${$(rev)}.`, null, pc]]];
  });

  FAM('C3', 'library', () => {
    const v0 = ri(40, 90) * k, v1 = R(v0 * pick([0.9, 1.1, 1.25])), c0 = v0 * ri(4, 8), c1 = R(c0 * pick([0.95, 1.05, 1.1])), bk = ri(20, 60) * k, ln = bk * ri(2, 5), st = ri(8, 25), hrs = ri(40, 60);
    return [`A town library had ${f(v0)} visits and costs of ${$(c0)} last year. This year it had ${f(v1)} visits and costs of ${$(c1)}. It owns ${f(bk)} books, which were lent ${f(ln)} times, has ${st} staff and opens ${hrs} hours a week for 50 weeks.`, `Thư viện thành phố năm trước có ${f(v0)} lượt khách, chi phí ${$(c0)}. Năm nay ${f(v1)} lượt, chi phí ${$(c1)}. Thư viện có ${f(bk)} cuốn sách, được mượn ${f(ln)} lần, ${st} nhân viên, mở ${hrs} giờ/tuần trong 50 tuần.`, [
      ['What is the cost per visit this year?', 'Chi phí mỗi lượt khách năm nay là bao nhiêu?', R(c1 / v1, 2), [c0 / v0, c1 / v0, c0 / v1], `${$(c1)} ÷ ${f(v1)}.`, null, { dp: 2 }],
      ['By what percentage did visits change? (Enter a fall as a negative.)', 'Lượt khách thay đổi bao nhiêu phần trăm? (Giảm nhập số âm.)', R((v1 / v0 - 1) * 100, 1), [(1 - v0 / v1) * 100, (c1 / c0 - 1) * 100, v1 / v0 * 100], `${f(v1)} ÷ ${f(v0)} − 1.`, null, pc],
      ['How many times was each book lent on average?', 'Trung bình mỗi cuốn được mượn mấy lần?', ln / bk, [R(bk / ln, 1), R(v1 / bk, 1), ln / bk + 1], `${f(ln)} ÷ ${f(bk)}.`, null, { unit: 'x', dp: 1 }],
      ['How many visits are there per opening hour?', 'Mỗi giờ mở cửa có bao nhiêu lượt khách?', R(v1 / (hrs * 50), 1), [v1 / hrs, v0 / (hrs * 50), v1 / (hrs * 52)], `${f(v1)} ÷ (${hrs} × 50).`, null, { unit: '', dp: 1 }],
      ['How many visits are there per member of staff?', 'Mỗi nhân viên phục vụ bao nhiêu lượt khách?', R(v1 / st), [R(v0 / st), R(v1 / hrs), R(ln / st)], `${f(v1)} ÷ ${st}.`, null, { unit: '' }]]];
  });

  FAM('D1', 'price', () => {
    const own = 80, sh_ = ri(2, 9) * 100 * k, bs = R(sh_ * 0.8), ex = pick([[1, 2], [1, 4], [3, 4]]), pp = ri(3, 8), iss = bs * ex[0] / ex[1], cs = bs * pick([0.5, 1]), dc = ri(5, 20) * 11 * k, pv = R(dc / 1.1), cc = ri(2, 9) * 10 * k, fee = ri(2, 8) * 5 * k, tot = iss * pp + cs + pv + cc;
    return [`P bought ${own}% of the ${f(sh_)} shares in S. For every ${ex[1]} S shares it gave ${ex[0]} new P share(s) with a market price of $${pp}.00. It also paid ${$(cs)} in cash, will pay ${$(dc)} in one year (cost of capital 10%) and may pay more if profits are high; the fair value of that promise is ${$(cc)}. Lawyers cost ${$(fee)}.`, `P mua ${own}% trong ${f(sh_)} cổ phiếu của S. Cứ ${ex[1]} cổ phiếu S đổi ${ex[0]} cổ phiếu mới của P, giá thị trường $${pp}.00. P còn trả ${$(cs)} tiền mặt, một năm sau trả ${$(dc)} (chi phí vốn 10%), và có thể trả thêm nếu lợi nhuận cao, giá trị hợp lý ${$(cc)}. Phí luật sư ${$(fee)}.`, [
      ['How many S shares did P buy?', 'P mua bao nhiêu cổ phiếu S?', bs, [sh_, sh_ - bs, iss === bs / 2 ? bs * 1.5 : bs / 2], `${f(sh_)} × ${own}%.`, null, sh],
      ['What is the value of the shares P issued?', 'Giá trị cổ phiếu P phát hành là bao nhiêu?', iss * pp, [bs * pp, sh_ * ex[0] / ex[1] * pp, iss], `${f(bs)} × ${ex[0]}/${ex[1]} × $${pp}.00.`],
      ['At what amount is the payment due in one year included?', 'Khoản trả sau một năm được tính bao nhiêu?', pv, [dc, dc - pv, R(dc * 0.8)], `${$(dc)} ÷ 1.1.`],
      ['What is the total consideration?', 'Tổng giá mua là bao nhiêu?', tot, [tot + fee, tot - pv + dc, tot - cc], `${$(iss * pp)} + ${$(cs)} + ${$(pv)} + ${$(cc)}. Lawyers are an expense.`, `${$(iss * pp)} + ${$(cs)} + ${$(pv)} + ${$(cc)}. Phí luật sư là chi phí.`],
      ['What finance cost arises on the later payment in the first year?', 'Chi phí tài chính năm đầu của khoản trả chậm là bao nhiêu?', dc - pv, [R(dc * 0.1), pv, dc], `${$(pv)} × 10%.`]]];
  });
  FAM('D1', 'sofp', () => {
    const pI = ri(10, 40) * 10 * k, sI = ri(5, 20) * 10 * k, pR = ri(15, 50) * 10 * k, sR = ri(8, 25) * 10 * k, pY = ri(10, 30) * 10 * k, sY = ri(5, 15) * 10 * k, ig = ri(2, 5) * 10 * k, u = ri(1, 6) * 2 * k, pP = ri(80, 200) * 10 * k, sP = ri(40, 90) * 10 * k, fa = ri(2, 9) * 10 * k, fd = R(fa * 0.2), pc_ = ri(3, 9) * 10 * k, sc = ri(1, 5) * 10 * k, git = ri(1, 5) * 2 * k;
    return [`P controls S (75%). Their own statements show:${U.table(['', 'P', 'S'], [['Property, plant and equipment', $(pP), $(sP)], ['Inventory', $(pI), $(sI)], ['Receivables', $(pR), $(sR)], ['Cash', $(pc_), $(sc)], ['Payables', $(pY), $(sY)]])[0]}S's plant was worth ${$(fa)} more than its books at acquisition and ${$(fd)} of that has since been depreciated. Unrealised profit in inventory is ${$(u)}. P's receivables include ${$(ig)} from S; S's payables show ${$(ig - git)} because ${$(git)} sent by S has not reached P.`, `P kiểm soát S (75%). BCTC riêng:${U.table(['', 'P', 'S'], [['TSCĐ hữu hình', $(pP), $(sP)], ['Tồn kho', $(pI), $(sI)], ['Phải thu', $(pR), $(sR)], ['Tiền', $(pc_), $(sc)], ['Phải trả', $(pY), $(sY)]])[0]}Khi mua, máy của S có giá trị cao hơn sổ sách ${$(fa)}, đến nay đã khấu hao ${$(fd)} phần đó. Lãi chưa thực hiện trong tồn kho ${$(u)}. Phải thu của P gồm ${$(ig)} từ S; phải trả của S ghi ${$(ig - git)} vì ${$(git)} S gửi chưa đến P.`, [
      ['What is consolidated property, plant and equipment?', 'TSCĐ hữu hình hợp nhất là bao nhiêu?', pP + sP + fa - fd, [pP + sP, pP + sP + fa, R(pP + sP * 0.75 + fa - fd)], `${$(pP)} + ${$(sP)} + ${$(fa)} − ${$(fd)}.`],
      ['What is consolidated inventory?', 'Tồn kho hợp nhất là bao nhiêu?', pI + sI - u, [pI + sI, pI + sI + u, R(pI + sI * 0.75 - u)], `${$(pI)} + ${$(sI)} − ${$(u)}.`],
      ['What are consolidated receivables?', 'Phải thu hợp nhất là bao nhiêu?', pR + sR - ig, [pR + sR, pR + sR - ig + git, R(pR + sR * 0.75 - ig)], `${$(pR)} + ${$(sR)} − ${$(ig)}.`],
      ['What is consolidated cash?', 'Tiền hợp nhất là bao nhiêu?', pc_ + sc + git, [pc_ + sc, pc_ + sc - git, R(pc_ + sc * 0.75)], `${$(pc_)} + ${$(sc)} + ${$(git)}.`],
      ['What are consolidated payables?', 'Phải trả hợp nhất là bao nhiêu?', pY + sY - ig + git, [pY + sY, pY + sY - ig, pY + sY + git], `${$(pY)} + ${$(sY)} − ${$(ig - git)}.`]]];
  });

  FAM('D2', 'asset', () => {
    const g = ri(2, 9) * 10 * k, n = pick([4, 5]), m = pick([6, 9, 3]), pc1 = ri(100, 300) * 10 * k, sc1 = ri(50, 150) * 10 * k, ig = ri(3, 9) * 10 * k, u = R(ig * 0.25), od = ri(1, 4) * 5 * k;
    return [`P owns 80% of S all year. ${m} months before the year end S sold a machine to P, making a profit of ${$(g)}; it has ${n} years of life left from that date. P's cost of sales is ${$(pc1)} and S's ${$(sc1)}. Goods costing ${$(ig - u)} were sold by P to S for ${$(ig)} and are all still in inventory. Last year's closing inventory held unrealised profit of ${$(od)}, and those goods have since been sold outside. Depreciation is in cost of sales, but the profit on the machine is in other income.`, `P sở hữu 80% S cả năm. ${m} tháng trước cuối năm S bán máy cho P, lãi ${$(g)}; máy còn dùng ${n} năm từ ngày đó. Giá vốn của P ${$(pc1)}, của S ${$(sc1)}. P bán cho S hàng giá gốc ${$(ig - u)} với giá ${$(ig)}, còn tồn toàn bộ. Tồn cuối năm trước có lãi chưa thực hiện ${$(od)}, nay đã bán ra ngoài. Khấu hao nằm trong giá vốn, lãi bán máy nằm trong thu nhập khác.`, [
      ['By how much is depreciation reduced in the group accounts this year?', 'Khấu hao trên BCTC hợp nhất năm nay giảm bao nhiêu?', R(g / n * m / 12), [R(g / n), g, R(g / n * m / 24)], `${$(g)} ÷ ${n} × ${m}/12.`],
      ['What is the net reduction in group profit from the machine?', 'Lợi nhuận tập đoàn giảm thuần bao nhiêu từ việc bán máy?', g - R(g / n * m / 12), [g, R(g / n * m / 12), g - R(g / n)], `${$(g)} − ${$(R(g / n * m / 12))}.`],
      ['What profit was made on the goods still in inventory?', 'Lãi trong số hàng còn tồn là bao nhiêu?', u, [ig, ig - u, od === u ? u * 2 : od], `${$(ig)} − ${$(ig - u)}.`],
      ['What is consolidated cost of sales?', 'Giá vốn hợp nhất là bao nhiêu?', pc1 + sc1 - ig + u - od - R(g / n * m / 12), [pc1 + sc1 - ig, pc1 + sc1 - ig + u, pc1 + sc1 + u - od], `${$(pc1)} + ${$(sc1)} − ${$(ig)} + ${$(u)} − ${$(od)} − ${$(R(g / n * m / 12))}.`],
      ['By how much does the machine sale reduce the profit of the non-controlling interest?', 'Việc bán máy làm lợi nhuận NCI giảm bao nhiêu?', R((g - R(g / n * m / 12)) * 0.2), [g - R(g / n * m / 12), R(g * 0.2), R((g - R(g / n * m / 12)) * 0.8)], `(${$(g)} − ${$(R(g / n * m / 12))}) × 20%.`]]];
  });

  FAM('D3', 'part', () => {
    const cost = ri(30, 60) * 10 * k, na = cost + ri(5, 30) * 10 * k, gw = ri(3, 12) * 10 * k, nci = R((na + gw) * 0.2 / k) * k, cv = na + gw - nci, pr = R(cv * 0.75 / k) * k + ri(3, 9) * 10 * k, kept = R(cv * 0.3 / k) * k, tx = 20;
    return [`P owned 80% of S, which cost ${$(cost)}. It sold most of its shares for ${$(pr)} and kept 25% of S, worth ${$(kept)}, with significant influence. On that date S's net assets were ${$(na)}, goodwill ${$(gw)} and the non-controlling interest ${$(nci)}. The tax rate is ${tx}%. S later made a profit of ${$(100 * k)} before the year end.`, `P sở hữu 80% S, giá mua ${$(cost)}. P bán phần lớn cổ phần được ${$(pr)} và giữ 25% S, trị giá ${$(kept)}, còn ảnh hưởng đáng kể. Ngày đó tài sản thuần của S ${$(na)}, goodwill ${$(gw)}, NCI ${$(nci)}. Thuế suất ${tx}%. Từ đó đến cuối năm S lãi ${$(100 * k)}.`, [
      ['What amount is derecognised for S, net of the non-controlling interest?', 'Giá trị dừng ghi nhận của S, trừ NCI, là bao nhiêu?', cv, [na + gw, na, na + gw + nci], `${$(na)} + ${$(gw)} − ${$(nci)}.`],
      ['What is the group gain on losing control?', 'Lãi của tập đoàn khi mất kiểm soát là bao nhiêu?', pr + kept - cv, [pr - cv === pr + kept - cv ? kept : pr + kept, pr + kept - cost, pr + kept - na - gw], `${$(pr)} + ${$(kept)} − ${$(cv)}.`],
      ['At what amount does the investment in associate start?', 'Khoản đầu tư công ty liên kết bắt đầu từ bao nhiêu?', kept, [R(cost * 0.25 / 0.8), R(na * 0.25), 0], `The fair value of the 25% kept: ${$(kept)}.`, `Giá trị hợp lý của 25% giữ lại: ${$(kept)}.`],
      ['What is the investment in associate at the year end?', 'Khoản đầu tư công ty liên kết cuối năm là bao nhiêu?', kept + 25 * k, [kept, kept + 100 * k, kept + 80 * k], `${$(kept)} + ${$(100 * k)} × 25%.`]]];
  });
  FAM('D3', 'ops', () => {
    const cr = ri(60, 120) * 10 * k, cp = R(cr * 0.15), sr = ri(20, 50) * 12 * k, spf = R(sr * 0.1), m = pick([6, 9]), g = ri(3, 15) * 10 * k, na = ri(30, 60) * 10 * k, csh = ri(1, 5) * 10 * k, pr = na + ri(5, 15) * 10 * k;
    const y = R(spf * m / 12);
    return [`On the last day of month ${m} a group sold Sparrow, its only airline, which is a discontinued operation. For the year the other businesses have revenue of ${$(cr)} and profit of ${$(cp)}. Sparrow earned revenue of ${$(sr)} and profit of ${$(spf)} at a yearly rate, spread evenly. It was owned 100%. Sale proceeds were ${$(pr)} in cash; Sparrow's net assets of ${$(na)} included cash of ${$(csh)}. No goodwill was left. Ignore tax.`, `Ngày cuối tháng thứ ${m}, tập đoàn bán Sparrow, hãng bay duy nhất, là hoạt động chấm dứt. Cả năm các mảng khác có doanh thu ${$(cr)}, lợi nhuận ${$(cp)}. Sparrow có doanh thu ${$(sr)}, lợi nhuận ${$(spf)} tính theo cả năm, đều trong năm, sở hữu 100%. Tiền bán ${$(pr)}; tài sản thuần của Sparrow ${$(na)}, gồm tiền ${$(csh)}. Không còn goodwill. Bỏ qua thuế.`, [
      ['What revenue is shown at the top of the statement of profit or loss?', 'Doanh thu ở dòng đầu báo cáo lãi lỗ là bao nhiêu?', cr, [cr + sr, R(cr + sr * m / 12), sr], `Only continuing businesses: ${$(cr)}.`, `Chỉ hoạt động tiếp tục: ${$(cr)}.`],
      ['What is the gain on disposal?', 'Lãi thanh lý là bao nhiêu?', pr - na, [pr, pr - na - csh || csh, pr - na + csh], `${$(pr)} − ${$(na)}.`],
      ['What single figure is shown for the discontinued operation?', 'Hoạt động chấm dứt trình bày một số là bao nhiêu?', y + pr - na, [y, pr - na, spf + pr - na], `${$(spf)} × ${m}/12 + ${$(pr - na)}.`],
      ['What is group profit for the year?', 'Lợi nhuận tập đoàn trong năm là bao nhiêu?', cp + y + pr - na, [cp + y, cp + pr - na, cp + spf + pr - na], `${$(cp)} + ${$(y)} + ${$(pr - na)}.`],
      ['What cash inflow from the sale is shown in investing activities?', 'Dòng tiền vào đầu tư từ việc bán là bao nhiêu?', pr - csh, [pr, pr - na, pr + csh], `${$(pr)} − ${$(csh)}.`]]];
  });

  FAM('D4', 'long', () => {
    const c = ri(20, 50) * 10 * k, na0 = ri(60, 120) * 10 * k, na1 = na0 + ri(12, 50) * 10 * k, im = ri(1, 4) * k, fvu = ri(2, 6) * 20 * k, dp = fvu / 10 * 3, own = 25, pbt = ri(50, 120) * 10 * k;
    const po = na1 - na0 - dp;
    return [`P, a parent, bought ${own}% of Heron three years ago for ${$(c)}. Heron's net assets were then ${$(na0)} in its books, but its building was worth ${$(fvu)} more, with 10 years left. Net assets in Heron's books are now ${$(na1)}. The investment has been impaired by ${$(im)} in total. No shares were issued.`, `P, một công ty mẹ, mua ${own}% Heron ba năm trước giá ${$(c)}. Khi đó tài sản thuần của Heron trên sổ ${$(na0)}, nhưng tòa nhà có giá trị cao hơn ${$(fvu)}, còn dùng 10 năm. Tài sản thuần trên sổ Heron nay ${$(na1)}. Khoản đầu tư đã suy giảm tổng ${$(im)}. Không phát hành cổ phiếu.`, [
      ['How much extra depreciation has built up on the building, in full?', 'Khấu hao tăng thêm lũy kế của tòa nhà, tính toàn bộ, là bao nhiêu?', dp, [fvu, fvu / 10, R(dp * own / 100)], `${$(fvu)} ÷ 10 × 3.`],
      ['What is the group\'s share of Heron\'s post-acquisition profits?', 'Phần của tập đoàn trong lãi sau ngày mua của Heron là bao nhiêu?', R(po * own / 100), [R((na1 - na0) * own / 100), po, R(na1 * own / 100)], `(${$(na1)} − ${$(na0)} − ${$(dp)}) × ${own}%.`],
      ['What is the investment in associate now?', 'Khoản đầu tư vào công ty liên kết hiện nay là bao nhiêu?', R(c + po * own / 100 - im), [R(c + po * own / 100), R(na1 * own / 100), R(c + (na1 - na0) * own / 100 - im)], `${$(c)} + ${$(R(po * own / 100))} − ${$(im)}.`],
      ['How much of this is included in group retained earnings?', 'Bao nhiêu trong đó nằm trong lợi nhuận giữ lại hợp nhất?', R(po * own / 100 - im), [R(po * own / 100), R(c + po * own / 100 - im), -im], `${$(R(po * own / 100))} − ${$(im)}.`]]];
  });
  FAM('D4', 'joint', () => {
    const pf = ri(20, 50) * 10 * k, op = ri(60, 150) * 10 * k, oth = ri(1, 6) * 5 * k, fin = ri(2, 9) * 10 * k, tx = ri(8, 20) * 10 * k, oci = ri(2, 8) * 10 * k, dv = ri(4, 12) * 10 * k, c0 = ri(30, 80) * 10 * k;
    return [`A group shares control of Delta Gas, a separate company, with one partner, 50:50. The joint venture is carried at ${$(c0)} at the start of the year. In the year Delta Gas made a profit of ${$(pf)} and a revaluation gain of ${$(oci)}, and paid a total dividend of ${$(dv)}. The group's own operating profit is ${$(op)}, finance costs ${$(fin)} and tax ${$(tx)}. It has no other income.`, `Tập đoàn cùng một đối tác kiểm soát Delta Gas, một công ty riêng, theo tỷ lệ 50:50. Đầu năm liên doanh có giá trị ghi sổ ${$(c0)}. Trong năm Delta Gas lãi ${$(pf)}, lãi đánh giá lại ${$(oci)}, trả tổng cổ tức ${$(dv)}. Lợi nhuận hoạt động riêng của tập đoàn ${$(op)}, chi phí tài chính ${$(fin)}, thuế ${$(tx)}. Không có thu nhập khác.`, [
      ['What share of the joint venture\'s profit is shown?', 'Phần lãi từ liên doanh trình bày là bao nhiêu?', pf / 2, [pf, (pf - dv) / 2, (pf + oci) / 2], `${$(pf)} × 50%.`],
      ['What is group profit for the year?', 'Lợi nhuận tập đoàn trong năm là bao nhiêu?', op + pf / 2 - fin - tx, [op + pf - fin - tx, op - fin - tx, op + dv / 2 - fin - tx], `${$(op)} + ${$(pf / 2)} − ${$(fin)} − ${$(tx)}.`],
      ['What is total comprehensive income of the group?', 'Tổng thu nhập toàn diện của tập đoàn là bao nhiêu?', op + pf / 2 - fin - tx + oci / 2, [op + pf / 2 - fin - tx, op + pf / 2 - fin - tx + oci, op - fin - tx + oci / 2], `${$(op + pf / 2 - fin - tx)} + ${$(oci)} × 50%.`],
      ['What is the joint venture carried at at the end of the year?', 'Giá trị ghi sổ liên doanh cuối năm là bao nhiêu?', c0 + (pf + oci - dv) / 2, [c0 + pf / 2, c0 + pf + oci - dv, c0 + (pf + oci) / 2], `${$(c0)} + (${$(pf)} + ${$(oci)} − ${$(dv)}) × 50%.`]]];
  });

  FAM('D5', 'equity', () => {
    const sc = ri(20, 60) * 10 * k, sp = ri(5, 20) * 10 * k, re = ri(30, 90) * 10 * k, rs = ri(5, 20) * 10 * k, iss = ri(5, 15) * 10 * k, pr = iss * pick([2, 3]), pf = ri(10, 40) * 10 * k, dv = ri(3, 9) * 10 * k, rv = ri(2, 9) * 10 * k, tr = ri(1, 5) * 2 * k, er = ri(1, 5) * 5 * k;
    return [`Opening balances: share capital ${$(sc)} ($1 shares), share premium ${$(sp)}, revaluation surplus ${$(rs)} and retained earnings ${$(re)}. In the year the company issued ${f(iss)} shares for ${$(pr)}, made a profit of ${$(pf)}, paid dividends of ${$(dv)}, had a revaluation gain of ${$(rv)} and transferred ${$(tr)} of excess depreciation. A material expense of ${$(er)} had been left out of last year's accounts.`, `Số dư đầu kỳ: vốn cổ phần ${$(sc)} (mệnh giá $1), thặng dư vốn ${$(sp)}, thặng dư đánh giá lại ${$(rs)}, lợi nhuận giữ lại ${$(re)}. Trong năm phát hành ${f(iss)} cổ phiếu thu ${$(pr)}, lãi ${$(pf)}, trả cổ tức ${$(dv)}, lãi đánh giá lại ${$(rv)}, chuyển ${$(tr)} khấu hao tăng thêm. Năm trước bỏ sót chi phí trọng yếu ${$(er)}.`, [
      ['What is closing share premium?', 'Thặng dư vốn cổ phần cuối kỳ là bao nhiêu?', sp + pr - iss, [sp + pr, sp + iss === sp + pr - iss ? sp : sp + iss, pr - iss], `${$(sp)} + ${$(pr)} − ${$(iss)}.`],
      ['What is the closing revaluation surplus?', 'Thặng dư đánh giá lại cuối kỳ là bao nhiêu?', rs + rv - tr, [rs + rv, rs + rv + tr, rv - tr], `${$(rs)} + ${$(rv)} − ${$(tr)}.`],
      ['What are restated opening retained earnings?', 'Lợi nhuận giữ lại đầu kỳ sau trình bày lại là bao nhiêu?', re - er, [re, re + er, re - er + tr], `${$(re)} − ${$(er)}.`],
      ['What are closing retained earnings?', 'Lợi nhuận giữ lại cuối kỳ là bao nhiêu?', re - er + pf - dv + tr, [re + pf - dv, re - er + pf - dv, re - er + pf + rv - dv + tr], `${$(re)} − ${$(er)} + ${$(pf)} − ${$(dv)} + ${$(tr)}.`],
      ['What is total equity at the end of the year?', 'Tổng vốn chủ cuối năm là bao nhiêu?', sc + sp + rs + re - er + pr + pf - dv + rv, [sc + sp + rs + re + pr + pf - dv + rv, sc + sp + rs + re - er + pr + pf - dv + rv + tr, sc + sp + rs + re - er + iss + pf - dv + rv], `${$(sc)} + ${$(sp)} + ${$(rs)} + ${$(re)} − ${$(er)} + ${$(pr)} + ${$(pf)} − ${$(dv)} + ${$(rv)}.`]]];
  });

  FAM('D6', 'direct', () => {
    const s = ri(60, 150) * 10 * k, r0 = ri(5, 15) * 10 * k, r1 = r0 + pick([-3, -2, 2, 3]) * 10 * k, bd = ri(1, 5) * 2 * k, cs = R(s * 0.6), i0 = ri(5, 15) * 10 * k, i1 = i0 + pick([-3, -2, 2, 3]) * 10 * k, p0 = ri(5, 15) * 10 * k, p1 = p0 + pick([-3, -2, 2, 3]) * 10 * k, wg = R(s * 0.2), w0 = ri(1, 5) * 2 * k, w1 = ri(1, 5) * 2 * k + k;
    const rc = r0 + s - bd - r1, pu = cs + i1 - i0, pd = p0 + pu - p1, wp = w0 + wg - w1;
    return [`A trader uses the direct method. Credit sales were ${$(s)}, and debts of ${$(bd)} were written off. Cost of sales was ${$(cs)}, all bought-in goods, and wages were ${$(wg)}. Balances at the start and end were:${U.table(['', 'Start', 'End'], [['Receivables', $(r0), $(r1)], ['Inventory', $(i0), $(i1)], ['Trade payables', $(p0), $(p1)], ['Wages owed', $(w0), $(w1)]])[0]}`, `Công ty thương mại dùng phương pháp trực tiếp. Bán chịu ${$(s)}, xóa nợ ${$(bd)}. Giá vốn ${$(cs)}, toàn bộ là hàng mua, lương ${$(wg)}. Số dư đầu và cuối năm:${U.table(['', 'Đầu năm', 'Cuối năm'], [['Phải thu', $(r0), $(r1)], ['Tồn kho', $(i0), $(i1)], ['Phải trả người bán', $(p0), $(p1)], ['Lương còn nợ', $(w0), $(w1)]])[0]}`, [
      ['How much cash was received from customers?', 'Thu bao nhiêu tiền từ khách?', rc, [rc + bd, s, s + r1 - r0], `${$(r0)} + ${$(s)} − ${$(bd)} − ${$(r1)}.`],
      ['What were purchases in the year?', 'Mua hàng trong năm là bao nhiêu?', pu, [cs, cs + i0 - i1, cs + i1], `${$(cs)} + ${$(i1)} − ${$(i0)}.`],
      ['How much was paid to suppliers?', 'Trả nhà cung cấp bao nhiêu?', pd, [pu === pd ? pu + 5000 : pu, pu + p1 - p0 === pd ? pd + 7000 : pu + p1 - p0, cs === pd ? cs + 9000 : cs], `${$(p0)} + ${$(pu)} − ${$(p1)}.`],
      ['How much was paid to staff?', 'Trả lương bao nhiêu?', wp, [wg, wg + w1 - w0, wg + w0], `${$(w0)} + ${$(wg)} − ${$(w1)}.`],
      ['What is cash generated from operations?', 'Tiền tạo ra từ hoạt động kinh doanh là bao nhiêu?', rc - pd - wp, [s - cs - wg, rc - pd, rc - pu - wg === rc - pd - wp ? rc : rc - pu - wg], `${$(rc)} − ${$(pd)} − ${$(wp)}.`]]];
  });
  FAM('D6', 'whole', () => {
    const cfo = ri(30, 90) * 10 * k, tx = ri(3, 9) * 10 * k, ip = ri(1, 6) * 5 * k, bp = ri(20, 60) * 10 * k, sp = ri(2, 9) * 10 * k, dr = ri(1, 4) * 5 * k, si = ri(5, 20) * 10 * k, ln = ri(5, 20) * 10 * k, rp = ri(3, 9) * 10 * k, dv = ri(3, 9) * 10 * k, o = ri(3, 12) * 10 * k;
    const a = cfo - tx, b = sp + dr - bp, c = si + ln - rp - dv - ip;
    return [`A manufacturer reports these cash movements: generated from operations ${$(cfo)}, tax paid ${$(tx)}, interest paid ${$(ip)}, equipment bought ${$(bp)}, equipment sold ${$(sp)}, dividends received on investments ${$(dr)}, shares issued ${$(si)}, new loan ${$(ln)}, old loan repaid ${$(rp)} and dividends paid ${$(dv)}. Cash at the start was ${$(o)}. It follows IAS 7 as changed by IFRS 18. (Enter a net outflow as a negative.)`, `Công ty sản xuất có các dòng tiền: tạo ra từ hoạt động ${$(cfo)}, nộp thuế ${$(tx)}, trả lãi vay ${$(ip)}, mua thiết bị ${$(bp)}, bán thiết bị ${$(sp)}, nhận cổ tức đầu tư ${$(dr)}, phát hành cổ phiếu ${$(si)}, vay mới ${$(ln)}, trả nợ cũ ${$(rp)}, trả cổ tức ${$(dv)}. Tiền đầu năm ${$(o)}. Áp dụng IAS 7 đã sửa theo IFRS 18. (Dòng ra thuần nhập số âm.)`, [
      ['What is the net cash flow from operating activities?', 'Dòng tiền thuần từ hoạt động kinh doanh là bao nhiêu?', a, [cfo, a - ip, a + dr], `${$(cfo)} − ${$(tx)}.`],
      ['What is the net cash flow from investing activities?', 'Dòng tiền thuần từ hoạt động đầu tư là bao nhiêu?', b, [sp - bp, -bp, bp - sp - dr], `${$(sp)} + ${$(dr)} − ${$(bp)}.`],
      ['What is the net cash flow from financing activities?', 'Dòng tiền thuần từ hoạt động tài chính là bao nhiêu?', c, [c + ip, c + dv, c + dr], `${$(si)} + ${$(ln)} − ${$(rp)} − ${$(dv)} − ${$(ip)}.`],
      ['What is cash at the end of the year?', 'Tiền cuối năm là bao nhiêu?', o + a + b + c, [a + b + c, o + a + b, o + a + b + c + ip], `${$(o)} + (${$(cfo)} − ${$(tx)}) + (${$(sp)} + ${$(dr)} − ${$(bp)}) + (${$(si)} + ${$(ln)} − ${$(rp)} − ${$(dv)} − ${$(ip)}).`]]];
  });
})();
