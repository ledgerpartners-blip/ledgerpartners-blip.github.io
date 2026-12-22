/* Ledger & Partners — Section B: performance (Red River) (original content; English first, Vietnamese second). */
(function () {
  const { S, M, N, U } = FR;
  const $ = U.money;
  const c1 = v => U.round(v, 1);

  /* ================= B11: IAS 8 / IFRS 5 ================= */
  FR.topic({
    id: 'B11', region: 'R4', name: ["Reporting performance", 'Báo cáo kết quả hoạt động'], std: 'IAS 8 · IFRS 5 · IAS 1',
    q: [
      S(["How is a <b>change in accounting policy</b> applied under IAS 8?", '<b>Thay đổi chính sách kế toán</b> được áp dụng thế nào theo IAS 8?'],
        [["Retrospectively: restate comparatives as if the new policy had always applied", 'Hồi tố (retrospective): điều chỉnh số liệu so sánh như thể chính sách mới luôn được áp dụng'], ["Prospectively from this year", 'Phi hồi tố từ năm nay'], ["By disclosure only", 'Chỉ thuyết minh'], ["By an adjustment through OCI", 'Điều chỉnh vào OCI']],
        ["Unless a standard gives other transitional rules, or retrospective application is impracticable.", 'Trừ khi chuẩn mực có hướng dẫn chuyển đổi khác, hoặc việc áp dụng hồi tố là không khả thi.']),
      S(["What is a change from straight-line to reducing balance depreciation?", 'Thay đổi từ khấu hao đường thẳng sang số dư giảm dần là gì?'],
        [["A change in accounting estimate, applied prospectively", 'Thay đổi ước tính kế toán, áp dụng phi hồi tố'], ["A change in accounting policy, applied retrospectively", 'Thay đổi chính sách kế toán, áp dụng hồi tố'], ["A prior period error", 'Sai sót kỳ trước'], ["Not permitted", 'Không được phép']],
        ["IAS 16 treats the depreciation method as an estimate of how economic benefits are consumed.", 'IAS 16 coi phương pháp khấu hao là một ước tính về cách tiêu dùng lợi ích kinh tế.']),
      S(["How is a <b>material prior period error</b> dealt with once discovered?", 'Phát hiện <b>sai sót trọng yếu kỳ trước</b> được xử lý thế nào?'],
        [["Restate the comparatives retrospectively", 'Trình bày lại hồi tố số liệu so sánh'], ["Adjust it through this year's profit or loss", 'Điều chỉnh vào lãi lỗ năm nay'], ["Disclose it only", 'Chỉ thuyết minh'], ["Ignore it if the accounts were audited", 'Bỏ qua nếu đã kiểm toán']],
        ["Opening retained earnings are restated too.", 'Số dư đầu kỳ của lợi nhuận giữ lại cũng được điều chỉnh.']),
      M(["What are the conditions for classifying an asset as <b>held for sale</b> under IFRS 5? (Select all that apply)", 'Điều kiện để phân loại tài sản là <b>giữ để bán (held for sale)</b> theo IFRS 5 gồm những gì? (Chọn tất cả đáp án đúng)'],
        [["Available for immediate sale in its present condition", 'Sẵn sàng để bán ngay trong tình trạng hiện tại'], ["The sale is highly probable", 'Việc bán có khả năng rất cao (highly probable)'], ["The sale is expected to be completed within 12 months", 'Dự kiến hoàn thành việc bán trong vòng 12 tháng']],
        [["The asset is fully depreciated", 'Tài sản đã khấu hao hết'], ["A sale contract has already been signed", 'Đã có hợp đồng bán đã ký']],
        ["Highly probable means management is committed, a buyer is being actively sought and the price is reasonable.", 'Có khả năng rất cao bao gồm: ban giám đốc cam kết, đang tích cực tìm người mua, chào bán ở giá hợp lý.']),
      S(["How is an asset held for sale measured?", 'Tài sản giữ để bán được đo lường thế nào?'],
        [["At the lower of carrying amount and fair value less costs to sell; depreciation stops", 'Giá thấp hơn giữa giá trị ghi sổ và giá trị hợp lý trừ chi phí bán; ngừng khấu hao'], ["At fair value", 'Giá trị hợp lý'], ["At carrying amount, still depreciated", 'Giá trị ghi sổ, tiếp tục khấu hao'], ["At value in use", 'Giá trị sử dụng']],
        ["If fair value less costs to sell is lower, recognise an impairment loss.", 'Nếu giá trị hợp lý trừ chi phí bán thấp hơn, ghi nhận tổn thất suy giảm giá trị.']),
      S(["How is a <b>discontinued operation</b> shown in the statement of profit or loss?", '<b>Hoạt động bị ngừng (discontinued operation)</b> được trình bày trên báo cáo lãi lỗ thế nào?'],
        [["As a single line: post-tax profit or loss from discontinued operations", 'Một dòng duy nhất: lãi/lỗ sau thuế từ hoạt động bị ngừng'], ["Combined with ordinary revenue and expenses", 'Gộp vào doanh thu và chi phí thông thường'], ["By disclosure only", 'Chỉ thuyết minh'], ["In OCI", 'Trình bày trong OCI']],
        ["It lets users separate the continuing results when forecasting.", 'Mục đích là giúp người dùng tách kết quả hoạt động sẽ tiếp tục để dự báo tương lai.']),
      S(["Which of these is presented in <b>other comprehensive income (OCI)</b>?", 'Khoản nào sau đây được trình bày trong <b>thu nhập toàn diện khác (OCI)</b>?'],
        [["A revaluation surplus on property", 'Thặng dư đánh giá lại TSCĐ'], ["A gain on disposal of plant", 'Lãi bán TSCĐ'], ["Dividends paid", 'Cổ tức đã trả'], ["Depreciation expense", 'Chi phí khấu hao']],
        ["Dividends are transactions with owners, shown in the statement of changes in equity.", 'Cổ tức là giao dịch với chủ sở hữu, trình bày trong báo cáo thay đổi vốn chủ sở hữu (SOCIE).']),
      S(["What must a discontinued operation be?", 'Một hoạt động bị ngừng phải là gì?'],
        [["A separate major line of business or major geographical area of operations", 'Một mảng kinh doanh chính hoặc khu vực địa lý hoạt động chính riêng biệt'], ["Any shop that is closed", 'Bất kỳ cửa hàng nào bị đóng'], ["A slow-selling product", 'Một sản phẩm bán chậm'], ["An old factory", 'Một nhà máy cũ']],
        ["The component must also have been disposed of or be classified as held for sale.", 'Thành phần đó phải đã bị thanh lý hoặc được phân loại là giữ để bán.'])
    ],
    gens: [
      function hfs() {
        const C = U.ri(20, 80) * 10000, n = U.pick([5, 10]), m = U.ri(4, 10), k = U.ri(1, 3);
        const CAstart = C - C / n * k, depYr = U.round(C / n * (m - 1) / 12), CAh = CAstart - depYr;
        const F = U.nice(CAh * (0.6 + Math.random() * 0.35), 1000), cs = U.ri(1, 5) * 1000;
        const imp = Math.max(0, CAh - (F - cs));
        const askDep = Math.random() < 0.35;
        return N({
          q: [`A plant cost ${$(C)}, is depreciated straight line over ${n} years and had a carrying amount of ${$(CAstart)} at the start of 20X5. On ${U.mEn(m)} 20X5 it met the held for sale criteria; fair value was ${$(F)} and selling costs ${$(cs)}. What is the ${askDep ? '<b>depreciation charge</b> on the plant for 20X5' : '<b>impairment loss</b> on classification as held for sale'}?`, `Một nhà máy nguyên giá ${$(C)}, khấu hao đường thẳng ${n} năm, giá trị ghi sổ đầu năm 20X5 là ${$(CAstart)}. Ngày ${U.mVi(m)}/20X5 nhà máy thỏa mãn điều kiện giữ để bán; giá trị hợp lý ${$(F)}, chi phí bán ${$(cs)}. ${askDep ? '<b>Chi phí khấu hao</b> nhà máy năm 20X5' : '<b>Tổn thất suy giảm giá trị</b> khi phân loại giữ để bán'} là bao nhiêu?`],
          answer: askDep ? depYr : imp,
          distract: askDep ? [U.round(C / n), U.round(C / n * (13 - m) / 12), 0] : [Math.max(0, CAstart - (F - cs)), Math.max(0, CAh - F), U.round(C - F + cs)].filter(x => x !== imp),
          explain: [`Depreciation to the date of classification = ${$(C / n)} × ${m - 1}/12 = ${$(depYr)}, then depreciation stops. Carrying amount = ${$(CAh)}; FV less costs to sell = ${$(F - cs)}. Impairment = ${$(imp)}.`, `Khấu hao đến ngày phân loại = ${$(C / n)} × ${m - 1}/12 = ${$(depYr)}, sau đó ngừng khấu hao. Giá trị ghi sổ = ${$(CAh)}; FV trừ chi phí bán = ${$(F - cs)}. Tổn thất = ${$(imp)}.`],
          hint: ["Depreciate to the classification date, then compare with FV less costs to sell.", 'Khấu hao đến ngày phân loại, sau đó so sánh với FV − chi phí bán.']
        });
      },
      function priorError() {
        const P4 = U.ri(30, 90) * 10000, X = U.ri(2, 9) * 10000;
        return N({
          q: [`In 20X5 an entity finds that inventory at the end of 20X4 was overstated by ${$(X)} (material). Reported profit for 20X4 was ${$(P4)}. What is the <b>restated</b> profit for 20X4?`, `Năm 20X5 doanh nghiệp phát hiện hàng tồn kho cuối năm 20X4 bị ghi cao hơn thực tế ${$(X)} (trọng yếu). Lợi nhuận năm 20X4 đã báo cáo là ${$(P4)}. Lợi nhuận năm 20X4 <b>được trình bày lại</b> là bao nhiêu?`],
          answer: P4 - X, distract: [P4, P4 + X, P4 - 2 * X],
          explain: [`Closing inventory for 20X4 too high → 20X4 cost of sales too low → 20X4 profit overstated by ${$(X)}. Restated: ${$(P4)} − ${$(X)} = ${$(P4 - X)}. (20X5 profit will be ${$(X)} higher than before correction because opening inventory falls.)`, `Hàng tồn kho cuối năm 20X4 cao hơn → giá vốn 20X4 thấp hơn → lợi nhuận 20X4 bị ghi cao ${$(X)}. Trình bày lại: ${$(P4)} − ${$(X)} = ${$(P4 - X)}. (Lợi nhuận 20X5 sẽ cao hơn ${$(X)} so với số chưa điều chỉnh vì tồn kho đầu kỳ giảm.)`],
          hint: ["Higher closing inventory → higher profit in that period.", 'Tồn kho cuối kỳ cao → lợi nhuận kỳ đó cao.']
        });
      },
      function estimateChange() {
        const C = U.ri(10, 60) * 10000, n = U.pick([8, 10]), k = U.ri(2, 4), newRem = U.ri(2, 4);
        const CA = C - C / n * k, ans = U.round(CA / newRem);
        return N({
          q: [`A machine cost ${$(C)}, is depreciated straight line over ${n} years and has been depreciated for ${k} years. At the start of this year the <b>remaining</b> useful life is judged to be only ${newRem} years. What is this year's depreciation?`, `Máy nguyên giá ${$(C)}, khấu hao đường thẳng ${n} năm, đã khấu hao ${k} năm. Đầu năm nay, doanh nghiệp xác định thời gian hữu ích <b>còn lại</b> chỉ là ${newRem} năm. Khấu hao năm nay là bao nhiêu?`],
          answer: ans, distract: [U.round(C / n), U.round(C / (k + newRem)), U.round(C / newRem)],
          explain: [`Carrying amount = ${$(CA)}. Prospectively: ${$(CA)} ÷ ${newRem} = ${$(ans)}.`, `Giá trị ghi sổ = ${$(CA)}. Phi hồi tố: ${$(CA)} ÷ ${newRem} = ${$(ans)}.`],
          hint: ["Carrying amount ÷ the new remaining life.", 'Giá trị ghi sổ còn lại ÷ thời gian còn lại mới.']
        });
      }
    ]
  });

  /* ================= B12: IAS 33 ================= */
  FR.topic({
    id: 'B12', region: 'R4', name: 'EPS', std: 'IAS 33',
    q: [
      S(["How is <b>basic EPS</b> calculated?", '<b>EPS cơ bản</b> được tính thế nào?'],
        [["Profit attributable to ordinary shareholders ÷ weighted average number of ordinary shares", 'Lợi nhuận phân bổ cho cổ đông phổ thông ÷ số cổ phiếu phổ thông bình quân gia quyền'], ["Profit before tax ÷ year-end number of shares", 'Lợi nhuận trước thuế ÷ số cổ phiếu cuối năm'], ["Dividends ÷ number of shares", 'Cổ tức ÷ số cổ phiếu'], ["Profit ÷ share capital", 'Lợi nhuận ÷ vốn điều lệ']],
        ["Profit attributable to ordinary shareholders = profit after tax − irredeemable preference dividends − the NCI share.", 'Lợi nhuận phân bổ cho cổ đông phổ thông = lợi nhuận sau thuế − cổ tức ưu đãi (không mua lại) − phần của NCI.']),
      S(["How are dividends on <b>irredeemable</b> preference shares treated in EPS?", 'Cổ tức của cổ phiếu ưu đãi <b>không được mua lại (irredeemable)</b> được xử lý thế nào khi tính EPS?'],
        [["Deducted from profit to give the ordinary shareholders' profit", 'Trừ khỏi lợi nhuận để tính lợi nhuận của cổ đông phổ thông'], ["No adjustment", 'Không điều chỉnh'], ["Added to profit", 'Cộng vào lợi nhuận'], ["Deducted from the number of shares", 'Trừ khỏi số cổ phiếu']],
        ["Redeemable preference shares are a liability, so their dividends are already in finance costs.", 'Cổ phiếu ưu đãi được mua lại bắt buộc là nợ phải trả; cổ tức của chúng đã nằm trong chi phí tài chính.']),
      S(["How does a <b>bonus issue</b> affect EPS?", '<b>Phát hành cổ phiếu thưởng (bonus issue)</b> ảnh hưởng đến EPS thế nào?'],
        [["The shares are treated as if they had always been in issue; last year's EPS is restated", 'Coi như cổ phiếu đã tồn tại từ đầu kỳ; EPS năm trước được trình bày lại'], ["They are time-apportioned from the issue date", 'Tính theo thời gian từ ngày phát hành'], ["It has no effect", 'Không ảnh hưởng'], ["It affects diluted EPS only", 'Chỉ ảnh hưởng EPS pha loãng']],
        ["A bonus issue brings no new resources into the entity.", 'Phát hành thưởng không mang lại nguồn lực mới cho doanh nghiệp.']),
      S(["For <b>diluted EPS</b> with convertible bonds, how is the numerator adjusted?", 'Khi tính <b>EPS pha loãng</b> với trái phiếu chuyển đổi, tử số được điều chỉnh thế nào?'],
        [["Add back the after-tax interest on the bonds", 'Cộng lại chi phí lãi sau thuế của trái phiếu'], ["Add back the pre-tax interest", 'Cộng lại chi phí lãi trước thuế'], ["Deduct the interest", 'Trừ đi chi phí lãi'], ["No adjustment", 'Không điều chỉnh']],
        ["If converted, the interest would no longer be paid; profit rises by the interest net of tax.", 'Nếu chuyển đổi, doanh nghiệp không còn trả lãi; lợi nhuận tăng thêm phần lãi sau khi trừ ảnh hưởng thuế.']),
      S(["When are share options dilutive?", 'Quyền chọn mua cổ phiếu (options) có tác động pha loãng khi nào?'],
        [["When the exercise price is below the average market price", 'Khi giá thực hiện thấp hơn giá thị trường bình quân'], ["When the exercise price is above the market price", 'Khi giá thực hiện cao hơn giá thị trường'], ["Always", 'Luôn luôn'], ["Never", 'Không bao giờ']],
        ["Only the shares effectively \"issued for nothing\" (the bonus element) are added to the denominator.", 'Chỉ phần cổ phiếu "phát hành không thu tiền" (bonus element) được thêm vào mẫu số.']),
      S(["Why is diluted EPS presented?", 'Vì sao EPS pha loãng được trình bày?'],
        [["To warn shareholders of a potential future fall in EPS", 'Để cảnh báo cổ đông về mức giảm EPS tiềm tàng trong tương lai'], ["To forecast profit", 'Để dự báo lợi nhuận'], ["Because tax law requires it", 'Vì luật thuế yêu cầu'], ["To calculate dividends", 'Để tính cổ tức']],
        ["Diluted EPS is not a forecast; it is a warning signal.", 'EPS pha loãng không phải là dự báo mà là chỉ báo cảnh báo.'])
    ],
    gens: [
      function epsIssue() {
        const N0 = U.ri(20, 80) * 100000, Mi = U.ri(5, 30) * 100000, m = U.ri(2, 11), E = U.ri(20, 120) * 10000;
        const D = U.pick([0, 0, U.ri(2, 8) * 5000]);
        const w = N0 + Mi * (13 - m) / 12, ans = c1((E - D) / w * 100);
        return N({
          q: [`On 1 January 20X5 an entity has ${U.fmt(N0)} ordinary shares. On ${U.mEn(m)} 20X5 it issues ${U.fmt(Mi)} more at full market price. Profit after tax for 20X5 is ${$(E)}${D ? `; dividends on irredeemable preference shares are ${$(D)}` : ''}. What is basic EPS (cents, to 1 decimal place)?`, `Ngày 1/1/20X5 doanh nghiệp có ${U.fmt(N0)} cổ phiếu phổ thông. Ngày ${U.mVi(m)}/20X5 phát hành thêm ${U.fmt(Mi)} cổ phiếu theo giá thị trường. Lợi nhuận sau thuế năm 20X5 là ${$(E)}${D ? `; cổ tức cổ phiếu ưu đãi không mua lại là ${$(D)}` : ''}. EPS cơ bản (cent, làm tròn 1 chữ số thập phân) là bao nhiêu?`],
          answer: ans, dp: 1, unit: 'c', tol: 0.15,
          distract: [c1((E - D) / (N0 + Mi) * 100), c1(E / w * 100), c1((E - D) / N0 * 100)],
          explain: [`Weighted average shares = ${U.fmt(N0)} + ${U.fmt(Mi)} × ${13 - m}/12 = ${U.fmt(w)}. EPS = ${$(E - D)} ÷ ${U.fmt(w)} = <b>${ans} cents</b>.`, `Số cổ phiếu bình quân = ${U.fmt(N0)} + ${U.fmt(Mi)} × ${13 - m}/12 = ${U.fmt(w)}. EPS = ${$(E - D)} ÷ ${U.fmt(w)} = <b>${ans} cent</b>.`],
          hint: ["Shares issued at full market price are time-apportioned.", 'Cổ phiếu phát hành theo giá thị trường được tính theo thời gian lưu hành.']
        });
      },
      function epsBonus() {
        const N0 = U.ri(20, 80) * 100000, k = U.pick([2, 3, 4, 5]), E = U.ri(20, 120) * 10000, e0 = U.ri(150, 450) / 10;
        const askPrior = Math.random() < 0.5;
        const ans = askPrior ? c1(e0 * k / (k + 1)) : c1(E / (N0 * (1 + 1 / k)) * 100);
        return N({
          q: [`At the start of 20X5 an entity has ${U.fmt(N0)} shares. On 1 July 20X5 it makes a bonus issue of 1 new share for every ${k} held. Profit for 20X5: ${$(E)}. Published EPS for 20X4: ${e0.toFixed(1)} cents. What is ${askPrior ? '<b>the restated EPS for 20X4</b>' : '<b>EPS for 20X5</b>'} (cents, to 1 decimal place)?`, `Đầu năm 20X5 doanh nghiệp có ${U.fmt(N0)} cổ phiếu. Ngày 1/7/20X5 phát hành cổ phiếu thưởng tỷ lệ 1 cổ phiếu mới cho mỗi ${k} cổ phiếu đang nắm giữ. Lợi nhuận năm 20X5: ${$(E)}. EPS năm 20X4 đã công bố: ${e0.toFixed(1)} cent. ${askPrior ? '<b>EPS năm 20X4 được trình bày lại</b>' : '<b>EPS năm 20X5</b>'} (cent, 1 chữ số thập phân) là bao nhiêu?`],
          answer: ans, dp: 1, unit: 'c', tol: 0.15,
          distract: askPrior ? [e0, c1(e0 * (k + 1) / k), c1(e0 / 2)] : [c1(E / N0 * 100), c1(E / (N0 + N0 / k * 0.5) * 100), c1(E / (N0 * (1 + 1 / k)) * 10)],
          explain: [`Shares after the bonus = ${U.fmt(N0)} × ${k + 1}/${k} = ${U.fmt(N0 * (k + 1) / k)}, treated as held all year. EPS 20X5 = ${c1(E / (N0 * (1 + 1 / k)) * 100)} cents. Restated EPS 20X4 = ${e0.toFixed(1)} × ${k}/${k + 1} = ${c1(e0 * k / (k + 1))} cents.`, `Số cổ phiếu sau thưởng = ${U.fmt(N0)} × ${k + 1}/${k} = ${U.fmt(N0 * (k + 1) / k)}, coi như có từ đầu năm. EPS 20X5 = ${c1(E / (N0 * (1 + 1 / k)) * 100)} cent. EPS 20X4 trình bày lại = ${e0.toFixed(1)} × ${k}/${k + 1} = ${c1(e0 * k / (k + 1))} cent.`],
          hint: ["Bonus issue: adjust retrospectively, with no time apportionment.", 'Cổ phiếu thưởng: điều chỉnh hồi tố, không theo thời gian.']
        });
      },
      function epsRights() {
        const N0 = U.ri(20, 60) * 100000, k = U.pick([2, 3, 4, 5]), c = U.ri(20, 50) / 10;
        const p = U.round(c * U.pick([0.5, 0.6, 0.7, 0.8]), 1), m = U.ri(3, 10), E = U.ri(30, 120) * 10000;
        const terp = (k * c + p) / (k + 1), bf = c / terp;
        const w = N0 * bf * (m - 1) / 12 + N0 * (1 + 1 / k) * (13 - m) / 12;
        const ans = c1(E / w * 100);
        return N({
          q: [`At the start of 20X5 an entity has ${U.fmt(N0)} shares. On ${U.mEn(m)} 20X5 it makes a rights issue of 1 new share for every ${k} held at $${p.toFixed(2)}; the market price just before (cum-rights) is $${c.toFixed(2)}. Profit for 20X5: ${$(E)}. What is basic EPS for 20X5 (cents, to 1 decimal place)?`, `Đầu năm 20X5 doanh nghiệp có ${U.fmt(N0)} cổ phiếu. Ngày ${U.mVi(m)}/20X5 phát hành quyền mua (rights issue) tỷ lệ 1 cổ phiếu mới cho mỗi ${k} cổ phiếu với giá $${p.toFixed(2)}; giá thị trường ngay trước ngày phát hành (cum-rights) là $${c.toFixed(2)}. Lợi nhuận năm 20X5: ${$(E)}. EPS cơ bản năm 20X5 (cent, 1 chữ số thập phân) là bao nhiêu?`],
          answer: ans, dp: 1, unit: 'c', tol: 0.25,
          distract: [c1(E / (N0 * (1 + 1 / k)) * 100), c1(E / (N0 + N0 / k * (13 - m) / 12) * 100), c1(E / N0 * 100)],
          explain: [`TERP = (${k} × $${c.toFixed(2)} + $${p.toFixed(2)}) ÷ ${k + 1} = $${terp.toFixed(3)}. Bonus fraction = ${c.toFixed(2)}/${terp.toFixed(3)} = ${bf.toFixed(4)}.<br>Weighted average = ${U.fmt(N0)} × ${bf.toFixed(4)} × ${m - 1}/12 + ${U.fmt(N0 * (1 + 1 / k))} × ${13 - m}/12 = ${U.fmt(U.round(w))}.<br>EPS = ${$(E)} ÷ ${U.fmt(U.round(w))} = <b>${ans} cents</b>.`, `TERP = (${k} × $${c.toFixed(2)} + $${p.toFixed(2)}) ÷ ${k + 1} = $${terp.toFixed(3)}. Hệ số thưởng = ${c.toFixed(2)}/${terp.toFixed(3)} = ${bf.toFixed(4)}.<br>Bình quân = ${U.fmt(N0)} × ${bf.toFixed(4)} × ${m - 1}/12 + ${U.fmt(N0 * (1 + 1 / k))} × ${13 - m}/12 = ${U.fmt(U.round(w))}.<br>EPS = ${$(E)} ÷ ${U.fmt(U.round(w))} = <b>${ans} cent</b>.`],
          hint: ["Work out TERP, then multiply the pre-issue shares by cum-rights price ÷ TERP.", 'Tính TERP, nhân số cổ phiếu trước phát hành với giá cum-rights ÷ TERP.']
        });
      },
      function dilutedConv() {
        const E = U.ri(40, 150) * 10000, N0 = U.ri(30, 100) * 100000, L = U.ri(5, 30) * 100000, i = U.pick([5, 6, 8]), t = U.pick([20, 25, 30]), q = U.pick([20, 25, 40, 50]);
        const num = E + L * i / 100 * (1 - t / 100), den = N0 + L / 100 * q, ans = c1(num / den * 100);
        return N({
          q: [`Profit for the year is ${$(E)} and ${U.fmt(N0)} shares were in issue all year. The entity has ${$(L)} of ${i}% convertible bonds, convertible into ${q} shares for every $100 of bonds. The tax rate is ${t}%. What is <b>diluted EPS</b> (cents, to 1 decimal place)?`, `Lợi nhuận năm ${$(E)}, ${U.fmt(N0)} cổ phiếu lưu hành cả năm. Doanh nghiệp có trái phiếu chuyển đổi ${$(L)}, lãi ${i}%, có thể chuyển thành ${q} cổ phiếu cho mỗi $100 mệnh giá. Thuế suất ${t}%. <b>EPS pha loãng</b> (cent, 1 chữ số thập phân) là bao nhiêu?`],
          answer: ans, dp: 1, unit: 'c', tol: 0.15,
          distract: [c1(E / den * 100), c1((E + L * i / 100) / den * 100), c1(E / N0 * 100)],
          explain: [`Numerator = ${$(E)} + ${$(L * i / 100)} × (1 − ${t}%) = ${$(num)}. Denominator = ${U.fmt(N0)} + ${U.fmt(L / 100 * q)} = ${U.fmt(den)}. Diluted EPS = <b>${ans} cents</b>.`, `Tử số = ${$(E)} + ${$(L * i / 100)} × (1 − ${t}%) = ${$(num)}. Mẫu số = ${U.fmt(N0)} + ${U.fmt(L / 100 * q)} = ${U.fmt(den)}. EPS pha loãng = <b>${ans} cent</b>.`],
          hint: ["Add after-tax interest to the numerator and the conversion shares to the denominator.", 'Cộng lãi sau thuế vào tử số, cộng cổ phiếu chuyển đổi vào mẫu số.']
        });
      },
      function dilutedOpt() {
        const E = U.ri(40, 150) * 10000, N0 = U.ri(30, 100) * 100000, O = U.ri(5, 20) * 100000, P = U.ri(30, 60) / 10, x = U.round(P * U.pick([0.5, 0.6, 0.75, 0.8]), 2);
        const free = O * (1 - x / P), ans = c1(E / (N0 + free) * 100);
        return N({
          q: [`Profit for the year is ${$(E)} and ${U.fmt(N0)} shares were in issue all year. There are ${U.fmt(O)} share options with an exercise price of $${x.toFixed(2)}; the average market price was $${P.toFixed(2)}. What is <b>diluted EPS</b> (cents, to 1 decimal place)?`, `Lợi nhuận năm ${$(E)}, ${U.fmt(N0)} cổ phiếu lưu hành cả năm. Có ${U.fmt(O)} quyền chọn mua cổ phiếu với giá thực hiện $${x.toFixed(2)}; giá thị trường bình quân năm là $${P.toFixed(2)}. <b>EPS pha loãng</b> (cent, 1 chữ số thập phân) là bao nhiêu?`],
          answer: ans, dp: 1, unit: 'c', tol: 0.15,
          distract: [c1(E / (N0 + O) * 100), c1(E / N0 * 100), c1(E / (N0 + O * x / P) * 100)],
          explain: [`Shares issued for nothing = ${U.fmt(O)} − ${U.fmt(O)} × ${x.toFixed(2)}/${P.toFixed(2)} = ${U.fmt(U.round(free))}. Diluted EPS = ${$(E)} ÷ ${U.fmt(U.round(N0 + free))} = <b>${ans} cents</b>.`, `Cổ phiếu phát hành không thu tiền = ${U.fmt(O)} − ${U.fmt(O)} × ${x.toFixed(2)}/${P.toFixed(2)} = ${U.fmt(U.round(free))}. EPS pha loãng = ${$(E)} ÷ ${U.fmt(U.round(N0 + free))} = <b>${ans} cent</b>.`],
          hint: ["Add only the \"free\" shares = options × (1 − exercise price/market price).", 'Chỉ cộng phần cổ phiếu "miễn phí" = quyền chọn × (1 − giá thực hiện/giá thị trường).']
        });
      }
    ]
  });

  /* ================= B13: IAS 21 ================= */
  FR.topic({
    id: 'B13', region: 'R4', name: ["Foreign currency transactions", 'Giao dịch ngoại tệ'], std: 'IAS 21',
    q: [
      S(["At what rate is a foreign currency transaction first recorded?", 'Giao dịch ngoại tệ được ghi nhận ban đầu theo tỷ giá nào?'],
        [["The spot rate on the transaction date", 'Tỷ giá giao ngay tại ngày giao dịch'], ["The year-end rate", 'Tỷ giá cuối năm'], ["Last year's average rate", 'Tỷ giá bình quân năm trước'], ["The settlement date rate", 'Tỷ giá ngày thanh toán']],
        ["An average rate for the period may be used if rates do not fluctuate much.", 'Có thể dùng tỷ giá bình quân của kỳ nếu tỷ giá không biến động nhiều.']),
      S(["At the period end, how are <b>monetary items</b> (receivables, payables, loans) in a foreign currency translated?", 'Cuối kỳ, các <b>khoản mục tiền tệ</b> (phải thu, phải trả, khoản vay) có gốc ngoại tệ được quy đổi thế nào?'],
        [["At the closing rate, with differences in profit or loss", 'Theo tỷ giá cuối kỳ (closing rate); chênh lệch vào lãi lỗ'], ["Left at the historical rate", 'Giữ tỷ giá lịch sử'], ["At the average rate", 'Theo tỷ giá bình quân'], ["With differences in OCI", 'Chênh lệch vào OCI']],
        ["Exchange differences on monetary items go to profit or loss.", 'Chênh lệch tỷ giá của khoản mục tiền tệ được ghi vào lãi lỗ.']),
      S(["How are <b>non-monetary items</b> held at historical cost (such as property or inventory) in a foreign currency translated?", '<b>Khoản mục phi tiền tệ</b> đo theo giá gốc (ví dụ TSCĐ, hàng tồn kho) có gốc ngoại tệ được quy đổi thế nào?'],
        [["Left at the historical rate on the transaction date", 'Giữ nguyên theo tỷ giá lịch sử tại ngày giao dịch'], ["At the closing rate", 'Theo tỷ giá cuối kỳ'], ["At the average rate", 'Theo tỷ giá bình quân'], ["They are not recognised", 'Không ghi nhận']],
        ["Non-monetary items measured at fair value are translated at the rate when fair value was determined.", 'Khoản mục phi tiền tệ đo theo giá trị hợp lý được quy đổi theo tỷ giá tại ngày xác định giá trị hợp lý.']),
      S(["What is the <b>functional currency</b>?", '<b>Đồng tiền chức năng (functional currency)</b> là gì?'],
        [["The currency of the primary economic environment in which the entity operates", 'Đồng tiền của môi trường kinh tế chính nơi doanh nghiệp hoạt động'], ["The currency of the country of incorporation", 'Đồng tiền của nước nơi đăng ký kinh doanh'], ["The US dollar", 'Đô la Mỹ'], ["The parent's currency", 'Đồng tiền của công ty mẹ']],
        ["Usually the currency that mainly influences selling prices, labour and materials costs.", 'Thường là đồng tiền chủ yếu ảnh hưởng đến giá bán, chi phí lao động và nguyên vật liệu.'])
    ],
    gens: [
      function fxPayable() {
        const X = U.ri(10, 90) * 10000, a = U.ri(15, 30) / 10, cl = U.round(a * (0.85 + Math.random() * 0.3), 2);
        const settled = Math.random() < 0.4;
        const init = X / a, end = X / cl, diff = U.round(init - end);
        return N({
          q: [`On 1 October 20X5 an entity (functional currency $) buys goods from a foreign supplier for ${U.fmt(X)} Kr, when the rate is ${a.toFixed(2)} Kr = $1. ${settled ? `The amount is paid on 30 November 20X5 when the rate is ${cl.toFixed(2)} Kr = $1.` : `At 31 December 20X5 it is still unpaid; the year-end rate is ${cl.toFixed(2)} Kr = $1.`} What exchange gain (loss) goes to profit or loss for 20X5? <i>(Enter a negative number for a loss)</i>`, `Ngày 1/10/20X5 doanh nghiệp (đồng tiền chức năng $) mua hàng của nhà cung cấp nước ngoài trị giá ${U.fmt(X)} Kr, khi tỷ giá là ${a.toFixed(2)} Kr = $1. ${settled ? `Khoản nợ được thanh toán ngày 30/11/20X5 khi tỷ giá ${cl.toFixed(2)} Kr = $1.` : `Đến 31/12/20X5 khoản nợ chưa thanh toán; tỷ giá cuối năm ${cl.toFixed(2)} Kr = $1.`} Lãi (lỗ) tỷ giá ghi vào lãi lỗ năm 20X5 là bao nhiêu? <i>(Nhập số âm nếu lỗ)</i>`],
          answer: diff, distract: [-diff, U.round(X / a), U.round(X * (cl - a))].filter(x => x !== diff),
          explain: [`Initially: ${U.fmt(X)} ÷ ${a.toFixed(2)} = ${$(U.round(init))}. ${settled ? 'On payment' : 'At year end'}: ${U.fmt(X)} ÷ ${cl.toFixed(2)} = ${$(U.round(end))}. ${diff >= 0 ? 'The liability fell → gain' : 'The liability rose → loss'} ${$(Math.abs(diff))}.`, `Ban đầu: ${U.fmt(X)} ÷ ${a.toFixed(2)} = ${$(U.round(init))}. ${settled ? 'Khi thanh toán' : 'Cuối năm'}: ${U.fmt(X)} ÷ ${cl.toFixed(2)} = ${$(U.round(end))}. ${diff >= 0 ? 'Nợ phải trả giảm → lãi' : 'Nợ phải trả tăng → lỗ'} ${$(Math.abs(diff))}.`],
          hint: ["Compare the $ value of the liability at the start and at payment or year end.", 'So sánh số $ của khoản nợ ban đầu và tại ngày thanh toán/cuối năm.']
        });
      },
      function fxInventory() {
        const X = U.ri(10, 90) * 10000, a = U.ri(15, 30) / 10, cl = U.round(a * (0.85 + Math.random() * 0.3), 2);
        const ans = U.round(X / a);
        return N({
          q: [`An entity imports goods for ${U.fmt(X)} Kr when the rate is ${a.toFixed(2)} Kr = $1. At the year end they are unsold (NRV exceeds cost) and the rate is ${cl.toFixed(2)} Kr = $1. At what value is the inventory shown?`, `Doanh nghiệp mua hàng nhập khẩu ${U.fmt(X)} Kr khi tỷ giá ${a.toFixed(2)} Kr = $1. Cuối năm hàng chưa bán (NRV cao hơn giá gốc) và tỷ giá là ${cl.toFixed(2)} Kr = $1. Hàng tồn kho được ghi nhận trên BCTC với giá trị bao nhiêu?`],
          answer: ans, distract: [U.round(X / cl), U.round(X / ((a + cl) / 2)), U.round(X * a)],
          explain: [`Inventory is a non-monetary item at cost → keep the historical rate: ${U.fmt(X)} ÷ ${a.toFixed(2)} = ${$(ans)}.`, `Hàng tồn kho là khoản mục phi tiền tệ đo theo giá gốc → giữ tỷ giá lịch sử: ${U.fmt(X)} ÷ ${a.toFixed(2)} = ${$(ans)}.`],
          hint: ["Non-monetary items are not retranslated.", 'Khoản mục phi tiền tệ: không quy đổi lại.']
        });
      }
    ]
  });

  /* ================= Tình huống vùng 4 ================= */
  FR.addCase({
    id: 'CB3', region: 'R4', topic: 'B12', title: ["Case: Red River", 'Tình huống: Red River'],
    gen() {
      const N0 = U.ri(20, 50) * 100000, k = 4, c = U.ri(25, 45) / 10, p = U.round(c * 0.6, 1), m = 4, E = U.ri(40, 100) * 10000;
      const terp = (k * c + p) / (k + 1), bf = c / terp, w = N0 * bf * 3 / 12 + N0 * 1.25 * 9 / 12, eps = c1(E / w * 100);
      const C = U.ri(20, 50) * 10000, CAh = U.round(C * 0.6), F = U.nice(CAh * 0.75, 1000), cs = 5000;
      const X = U.ri(20, 60) * 10000, a = 2, cl = 2.5;
      const scenario = [`<p><b>Red River</b> is listed on a stock exchange. Its year ends on 31 December 20X5.</p><ol>
        <li>It began the year with ${U.fmt(N0)} shares. On 1 April 20X5 it made a 1 for ${k} rights issue at $${p.toFixed(2)}; the cum-rights price was $${c.toFixed(2)}. Profit for the year: ${$(E)}.</li>
        <li>On 1 July 20X5 an office building (carrying amount at that date ${$(CAh)}) was classified as held for sale; fair value ${$(F)}, selling costs ${$(cs)}.</li>
        <li>On 1 November 20X5 it bought materials for ${U.fmt(X)} Kr (rate 2.00 Kr = $1), unpaid at the year end; the rate at 31 December 20X5 was 2.50 Kr = $1.</li>
        <li>It decided to change from the cost model to the fair value model for investment property.</li></ol>`, `<p><b>Red River</b> niêm yết trên sàn chứng khoán. Năm tài chính kết thúc 31/12/20X5.</p><ol>
        <li>Đầu năm có ${U.fmt(N0)} cổ phiếu. Ngày 1/4/20X5 phát hành quyền mua 1 cho ${k}, giá $${p.toFixed(2)}; giá cum-rights $${c.toFixed(2)}. Lợi nhuận năm: ${$(E)}.</li>
        <li>Ngày 1/7/20X5, một tòa văn phòng (giá trị ghi sổ tại ngày đó ${$(CAh)}) được phân loại giữ để bán; giá trị hợp lý ${$(F)}, chi phí bán ${$(cs)}.</li>
        <li>Ngày 1/11/20X5 mua nguyên liệu ${U.fmt(X)} Kr (tỷ giá 2,00 Kr = $1), chưa thanh toán đến cuối năm; tỷ giá 31/12/20X5 là 2,50 Kr = $1.</li>
        <li>Công ty quyết định chuyển từ mô hình giá gốc sang mô hình giá trị hợp lý cho bất động sản đầu tư.</li></ol>`];
      return {
        title: ["Case: Red River", 'Tình huống: Red River'], scenario,
        qs: [
          N({ q: ["What is the theoretical ex-rights price (TERP)? ($, to 2 decimal places)", 'Giá cổ phiếu lý thuyết sau phát hành quyền (TERP) là bao nhiêu? ($, 2 chữ số thập phân)'], answer: U.round(terp, 2), dp: 2, unit: '', tol: 0.011, distract: [U.round((c + p) / 2, 2), c, U.round((c * 4 + p) / 4, 2)], topic: 'B12',
            explain: `TERP = (4 × ${c.toFixed(2)} + ${p.toFixed(2)}) ÷ 5 = $${terp.toFixed(2)}.` }),
          N({ q: ["What is basic EPS for 20X5? (cents, to 1 decimal place)", 'EPS cơ bản năm 20X5 là bao nhiêu? (cent, 1 chữ số thập phân)'], answer: eps, dp: 1, unit: 'c', tol: 0.25, distract: [c1(E / (N0 * 1.25) * 100), c1(E / N0 * 100), c1(E / (N0 + N0 / 4 * 0.75) * 100)], topic: 'B12',
            explain: [`Weighted average = ${U.fmt(N0)} × ${bf.toFixed(4)} × 3/12 + ${U.fmt(N0 * 1.25)} × 9/12 = ${U.fmt(U.round(w))}. EPS = ${eps} cents.`, `Bình quân = ${U.fmt(N0)} × ${bf.toFixed(4)} × 3/12 + ${U.fmt(N0 * 1.25)} × 9/12 = ${U.fmt(U.round(w))}. EPS = ${eps} cent.`] }),
          N({ q: ["What is the loss on classifying the office building (2) as held for sale?", 'Tổn thất khi phân loại tòa văn phòng (2) là giữ để bán là bao nhiêu?'], answer: CAh - (F - cs), distract: [CAh - F, CAh, F - cs], topic: 'B11',
            explain: `${$(CAh)} − (${$(F)} − ${$(cs)}) = ${$(CAh - F + cs)}.` }),
          N({ q: ["What exchange gain (loss) arises on the payable (3) in 20X5? (Enter a negative number for a loss)", 'Lãi (lỗ) tỷ giá từ khoản nợ (3) năm 20X5? (Nhập số âm nếu lỗ)'], answer: U.round(X / a - X / cl), distract: [-U.round(X / a - X / cl), U.round(X / cl), U.round(X / a)], topic: 'B13',
            explain: [`Initially ${$(X / a)}, at year end ${$(X / cl)}. The liability fell → gain ${$(X / a - X / cl)}.`, `Ban đầu ${$(X / a)}, cuối năm ${$(X / cl)}. Nợ giảm → lãi ${$(X / a - X / cl)}.`] }),
          S(["How is the move to the fair value model (4) accounted for?", 'Việc chuyển sang mô hình giá trị hợp lý (4) được xử lý thế nào?'], [["A change in accounting policy, applied retrospectively", 'Thay đổi chính sách kế toán, áp dụng hồi tố'], ["A change in estimate, applied prospectively", 'Thay đổi ước tính, áp dụng phi hồi tố'], ["A prior period error", 'Sai sót kỳ trước'], ["The change is not permitted", 'Không được phép thay đổi']],
            ["It is a policy choice between the two IAS 40 models, so it is applied retrospectively under IAS 8.", 'Đây là lựa chọn chính sách giữa hai mô hình của IAS 40, nên áp dụng hồi tố theo IAS 8.'], { topic: 'B11' })
        ]
      };
    }
  });
})();
