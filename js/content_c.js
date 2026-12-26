/* Ledger & Partners — Section C: analysis and interpretation (Thu River) (original content; English first, Vietnamese second). */
(function () {
  const { S, M, N, U } = FR;
  const $ = U.money;

  /* A random but plausible set of figures */
  function makeFin() {
    const rev = U.ri(80, 300) * 10000;
    const gpm = U.ri(25, 45), GP = U.nice(rev * gpm / 100, 1000), COS = rev - GP;
    const PBIT = U.nice(rev * U.ri(8, 18) / 100, 1000), fin = U.nice(PBIT * U.ri(8, 30) / 100, 500);
    const E = U.nice(rev * U.ri(40, 80) / 100, 1000), L = U.nice(E * U.ri(20, 80) / 100, 1000);
    const I = U.nice(COS * U.ri(30, 90) / 365, 100), R = U.nice(rev * U.ri(30, 75) / 365, 100), P = U.nice(COS * U.ri(30, 70) / 365, 100);
    const cash = U.ri(1, 20) * 1000, tax = U.nice(PBIT * 0.1, 100), CL = P + tax;
    return { rev, GP, COS, PBIT, fin, E, L, I, R, P, cash, tax, CL, CA: I + R + cash };
  }
  function finTable(f) {
    return U.table([['Item', 'Khoản mục'], '$'], [
      [['Revenue', 'Doanh thu'], f.rev], [['Cost of sales', 'Giá vốn hàng bán'], f.COS], [['Gross profit', 'Lợi nhuận gộp'], f.GP],
      [['Profit before financing and income taxes (PBIT)', 'Lợi nhuận trước tài chính và thuế (PBIT)'], f.PBIT], [['Finance costs', 'Chi phí lãi vay'], f.fin],
      [['Equity', 'Vốn chủ sở hữu'], f.E], [['Long-term loans', 'Vay dài hạn'], f.L], [['Inventory', 'Hàng tồn kho'], f.I],
      [['Trade receivables', 'Phải thu khách hàng'], f.R], [['Cash', 'Tiền'], f.cash], [['Trade payables', 'Phải trả người bán'], f.P], [['Tax payable', 'Thuế phải nộp'], f.tax]
    ]);
  }
  const RATIOS = {
    gpm: { n: ['Gross profit margin', 'Biên lợi nhuận gộp'], unit: '%', dp: 1, f: f => f.GP / f.rev * 100, how: f => `${$(f.GP)} ÷ ${$(f.rev)} × 100`, wrong: f => [f.GP / f.COS * 100, f.PBIT / f.rev * 100, f.COS / f.rev * 100] },
    opm: { n: ['Operating profit margin', 'Biên lợi nhuận hoạt động'], unit: '%', dp: 1, f: f => f.PBIT / f.rev * 100, how: f => `${$(f.PBIT)} ÷ ${$(f.rev)} × 100`, wrong: f => [f.GP / f.rev * 100, (f.PBIT - f.fin) / f.rev * 100, f.PBIT / (f.E + f.L) * 100] },
    roce: { n: ['ROCE', 'ROCE'], unit: '%', dp: 1, f: f => f.PBIT / (f.E + f.L) * 100, how: f => `${$(f.PBIT)} ÷ (${$(f.E)} + ${$(f.L)}) × 100`, wrong: f => [f.PBIT / f.E * 100, (f.PBIT - f.fin) / (f.E + f.L) * 100, f.GP / (f.E + f.L) * 100] },
    at: { n: ['Asset turnover (revenue ÷ capital employed)', 'Vòng quay tài sản (doanh thu ÷ vốn sử dụng)'], unit: 'x', dp: 2, f: f => f.rev / (f.E + f.L), how: f => `${$(f.rev)} ÷ ${$(f.E + f.L)}`, wrong: f => [f.rev / f.E, (f.E + f.L) / f.rev, f.rev / (f.E + f.L + f.CL)] },
    cur: { n: ['Current ratio', 'Hệ số thanh toán hiện hành'], unit: 'x', dp: 2, f: f => f.CA / f.CL, how: f => `${$(f.CA)} ÷ ${$(f.CL)}`, wrong: f => [(f.CA - f.I) / f.CL, f.CL / f.CA, f.CA / f.P] },
    quick: { n: ['Quick ratio', 'Hệ số thanh toán nhanh'], unit: 'x', dp: 2, f: f => (f.CA - f.I) / f.CL, how: f => `(${$(f.CA)} − ${$(f.I)}) ÷ ${$(f.CL)}`, wrong: f => [f.CA / f.CL, f.cash / f.CL, (f.CA - f.I) / f.P] },
    invd: { n: ['Inventory days', 'Số ngày tồn kho'], unit: 'd', dp: 0, f: f => f.I / f.COS * 365, how: f => `${$(f.I)} ÷ ${$(f.COS)} × 365`, wrong: f => [f.I / f.rev * 365, f.COS / f.I, f.I / f.COS * 360 + 10] },
    recd: { n: ['Receivables collection period', 'Kỳ thu tiền bình quân'], unit: 'd', dp: 0, f: f => f.R / f.rev * 365, how: f => `${$(f.R)} ÷ ${$(f.rev)} × 365`, wrong: f => [f.R / f.COS * 365, f.rev / f.R, f.P / f.rev * 365] },
    payd: { n: ['Payables payment period', 'Kỳ trả tiền bình quân'], unit: 'd', dp: 0, f: f => f.P / f.COS * 365, how: f => `${$(f.P)} ÷ ${$(f.COS)} × 365`, wrong: f => [f.P / f.rev * 365, f.R / f.rev * 365, f.COS / f.P] },
    gear: { n: ['Gearing (debt ÷ equity)', 'Hệ số nợ (nợ vay ÷ vốn chủ sở hữu)'], unit: '%', dp: 1, f: f => f.L / f.E * 100, how: f => `${$(f.L)} ÷ ${$(f.E)} × 100`, wrong: f => [f.L / (f.L + f.E) * 100, f.E / f.L * 100, (f.L + f.CL) / f.E * 100] },
    ic: { n: ['Interest cover', 'Khả năng trả lãi (interest cover)'], unit: 'x', dp: 1, f: f => f.PBIT / f.fin, how: f => `${$(f.PBIT)} ÷ ${$(f.fin)}`, wrong: f => [(f.PBIT - f.fin) / f.fin, f.fin / f.PBIT * 10, f.GP / f.fin] }
  };
  /* one ratio question; company is an optional ['of X', 'của X'] pair */
  function ratioQ(f, key, company) {
    const r = RATIOS[key], ans = U.round(r.f(f), r.dp), val = FR.fmtVal(ans, r.unit, r.dp);
    const places = r.unit === 'd' ? [' (to the nearest day)', ' (làm tròn đến ngày)'] : r.dp ? [` (${r.dp} decimal place(s))`, ` (${r.dp} chữ số thập phân)`] : ['', ''];
    const q = company
      ? FR.pair(['Calculate the <b>', 'Tính <b>'], r.n, '</b>', company, places, '.')
      : FR.pair(['From the figures below, calculate the <b>', 'Từ số liệu dưới đây, tính <b>'], r.n, '</b>', places, '.', finTable(f));
    return N({
      q, answer: ans, dp: r.dp, unit: r.unit, tol: r.dp ? Math.pow(10, -r.dp) * 1.01 : 1,
      distract: r.wrong(f).map(x => U.round(x, r.dp)),
      explain: FR.pair(r.n, ` = ${r.how(f)} = <b>`, [FR.en(val), FR.vi(val)], '</b>.'),
      hint: r.how(f).replace(/\$[\d,]+/g, '…')
    });
  }

  /* ================= C1: Tỷ số ================= */
  FR.topic({
    id: 'C1', region: 'R5', name: ["Ratio analysis", 'Phân tích tỷ số'], std: 'Interpretation',
    q: [
      S(["How is <b>ROCE</b> usually calculated in the FR exam?", '<b>ROCE</b> thường được tính như thế nào trong kỳ thi FR?'],
        [["Profit before financing and income taxes (PBIT) ÷ (equity + long-term debt)", 'Lợi nhuận trước tài chính và thuế (PBIT) ÷ (vốn chủ sở hữu + nợ vay dài hạn)'], ["Profit after tax ÷ equity", 'Lợi nhuận sau thuế ÷ vốn chủ sở hữu'], ["Revenue ÷ total assets", 'Doanh thu ÷ tổng tài sản'], ["Gross profit ÷ total assets", 'Lợi nhuận gộp ÷ tổng tài sản']],
        ["ROCE = operating profit margin × asset turnover.", 'ROCE = biên lợi nhuận hoạt động × vòng quay tài sản.']),
      S(["How does the quick ratio differ from the current ratio?", 'Hệ số thanh toán nhanh (quick ratio) khác hệ số thanh toán hiện hành ở điểm nào?'],
        [["It excludes inventory from current assets", 'Loại trừ hàng tồn kho khỏi tài sản ngắn hạn'], ["It excludes cash", 'Loại trừ tiền'], ["It excludes current liabilities", 'Loại trừ nợ ngắn hạn'], ["It adds non-current liabilities", 'Thêm nợ dài hạn']],
        ["Inventory is the least liquid current asset.", 'Hàng tồn kho là tài sản ngắn hạn kém thanh khoản nhất.']),
      S(["Gross margin rose while revenue fell. Which explanation is most likely?", 'Biên lợi nhuận gộp tăng trong khi doanh thu giảm. Giải thích nào hợp lý nhất?'],
        [["The entity raised selling prices, which reduced volumes", 'Doanh nghiệp tăng giá bán, làm giảm số lượng bán'], ["The entity cut selling prices to gain market share", 'Doanh nghiệp giảm giá bán để tăng thị phần'], ["Raw material costs rose sharply", 'Chi phí nguyên vật liệu tăng mạnh'], ["The entity spent more on advertising", 'Doanh nghiệp tăng chi phí quảng cáo']],
        ["A price rise makes each unit more profitable, but customers buy fewer.", 'Tăng giá làm mỗi đơn vị có lãi hơn, nhưng khách mua ít hơn.']),
      S(["How does an upward revaluation of property affect ROCE?", 'Đánh giá lại tăng giá trị bất động sản ảnh hưởng thế nào đến ROCE?'],
        [["ROCE falls, because capital employed rises and higher depreciation lowers profit", 'ROCE giảm, vì vốn sử dụng tăng và khấu hao tăng làm lợi nhuận giảm'], ["ROCE rises", 'ROCE tăng'], ["No effect", 'Không ảnh hưởng'], ["ROCE rises because assets rise", 'ROCE tăng vì tài sản tăng']],
        ["Allow for this when comparing with an entity that uses the cost model.", 'Khi so sánh với doanh nghiệp dùng mô hình giá gốc, cần lưu ý ảnh hưởng này.']),
      S(["What does high gearing mean for shareholders?", 'Hệ số nợ (gearing) cao có ý nghĩa gì với cổ đông?'],
        [["Higher financial risk; returns to shareholders are more volatile", 'Rủi ro tài chính cao hơn; lợi nhuận cho cổ đông biến động mạnh hơn'], ["The entity is safer", 'Doanh nghiệp an toàn hơn'], ["Dividends are sure to be higher", 'Cổ tức chắc chắn cao hơn'], ["It means nothing", 'Không có ý nghĩa']],
        ["Interest is a fixed cost paid before shareholders get any return.", 'Lãi vay là chi phí cố định phải trả trước khi chia lợi nhuận cho cổ đông.']),
      S(["The receivables collection period rose from 35 to 55 days. Which explanation is reasonable?", 'Kỳ thu tiền bình quân tăng từ 35 lên 55 ngày. Giải thích nào hợp lý?'],
        [["Weaker credit control, or longer credit terms offered to win sales", 'Kiểm soát tín dụng kém đi hoặc nới lỏng điều khoản tín dụng để tăng doanh số'], ["The entity is collecting cash faster", 'Doanh nghiệp thu tiền nhanh hơn'], ["Inventory has risen", 'Hàng tồn kho tăng'], ["The entity is paying suppliers more slowly", 'Doanh nghiệp trả nợ nhà cung cấp chậm hơn']],
        ["It could also be one large late payer, or sales bunched near the year end.", 'Cũng có thể do một khách hàng lớn chậm trả hoặc do doanh thu tập trung cuối năm.']),
      S(["What does a high <b>P/E ratio</b> usually suggest?", '<b>P/E ratio</b> cao thường cho thấy điều gì?'],
        [["The market expects good earnings growth", 'Thị trường kỳ vọng lợi nhuận tăng trưởng tốt trong tương lai'], ["The entity is making losses", 'Doanh nghiệp đang thua lỗ'], ["The shares are certainly undervalued", 'Cổ phiếu chắc chắn bị định giá thấp'], ["High liquidity risk", 'Rủi ro thanh khoản cao']],
        ["P/E = share price ÷ EPS.", 'P/E = giá cổ phiếu ÷ EPS.']),
      S(["Interest cover fell from 8 times to 2 times. What does this show?", 'Doanh nghiệp có khả năng trả lãi (interest cover) giảm từ 8 lần xuống 2 lần. Điều này cho thấy gì?'],
        [["A greater risk of being unable to pay interest; lenders may be concerned", 'Rủi ro không trả được lãi vay tăng; ngân hàng có thể lo ngại'], ["The entity has repaid its debt", 'Doanh nghiệp đã trả hết nợ'], ["Profit has risen sharply", 'Lợi nhuận tăng mạnh'], ["It means nothing", 'Không có ý nghĩa']],
        ["It may be because profit fell or borrowing rose a lot.", 'Có thể do lợi nhuận giảm hoặc vay thêm nhiều.']),
      S(["Which relationship is correct?", 'Mối quan hệ nào đúng?'],
        [["ROCE = operating profit margin × asset turnover", 'ROCE = biên lợi nhuận hoạt động × vòng quay tài sản'], ["ROCE = gross margin × gearing", 'ROCE = biên lợi nhuận gộp × hệ số nợ'], 'ROCE = EPS × P/E', ["ROCE = current ratio × inventory turnover", 'ROCE = hệ số thanh toán × vòng quay tồn kho']],
        ["This shows whether ROCE moved because of profitability or because of asset efficiency.", 'Phân tích này giúp xác định ROCE thay đổi do lợi nhuận hay do hiệu quả sử dụng tài sản.'])
    ],
    gens: Object.keys(RATIOS).map(k => function () { return ratioQ(makeFin(), k); })
  });

  /* ================= C2: Hạn chế ================= */
  FR.topic({
    id: 'C2', region: 'R5', name: ["Limitations of financial statements", 'Hạn chế của BCTC'], std: 'IAS 24',
    q: [
      S(["An entity deliberately delays paying suppliers at the year end so that its cash balance looks higher. This is an example of what?", 'Doanh nghiệp cố tình trì hoãn thanh toán nhà cung cấp vào cuối năm để số dư tiền cao hơn. Đây là ví dụ của gì?'],
        [["Window dressing", 'Làm đẹp BCTC (window dressing)'], ["Substance over form", 'Bản chất hơn hình thức'], ["Prudence", 'Thận trọng'], ["Going concern", 'Hoạt động liên tục']],
        ["Ratios taken at one date can be shaped by year-end transactions.", 'Các tỷ số tại một thời điểm có thể bị điều chỉnh bởi các giao dịch cuối kỳ.']),
      M(["Which of these are <b>related parties</b> of an entity under IAS 24? (Select all that apply)", 'Những bên nào là <b>bên liên quan</b> của doanh nghiệp theo IAS 24? (Chọn tất cả đáp án đúng)'],
        [["A subsidiary of the entity", 'Công ty con của doanh nghiệp'], ["A member of its key management personnel", 'Thành viên chủ chốt của ban giám đốc'], ["The spouse of its chief executive", 'Vợ/chồng của giám đốc điều hành']],
        [["A bank lending on normal terms", 'Ngân hàng cho vay trong điều kiện thông thường'], ["Its largest customer", 'Khách hàng lớn nhất']],
        ["A lender, customer or supplier is not a related party just because it does a lot of business with the entity.", 'Bên cung cấp vốn, khách hàng hay nhà cung cấp lớn không tự động là bên liên quan chỉ vì giao dịch nhiều.']),
      S(["Why must related party transactions be disclosed?", 'Vì sao giao dịch với bên liên quan cần được thuyết minh?'],
        [["They may not be on market terms, which affects results and comparability", 'Vì giao dịch có thể không theo điều kiện thị trường, làm ảnh hưởng đến kết quả và khả năng so sánh'], ["Because tax law requires it", 'Vì luật thuế yêu cầu'], ["Because they are always illegal", 'Vì giao dịch luôn bất hợp pháp'], ["Because they are always profitable", 'Vì giao dịch luôn có lãi']],
        ["Users need to judge what results would look like without the relationship.", 'Người dùng cần biết để đánh giá kết quả nếu không có quan hệ liên quan.']),
      S(["A seasonal business has a year end in its quiet season. How does this affect analysis?", 'Doanh nghiệp có hoạt động theo mùa, năm tài chính kết thúc vào mùa thấp điểm. Ảnh hưởng đến phân tích là gì?'],
        [["Year-end balances (inventory, receivables) may not be typical of the year", 'Số dư cuối kỳ (hàng tồn kho, phải thu) có thể không đại diện cho cả năm'], ["It has no effect", 'Không ảnh hưởng'], ["Revenue is misstated", 'Doanh thu bị ghi sai'], ["Profit is overstated", 'Lợi nhuận bị phóng đại']],
        ["Use average balances where possible.", 'Nên dùng số dư bình quân nếu có thể.']),
      S(["In a period of high inflation, what do historical cost financial statements tend to do?", 'Trong thời kỳ lạm phát cao, BCTC lập theo giá gốc có xu hướng gì?'],
        [["Overstate profit and understate assets compared with current values", 'Ghi nhận lợi nhuận cao hơn thực tế và tài sản thấp hơn giá trị hiện hành'], ["Understate profit", 'Ghi nhận lợi nhuận thấp hơn thực tế'], ["Remain unaffected", 'Không bị ảnh hưởng'], ["Overstate assets compared with current values", 'Ghi nhận tài sản cao hơn giá trị hiện hành']],
        ["Depreciation based on old costs is low, and ROCE is inflated.", 'Khấu hao dựa trên giá gốc cũ thấp, và ROCE bị phóng đại.']),
      S(["A parent buys a subsidiary part-way through the year. What is the effect on year-end group ratios?", 'Công ty mẹ mua công ty con giữa năm. Ảnh hưởng đến các tỷ số hợp nhất cuối năm là gì?'],
        [["Profit includes only the post-acquisition part but assets include the whole subsidiary → ROCE and asset turnover are distorted", 'Lợi nhuận chỉ bao gồm phần sau ngày mua, nhưng tài sản bao gồm toàn bộ công ty con → ROCE, vòng quay tài sản bị bóp méo'], ["No effect", 'Không ảnh hưởng'], ["Revenue is counted twice", 'Doanh thu bị tính gấp đôi'], ["Only half of the assets are included", 'Tài sản chỉ tính một nửa']],
        ["Adjust for the acquisition before comparing with the previous year.", 'Khi so sánh năm này với năm trước, cần điều chỉnh để loại trừ ảnh hưởng của việc mua.']),
      S(["An entity factors its receivables without recourse just before the year end. What happens to the collection period?", 'Doanh nghiệp bán khoản phải thu (factoring không truy đòi) trước cuối năm. Ảnh hưởng đến kỳ thu tiền?'],
        [["It falls, although actual credit control has not improved", 'Kỳ thu tiền giảm, dù hiệu quả thu nợ thực tế không cải thiện'], ["It rises", 'Kỳ thu tiền tăng'], ["No effect", 'Không ảnh hưởng'], ["Inventory falls", 'Hàng tồn kho giảm']],
        ["Adjust for this when comparing.", 'Đây là một yếu tố cần điều chỉnh khi so sánh.']),
      S(["What is a major limitation when comparing two entities in the same industry?", 'Hạn chế lớn khi so sánh hai doanh nghiệp cùng ngành là gì?'],
        [["Different accounting policies (such as cost versus revaluation)", 'Chính sách kế toán khác nhau (như mô hình giá gốc và mô hình đánh giá lại)'], ["Both use IFRS", 'Cùng dùng IFRS'], ["Both have the same year end", 'Cùng năm tài chính'], ["Both report in the same currency", 'Cùng đồng tiền báo cáo']],
        ["Differences in policies, size and strategy reduce comparability.", 'Khác biệt về chính sách, quy mô và chiến lược làm giảm khả năng so sánh.'])
    ]
  });

  /* ================= C3: Khu vực công / phi lợi nhuận ================= */
  FR.topic({
    id: 'C3', region: 'R5', name: ["Public sector and not-for-profit", 'Khu vực công & phi lợi nhuận'], std: 'NFP · IPSAS',
    q: [
      S(["What is the main objective of a not-for-profit organisation?", 'Mục tiêu chính của tổ chức phi lợi nhuận là gì?'],
        [["To provide services or fulfil a mission, achieving value for money", 'Cung cấp dịch vụ hoặc thực hiện sứ mệnh, đạt giá trị tương xứng đồng tiền (value for money)'], ["To maximise profit", 'Tối đa hóa lợi nhuận'], ["To maximise the share price", 'Tối đa hóa giá cổ phiếu'], ["To pay high dividends", 'Trả cổ tức cao']],
        ["Success is measured by service delivered, not profit.", 'Thành công được đo bằng kết quả phục vụ, không phải lợi nhuận.']),
      S(["In the <b>3Es</b> of value for money, what does <b>efficiency</b> mean?", 'Trong khung <b>3E</b> (value for money), <b>tính hiệu quả (efficiency)</b> nghĩa là gì?'],
        [["Getting the most output from a given input", 'Đạt đầu ra tối đa với đầu vào cho trước'], ["Buying inputs at the lowest price", 'Mua đầu vào với giá thấp nhất'], ["Achieving the stated objectives", 'Đạt được mục tiêu đề ra'], ["Complying with the law", 'Tuân thủ pháp luật']],
        ["Economy = buying the cheapest inputs of the right quality. Effectiveness = achieving objectives.", 'Tiết kiệm (economy) = mua đầu vào rẻ nhất với chất lượng phù hợp. Hiệu lực (effectiveness) = đạt mục tiêu.']),
      S(["In the 3Es, what does <b>effectiveness</b> mean?", 'Trong khung 3E, <b>tính hiệu lực (effectiveness)</b> nghĩa là gì?'],
        [["How far objectives and intended outcomes are achieved", 'Mức độ đạt được mục tiêu và kết quả mong muốn'], ["The lowest cost", 'Chi phí thấp nhất'], ["High labour productivity", 'Năng suất lao động cao'], ["High profit", 'Lợi nhuận cao']],
        ["For example: patient recovery rates or student pass rates.", 'Ví dụ: tỷ lệ bệnh nhân khỏi bệnh, tỷ lệ học sinh tốt nghiệp.']),
      S(["Which measure best assesses the performance of a public hospital?", 'Chỉ tiêu nào phù hợp nhất để đánh giá hoạt động của một bệnh viện công?'],
        [["Average waiting time and treatment success rate", 'Thời gian chờ khám bình quân và tỷ lệ điều trị thành công'], ["Net profit", 'Lợi nhuận ròng'], 'EPS', 'ROCE'],
        ["Non-financial measures matter greatly in the public sector.", 'Các chỉ tiêu phi tài chính rất quan trọng với khu vực công.']),
      S(["Who are the main stakeholders of a charity?", 'Ai là bên liên quan chủ yếu của một tổ chức từ thiện?'],
        [["Donors, beneficiaries and regulators", 'Nhà tài trợ, người thụ hưởng và cơ quan quản lý'], ["Shareholders", 'Cổ đông'], ["Stock market investors", 'Nhà đầu tư chứng khoán'], ["Bank creditors", 'Chủ nợ ngân hàng']],
        ["A charity has no shareholders.", 'Tổ chức từ thiện không có cổ đông.']),
      S(["Which body issues International Public Sector Accounting Standards (IPSAS)?", 'Tổ chức nào ban hành chuẩn mực kế toán cho khu vực công quốc tế (IPSAS)?'],
        [["The IPSASB (part of IFAC)", 'IPSASB (thuộc IFAC)'], 'IASB', 'ISSB', 'IOSCO'],
        ["IPSAS are largely based on IFRS, adapted for the public sector.", 'IPSAS phần lớn được xây dựng dựa trên IFRS và điều chỉnh cho đặc thù khu vực công.'])
    ]
  });

  /* ================= Tình huống vùng 5 ================= */
  FR.addCase({
    id: 'CC', region: 'R5', topic: 'C1', title: ["Case: Thu River", 'Tình huống: Thu River'],
    gen() {
      const f = makeFin();
      const keys = U.shuffle(['gpm', 'roce', 'cur', 'recd', 'gear', 'invd', 'ic']).slice(0, 4);
      const qs = keys.map(k => Object.assign(ratioQ(f, k, [' of Thu River', ' của Thu River']), { topic: 'C1' }));
      qs.push(S(["Thu River has just signed a large sales contract, at 20% below market price, with a company owned by its chief executive. What should an analyst note?", 'Thu River vừa ký hợp đồng bán hàng lớn cho một công ty do giám đốc điều hành sở hữu, với giá thấp hơn thị trường 20%. Điều gì cần lưu ý khi phân tích?'],
        [["It is a related party transaction; margins may be affected and IAS 24 disclosure is needed", 'Đây là giao dịch với bên liên quan; biên lợi nhuận có thể bị ảnh hưởng và cần thuyết minh theo IAS 24'], ["It has no effect", 'Không ảnh hưởng gì'], ["Revenue must be recorded twice", 'Doanh thu phải ghi nhận gấp đôi'], ["The transaction must be removed from the financial statements", 'Giao dịch phải bị loại khỏi BCTC']],
        ["Transactions off market terms reduce comparability.", 'Giao dịch không theo điều kiện thị trường làm giảm khả năng so sánh.'], { topic: 'C2' }));
      return { title: ["Case: Thu River", 'Tình huống: Thu River'], scenario: FR.pair(["<p>Extract from the 20X5 financial statements of <b>Thu River</b>, a retail chain:</p>", '<p>Trích BCTC năm 20X5 của <b>Thu River</b>, chuỗi bán lẻ:</p>'], finTable(f)), qs };
    }
  });
})();
