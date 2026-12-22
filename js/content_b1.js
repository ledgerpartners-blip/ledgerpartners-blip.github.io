/* PART B (i) — Tangible and intangible non-current assets, impairment (original content, EN + VI) */
(function () {
  const { S, M, N, J, U } = FR;
  const $ = U.money, mE = U.mEn, mV = U.mVi;
  const AD = 'Accumulated depreciation';

  /* ================= B1: IAS 16 / IAS 23 / IAS 40 ================= */
  FR.topic({
    id: 'B1', region: 'R2', name: ['Property, plant & equipment', 'TSCĐ hữu hình'], std: 'IAS 16 · IAS 23 · IAS 40',
    q: [
      M(['Which costs are included in the <b>cost</b> of a machine under IAS 16? (Select all that apply)', 'Những chi phí nào được tính vào <b>nguyên giá</b> máy móc theo IAS 16? (Chọn tất cả đáp án đúng)'],
        [['Non-refundable import duty', 'Thuế nhập khẩu không được hoàn lại'], ['Site preparation for installation', 'Chi phí chuẩn bị mặt bằng lắp đặt'], ['Engineering fees for installation', 'Phí tư vấn kỹ thuật lắp đặt']],
        [['Training the operators', 'Đào tạo nhân viên vận hành'], ['General overheads', 'Chi phí quản lý chung'], ['Initial operating losses while the machine runs below capacity', 'Lỗ hoạt động ban đầu khi máy chưa chạy hết công suất']],
        ['Cost is purchase price (after discounts), non-refundable taxes and costs directly attributable to bringing the asset to working condition. Training, overheads and start-up losses are expensed.', 'Nguyên giá gồm giá mua (trừ chiết khấu), thuế không được hoàn lại và chi phí trực tiếp đưa tài sản vào trạng thái sẵn sàng sử dụng. Đào tạo, quản lý chung và lỗ ban đầu ghi vào chi phí.']),
      S(['An aircraft body lasts 25 years and its engines must be replaced every 8 years. How should it be depreciated under IAS 16?', 'Thân máy bay dùng 25 năm và động cơ phải thay mỗi 8 năm. Theo IAS 16, máy bay được khấu hao thế nào?'],
        [['Each significant component separately over its own useful life', 'Khấu hao riêng từng bộ phận quan trọng theo thời gian hữu ích riêng'], ['The whole aircraft over 25 years', 'Toàn bộ trong 25 năm'], ['The whole aircraft over 8 years', 'Toàn bộ trong 8 năm'], ['Do not depreciate the engines', 'Không khấu hao động cơ']],
        ['Major components with different lives are depreciated separately. When an engine is replaced, the new one is capitalised and the old one derecognised.', 'Các bộ phận chính có thời gian sử dụng khác nhau được khấu hao riêng. Khi thay động cơ, động cơ mới được vốn hóa và phần còn lại của động cơ cũ được loại bỏ.']),
      S(['If an entity revalues one office building, what does IAS 16 require?', 'Nếu doanh nghiệp đánh giá lại một tòa nhà văn phòng, IAS 16 yêu cầu điều gì?'],
        [['The whole class of similar assets must be revalued', 'Phải đánh giá lại toàn bộ nhóm tài sản cùng loại'], ['Only that building is revalued', 'Chỉ đánh giá lại tòa nhà đó'], ['All the entity\'s PPE must be revalued', 'Đánh giá lại toàn bộ TSCĐ của doanh nghiệp'], ['No regular revaluation is needed', 'Không cần đánh giá lại định kỳ']],
        ['Revaluing by class stops cherry-picking assets that have gone up. Revaluations must be frequent enough that carrying amount is not materially different from fair value.', 'Đánh giá lại theo nhóm để tránh "chọn lọc" tài sản tăng giá. Việc đánh giá lại phải đủ thường xuyên để giá trị ghi sổ không khác biệt trọng yếu so với giá trị hợp lý.']),
      S(['Where is the transfer of <b>excess depreciation</b> from revaluation surplus to retained earnings shown?', 'Khoản chuyển <b>khấu hao vượt</b> từ thặng dư đánh giá lại sang lợi nhuận giữ lại được trình bày ở đâu?'],
        [['In the statement of changes in equity, not through profit or loss', 'Trong báo cáo thay đổi vốn chủ sở hữu, không qua lãi lỗ'], ['In profit or loss', 'Trong lãi lỗ'], ['In other comprehensive income', 'Trong thu nhập toàn diện khác (OCI)'], ['In the notes only', 'Chỉ trong thuyết minh']],
        ['It is a transfer within equity. It does not pass through profit or loss or OCI.', 'Đây là chuyển khoản nội bộ trong vốn chủ sở hữu, không qua lãi lỗ hay OCI.']),
      S(['Under the IAS 40 <b>fair value model</b>, how is investment property treated?', 'Theo <b>mô hình giá trị hợp lý</b> của IAS 40, bất động sản đầu tư được xử lý thế nào?'],
        [['Not depreciated; fair value changes go to profit or loss', 'Không khấu hao; thay đổi giá trị hợp lý ghi vào lãi lỗ'], ['Depreciated; changes go to OCI', 'Khấu hao; thay đổi ghi vào OCI'], ['Not depreciated; changes go to OCI', 'Không khấu hao; thay đổi ghi vào OCI'], ['Depreciated; never revalued', 'Khấu hao; không đánh giá lại']],
        ['This is a key difference from the IAS 16 revaluation model, where gains go to OCI.', 'Đây là khác biệt quan trọng so với mô hình đánh giá lại của IAS 16, nơi lãi đánh giá lại ghi vào OCI.']),
      S(['A building the entity uses as its head office is accounted for under which standard?', 'Tòa nhà doanh nghiệp dùng làm trụ sở chính được hạch toán theo chuẩn mực nào?'],
        [['IAS 16 — owner-occupied property', 'IAS 16 — bất động sản chủ sở hữu sử dụng'], ['IAS 40 — investment property', 'IAS 40 — bất động sản đầu tư'], ['IAS 2 — inventories', 'IAS 2 — hàng tồn kho'], ['IFRS 5 — held for sale', 'IFRS 5 — tài sản giữ để bán']],
        ['Investment property is held to earn rent or for capital appreciation, not for the entity\'s own use.', 'Bất động sản đầu tư nắm giữ để cho thuê hoặc chờ tăng giá, không phải để doanh nghiệp sử dụng.']),
      S(['Under IAS 23, how are borrowing costs directly attributable to building a <b>qualifying asset</b> treated?', 'Theo IAS 23, chi phí đi vay liên quan trực tiếp đến việc xây dựng <b>tài sản đủ điều kiện</b> được xử lý thế nào?'],
        [['They must be capitalised', 'Bắt buộc vốn hóa vào giá trị tài sản'], ['Capitalise or expense, by choice', 'Được chọn vốn hóa hoặc ghi chi phí'], ['Always expensed', 'Luôn ghi vào chi phí'], ['Taken to OCI', 'Ghi vào OCI']],
        ['Capitalisation is required. A qualifying asset takes a substantial period of time to get ready for use or sale.', 'IAS 23 bắt buộc vốn hóa. Tài sản đủ điều kiện là tài sản cần một khoảng thời gian đáng kể để sẵn sàng sử dụng hoặc bán.']),
      S(['When must capitalisation of borrowing costs <b>cease</b>?', 'Khi nào phải <b>ngừng vốn hóa</b> chi phí đi vay?'],
        [['When the asset is substantially ready for its intended use', 'Khi tài sản về cơ bản đã sẵn sàng cho mục đích sử dụng'], ['When the loan is repaid', 'Khi trả hết khoản vay'], ['At the year end', 'Vào cuối năm tài chính'], ['When the asset starts earning revenue', 'Khi tài sản bắt đầu tạo ra doanh thu']],
        ['Capitalisation is also suspended during extended periods when construction stops.', 'Vốn hóa cũng tạm dừng khi xây dựng bị gián đoạn kéo dài.']),
      S(['How are routine repairs and maintenance on a machine treated?', 'Chi phí bảo trì, sửa chữa thường xuyên máy móc được xử lý thế nào?'],
        [['Expensed as incurred', 'Ghi vào chi phí khi phát sinh'], ['Added to cost', 'Vốn hóa vào nguyên giá'], ['Deducted from accumulated depreciation', 'Ghi giảm khấu hao lũy kế'], ['Spread over 3 years', 'Phân bổ trong 3 năm']],
        ['Day-to-day servicing does not add future economic benefits, so it is expensed.', 'Chi phí duy trì hằng ngày không làm tăng lợi ích kinh tế tương lai nên ghi vào chi phí.']),
      S(['How is a change in an asset\'s estimated <b>useful life</b> accounted for?', 'Thay đổi <b>thời gian sử dụng hữu ích</b> ước tính được xử lý thế nào?'],
        [['As a change in accounting estimate: prospectively', 'Thay đổi ước tính kế toán: áp dụng phi hồi tố'], ['As a change in policy: retrospectively', 'Thay đổi chính sách: hồi tố'], ['As a prior period error: restated', 'Sai sót kỳ trước: trình bày lại'], ['It cannot be changed', 'Không được phép thay đổi']],
        ['The remaining carrying amount is depreciated over the new remaining useful life (IAS 8).', 'Giá trị ghi sổ còn lại được khấu hao trong thời gian hữu ích còn lại mới (IAS 8).'])
    ],
    gens: [
      function cost() {
        const price = U.ri(80, 250) * 1000, disc = U.pick([0, 5, 10]), net = U.round(price * (1 - disc / 100));
        const duty = U.ri(2, 9) * 1000, deliv = U.ri(1, 6) * 1000, install = U.ri(3, 12) * 1000, test = U.ri(1, 4) * 1000, train = U.ri(2, 7) * 1000, admin = U.ri(1, 5) * 1000;
        const ans = net + duty + deliv + install + test;
        return N({
          q: [`The company has bought a production line:<ul><li>List price ${$(price)}${disc ? `, less a ${disc}% trade discount` : ''}</li><li>Import duty (non-refundable) ${$(duty)}</li><li>Delivery to the factory ${$(deliv)}</li><li>Installation ${$(install)}</li><li>Testing ${$(test)}</li><li>Staff training ${$(train)}</li><li>Allocated general overheads ${$(admin)}</li></ul>What is the cost of the line under IAS 16?`,
            `Doanh nghiệp mua một dây chuyền sản xuất:<ul><li>Giá niêm yết ${$(price)}${disc ? `, chiết khấu thương mại ${disc}%` : ''}</li><li>Thuế nhập khẩu (không hoàn lại) ${$(duty)}</li><li>Vận chuyển đến nhà máy ${$(deliv)}</li><li>Lắp đặt ${$(install)}</li><li>Chạy thử ${$(test)}</li><li>Đào tạo công nhân ${$(train)}</li><li>Phân bổ chi phí quản lý chung ${$(admin)}</li></ul>Nguyên giá dây chuyền theo IAS 16 là bao nhiêu?`],
          answer: ans, distract: [ans + train, ans + train + admin, disc ? price + duty + deliv + install + test : ans - test - duty],
          explain: [`Cost = ${$(net)} (after discount) + ${$(duty)} + ${$(deliv)} + ${$(install)} + ${$(test)} = <b>${$(ans)}</b>. Training and overheads are not capitalised.`, `Nguyên giá = ${$(net)} (sau chiết khấu) + ${$(duty)} + ${$(deliv)} + ${$(install)} + ${$(test)} = <b>${$(ans)}</b>. Đào tạo và quản lý chung không được vốn hóa.`],
          hint: ['Include only costs that bring the asset to working condition.', 'Chỉ gồm chi phí trực tiếp đưa tài sản vào trạng thái sẵn sàng sử dụng.']
        });
      },
      function depTime() {
        const n = U.pick([4, 5, 8, 10]), C = U.ri(6, 24) * 10000, R = U.ri(0, 4) * 2000, m = U.ri(2, 11);
        const yearly = (C - R) / n, ans = U.round(yearly * (13 - m) / 12);
        return N({
          q: [`A machine was bought on ${mE(m)} 20X5 for ${$(C)}. Estimated residual value is ${$(R)}, useful life ${n} years, straight-line, time-apportioned. What is the depreciation charge for the year ended 31 December 20X5?`,
            `Một máy được mua ngày ${mV(m)}/20X5 giá ${$(C)}. Giá trị thanh lý ước tính ${$(R)}, thời gian hữu ích ${n} năm, khấu hao đường thẳng theo thời gian sử dụng. Chi phí khấu hao năm kết thúc 31/12/20X5 là bao nhiêu?`],
          answer: ans, distract: [U.round(yearly), U.round(C / n * (13 - m) / 12), U.round(yearly * (12 - m) / 12)],
          explain: [`Annual charge = (${$(C)} − ${$(R)}) ÷ ${n} = ${$(U.round(yearly))}. Used for ${13 - m} months: × ${13 - m}/12 = <b>${$(ans)}</b>.`, `Khấu hao năm = (${$(C)} − ${$(R)}) ÷ ${n} = ${$(U.round(yearly))}. Dùng ${13 - m} tháng: × ${13 - m}/12 = <b>${$(ans)}</b>.`],
          hint: ['(Cost − residual value) ÷ years × months used / 12.', '(Nguyên giá − giá trị thanh lý) ÷ số năm × số tháng / 12.']
        });
      },
      function depRB() {
        const C = U.ri(10, 60) * 5000, r = U.pick([20, 25, 30]);
        const ans = U.round(C * Math.pow(1 - r / 100, 2) * r / 100);
        return N({
          q: [`A truck costing ${$(C)} is depreciated at ${r}% a year on the reducing balance, with a full year's charge in the year of purchase. What is the charge in the <b>third year</b>?`,
            `Một xe tải nguyên giá ${$(C)} khấu hao theo số dư giảm dần ${r}%/năm, tính cả năm cho năm mua. Khấu hao <b>năm thứ ba</b> là bao nhiêu?`],
          answer: ans, distract: [U.round(C * r / 100), U.round(C * (1 - r / 100) * r / 100), U.round(C * Math.pow(1 - r / 100, 3))],
          explain: [`Carrying amount at the start of year 3 = ${$(C)} × ${(1 - r / 100).toFixed(2)}² = ${$(U.round(C * Math.pow(1 - r / 100, 2)))}. Year 3 charge = × ${r}% = <b>${$(ans)}</b>.`, `Giá trị còn lại đầu năm 3 = ${$(C)} × ${(1 - r / 100).toFixed(2)}² = ${$(U.round(C * Math.pow(1 - r / 100, 2)))}. Khấu hao năm 3 = × ${r}% = <b>${$(ans)}</b>.`],
          hint: ['Charge = opening carrying amount × rate.', 'Khấu hao = giá trị còn lại đầu năm × tỷ lệ.']
        });
      },
      function revalGain() {
        const n = U.pick([10, 20, 25, 40]), k = U.ri(2, Math.floor(n / 2)), C = U.ri(20, 90) * 10000, CA = C - C / n * k;
        const V = U.nice(CA * (1.15 + Math.random() * 0.5), 10000);
        const base = [`A building cost ${$(C)}, has a ${n}-year life with no residual value, and has been depreciated for ${k} years.`, `Một tòa nhà nguyên giá ${$(C)}, thời gian hữu ích ${n} năm, không có giá trị thanh lý, đã khấu hao ${k} năm.`];
        if (Math.random() < 0.5) {
          const ans = U.round(V / (n - k));
          return N({
            q: [`${base[0]} At the start of year ${k + 1} it is revalued to ${$(V)}; the remaining life is unchanged. What is the depreciation charge for year ${k + 1}?`, `${base[1]} Đầu năm thứ ${k + 1}, tòa nhà được đánh giá lại thành ${$(V)}; thời gian còn lại không đổi. Khấu hao năm thứ ${k + 1} là bao nhiêu?`],
            answer: ans, distract: [U.round(C / n), U.round(V / n), U.round((V - CA) / (n - k))],
            explain: [`Remaining life = ${n} − ${k} = ${n - k} years. Charge = ${$(V)} ÷ ${n - k} = <b>${$(ans)}</b>.`, `Thời gian còn lại = ${n} − ${k} = ${n - k} năm. Khấu hao = ${$(V)} ÷ ${n - k} = <b>${$(ans)}</b>.`],
            hint: ['Revalued amount ÷ remaining useful life.', 'Giá trị đánh giá lại ÷ thời gian hữu ích còn lại.']
          });
        }
        const ans = U.round(V - CA);
        return N({
          q: [`${base[0]} It is now revalued to ${$(V)}. What revaluation surplus is recognised in OCI?`, `${base[1]} Tòa nhà được đánh giá lại thành ${$(V)}. Thặng dư đánh giá lại ghi vào OCI là bao nhiêu?`],
          answer: ans, distract: [V - C, U.round(V - C / n * (k - 1) - C / n), U.round(C / n * k)].filter(x => x > 0),
          explain: [`Carrying amount = ${$(C)} − ${$(C / n)} × ${k} = ${$(CA)}. Surplus = ${$(V)} − ${$(CA)} = <b>${$(ans)}</b>.`, `Giá trị ghi sổ = ${$(C)} − ${$(C / n)} × ${k} = ${$(CA)}. Thặng dư = ${$(V)} − ${$(CA)} = <b>${$(ans)}</b>.`],
          hint: ['Surplus = revalued amount − carrying amount at the revaluation date.', 'Thặng dư = giá trị đánh giá lại − giá trị ghi sổ tại ngày đánh giá lại.']
        });
      },
      function revalLoss() {
        const CA = U.ri(20, 60) * 10000, S0 = U.ri(1, 8) * 5000, V = CA - U.ri(2, 16) * 5000, drop = CA - V, ans = Math.max(0, drop - S0);
        return N({
          q: [`An asset under the revaluation model has a carrying amount of ${$(CA)} and a revaluation surplus of ${$(S0)}. It is now revalued down to ${$(V)}. How much is charged to <b>profit or loss</b>?`, `Một tài sản theo mô hình đánh giá lại có giá trị ghi sổ ${$(CA)} và thặng dư đánh giá lại ${$(S0)}. Nay tài sản được đánh giá lại xuống ${$(V)}. Số tiền ghi vào <b>lãi lỗ</b> là bao nhiêu?`],
          answer: ans, distract: [drop, Math.min(drop, S0), S0 + drop].filter(x => x !== ans),
          explain: [`The fall is ${$(drop)}. First ${$(Math.min(drop, S0))} is set against the surplus through OCI; the remaining ${$(ans)} goes to profit or loss.`, `Mức giảm ${$(drop)}. Trước tiên ghi giảm thặng dư qua OCI tối đa ${$(Math.min(drop, S0))}; phần còn lại ${$(ans)} ghi vào lãi lỗ.`],
          hint: ['A fall is set against that asset\'s own surplus first.', 'Giảm giá trị bù trừ vào thặng dư của chính tài sản đó trước.']
        });
      },
      function disposal() {
        const n = U.pick([5, 8, 10]), k = U.ri(2, n - 1), C = U.ri(5, 40) * 10000, CA = C - C / n * k;
        const P = U.nice(CA * (0.6 + Math.random() * 0.8), 1000), ans = U.round(P - CA);
        return N({
          q: [`Equipment cost ${$(C)}, is depreciated straight-line over ${n} years (no residual value) and is sold after exactly ${k} years for ${$(P)}. What is the profit (loss) on disposal? <i>(Enter a loss as a negative number)</i>`, `Một thiết bị nguyên giá ${$(C)}, khấu hao đường thẳng ${n} năm (không có giá trị thanh lý), được bán sau đúng ${k} năm với giá ${$(P)}. Lãi (lỗ) thanh lý là bao nhiêu? <i>(Nhập số âm nếu lỗ)</i>`],
          answer: ans, distract: [P - C, U.round(P - (C - C / n * (k - 1))), -ans].filter(x => x !== ans),
          explain: [`Carrying amount = ${$(C)} − ${$(C / n * k)} = ${$(CA)}. Profit/(loss) = ${$(P)} − ${$(CA)} = <b>${$(ans)}</b>.`, `Giá trị ghi sổ = ${$(C)} − ${$(C / n * k)} = ${$(CA)}. Lãi/lỗ = ${$(P)} − ${$(CA)} = <b>${$(ans)}</b>.`],
          hint: ['Proceeds − carrying amount.', 'Tiền bán − giá trị ghi sổ.']
        });
      },
      function borrowing() {
        const L = U.ri(2, 10) * 1200000, r = U.pick([6, 8, 9, 10, 12]), m = U.ri(2, 7), months = 13 - m, I = U.ri(1, 8) * 5000;
        const full = L * r / 100, cap = U.round(full * months / 12 - I);
        return N({
          q: [`On 1 January 20X5 the company took out a specific loan of ${$(L)} at ${r}% a year to build a warehouse. Construction started on ${mE(m)} 20X5 and was not finished by 31 December 20X5. Surplus funds were deposited during construction, earning ${$(I)}. What borrowing cost is capitalised for 20X5?`,
            `Ngày 1/1/20X5 doanh nghiệp vay riêng ${$(L)}, lãi ${r}%/năm để xây nhà kho. Xây dựng bắt đầu ngày ${mV(m)}/20X5 và chưa xong tại 31/12/20X5. Vốn vay nhàn rỗi trong thời gian xây dựng được gửi ngân hàng, thu lãi ${$(I)}. Chi phí đi vay được vốn hóa năm 20X5 là bao nhiêu?`],
          answer: cap, distract: [full, U.round(full * months / 12), full - I],
          explain: [`Capitalise from the start of construction: ${months} months. Interest = ${$(L)} × ${r}% × ${months}/12 = ${$(U.round(full * months / 12))}, less investment income ${$(I)} = <b>${$(cap)}</b>. Interest for the ${m - 1} months before construction is expensed.`, `Vốn hóa từ khi bắt đầu xây dựng: ${months} tháng. Lãi = ${$(L)} × ${r}% × ${months}/12 = ${$(U.round(full * months / 12))}, trừ thu nhập đầu tư ${$(I)} = <b>${$(cap)}</b>. Lãi ${m - 1} tháng trước khi xây ghi vào chi phí.`],
          hint: ['Only during construction, less income from temporarily investing the loan.', 'Chỉ trong thời gian xây dựng, trừ thu nhập đầu tư tạm thời từ vốn vay.']
        });
      },
      function invProp() {
        const C = U.ri(20, 80) * 50000, F = U.nice(C * (0.85 + Math.random() * 0.4), 10000), ans = F - C;
        return N({
          q: [`On 1 January 20X5 the company bought a building to let out for ${$(C)} (useful life 40 years). It uses the IAS 40 fair value model. Fair value at 31 December 20X5 is ${$(F)}. What is the effect on <b>20X5 profit</b>, excluding rent? <i>(Enter a loss as a negative number)</i>`,
            `Ngày 1/1/20X5 doanh nghiệp mua một tòa nhà để cho thuê giá ${$(C)} (thời gian hữu ích 40 năm), áp dụng mô hình giá trị hợp lý của IAS 40. Giá trị hợp lý tại 31/12/20X5 là ${$(F)}. Ảnh hưởng đến <b>lãi lỗ năm 20X5</b> (không tính tiền thuê) là bao nhiêu? <i>(Nhập số âm nếu lỗ)</i>`],
          answer: ans, distract: [ans - C / 40, -C / 40, 0].filter(x => x !== ans),
          explain: [`No depreciation under the fair value model. The change ${$(F)} − ${$(C)} = <b>${$(ans)}</b> goes to profit or loss.`, `Mô hình giá trị hợp lý không khấu hao. Chênh lệch ${$(F)} − ${$(C)} = <b>${$(ans)}</b> ghi vào lãi lỗ.`],
          hint: ['Fair value model: no depreciation, changes to P/L.', 'Mô hình giá trị hợp lý: không khấu hao, chênh lệch vào lãi lỗ.']
        });
      },
      function excessDep() {
        const n = U.pick([20, 25, 50]), C = U.ri(10, 50) * 20000, k = U.ri(3, 8), rem = n - k;
        const V = U.nice((C - C / n * k) * (1.3 + Math.random() * 0.5), 10000), ans = U.round(V / rem - C / n);
        return N({
          q: [`A building cost ${$(C)}, has a ${n}-year life, has been depreciated for ${k} years and is revalued to ${$(V)} (${rem} years remaining). Each year the company transfers excess depreciation from the surplus to retained earnings. How much is transferred each year?`,
            `Một tòa nhà nguyên giá ${$(C)}, thời gian hữu ích ${n} năm, đã khấu hao ${k} năm và được đánh giá lại thành ${$(V)} (còn ${rem} năm). Hằng năm doanh nghiệp chuyển khấu hao vượt từ thặng dư sang lợi nhuận giữ lại. Số tiền chuyển mỗi năm là bao nhiêu?`],
          answer: ans, distract: [U.round(V / rem), U.round(C / n), U.round(V - (C - C / n * k))],
          explain: [`New charge = ${$(V)} ÷ ${rem} = ${$(U.round(V / rem))}. Charge on cost = ${$(C)} ÷ ${n} = ${$(U.round(C / n))}. Excess = <b>${$(ans)}</b>.`, `Khấu hao mới = ${$(V)} ÷ ${rem} = ${$(U.round(V / rem))}. Khấu hao theo nguyên giá = ${$(C)} ÷ ${n} = ${$(U.round(C / n))}. Khấu hao vượt = <b>${$(ans)}</b>.`],
          hint: ['Depreciation on revalued amount − depreciation on original cost.', 'Khấu hao trên giá trị đánh giá lại − khấu hao trên nguyên giá.']
        });
      }
    ]
  });

  /* ================= B2: IAS 38 ================= */
  FR.topic({
    id: 'B2', region: 'R2', name: ['Intangible assets', 'Tài sản vô hình'], std: 'IAS 38',
    q: [
      S(['How is <b>research</b> expenditure treated under IAS 38?', 'Chi phí <b>nghiên cứu</b> được xử lý thế nào theo IAS 38?'],
        [['Expensed as incurred', 'Ghi vào chi phí khi phát sinh'], ['Capitalised as an intangible asset', 'Vốn hóa thành tài sản vô hình'], ['Capitalised if the project is likely to succeed', 'Vốn hóa nếu dự án có khả năng thành công'], ['Taken to OCI', 'Ghi vào OCI']],
        ['At the research stage the entity cannot yet show that future economic benefits will arise, so nothing is capitalised.', 'Ở giai đoạn nghiên cứu, doanh nghiệp chưa chứng minh được lợi ích kinh tế tương lai nên không được vốn hóa.']),
      S(['Which is <b>not</b> one of the IAS 38 criteria for capitalising development costs?', 'Điều kiện nào <b>không</b> nằm trong tiêu chí vốn hóa chi phí phát triển của IAS 38?'],
        [['The project must make a profit in its first year', 'Dự án phải có lãi ngay năm đầu tiên'], ['Technical feasibility', 'Khả thi về mặt kỹ thuật'], ['Intention to complete and use or sell it', 'Có ý định hoàn thành và sử dụng hoặc bán'], ['Expenditure can be measured reliably', 'Đo lường được chi phí một cách đáng tin cậy']],
        ['The criteria are: probable economic benefits, intention to complete, adequate resources, ability to use or sell, technical feasibility and reliable measurement. Immediate profit is not required.', 'Tiêu chí gồm: có khả năng tạo lợi ích kinh tế, ý định hoàn thành, đủ nguồn lực, khả năng sử dụng hoặc bán, khả thi kỹ thuật, đo lường đáng tin cậy. Không yêu cầu có lãi ngay.']),
      S(['How are <b>internally generated</b> brands and customer lists treated?', 'Thương hiệu, danh sách khách hàng <b>tự tạo</b> được xử lý thế nào?'],
        [['They are not recognised as intangible assets', 'Không được ghi nhận là tài sản vô hình'], ['Recognised at fair value', 'Ghi nhận theo giá trị hợp lý'], ['Recognised at cost incurred', 'Ghi nhận theo chi phí đã bỏ ra'], ['Recognised if an expert values them', 'Ghi nhận nếu được chuyên gia định giá']],
        ['IAS 38 prohibits this because their cost cannot be separated from the cost of developing the business as a whole.', 'IAS 38 cấm vì không thể tách chi phí của chúng khỏi chi phí phát triển doanh nghiệp nói chung.']),
      S(['How is an intangible asset with an <b>indefinite useful life</b> treated?', 'Tài sản vô hình có <b>thời gian sử dụng không xác định</b> được xử lý thế nào?'],
        [['Not amortised; tested for impairment every year', 'Không phân bổ; kiểm tra suy giảm hằng năm'], ['Amortised over 20 years', 'Phân bổ trong 20 năm'], ['Amortised over 5 years', 'Phân bổ trong 5 năm'], ['Expensed immediately', 'Ghi vào chi phí ngay']],
        ['"Indefinite" means there is no foreseeable limit to the period of cash inflows, not that the life is infinite.', '"Không xác định" nghĩa là không thấy giới hạn thời gian tạo ra dòng tiền, không có nghĩa là vô hạn.']),
      S(['When can the revaluation model be used for intangible assets?', 'Khi nào được áp dụng mô hình đánh giá lại cho tài sản vô hình?'],
        [['Only when there is an active market for the asset', 'Chỉ khi có thị trường hoạt động cho tài sản đó'], ['Whenever management wishes', 'Bất kỳ khi nào ban giám đốc muốn'], ['When an independent valuer is used', 'Khi có chuyên gia định giá độc lập'], ['Never', 'Không bao giờ']],
        ['Active markets for intangibles are rare. An example might be transferable fishing quotas.', 'Thị trường hoạt động rất hiếm với tài sản vô hình. Ví dụ: hạn ngạch đánh bắt cá có thể chuyển nhượng.']),
      S(['Accounting software bought from a supplier is initially recognised at what amount?', 'Phần mềm kế toán mua từ nhà cung cấp được ghi nhận ban đầu theo giá trị nào?'],
        [['Purchase price plus directly attributable costs', 'Giá mua cộng chi phí trực tiếp để đưa vào sử dụng'], ['Fair value at the year end', 'Giá trị hợp lý cuối năm'], ['Not recognised because it is intangible', 'Không ghi nhận vì là vô hình'], ['Value in use', 'Giá trị sử dụng']],
        ['A separately acquired intangible meets the recognition criteria and is measured at cost.', 'Tài sản vô hình mua riêng thỏa mãn tiêu chí ghi nhận và được ghi theo giá gốc.']),
      S(['How is <b>internally generated goodwill</b> treated?', '<b>Lợi thế thương mại tự tạo</b> được xử lý thế nào?'],
        [['It is not recognised', 'Không được ghi nhận'], ['Recognised at an estimated value', 'Ghi nhận theo giá trị ước tính'], ['Recognised and amortised', 'Ghi nhận và phân bổ'], ['Recognised in equity', 'Ghi nhận vào vốn chủ sở hữu']],
        ['Only goodwill arising in a business combination (IFRS 3) is recognised.', 'Chỉ goodwill phát sinh từ hợp nhất kinh doanh (IFRS 3) mới được ghi nhận.'])
    ],
    gens: [
      function devCap() {
        const X = U.ri(4, 20) * 5000, m = U.ri(3, 10), ans = X * (13 - m);
        return N({
          q: [`A new product project costs ${$(X)} a month throughout 20X5. On ${mE(m)} 20X5 it met all the IAS 38 capitalisation criteria. The product was not on sale by the year end. How much is <b>capitalised</b>?`, `Một dự án sản phẩm mới tốn ${$(X)} mỗi tháng trong năm 20X5. Ngày ${mV(m)}/20X5 dự án thỏa mãn mọi tiêu chí vốn hóa của IAS 38. Sản phẩm chưa bán ra tại cuối năm. Số tiền được <b>vốn hóa</b> là bao nhiêu?`],
          answer: ans, distract: [X * 12, X * (m - 1), X * (12 - m)],
          explain: [`Only costs from the date the criteria are met: ${13 - m} months × ${$(X)} = <b>${$(ans)}</b>. The first ${m - 1} months are expensed and never reinstated.`, `Chỉ vốn hóa chi phí từ ngày thỏa mãn tiêu chí: ${13 - m} tháng × ${$(X)} = <b>${$(ans)}</b>. Chi phí ${m - 1} tháng đầu ghi vào chi phí và không được vốn hóa lại.`],
          hint: ['Capitalise from the date the criteria are met, not retrospectively.', 'Vốn hóa từ ngày đáp ứng tiêu chí, không hồi tố.']
        });
      },
      function amort() {
        const C = U.ri(10, 60) * 12000, n = U.pick([3, 4, 5, 6]), m = U.ri(2, 10), ans = U.round(C / n * (13 - m) / 12);
        return N({
          q: [`Capitalised development costs are ${$(C)}. Commercial sales started on ${mE(m)} 20X5 and are expected to last ${n} years. What is the amortisation charge for the year ended 31 December 20X5?`, `Chi phí phát triển đã vốn hóa ${$(C)}. Sản phẩm bắt đầu bán từ ngày ${mV(m)}/20X5, dự kiến bán trong ${n} năm. Chi phí phân bổ năm kết thúc 31/12/20X5 là bao nhiêu?`],
          answer: ans, distract: [U.round(C / n), U.round(C / n * (m - 1) / 12), U.round(C / (n + 1))],
          explain: [`Amortisation starts when the asset is available for use: ${$(C)} ÷ ${n} × ${13 - m}/12 = <b>${$(ans)}</b>.`, `Phân bổ bắt đầu khi tài sản sẵn sàng sử dụng: ${$(C)} ÷ ${n} × ${13 - m}/12 = <b>${$(ans)}</b>.`],
          hint: ['Amortise from the start of commercial production, by months.', 'Phân bổ từ khi bắt đầu bán, theo số tháng.']
        });
      },
      function expensed() {
        const R = U.ri(2, 9) * 10000, D1 = U.ri(2, 8) * 10000, D2 = U.ri(5, 15) * 10000, T = U.ri(1, 4) * 5000, Mk = U.ri(1, 6) * 5000, ans = R + D1 + T + Mk;
        return N({
          q: [`Costs this year on a new medicine:<ul><li>Basic research: ${$(R)}</li><li>Development before technical feasibility was shown: ${$(D1)}</li><li>Development after all IAS 38 criteria were met: ${$(D2)}</li><li>Training the sales team: ${$(T)}</li><li>Launch advertising: ${$(Mk)}</li></ul>What total is charged as an <b>expense in profit or loss</b>?`,
            `Chi phí trong năm cho một loại thuốc mới:<ul><li>Nghiên cứu cơ bản: ${$(R)}</li><li>Phát triển trước khi chứng minh tính khả thi kỹ thuật: ${$(D1)}</li><li>Phát triển sau khi thỏa mãn mọi tiêu chí IAS 38: ${$(D2)}</li><li>Đào tạo đội bán hàng: ${$(T)}</li><li>Quảng cáo ra mắt: ${$(Mk)}</li></ul>Tổng số tiền ghi vào <b>chi phí trong lãi lỗ</b> là bao nhiêu?`],
          answer: ans, distract: [R + T + Mk, R + D1, ans + D2],
          explain: [`Only ${$(D2)} is capitalised. Expense = ${$(R)} + ${$(D1)} + ${$(T)} + ${$(Mk)} = <b>${$(ans)}</b>.`, `Chỉ ${$(D2)} được vốn hóa. Chi phí = ${$(R)} + ${$(D1)} + ${$(T)} + ${$(Mk)} = <b>${$(ans)}</b>.`],
          hint: ['Only development after the criteria are met is capitalised.', 'Chỉ chi phí phát triển sau khi thỏa mãn tiêu chí mới được vốn hóa.']
        });
      }
    ]
  });

  /* ================= B3: IAS 36 ================= */
  FR.topic({
    id: 'B3', region: 'R2', name: ['Impairment of assets', 'Suy giảm giá trị tài sản'], std: 'IAS 36',
    q: [
      S(['Under IAS 36, what is an asset\'s <b>recoverable amount</b>?', 'Theo IAS 36, <b>giá trị có thể thu hồi</b> là gì?'],
        [['The higher of fair value less costs of disposal and value in use', 'Giá cao hơn giữa giá trị hợp lý trừ chi phí bán và giá trị sử dụng'], ['The lower of fair value and value in use', 'Giá thấp hơn giữa giá trị hợp lý và giá trị sử dụng'], ['Fair value', 'Giá trị hợp lý'], ['Carrying amount', 'Giá trị ghi sổ']],
        ['The entity is assumed to choose the better option: sell the asset or keep using it.', 'Doanh nghiệp được giả định sẽ chọn cách có lợi hơn: bán hoặc tiếp tục sử dụng.']),
      M(['Which are <b>indicators of impairment</b> under IAS 36? (Select all that apply)', 'Dấu hiệu nào là <b>dấu hiệu suy giảm giá trị</b> theo IAS 36? (Chọn tất cả đáp án đúng)'],
        [['The asset\'s market value has fallen more than expected', 'Giá thị trường của tài sản giảm mạnh hơn kỳ vọng'], ['Market interest rates have risen significantly', 'Lãi suất thị trường tăng đáng kể'], ['The asset is physically damaged', 'Tài sản bị hư hỏng vật chất']],
        [['Revenue rose 10% this year', 'Doanh thu năm nay tăng 10%'], ['The company has just paid a dividend', 'Doanh nghiệp vừa trả cổ tức']],
        ['Indicators are external (market value, interest rates, legal or technological change) and internal (obsolescence, damage, poor performance).', 'Dấu hiệu gồm bên ngoài (giá thị trường, lãi suất, pháp lý, công nghệ) và bên trong (lỗi thời, hư hỏng, hiệu quả kém).']),
      S(['When an impairment loss is allocated to a <b>cash-generating unit</b>, what is the order?', 'Khi phân bổ tổn thất suy giảm cho <b>đơn vị tạo tiền (CGU)</b>, thứ tự đúng là gì?'],
        [['Goodwill first, then other assets pro rata to carrying amount', 'Goodwill trước, sau đó tài sản khác theo tỷ lệ giá trị ghi sổ'], ['Equally to every asset', 'Phân bổ đều cho mọi tài sản'], ['Inventory first', 'Hàng tồn kho trước'], ['Only to the largest asset', 'Chỉ vào tài sản lớn nhất']],
        ['Any specifically damaged asset is written down first. No asset is reduced below the highest of its fair value less costs of disposal, value in use and zero.', 'Tài sản bị hư hỏng cụ thể được ghi giảm trước. Không tài sản nào bị ghi giảm dưới mức cao nhất của giá trị hợp lý trừ chi phí bán, giá trị sử dụng và 0.']),
      S(['Can an impairment loss on <b>goodwill</b> be reversed?', 'Tổn thất suy giảm của <b>goodwill</b> có được hoàn nhập không?'],
        [['Never', 'Không bao giờ'], ['Yes, when value recovers', 'Có, khi giá trị tăng lại'], ['Up to 50%', 'Tối đa 50%'], ['Yes, through OCI', 'Có, qua OCI']],
        ['A later increase is likely to be internally generated goodwill, which cannot be recognised.', 'Phần tăng sau đó có thể là goodwill tự tạo, vốn không được ghi nhận.']),
      S(['How is an impairment loss on a <b>revalued</b> asset treated?', 'Tổn thất suy giảm của tài sản đã <b>đánh giá lại</b> được xử lý thế nào?'],
        [['Against that asset\'s revaluation surplus first (OCI), then profit or loss', 'Ghi giảm thặng dư của tài sản đó trước (OCI), phần còn lại vào lãi lỗ'], ['All to profit or loss', 'Toàn bộ vào lãi lỗ'], ['All to OCI', 'Toàn bộ vào OCI'], ['Directly against retained earnings', 'Ghi giảm trực tiếp lợi nhuận giữ lại']],
        ['It is treated like a downward revaluation.', 'Xử lý giống như giảm giá trị khi đánh giá lại.']),
      M(['Which assets must be tested for impairment <b>every year</b>, even with no indicator? (Select all that apply)', 'Tài sản nào phải kiểm tra suy giảm <b>hằng năm</b> kể cả khi không có dấu hiệu? (Chọn tất cả đáp án đúng)'],
        ['Goodwill', ['Intangibles with an indefinite useful life', 'Tài sản vô hình có thời gian sử dụng không xác định'], ['Intangibles not yet available for use', 'Tài sản vô hình chưa sẵn sàng sử dụng']],
        [['A machine depreciated over 10 years', 'Máy móc khấu hao 10 năm'], ['Investment property at fair value', 'Bất động sản đầu tư theo giá trị hợp lý']],
        ['Other assets are tested only when there is an indicator.', 'Tài sản khác chỉ kiểm tra khi có dấu hiệu suy giảm.']),
      S(['How is <b>value in use</b> calculated?', '<b>Giá trị sử dụng</b> được tính như thế nào?'],
        [['Present value of future cash flows from using and disposing of the asset', 'Giá trị hiện tại của dòng tiền tương lai từ sử dụng và thanh lý tài sản'], ['Selling price less selling costs', 'Giá bán trừ chi phí bán'], ['Cost less depreciation', 'Nguyên giá trừ khấu hao'], ['Total undiscounted cash flows', 'Tổng dòng tiền chưa chiết khấu']],
        ['Cash flows are based on the asset in its current condition, excluding uncommitted improvements or restructuring.', 'Dòng tiền dựa trên tình trạng hiện tại, không tính cải tạo hay tái cơ cấu chưa cam kết.'])
    ],
    gens: [
      function recov() {
        const CA = U.ri(20, 80) * 10000, FV = U.nice(CA * (0.6 + Math.random() * 0.3), 1000), cost = U.ri(1, 5) * 1000;
        const VIU = U.nice(CA * (0.55 + Math.random() * 0.35), 1000), RA = Math.max(FV - cost, VIU), ans = CA - RA;
        return N({
          q: [`A machine has a carrying amount of ${$(CA)}. It could be sold for ${$(FV)} with selling costs of ${$(cost)}. Its value in use is ${$(VIU)}. What is the impairment loss?`, `Một máy có giá trị ghi sổ ${$(CA)}. Máy có thể bán được ${$(FV)}, chi phí bán ${$(cost)}. Giá trị sử dụng ước tính ${$(VIU)}. Tổn thất suy giảm là bao nhiêu?`],
          answer: ans, distract: [CA - Math.min(FV - cost, VIU), CA - FV, CA - (FV - cost) === ans ? CA - VIU : CA - (FV - cost)].filter(x => x !== ans && x > 0),
          explain: [`Fair value less costs of disposal = ${$(FV - cost)}; value in use = ${$(VIU)}. Recoverable amount = the higher = ${$(RA)}. Loss = ${$(CA)} − ${$(RA)} = <b>${$(ans)}</b>.`, `Giá trị hợp lý trừ chi phí bán = ${$(FV - cost)}; giá trị sử dụng = ${$(VIU)}. Giá trị có thể thu hồi = mức cao hơn = ${$(RA)}. Tổn thất = ${$(CA)} − ${$(RA)} = <b>${$(ans)}</b>.`],
          hint: ['Recoverable amount = MAX(FV − costs of disposal, VIU).', 'Giá trị có thể thu hồi = MAX(FV − chi phí bán, VIU).']
        });
      },
      function cgu() {
        const G = U.ri(2, 8) * 10000, B = U.ri(10, 30) * 10000, P = U.ri(5, 20) * 10000, total = G + B + P;
        const L = G + U.ri(2, 8) * 10000, R = total - L, rest = L - G, lossP = U.round(rest * P / (B + P));
        const ask = U.pick(['P', 'B']), ans = ask === 'P' ? P - lossP : B - (rest - lossP);
        return N({
          q: [`A cash-generating unit holds goodwill ${$(G)}, buildings ${$(B)} and plant ${$(P)}. Its recoverable amount is ${$(R)}. What is the carrying amount of the <b>${ask === 'P' ? 'plant' : 'buildings'}</b> after the impairment loss is allocated?`, `Một đơn vị tạo tiền gồm goodwill ${$(G)}, nhà xưởng ${$(B)}, máy móc ${$(P)}. Giá trị có thể thu hồi là ${$(R)}. Giá trị ghi sổ của <b>${ask === 'P' ? 'máy móc' : 'nhà xưởng'}</b> sau khi phân bổ tổn thất là bao nhiêu?`],
          answer: ans,
          distract: ask === 'P' ? [U.round(P - L * P / total), P - L / 3, U.round(P - L * P / (B + P))] : [U.round(B - L * B / total), B - L / 3, U.round(B - L * B / (B + P))],
          explain: [`Loss = ${$(total)} − ${$(R)} = ${$(L)}. Goodwill ${$(G)} is written off first. The remaining ${$(rest)} is split pro rata: plant ${$(lossP)}, buildings ${$(rest - lossP)}. Carrying amount = <b>${$(ans)}</b>.`, `Tổn thất = ${$(total)} − ${$(R)} = ${$(L)}. Ghi giảm goodwill ${$(G)} trước. Phần còn ${$(rest)} phân bổ theo tỷ lệ: máy móc ${$(lossP)}, nhà xưởng ${$(rest - lossP)}. Giá trị còn lại = <b>${$(ans)}</b>.`],
          hint: ['Goodwill first, then pro rata to carrying amounts.', 'Goodwill trước, sau đó theo tỷ lệ giá trị ghi sổ.']
        });
      },
      function viu() {
        const r = U.pick([0.08, 0.1, 0.12]), cf = [U.ri(10, 40) * 1000, U.ri(10, 40) * 1000, U.ri(10, 40) * 1000];
        const d = [1, 2, 3].map(n => U.df(r, n)), v = U.round(cf[0] * d[0] + cf[1] * d[1] + cf[2] * d[2]);
        const CA = U.nice(v * (1.15 + Math.random() * 0.3), 1000), FVL = U.nice(v * (0.7 + Math.random() * 0.2), 1000);
        const askImp = Math.random() < 0.5, imp = CA - Math.max(v, FVL), dfs = d.map(x => x.toFixed(3)).join(', ');
        return N({
          q: [`A machine has a carrying amount of ${$(CA)} and fair value less costs of disposal of ${$(FVL)}. Expected net cash flows: year 1 ${$(cf[0])}, year 2 ${$(cf[1])}, year 3 ${$(cf[2])} (end of each year). Discount rate ${r * 100}%; discount factors ${dfs}. ${askImp ? 'What is the impairment loss?' : 'What is the machine\'s value in use?'}`,
            `Một máy có giá trị ghi sổ ${$(CA)} và giá trị hợp lý trừ chi phí bán ${$(FVL)}. Dòng tiền ròng dự kiến: năm 1 ${$(cf[0])}, năm 2 ${$(cf[1])}, năm 3 ${$(cf[2])} (cuối mỗi năm). Lãi suất chiết khấu ${r * 100}%; hệ số chiết khấu ${dfs}. ${askImp ? 'Tổn thất suy giảm là bao nhiêu?' : 'Giá trị sử dụng của máy là bao nhiêu?'}`],
          answer: askImp ? imp : v,
          distract: askImp ? [CA - FVL, CA - (cf[0] + cf[1] + cf[2]) > 0 ? CA - (cf[0] + cf[1] + cf[2]) : U.round(imp * 1.3), U.round(imp / 2)] : [cf[0] + cf[1] + cf[2], U.round(v * 0.9), U.round((cf[0] + cf[1] + cf[2]) * d[2])],
          explain: [`VIU = ${cf.map((c, i) => `${$(c)}×${d[i].toFixed(3)}`).join(' + ')} = ${$(v)}. Recoverable amount = MAX(${$(FVL)}, ${$(v)}) = ${$(Math.max(v, FVL))}. Loss = ${$(CA)} − ${$(Math.max(v, FVL))} = ${$(imp)}.`, `VIU = ${cf.map((c, i) => `${$(c)}×${d[i].toFixed(3)}`).join(' + ')} = ${$(v)}. Giá trị có thể thu hồi = MAX(${$(FVL)}, ${$(v)}) = ${$(Math.max(v, FVL))}. Tổn thất = ${$(CA)} − ${$(Math.max(v, FVL))} = ${$(imp)}.`],
          hint: ['VIU = sum of cash flows × discount factors.', 'VIU = tổng dòng tiền × hệ số chiết khấu.']
        });
      },
      function revaluedImp() {
        const CA = U.ri(20, 60) * 10000, S0 = U.ri(1, 6) * 10000, L = U.ri(2, 10) * 10000, ans = Math.max(0, L - S0);
        return N({
          q: [`A building under the revaluation model has a carrying amount of ${$(CA)} and a related revaluation surplus of ${$(S0)}. An impairment review shows a loss of ${$(L)}. How much is charged to <b>profit or loss</b>?`, `Một tòa nhà theo mô hình đánh giá lại có giá trị ghi sổ ${$(CA)}, thặng dư đánh giá lại liên quan ${$(S0)}. Kiểm tra suy giảm cho thấy tổn thất ${$(L)}. Số tiền ghi vào <b>lãi lỗ</b> là bao nhiêu?`],
          answer: ans, distract: [L, Math.min(L, S0), L + S0].filter(x => x !== ans),
          explain: [`Up to ${$(Math.min(L, S0))} is set against the surplus through OCI; the remaining <b>${$(ans)}</b> goes to profit or loss.`, `Ghi giảm thặng dư qua OCI tối đa ${$(Math.min(L, S0))}, phần còn lại <b>${$(ans)}</b> vào lãi lỗ.`],
          hint: ['Use up the revaluation surplus first.', 'Bù trừ thặng dư đánh giá lại trước.']
        });
      }
    ]
  });

  /* ================= Journal entries ================= */
  FR.addQ('B1', [
    J(['The company buys a packing machine and pays immediately by bank transfer. What is the entry?', 'Công ty mua một máy đóng gói và trả ngay bằng chuyển khoản. Bút toán là gì?'], 'Property, plant and equipment', 'Cash',
      ['IAS 16: the machine is recognised at cost — assets up (Dr PPE), cash down (Cr Cash).', 'IAS 16: máy được ghi nhận theo nguyên giá — tài sản tăng (Nợ TSCĐ), tiền giảm (Có Tiền).']),
    J(['At the year end the company charges straight-line depreciation on its factory.', 'Cuối năm, công ty ghi nhận khấu hao đường thẳng cho nhà xưởng.'], 'Depreciation expense', AD,
      ['Depreciation is an expense of the period (Dr) and reduces carrying amount through accumulated depreciation (Cr).', 'Khấu hao là chi phí của kỳ (Nợ) và làm giảm giá trị ghi sổ qua khấu hao lũy kế (Có).'], { avoid: ['Property, plant and equipment'] }),
    J(['An office building is revalued upwards for the first time; no loss was ever recognised on it. How is the increase recorded?', 'Một tòa nhà văn phòng được đánh giá tăng lần đầu, chưa từng có lỗ đánh giá lại. Phần tăng ghi thế nào?'], 'Property, plant and equipment', 'Revaluation surplus',
      ['A revaluation gain goes to OCI and accumulates in the revaluation surplus, unless it reverses a loss previously charged to profit or loss.', 'Phần tăng đánh giá lại ghi vào OCI và tích lũy trong thặng dư, trừ khi nó đảo ngược khoản lỗ trước đây đã ghi lãi lỗ.'], { avoid: ['Fair value gain', 'Other income'] }),
    J(['After a revaluation the company transfers excess depreciation from the revaluation surplus each year. What is the entry?', 'Sau đánh giá lại, công ty chuyển khấu hao vượt từ thặng dư mỗi năm. Bút toán là gì?'], 'Revaluation surplus', 'Retained earnings',
      ['A transfer within equity, not through profit or loss: surplus down, retained earnings up.', 'Chuyển khoản trong vốn chủ sở hữu, không qua lãi lỗ: giảm thặng dư, tăng lợi nhuận giữ lại.']),
    J(['Interest on a specific loan for a factory under construction was all charged to finance costs. It qualifies for capitalisation under IAS 23. What is the correcting entry?', 'Lãi của khoản vay riêng để xây nhà máy đã ghi hết vào chi phí tài chính. Nhà máy đang xây và lãi đủ điều kiện vốn hóa theo IAS 23. Bút toán điều chỉnh là gì?'], 'Property, plant and equipment', 'Finance costs',
      ['IAS 23 requires the borrowing cost to be added to the asset during construction, so cost goes up and finance costs come down.', 'IAS 23 yêu cầu vốn hóa chi phí đi vay trong thời gian xây dựng: tăng nguyên giá, giảm chi phí tài chính đã ghi.']),
    J(['An investment property under the IAS 40 fair value model rises in value at the year end.', 'Bất động sản đầu tư theo mô hình giá trị hợp lý (IAS 40) tăng giá trị cuối năm.'], 'Investment property', 'Fair value gain',
      ['Under the fair value model, changes go to profit or loss and the property is not depreciated.', 'Theo mô hình giá trị hợp lý, chênh lệch ghi vào lãi lỗ và bất động sản không bị khấu hao.'], { avoid: ['Revaluation surplus', 'Other income'] })
  ]);
  FR.addQ('B2', [
    J(['Research into a new material is paid for in cash.', 'Chi phí nghiên cứu một loại vật liệu mới được trả bằng tiền.'], 'Research expense', 'Cash',
      ['IAS 38: research is always expensed as incurred.', 'IAS 38: chi phí nghiên cứu luôn ghi vào chi phí khi phát sinh.'], { avoid: ['Administrative expenses'] }),
    J(['A software development project meets all the IAS 38 criteria. This period\'s development costs are paid in cash.', 'Dự án phát triển phần mềm đã thỏa mãn mọi tiêu chí IAS 38. Chi phí phát triển trong kỳ trả bằng tiền.'], 'Intangible asset', 'Cash',
      ['Once the criteria are met, development costs are capitalised as an intangible asset.', 'Khi đủ tiêu chí, chi phí phát triển được vốn hóa thành tài sản vô hình.']),
    J(['Amortisation of an intangible with a finite life is charged for the year (shown net).', 'Phân bổ tài sản vô hình có thời gian sử dụng hữu hạn trong năm (trình bày theo giá trị thuần).'], 'Depreciation expense', 'Intangible asset',
      ['Finite-life intangibles are amortised systematically. Here the asset is reduced directly.', 'Tài sản vô hình hữu hạn được phân bổ có hệ thống. Ở đây ghi giảm trực tiếp tài sản.'], { avoid: [AD, 'Research expense'] })
  ]);
  FR.addQ('B3', [
    J(['A machine under the cost model has a recoverable amount below its carrying amount. How is the impairment loss recorded?', 'Một máy theo mô hình giá gốc có giá trị có thể thu hồi thấp hơn giá trị ghi sổ. Ghi nhận tổn thất thế nào?'], 'Impairment loss', 'Property, plant and equipment',
      ['Under the cost model the loss goes straight to profit or loss and reduces the asset.', 'Theo mô hình giá gốc, tổn thất ghi ngay vào lãi lỗ và giảm giá trị tài sản.'], { avoid: [AD, 'Depreciation expense'] }),
    J(['A cash-generating unit is impaired. IAS 36 allocates the loss to its goodwill first. What is the entry?', 'Một đơn vị tạo tiền bị suy giảm. IAS 36 phân bổ tổn thất cho goodwill trước. Bút toán là gì?'], 'Impairment loss', 'Goodwill',
      ['The loss is allocated to goodwill first, then to other assets pro rata.', 'Tổn thất phân bổ cho goodwill trước, sau đó cho tài sản khác theo tỷ lệ.']),
    J(['A revalued building is impaired by less than its own revaluation surplus. How is it recorded?', 'Một tòa nhà đã đánh giá lại bị suy giảm, khoản lỗ nhỏ hơn thặng dư của chính nó. Ghi nhận thế nào?'], 'Revaluation surplus', 'Property, plant and equipment',
      ['The loss is set against that asset\'s surplus first (through OCI); only any excess goes to profit or loss.', 'Tổn thất ghi giảm thặng dư của chính tài sản đó trước (qua OCI); phần vượt mới vào lãi lỗ.'], { avoid: [AD, 'Retained earnings'] })
  ]);

  /* ================= Handbook cards ================= */
  FR.card('B1', ['Cost of PPE', 'Nguyên giá TSCĐ'], ['Purchase price, costs directly attributable to getting the asset ready for use, and the present value of dismantling costs. Not training, advertising or general overheads.', 'Giá mua, chi phí trực tiếp đưa tài sản vào trạng thái sẵn sàng sử dụng và giá trị hiện tại của chi phí tháo dỡ. Không gồm đào tạo, quảng cáo, quản lý chung.'], 'IAS 16');
  FR.card('B1', ['Revaluation model', 'Mô hình đánh giá lại'], ['Gains to the surplus (OCI) unless reversing an earlier P/L loss. Falls go against that asset\'s own surplus first, then P/L. Depreciation then uses the revalued amount.', 'Tăng: vào thặng dư (OCI), trừ phần đảo ngược lỗ cũ đã ghi lãi lỗ. Giảm: trừ thặng dư của chính tài sản trước, phần vượt vào lãi lỗ. Khấu hao sau đó tính trên giá trị đánh giá lại.'], 'IAS 16');
  FR.card('B1', ['Borrowing costs & investment property', 'Chi phí đi vay & BĐS đầu tư'], ['Capitalise borrowing costs on a qualifying asset during construction, less income from investing surplus loan funds. Investment property at fair value: no depreciation, changes to P/L.', 'Vốn hóa chi phí đi vay của tài sản đủ điều kiện trong thời gian xây dựng, trừ thu nhập đầu tư tạm thời. BĐS đầu tư theo giá trị hợp lý: không khấu hao, chênh lệch vào lãi lỗ.'], 'IAS 23 · IAS 40');
  FR.card('B2', ['Research and development', 'Nghiên cứu và phát triển'], ['Research: always expensed. Development: capitalised once all criteria are shown (feasibility, intention, ability to use or sell, probable benefits, resources, reliable measurement).', 'Nghiên cứu: luôn ghi chi phí. Phát triển: vốn hóa khi chứng minh đủ tiêu chí (khả thi, ý định, khả năng sử dụng hoặc bán, lợi ích, nguồn lực, đo lường đáng tin cậy).'], 'IAS 38');
  FR.card('B2', ['Internally generated intangibles', 'Tài sản vô hình tự tạo'], ['Internally generated brands, mastheads, customer lists and goodwill are never recognised.', 'Thương hiệu, tiêu đề báo, danh sách khách hàng và goodwill tự tạo không bao giờ được ghi nhận.'], 'IAS 38');
  FR.card('B3', ['Recoverable amount', 'Giá trị có thể thu hồi'], ['Higher of fair value less costs of disposal and value in use (present value of future cash flows). Impaired when carrying amount exceeds recoverable amount.', 'Mức cao hơn giữa giá trị hợp lý trừ chi phí bán và giá trị sử dụng. Bị suy giảm khi giá trị ghi sổ lớn hơn giá trị có thể thu hồi.'], 'IAS 36');
  FR.card('B3', ['Allocating a CGU loss', 'Phân bổ tổn thất CGU'], ['Damaged assets first, then goodwill, then other assets pro rata. No asset goes below its own recoverable amount. Goodwill impairment is never reversed.', 'Tài sản hư hỏng trước, rồi goodwill, rồi tài sản khác theo tỷ lệ. Không tài sản nào xuống dưới giá trị có thể thu hồi riêng. Suy giảm goodwill không bao giờ hoàn nhập.'], 'IAS 36');

  /* ================= Audit committee case — Daybreak Steel ================= */
  FR.addCase({
    id: 'CB1', region: 'R2', topic: 'B1',
    gen() {
      const price = U.ri(30, 80) * 10000, deliv = U.ri(1, 4) * 5000, install = U.ri(2, 6) * 5000, train = U.ri(1, 3) * 5000;
      const cost = price + deliv + install, n = U.pick([5, 8, 10]), m = U.ri(3, 9), dep = U.round(cost / n * (13 - m) / 12);
      const L = U.ri(3, 8) * 1200000, r = U.pick([6, 8, 10]), ms = U.ri(3, 6), inc = U.ri(2, 6) * 5000, cap = U.round(L * r / 100 * (13 - ms) / 12 - inc);
      const bC = U.ri(30, 60) * 50000, bn = 50, bk = U.ri(5, 15), bCA = bC - bC / bn * bk, bV = U.nice(bCA * 1.4, 10000);
      const X = U.ri(5, 15) * 5000, dm = U.ri(4, 9);
      return {
        title: ['Daybreak Steel — non-current assets', 'Daybreak Steel — tài sản dài hạn'],
        scenario: [
          `<p><b>Daybreak Steel Co</b> makes steel products. Its year ends 31 December 20X5.</p><ol>
            <li>On ${mE(m)} 20X5 it bought a rolling mill: price ${$(price)}, delivery ${$(deliv)}, installation ${$(install)}, operator training ${$(train)}. Useful life ${n} years, no residual value, straight-line by month.</li>
            <li>On 1 January 20X5 it took a specific loan of ${$(L)} at ${r}% to build a new furnace. Construction began on ${mE(ms)} 20X5 and was unfinished at the year end. Interest earned on surplus loan funds during construction: ${$(inc)}.</li>
            <li>An office building cost ${$(bC)} with a ${bn}-year life, has been depreciated for ${bk} years and was revalued to ${$(bV)} on 31 December 20X5.</li>
            <li>A green-steel technology project costs ${$(X)} a month all year; it met the IAS 38 criteria from ${mE(dm)} 20X5.</li></ol>`,
          `<p><b>Daybreak Steel Co</b> sản xuất thép. Năm tài chính kết thúc 31/12/20X5.</p><ol>
            <li>Ngày ${mV(m)}/20X5 mua máy cán: giá ${$(price)}, vận chuyển ${$(deliv)}, lắp đặt ${$(install)}, đào tạo thợ ${$(train)}. Thời gian hữu ích ${n} năm, không có giá trị thanh lý, khấu hao đường thẳng theo tháng.</li>
            <li>Ngày 1/1/20X5 vay riêng ${$(L)}, lãi ${r}% để xây lò mới. Xây dựng bắt đầu ${mV(ms)}/20X5, chưa xong cuối năm. Lãi tiền gửi từ vốn vay nhàn rỗi trong thời gian xây dựng: ${$(inc)}.</li>
            <li>Văn phòng nguyên giá ${$(bC)}, thời gian hữu ích ${bn} năm, đã khấu hao ${bk} năm, được đánh giá lại thành ${$(bV)} ngày 31/12/20X5.</li>
            <li>Dự án công nghệ thép xanh tốn ${$(X)}/tháng cả năm; thỏa mãn tiêu chí IAS 38 từ ${mV(dm)}/20X5.</li></ol>`],
        qs: [
          N({ q: ['What is the cost of the rolling mill (1)?', 'Nguyên giá máy cán (1) là bao nhiêu?'], answer: cost, distract: [cost + train, price, price + install], topic: 'B1',
            explain: [`${$(price)} + ${$(deliv)} + ${$(install)} = ${$(cost)}. Training is not capitalised.`, `${$(price)} + ${$(deliv)} + ${$(install)} = ${$(cost)}. Chi phí đào tạo không được vốn hóa.`] }),
          N({ q: ['What is the 20X5 depreciation charge on the rolling mill?', 'Khấu hao máy cán năm 20X5 là bao nhiêu?'], answer: dep, distract: [U.round(cost / n), U.round((cost + train) / n * (13 - m) / 12), U.round(cost / n * (12 - m) / 12)], topic: 'B1',
            explain: [`${$(cost)} ÷ ${n} × ${13 - m}/12 = ${$(dep)}.`, `${$(cost)} ÷ ${n} × ${13 - m}/12 = ${$(dep)}.`] }),
          N({ q: ['What borrowing cost is capitalised into the furnace (2) for 20X5?', 'Chi phí đi vay được vốn hóa vào lò mới (2) năm 20X5 là bao nhiêu?'], answer: cap, distract: [L * r / 100, U.round(L * r / 100 * (13 - ms) / 12), L * r / 100 - inc], topic: 'B1',
            explain: [`${$(L)} × ${r}% × ${13 - ms}/12 − ${$(inc)} = ${$(cap)}.`, `${$(L)} × ${r}% × ${13 - ms}/12 − ${$(inc)} = ${$(cap)}.`] }),
          N({ q: ['What revaluation surplus on the office (3) is recognised in OCI?', 'Thặng dư đánh giá lại văn phòng (3) ghi vào OCI là bao nhiêu?'], answer: bV - bCA, distract: [bV - bC, U.round(bV - bCA + bC / bn), bCA], topic: 'B1',
            explain: [`Carrying amount = ${$(bC)} − ${$(bC / bn)} × ${bk} = ${$(bCA)}. Surplus = ${$(bV)} − ${$(bCA)} = ${$(bV - bCA)}.`, `Giá trị ghi sổ = ${$(bC)} − ${$(bC / bn)} × ${bk} = ${$(bCA)}. Thặng dư = ${$(bV)} − ${$(bCA)} = ${$(bV - bCA)}.`] }),
          N({ q: ['How much of project (4) is capitalised as an intangible asset?', 'Số tiền vốn hóa thành tài sản vô hình từ dự án (4) là bao nhiêu?'], answer: X * (13 - dm), distract: [X * 12, X * (dm - 1), X * (12 - dm)], topic: 'B2',
            explain: [`From ${mE(dm)}: ${13 - dm} months × ${$(X)} = ${$(X * (13 - dm))}.`, `Từ ${mV(dm)}: ${13 - dm} tháng × ${$(X)} = ${$(X * (13 - dm))}.`] })
        ]
      };
    }
  });
})();
