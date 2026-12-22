/* Ledger & Partners — Section B: transactions (Southern Star) (original content; English first, Vietnamese second). */
(function () {
  const { S, M, N, U } = FR;
  const $ = U.money;

  /* ================= B4: IFRS 15 ================= */
  FR.topic({
    id: 'B4', region: 'R3', name: ['Revenue', 'Doanh thu'], std: 'IFRS 15',
    q: [
      S(["What is the correct order of the IFRS 15 <b>five-step model</b>?", 'Thứ tự đúng của <b>mô hình 5 bước</b> trong IFRS 15 là gì?'],
        [["Identify the contract → identify the performance obligations → determine the transaction price → allocate the price → recognise revenue as obligations are satisfied", 'Xác định hợp đồng → xác định nghĩa vụ thực hiện → xác định giá giao dịch → phân bổ giá → ghi nhận doanh thu khi hoàn thành nghĩa vụ'], ["Determine the price → identify the contract → allocate → obligations → recognise", 'Xác định giá → xác định hợp đồng → phân bổ → nghĩa vụ → ghi nhận'], ["Identify the obligations → identify the contract → recognise → allocate → price", 'Xác định nghĩa vụ → xác định hợp đồng → ghi nhận → phân bổ → giá'], ["Recognise → identify the contract → price → obligations → allocate", 'Ghi nhận → xác định hợp đồng → giá → nghĩa vụ → phân bổ']],
        ["Five steps: (1) contract, (2) performance obligations, (3) transaction price, (4) allocation, (5) revenue recognition.", 'Năm bước: (1) hợp đồng, (2) nghĩa vụ thực hiện, (3) giá giao dịch, (4) phân bổ giá, (5) ghi nhận doanh thu.']),
      M(["When is a performance obligation satisfied <b>over time</b>? (Select all that apply)", 'Nghĩa vụ thực hiện được thỏa mãn <b>theo thời gian (over time)</b> khi nào? (Chọn tất cả đáp án đúng)'],
        [["The customer simultaneously receives and consumes the benefits as the entity performs", 'Khách hàng đồng thời nhận và sử dụng lợi ích khi doanh nghiệp thực hiện'], ["The entity creates an asset that the customer controls while it is being created", 'Doanh nghiệp tạo ra tài sản mà khách hàng kiểm soát trong quá trình tạo'], ["The asset has no alternative use and the entity has a right to payment for performance completed to date", 'Tài sản không có công dụng thay thế và doanh nghiệp có quyền được thanh toán cho phần đã hoàn thành']],
        [["The customer has paid the whole price in advance", 'Khách hàng đã trả trước toàn bộ tiền'], ["The contract lasts more than 12 months", 'Hợp đồng kéo dài trên 12 tháng']],
        ["If none of the three criteria is met, revenue is recognised at a point in time.", 'Nếu không thỏa mãn tiêu chí nào trong ba tiêu chí, doanh thu được ghi nhận tại một thời điểm.']),
      S(["An entity acts as an <b>agent</b> and earns commission on sales. What is its revenue?", 'Doanh nghiệp làm <b>đại lý (agent)</b> bán hàng hưởng hoa hồng. Doanh thu của doanh nghiệp là gì?'],
        [["Only the commission", 'Chỉ khoản hoa hồng'], ["The gross value of goods sold", 'Tổng giá trị hàng bán'], ["The gross value of goods sold less cost of sales", 'Tổng giá trị hàng bán trừ giá vốn'], ["No revenue is recognised", 'Không ghi nhận doanh thu']],
        ["An agent does not control the goods before they pass to the customer, so it recognises only its commission.", 'Đại lý không kiểm soát hàng hóa trước khi chuyển cho khách nên chỉ ghi nhận phần hoa hồng.']),
      S(["An entity sells goods with a <b>right of return</b>. How is revenue recognised?", 'Doanh nghiệp bán hàng kèm <b>quyền trả lại</b>. Doanh thu được ghi nhận thế nào?'],
        [["Recognise revenue for the goods not expected to be returned; recognise a refund liability for the expected returns", 'Ghi nhận doanh thu cho phần hàng dự kiến không bị trả lại; ghi nợ phải hoàn tiền (refund liability) cho phần dự kiến bị trả'], ["Recognise the full amount as revenue", 'Ghi nhận toàn bộ doanh thu'], ["Recognise no revenue until the return period ends", 'Không ghi nhận doanh thu cho đến hết thời hạn trả hàng'], ["Recognise revenue and a provision for expenses", 'Ghi nhận doanh thu và dự phòng chi phí']],
        ["This is variable consideration. The entity also recognises an asset for its right to recover the goods.", 'Đây là khoản cân nhắc biến đổi (variable consideration). Doanh nghiệp cũng ghi nhận tài sản là quyền thu hồi hàng.']),
      S(["When is <b>variable consideration</b>, such as an early completion bonus, included in the transaction price?", '<b>Cân nhắc biến đổi (variable consideration)</b>, như tiền thưởng hoàn thành sớm, được đưa vào giá giao dịch khi nào?'],
        [["When it is highly probable that there will be no significant reversal later", 'Khi có khả năng cao (highly probable) không bị hoàn nhập đáng kể sau này'], ["Always, in full", 'Luôn đưa vào toàn bộ'], ["Never", 'Không bao giờ đưa vào'], ["Only once the cash is received", 'Khi đã nhận được tiền']],
        ["This is the constraint, which stops revenue being recognised too early.", 'Đây là giới hạn (constraint) để tránh ghi nhận doanh thu quá sớm.']),
      S(["How is sales commission paid to employees for winning a multi-year contract accounted for?", 'Hoa hồng bán hàng trả cho nhân viên để ký được hợp đồng nhiều năm được xử lý thế nào?'],
        [["Capitalised as an incremental cost of obtaining the contract, if expected to be recovered", 'Vốn hóa là chi phí tăng thêm để có hợp đồng, nếu dự kiến thu hồi được'], ["Always expensed immediately", 'Luôn ghi vào chi phí ngay'], ["Deducted from revenue", 'Ghi giảm doanh thu'], ["Taken to OCI", 'Ghi vào OCI']],
        ["IFRS 15 allows immediate expensing if the amortisation period would be one year or less (practical expedient).", 'IFRS 15 cho phép ghi chi phí ngay nếu thời gian phân bổ không quá một năm (practical expedient).']),
      S(["What is the difference between a <b>contract asset</b> and a <b>receivable</b>?", 'Khác biệt giữa <b>tài sản hợp đồng (contract asset)</b> và <b>khoản phải thu</b> là gì?'],
        [["A receivable is an unconditional right to payment; a contract asset depends on something other than the passage of time", 'Khoản phải thu là quyền vô điều kiện được thanh toán; tài sản hợp đồng phụ thuộc vào điều kiện khác ngoài thời gian'], ["There is no difference", 'Không có khác biệt'], ["A contract asset is always non-current", 'Tài sản hợp đồng luôn là dài hạn'], ["A receivable only arises once a VAT invoice has been issued", 'Khoản phải thu chỉ phát sinh khi đã xuất hóa đơn VAT']],
        ["When the condition is met and only the due date remains, the contract asset becomes a receivable.", 'Khi điều kiện được thỏa mãn và chỉ còn chờ đến hạn, tài sản hợp đồng chuyển thành khoản phải thu.']),
      S(["A construction contract satisfied over time is expected to make a <b>loss</b>. When is the loss recognised?", 'Một hợp đồng xây dựng được thỏa mãn theo thời gian và dự kiến <b>lỗ</b>. Khoản lỗ được ghi nhận khi nào?'],
        [["The whole expected loss immediately", 'Ghi nhận toàn bộ khoản lỗ dự kiến ngay lập tức'], ["In line with progress", 'Ghi nhận theo tiến độ'], ["When the contract is completed", 'Ghi nhận khi hoàn thành hợp đồng'], ["It is not recognised", 'Không ghi nhận']],
        ["It is an onerous contract: the whole expected loss is recognised as soon as it is identified.", 'Hợp đồng bất lợi (onerous): toàn bộ khoản lỗ dự kiến được ghi nhận ngay khi xác định được.'])
    ],
    gens: [
      function bundle() {
        const S1 = U.ri(20, 80) * 1000, S2y = U.ri(5, 20) * 1000, S2 = S2y * 2;
        const T = U.nice((S1 + S2) * (0.8 + Math.random() * 0.12), 1000), m = U.ri(1, 10);
        const p1 = T * S1 / (S1 + S2), p2 = T * S2 / (S1 + S2), used = 13 - m;
        const rev = U.round(p1 + p2 * used / 24), def = U.round(p2 * (24 - used) / 24);
        const askDef = Math.random() < 0.4;
        return N({
          q: [`On ${U.mEn(m)} 20X5 an entity sells a machine with 2 years of servicing for a total price of ${$(T)}. Stand-alone selling prices: machine ${$(S1)}, servicing ${$(S2y)} a year. What is the ${askDef ? '<b>contract liability</b> at 31 December 20X5' : '<b>revenue</b> for the year ended 31 December 20X5'}?`, `Ngày ${U.mVi(m)}/20X5, doanh nghiệp bán một máy kèm 2 năm bảo trì với tổng giá ${$(T)}. Giá bán riêng lẻ: máy ${$(S1)}, bảo trì ${$(S2y)}/năm. ${askDef ? '<b>Doanh thu chưa thực hiện (contract liability)</b> tại 31/12/20X5' : '<b>Doanh thu</b> ghi nhận cho năm kết thúc 31/12/20X5'} là bao nhiêu?`],
          answer: askDef ? def : rev,
          distract: askDef ? [U.round(S2y * (24 - used) / 12), U.round(p2), T - S1] : [T, U.round(p1), U.round(S1 + S2y * used / 12)],
          explain: [`Allocate on stand-alone selling prices (total ${$(S1 + S2)}): machine ${$(U.round(p1))}, servicing ${$(U.round(p2))}. ${used}/24 months of servicing were provided in 20X5. Revenue = ${$(U.round(p1))} + ${$(U.round(p2))} × ${used}/24 = ${$(rev)}. Contract liability = ${$(def)}.`, `Phân bổ theo giá bán riêng lẻ (tổng ${$(S1 + S2)}): máy ${$(U.round(p1))}, bảo trì ${$(U.round(p2))}. Năm 20X5 đã cung cấp ${used}/24 tháng bảo trì. Doanh thu = ${$(U.round(p1))} + ${$(U.round(p2))} × ${used}/24 = ${$(rev)}. Chưa thực hiện = ${$(def)}.`],
          hint: ["Allocate the price in proportion to stand-alone selling prices, then recognise the servicing over time.", 'Phân bổ giá theo tỷ lệ giá bán riêng lẻ, rồi ghi nhận phần bảo trì theo thời gian.']
        });
      },
      function overTime() {
        const E = U.ri(10, 40) * 50000, p = U.pick([20, 25, 30, 40, 50, 60, 75]);
        const C = E * p / 100, P = U.nice(E * (1.15 + Math.random() * 0.35), 50000);
        const rev = P * p / 100, prof = rev - C;
        const askProf = Math.random() < 0.5;
        return N({
          q: [`A construction contract satisfied over time has a price of ${$(P)}. Costs incurred to the year end are ${$(C)} and estimated costs to complete are ${$(E - C)}. Progress is measured by costs. What ${askProf ? '<b>profit</b>' : '<b>revenue</b>'} is recognised this year?`, `Hợp đồng xây dựng (thỏa mãn theo thời gian) có giá ${$(P)}. Chi phí phát sinh đến cuối năm ${$(C)}, chi phí ước tính để hoàn thành ${$(E - C)}. Tiến độ đo theo chi phí. ${askProf ? '<b>Lợi nhuận</b>' : '<b>Doanh thu</b>'} ghi nhận năm nay là bao nhiêu?`],
          answer: askProf ? prof : rev,
          distract: askProf ? [P - E, U.round((P - E) * (1 - p / 100)), rev] : [P, C, U.round(P * C / P)].map(x => x === rev ? U.round(rev * 1.1) : x),
          explain: [`Total costs = ${$(E)}. Progress = ${$(C)} ÷ ${$(E)} = ${p}%. Revenue = ${$(P)} × ${p}% = ${$(rev)}. Profit = ${$(rev)} − ${$(C)} = ${$(prof)}.`, `Tổng chi phí = ${$(E)}. Tiến độ = ${$(C)} ÷ ${$(E)} = ${p}%. Doanh thu = ${$(P)} × ${p}% = ${$(rev)}. Lợi nhuận = ${$(rev)} − ${$(C)} = ${$(prof)}.`],
          hint: ["Progress = costs to date ÷ total expected costs.", 'Tiến độ = chi phí đến nay ÷ tổng chi phí dự kiến.']
        });
      },
      function lossContract() {
        const E = U.ri(10, 30) * 50000, p = U.pick([20, 25, 40, 50]), C = E * p / 100;
        const P = U.nice(E * (0.8 + Math.random() * 0.12), 10000), loss = E - P;
        return N({
          q: [`A contract priced at ${$(P)} has costs to date of ${$(C)} and estimated costs to complete of ${$(E - C)}. It is ${p}% complete. What total <b>loss</b> is recognised in profit or loss this year?`, `Hợp đồng giá ${$(P)}, chi phí đến nay ${$(C)}, chi phí ước tính để hoàn thành ${$(E - C)}. Tiến độ ${p}%. Tổng khoản <b>lỗ</b> ghi nhận trong lãi lỗ năm nay là bao nhiêu?`],
          answer: loss, distract: [U.round(loss * p / 100), C - U.round(P * p / 100), U.round(loss * (1 - p / 100))],
          explain: [`Total costs ${$(E)} exceed the price ${$(P)} → expected loss ${$(loss)}, all recognised immediately.`, `Tổng chi phí ${$(E)} > giá ${$(P)} → lỗ dự kiến ${$(loss)}, ghi nhận toàn bộ ngay.`],
          hint: ["Loss-making contract: recognise the whole expected loss at once.", 'Hợp đồng lỗ: ghi nhận toàn bộ lỗ dự kiến ngay.']
        });
      },
      function deferredPay() {
        const X = U.ri(20, 90) * 10000, r = U.pick([0.08, 0.1]), d2 = U.df(r, 2);
        const rev = U.round(X * d2), int1 = U.round(rev * r);
        const askInt = Math.random() < 0.5;
        return N({
          q: [`On 1 January 20X5 an entity delivers goods; the customer will pay ${$(X)} on 31 December 20X6. An appropriate interest rate is ${r * 100}% and the 2-year discount factor is ${d2.toFixed(3)}. What ${askInt ? '<b>finance income</b>' : '<b>sales revenue</b>'} is recognised in 20X5?`, `Ngày 1/1/20X5 doanh nghiệp giao hàng; khách hàng sẽ thanh toán ${$(X)} vào ngày 31/12/20X6. Lãi suất phù hợp ${r * 100}%; hệ số chiết khấu 2 năm là ${d2.toFixed(3)}. ${askInt ? '<b>Thu nhập tài chính</b>' : '<b>Doanh thu bán hàng</b>'} ghi nhận năm 20X5 là bao nhiêu?`],
          answer: askInt ? int1 : rev, distract: askInt ? [U.round(X * r), U.round((X - rev) / 2), X - rev] : [X, U.round(X * U.df(r, 1)), U.round(X / 2)],
          explain: [`Revenue = ${$(X)} × ${d2.toFixed(3)} = ${$(rev)} (there is a significant financing component). Finance income for 20X5 = ${$(rev)} × ${r * 100}% = ${$(int1)}.`, `Doanh thu = ${$(X)} × ${d2.toFixed(3)} = ${$(rev)} (có thành phần tài chính đáng kể). Thu nhập lãi năm 20X5 = ${$(rev)} × ${r * 100}% = ${$(int1)}.`],
          hint: ["Discount the receipt to its present value.", 'Chiết khấu khoản thu về giá trị hiện tại.']
        });
      },
      function agent() {
        const Sx = U.ri(20, 200) * 10000, c = U.pick([5, 8, 10, 12, 15]);
        return N({
          q: [`An entity sells goods on behalf of a supplier with a total value of ${$(Sx)} and earns ${c}% commission. The supplier controls the goods until they are delivered to the customer. What is the entity's revenue?`, `Doanh nghiệp bán hàng thay mặt nhà cung cấp với tổng giá trị ${$(Sx)} và hưởng hoa hồng ${c}%. Hàng thuộc quyền kiểm soát của nhà cung cấp cho đến khi giao cho khách. Doanh thu của doanh nghiệp là bao nhiêu?`],
          answer: Sx * c / 100, distract: [Sx, Sx * (1 - c / 100), Sx * (1 + c / 100)],
          explain: [`The entity is an agent: revenue = ${c}% × ${$(Sx)} = ${$(Sx * c / 100)}.`, `Doanh nghiệp là đại lý: doanh thu = ${c}% × ${$(Sx)} = ${$(Sx * c / 100)}.`],
          hint: ["An agent recognises only its commission.", 'Đại lý chỉ ghi nhận hoa hồng.']
        });
      },
      function returns() {
        const n = U.ri(5, 40) * 100, p = U.ri(5, 30) * 10, r = U.pick([2, 5, 8, 10]);
        const ans = U.round(n * p * (1 - r / 100));
        return N({
          q: [`An entity sells ${U.fmt(n)} units at ${$(p)} each with a 30-day right of return. Experience shows ${r}% will be returned. What revenue is recognised?`, `Doanh nghiệp bán ${U.fmt(n)} sản phẩm giá ${$(p)}/chiếc, khách được quyền trả lại trong 30 ngày. Dựa trên kinh nghiệm, ${r}% sẽ bị trả lại. Doanh thu ghi nhận là bao nhiêu?`],
          answer: ans, distract: [n * p, U.round(n * p * r / 100), U.round(n * p * (1 - r / 50))],
          explain: [`Revenue = ${$(n * p)} × (1 − ${r}%) = ${$(ans)}. The remaining ${$(n * p - ans)} is a refund liability.`, `Doanh thu = ${$(n * p)} × (1 − ${r}%) = ${$(ans)}. Phần ${$(n * p - ans)} ghi nhận nợ phải hoàn tiền.`],
          hint: ["Recognise only the part not expected to be returned.", 'Chỉ ghi nhận cho phần dự kiến không bị trả lại.']
        });
      }
    ]
  });

  /* ================= B5: IAS 20 ================= */
  FR.topic({
    id: 'B5', region: 'R3', name: ["Government grants", 'Trợ cấp chính phủ'], std: 'IAS 20',
    q: [
      S(["When is a government grant recognised?", 'Trợ cấp chính phủ được ghi nhận khi nào?'],
        [["When there is reasonable assurance that the entity will comply with the conditions and receive the grant", 'Khi có sự đảm bảo hợp lý rằng doanh nghiệp tuân thủ điều kiện và sẽ nhận được trợ cấp'], ["When the cash is received", 'Khi nhận được tiền'], ["When the application is submitted", 'Khi đơn xin được nộp'], ["At the end of the grant period", 'Cuối thời hạn trợ cấp']],
        ["Receiving cash does not show that the conditions have been met.", 'Việc nhận được tiền chưa chứng minh điều kiện đã được thỏa mãn.']),
      S(["How is a grant related to an asset (capital grant) presented under IAS 20?", 'Trợ cấp liên quan đến tài sản (capital grant) được trình bày thế nào theo IAS 20?'],
        [["As deferred income, or deducted from the cost of the asset", 'Ghi nhận thu nhập chưa thực hiện (deferred income) hoặc ghi giảm nguyên giá tài sản'], ["Taken to income in full at once", 'Ghi toàn bộ vào thu nhập ngay'], ["Credited to equity", 'Ghi vào vốn chủ sở hữu'], ["Taken to OCI", 'Ghi vào OCI']],
        ["Both methods release the grant to profit or loss over the useful life of the asset.", 'Cả hai cách đều dẫn đến việc trợ cấp được ghi nhận vào lãi lỗ dần theo thời gian hữu ích của tài sản.']),
      S(["How is a grant that must be repaid because conditions were breached accounted for?", 'Trợ cấp phải hoàn trả do vi phạm điều kiện được xử lý thế nào?'],
        [["As a change in accounting estimate (prospectively)", 'Như một thay đổi ước tính kế toán (phi hồi tố)'], ["Retrospective adjustment", 'Điều chỉnh hồi tố'], ["A prior period error", 'Sai sót kỳ trước'], ["Taken to OCI", 'Ghi vào OCI']],
        ["The repayment is first set against any remaining deferred income; the excess is expensed.", 'Số hoàn trả trước tiên bù vào số dư thu nhập chưa thực hiện còn lại, phần vượt ghi vào chi phí.']),
      S(["How is a grant that reimburses salary costs already incurred recognised?", 'Trợ cấp để bù đắp chi phí lương đã phát sinh được ghi nhận thế nào?'],
        [["In profit or loss immediately (as income or as a deduction from salary expense)", 'Ghi nhận vào lãi lỗ ngay (thu nhập hoặc ghi giảm chi phí lương)'], ["Spread over 5 years", 'Phân bổ trong 5 năm'], ["Credited to equity", 'Ghi vào vốn'], ["Not recognised", 'Không ghi nhận']],
        ["A grant related to income is matched with the costs it compensates.", 'Trợ cấp liên quan đến thu nhập được ghi nhận khớp với chi phí mà nó bù đắp.'])
    ],
    gens: [
      function grant() {
        const C = U.ri(20, 80) * 12000, g = U.pick([20, 25, 30, 40, 50]), n = U.pick([4, 5, 8, 10]), m = U.ri(1, 10);
        const G = C * g / 100, rel = U.round(G / n * (13 - m) / 12), bal = G - rel, nonCur = U.round(bal - G / n);
        const ask = U.pick(['rel', 'bal', 'nc']);
        const label = { rel: ["What is the grant income taken to <b>profit or loss in 20X5</b>?", 'Thu nhập trợ cấp ghi vào <b>lãi lỗ năm 20X5</b>'], bal: ["What is the total <b>deferred income</b> balance at 31 December 20X5?", 'Tổng số dư <b>thu nhập chưa thực hiện</b> tại 31/12/20X5'], nc: ["What is the <b>non-current</b> part of deferred income at 31 December 20X5?", 'Phần <b>dài hạn</b> của thu nhập chưa thực hiện tại 31/12/20X5'] }[ask];
        const ans = { rel, bal, nc: nonCur }[ask];
        return N({
          q: [`On ${U.mEn(m)} 20X5 an entity buys equipment for ${$(C)} and receives a grant of ${g}% of its cost. The equipment has a useful life of ${n} years. The entity uses the deferred income method. ${label[0]}`, `Ngày ${U.mVi(m)}/20X5 doanh nghiệp mua thiết bị ${$(C)} và nhận trợ cấp ${g}% giá trị thiết bị. Thiết bị có thời gian hữu ích ${n} năm. Doanh nghiệp dùng phương pháp thu nhập chưa thực hiện. ${label[1]} là bao nhiêu?`],
          answer: ans, distract: { rel: [G / n, G, U.round(C / n * (13 - m) / 12)], bal: [G, G - G / n, nonCur], nc: [bal, G - G / n, U.round(bal - rel)] }[ask],
          explain: [`Grant = ${$(G)}. Released each year ${$(G / n)}; for 20X5 (${13 - m} months) = ${$(rel)}. Closing balance = ${$(bal)}, of which current ${$(G / n)} and non-current ${$(nonCur)}.`, `Trợ cấp = ${$(G)}. Ghi nhận mỗi năm ${$(G / n)}; năm 20X5 (${13 - m} tháng) = ${$(rel)}. Số dư cuối năm = ${$(bal)}, trong đó ngắn hạn ${$(G / n)} và dài hạn ${$(nonCur)}.`],
          hint: ["Grant ÷ useful life, time-apportioned by month; the current part is next year's release.", 'Trợ cấp ÷ thời gian hữu ích, tính theo tháng; phần ngắn hạn = số ghi nhận năm sau.']
        });
      }
    ]
  });

  /* ================= B6: IFRS 9 / IAS 32 ================= */
  FR.topic({
    id: 'B6', region: 'R3', name: ["Financial instruments", 'Công cụ tài chính'], std: 'IFRS 9 · IAS 32',
    q: [
      S(["How are preference shares that are <b>mandatorily redeemable</b> on a fixed date classified?", 'Cổ phiếu ưu đãi <b>bắt buộc mua lại</b> vào một ngày xác định được phân loại là gì?'],
        [["Financial liability", 'Nợ phải trả tài chính'], ["Equity", 'Vốn chủ sở hữu'], ["Derivative", 'Công cụ phái sinh'], ["Deferred income", 'Thu nhập chưa thực hiện']],
        ["The entity cannot avoid paying cash, so they are a liability. The related dividends are presented as finance costs.", 'Doanh nghiệp có nghĩa vụ không thể tránh khỏi phải chuyển tiền nên đây là nợ phải trả. Cổ tức tương ứng được trình bày là chi phí tài chính.']),
      S(["How are <b>convertible bonds</b> presented by the issuer?", '<b>Trái phiếu chuyển đổi</b> được trình bày thế nào trên BCTC của bên phát hành?'],
        [["Split into a liability component and an equity component", 'Tách thành cấu phần nợ và cấu phần vốn chủ sở hữu'], ["Entirely as a liability", 'Toàn bộ là nợ phải trả'], ["Entirely as equity", 'Toàn bộ là vốn chủ sở hữu'], ["As a derivative", 'Là công cụ phái sinh']],
        ["Liability component = present value of the cash flows discounted at the rate for a similar non-convertible bond. The balance is equity.", 'Cấu phần nợ = giá trị hiện tại của dòng tiền chiết khấu theo lãi suất trái phiếu không chuyển đổi tương đương. Phần còn lại là vốn.']),
      S(["How may an investment in shares that is not held for trading be designated on initial recognition?", 'Đầu tư cổ phiếu không nhằm mục đích kinh doanh có thể được chỉ định ban đầu theo cách nào?'],
        [["FVOCI — an irrevocable election on initial recognition", 'FVOCI — lựa chọn không hủy ngang khi ghi nhận ban đầu'], ["Amortised cost", 'Chi phí phân bổ'], ["Historical cost", 'Giá gốc'], ["No remeasurement is needed", 'Không cần đánh giá lại']],
        ["Under this election, remeasurement gains and losses go to OCI and are not recycled to profit or loss on disposal.", 'Theo lựa chọn này, lãi lỗ đánh giá lại ghi vào OCI và không chuyển sang lãi lỗ khi bán.']),
      S(["When is an investment in bonds measured at <b>amortised cost</b>?", 'Khoản đầu tư trái phiếu được đo theo <b>chi phí phân bổ</b> khi nào?'],
        [["The business model is to hold to collect cash flows, and those flows are solely payments of principal and interest (SPPI)", 'Mô hình kinh doanh là nắm giữ để thu dòng tiền và dòng tiền chỉ gồm gốc và lãi (SPPI)'], ["The entity intends to sell in the short term", 'Doanh nghiệp định bán trong ngắn hạn'], ["The bond carries a high interest rate", 'Trái phiếu có lãi suất cao'], ["Management may choose freely", 'Ban giám đốc lựa chọn tùy ý']],
        ["If held both to collect cash flows and to sell, measure at FVOCI; otherwise FVTPL.", 'Nếu nắm giữ để vừa thu dòng tiền vừa bán thì đo theo FVOCI; các trường hợp khác đo theo FVTPL.']),
      S(["How are transaction costs on buying a financial asset measured at <b>FVTPL</b> treated?", 'Chi phí giao dịch khi mua tài sản tài chính theo <b>FVTPL</b> được xử lý thế nào?'],
        [["Expensed in profit or loss", 'Ghi vào chi phí trong lãi lỗ'], ["Added to the initial carrying amount", 'Cộng vào giá trị ban đầu'], ["Taken to OCI", 'Ghi vào OCI'], ["Spread using the effective interest rate", 'Phân bổ theo lãi suất thực']],
        ["For other financial assets, transaction costs are added to the initial carrying amount.", 'Với các loại tài sản tài chính khác, chi phí giao dịch được cộng vào giá trị ghi nhận ban đầu.']),
      S(["Under IFRS 9, what loss allowance is recognised for a receivable on initial recognition (no significant increase in credit risk)?", 'Theo IFRS 9, khi ghi nhận ban đầu một khoản phải thu (không có rủi ro tín dụng tăng đáng kể), doanh nghiệp dự phòng tổn thất tín dụng thế nào?'],
        [["12-month expected credit losses", 'Dự phòng tổn thất tín dụng dự kiến trong 12 tháng'], ["Lifetime expected credit losses", 'Dự phòng tổn thất trong toàn bộ thời hạn'], ["A loss only when there is evidence of one", 'Chỉ dự phòng khi có bằng chứng tổn thất'], ["No allowance", 'Không dự phòng']],
        ["When credit risk increases significantly the entity moves to lifetime expected losses. A simplified approach is available for trade receivables.", 'Khi rủi ro tín dụng tăng đáng kể, doanh nghiệp chuyển sang dự phòng tổn thất cho toàn bộ thời hạn. Với khoản phải thu thương mại, có thể dùng cách đơn giản hóa.']),
      S(["An entity factors its receivables to a bank <b>with recourse</b>. Which treatment is right?", 'Doanh nghiệp bán (factoring) khoản phải thu cho ngân hàng <b>có truy đòi (with recourse)</b>. Xử lý nào đúng?'],
        [["Keep recognising the receivables and recognise a loan", 'Tiếp tục ghi nhận khoản phải thu; ghi nhận khoản vay'], ["Derecognise the receivables", 'Dừng ghi nhận khoản phải thu'], ["Recognise finance income", 'Ghi nhận doanh thu tài chính'], ["Take it to OCI", 'Ghi vào OCI']],
        ["The entity still bears the bad debt risk, so risks and rewards have not passed. In substance it is a secured loan.", 'Doanh nghiệp vẫn chịu rủi ro nợ xấu nên không chuyển giao rủi ro và lợi ích. Bản chất là vay có đảm bảo.'])
    ],
    gens: [
      function amortLiab() {
        const Nom = U.ri(10, 50) * 100000, d = U.pick([0, 2, 5]), ic = U.ri(1, 5) * 10000;
        const c = U.pick([4, 5, 6]), e = c + U.pick([2, 3, 4]);
        const init = Nom * (1 - d / 100) - ic, fc = U.round(init * e / 100), close = U.round(init + fc - Nom * c / 100);
        const askClose = Math.random() < 0.5;
        return N({
          q: [`On 1 January 20X5 an entity issues bonds with a nominal value of ${$(Nom)}${d ? ` at ${100 - d}% of nominal` : ' at par'}, with issue costs of ${$(ic)}. The ${c}% coupon is paid at each year end; the effective rate is ${e}%. What is the ${askClose ? '<b>carrying amount</b> of the bonds at 31 December 20X5' : '<b>finance cost</b> for 20X5'}?`, `Ngày 1/1/20X5 doanh nghiệp phát hành trái phiếu mệnh giá ${$(Nom)}${d ? ` với giá ${100 - d}% mệnh giá` : ' theo mệnh giá'}, chi phí phát hành ${$(ic)}. Lãi coupon ${c}%/năm trả cuối năm; lãi suất thực tế ${e}%. ${askClose ? '<b>Giá trị ghi sổ</b> của trái phiếu tại 31/12/20X5' : '<b>Chi phí tài chính</b> năm 20X5'} là bao nhiêu?`],
          answer: askClose ? close : fc,
          distract: askClose ? [Nom, U.round(init + fc), U.round(Nom + Nom * (e - c) / 100)] : [Nom * c / 100, U.round(Nom * e / 100), U.round(init * c / 100)],
          explain: [`Initial carrying amount = ${$(Nom * (1 - d / 100))} − ${$(ic)} = ${$(init)}. Finance cost = ${$(init)} × ${e}% = ${$(fc)}. Interest paid = ${$(Nom * c / 100)}. Closing = ${$(init)} + ${$(fc)} − ${$(Nom * c / 100)} = ${$(close)}.`, `Giá trị ban đầu = ${$(Nom * (1 - d / 100))} − ${$(ic)} = ${$(init)}. Chi phí tài chính = ${$(init)} × ${e}% = ${$(fc)}. Lãi trả = ${$(Nom * c / 100)}. Cuối năm = ${$(init)} + ${$(fc)} − ${$(Nom * c / 100)} = ${$(close)}.`],
          hint: ["Amortised cost: opening balance + effective interest − cash interest paid.", 'Chi phí phân bổ: số dư đầu kỳ + lãi thực tế − tiền lãi trả.']
        });
      },
      function convertible() {
        const Nom = U.ri(5, 40) * 100000, c = U.pick([4, 5, 6]), r = U.pick([8, 9, 10]);
        const af = U.af(r / 100, 3), d3 = U.df(r / 100, 3);
        const liab = U.round(Nom * c / 100 * af + Nom * d3), eq = Nom - liab;
        const ask = U.pick(['eq', 'liab', 'fc']);
        const ans = { eq, liab, fc: U.round(liab * r / 100) }[ask];
        return N({
          q: [`On 1 January 20X5 an entity issues a 3-year convertible bond with a nominal value of ${$(Nom)} and a ${c}% coupon paid at each year end. The rate on a similar bond without conversion rights is ${r}%. ${r}% discount factor for year 3 = ${d3.toFixed(3)}; 3-year annuity factor = ${af.toFixed(3)}. What is the ${{ eq: '<b>equity component</b>', liab: 'initial <b>liability component</b>', fc: '<b>finance cost</b> for 20X5' }[ask]}?`, `Ngày 1/1/20X5 doanh nghiệp phát hành trái phiếu chuyển đổi mệnh giá ${$(Nom)}, thời hạn 3 năm, lãi coupon ${c}% trả cuối năm. Lãi suất trái phiếu tương tự không có quyền chuyển đổi là ${r}%. Hệ số chiết khấu ${r}%: năm 3 = ${d3.toFixed(3)}; hệ số niên kim 3 năm = ${af.toFixed(3)}. ${{ eq: '<b>Cấu phần vốn chủ sở hữu</b>', liab: '<b>Cấu phần nợ</b> ban đầu', fc: '<b>Chi phí tài chính</b> năm 20X5' }[ask]} là bao nhiêu?`],
          answer: ans,
          distract: { eq: [liab, U.round(Nom * (r - c) / 100), U.round(Nom - Nom * d3)], liab: [Nom, U.round(Nom * d3), eq], fc: [Nom * c / 100, U.round(Nom * r / 100), U.round(eq * r / 100)] }[ask],
          explain: [`Liability component = ${$(Nom * c / 100)} × ${af.toFixed(3)} + ${$(Nom)} × ${d3.toFixed(3)} = ${$(liab)}. Equity = ${$(Nom)} − ${$(liab)} = ${$(eq)}. Year 1 finance cost = ${$(liab)} × ${r}% = ${$(U.round(liab * r / 100))}.`, `Cấu phần nợ = ${$(Nom * c / 100)} × ${af.toFixed(3)} + ${$(Nom)} × ${d3.toFixed(3)} = ${$(liab)}. Vốn = ${$(Nom)} − ${$(liab)} = ${$(eq)}. Chi phí tài chính năm 1 = ${$(liab)} × ${r}% = ${$(U.round(liab * r / 100))}.`],
          hint: ["Liability = PV of coupons + PV of principal, discounted at the straight-debt rate.", 'Nợ = PV(lãi coupon) + PV(gốc), chiết khấu theo lãi suất trái phiếu thường.']
        });
      },
      function equityInv() {
        const n = U.ri(10, 100) * 1000, p = U.ri(2, 15), t = U.ri(1, 6) * 1000, q = U.round(p * (0.8 + Math.random() * 0.6), 2);
        const fvtpl = Math.random() < 0.5;
        const ans = fvtpl ? U.round(n * (q - p) - t) : U.round(n * q - (n * p + t));
        return N({
          q: [`An entity buys ${U.fmt(n)} shares at $${p} each, paying brokerage of ${$(t)}. The year-end price is $${q.toFixed(2)}. The investment is classified as <b>${fvtpl ? 'FVTPL (held for trading)' : 'FVOCI (irrevocable election)'}</b>. What is ${fvtpl ? 'the total effect on <b>profit or loss</b> this year' : 'the gain (loss) taken to <b>OCI</b> this year'}? <i>(Enter a negative number for a loss)</i>`, `Doanh nghiệp mua ${U.fmt(n)} cổ phiếu giá $${p}/cổ phiếu, chi phí môi giới ${$(t)}. Giá cuối năm $${q.toFixed(2)}. Khoản đầu tư được phân loại <b>${fvtpl ? 'FVTPL (nắm giữ để kinh doanh)' : 'FVOCI (lựa chọn không hủy ngang)'}</b>. ${fvtpl ? 'Tổng ảnh hưởng đến <b>lãi lỗ</b> năm nay' : 'Lãi (lỗ) ghi vào <b>OCI</b> năm nay'} là bao nhiêu? <i>(Nhập số âm nếu lỗ)</i>`],
          answer: ans, distract: [U.round(n * (q - p)), U.round(n * (q - p) + t), U.round(n * (q - p) - 2 * t)].filter(x => x !== ans),
          explain: fvtpl ? [`FVTPL: brokerage of ${$(t)} is expensed; price movement ${U.fmt(n)} × (${q.toFixed(2)} − ${p}) = ${$(U.round(n * (q - p)))}. Total = ${$(ans)}.`, `FVTPL: chi phí môi giới ${$(t)} ghi vào chi phí; chênh lệch giá ${U.fmt(n)} × (${q.toFixed(2)} − ${p}) = ${$(U.round(n * (q - p)))}. Tổng = ${$(ans)}.`] : [`FVOCI: initial carrying amount = ${$(n * p)} + ${$(t)} = ${$(n * p + t)}. Year end = ${$(U.round(n * q))}. OCI = ${$(ans)}.`, `FVOCI: giá trị ban đầu = ${$(n * p)} + ${$(t)} = ${$(n * p + t)}. Cuối năm = ${$(U.round(n * q))}. OCI = ${$(ans)}.`],
          hint: ["FVTPL: transaction costs go to P&L. Other categories: add them to the initial amount.", 'FVTPL: chi phí giao dịch vào P&L. Các loại khác: cộng vào giá trị ban đầu.']
        });
      }
    ]
  });

  /* ================= B7: IFRS 16 ================= */
  FR.topic({
    id: 'B7', region: 'R3', name: ["Leases", 'Thuê tài sản'], std: 'IFRS 16',
    q: [
      S(["Under IFRS 16, what does a lessee recognise at the start of a lease (no exemption applies)?", 'Theo IFRS 16, bên thuê ghi nhận gì khi bắt đầu hợp đồng thuê (không thuộc trường hợp miễn trừ)?'],
        [["A right-of-use asset and a lease liability", 'Tài sản quyền sử dụng (right-of-use asset) và nợ thuê tài sản'], ["Only the annual lease expense", 'Chỉ chi phí thuê hằng năm'], ["Only a lease liability", 'Chỉ nợ thuê tài sản'], ["Property, plant and equipment that it owns", 'Tài sản cố định thuộc sở hữu']],
        ["IFRS 16 removed the operating/finance lease classification for lessees.", 'IFRS 16 bỏ phân loại thuê hoạt động/thuê tài chính đối với bên thuê.']),
      M(["Which leases may a lessee <b>exempt</b> and expense on a straight-line basis? (Select all that apply)", 'Những trường hợp nào bên thuê được chọn <b>miễn áp dụng</b> và ghi chi phí thuê theo đường thẳng? (Chọn tất cả đáp án đúng)'],
        [["Short-term leases (12 months or less, with no purchase option)", 'Thuê ngắn hạn (12 tháng trở xuống, không có quyền mua)'], ["Leases of low-value assets (such as tablets or small furniture)", 'Thuê tài sản có giá trị thấp (như máy tính bảng, bàn ghế nhỏ)']],
        [["A 5-year lease of a factory", 'Thuê nhà xưởng 5 năm'], ["A 3-year car lease", 'Thuê ô tô 3 năm'], ["Any lease under $1 million", 'Mọi hợp đồng thuê dưới $1 triệu']],
        ["Apart from these two exemptions, the lessee recognises a right-of-use asset and a lease liability.", 'Ngoài hai trường hợp miễn trừ này, bên thuê ghi nhận tài sản quyền sử dụng và nợ thuê.']),
      S(["What does the initial cost of a <b>right-of-use asset</b> include?", 'Giá trị ban đầu của <b>tài sản quyền sử dụng</b> gồm những gì?'],
        [["Initial lease liability + payments made at or before commencement + initial direct costs + estimated restoration costs − lease incentives received", 'Nợ thuê ban đầu + khoản trả trước/tại ngày bắt đầu + chi phí trực tiếp ban đầu + chi phí khôi phục ước tính − ưu đãi thuê nhận được'], ["Only the initial lease liability", 'Chỉ nợ thuê ban đầu'], ["Total undiscounted lease payments", 'Tổng tiền thuê chưa chiết khấu'], ["The fair value of the asset", 'Giá trị hợp lý của tài sản']],
        ["Restoration costs are recognised as a provision under IAS 37.", 'Chi phí khôi phục được ghi nhận như một khoản dự phòng theo IAS 37.']),
      S(["Over what period is a right-of-use asset depreciated (if ownership does not transfer)?", 'Tài sản quyền sử dụng được khấu hao trong thời gian nào (nếu quyền sở hữu không chuyển giao)?'],
        [["The shorter of the lease term and the useful life of the asset", 'Thời gian ngắn hơn giữa thời hạn thuê và thời gian hữu ích của tài sản'], ["The useful life of the asset", 'Thời gian hữu ích của tài sản'], ["Always the lease term", 'Luôn theo thời hạn thuê'], ["5 years", '5 năm']],
        ["If ownership transfers or a purchase option is reasonably certain to be exercised, use the useful life.", 'Nếu quyền sở hữu được chuyển giao hoặc chắc chắn sẽ thực hiện quyền mua, khấu hao theo thời gian hữu ích.']),
      S(["How is a <b>lease liability</b> initially measured?", '<b>Nợ thuê tài sản</b> ban đầu được đo lường thế nào?'],
        [["Present value of the payments not yet paid at commencement", 'Giá trị hiện tại của các khoản thanh toán chưa trả tại ngày bắt đầu'], ["The total of all payments", 'Tổng các khoản thanh toán'], ["The fair value of the leased asset", 'Giá trị hợp lý của tài sản thuê'], ["The first year's payment", 'Khoản thanh toán năm đầu']],
        ["Discount at the rate implicit in the lease; if it cannot be determined, use the lessee's incremental borrowing rate.", 'Chiết khấu theo lãi suất ngầm định trong hợp đồng; nếu không xác định được thì dùng lãi suất đi vay tăng thêm của bên thuê.']),
      S(["In a <b>sale and leaseback</b> that qualifies as a sale under IFRS 15, how does the seller-lessee recognise the gain?", 'Trong giao dịch <b>bán và thuê lại</b> (sale and leaseback) thỏa mãn điều kiện bán theo IFRS 15, bên bán–thuê ghi nhận lãi thế nào?'],
        [["Only the gain relating to the rights transferred to the buyer", 'Chỉ ghi nhận phần lãi liên quan đến quyền đã chuyển giao cho bên mua'], ["The whole gain", 'Ghi nhận toàn bộ lãi'], ["No gain", 'Không ghi nhận lãi'], ["The whole gain to OCI", 'Ghi toàn bộ lãi vào OCI']],
        ["The right-of-use asset is measured as the proportion of the old carrying amount relating to the rights retained.", 'Tài sản quyền sử dụng được đo theo tỷ lệ giá trị ghi sổ cũ tương ứng với quyền giữ lại.']),
      S(["If a sale and leaseback does <b>not</b> qualify as a sale under IFRS 15, how does the seller-lessee account for it?", 'Nếu bán và thuê lại <b>không</b> thỏa mãn điều kiện bán theo IFRS 15, bên bán–thuê xử lý thế nào?'],
        [["Keep recognising the asset and record the proceeds as a financial liability", 'Tiếp tục ghi nhận tài sản; số tiền nhận được ghi nhận là nợ tài chính'], ["Recognise revenue", 'Ghi nhận doanh thu'], ["Derecognise the asset", 'Dừng ghi nhận tài sản'], ["Recognise a gain on disposal", 'Ghi nhận lãi bán tài sản']],
        ["In substance it is a loan secured on the asset.", 'Bản chất là khoản vay được đảm bảo bằng tài sản.'])
    ],
    gens: [
      function arrears() {
        const X = U.ri(10, 60) * 10000, n = U.pick([4, 5, 6]), r = U.pick([6, 8, 10]);
        const af = U.af(r / 100, n), L0 = U.round(X * af), int1 = U.round(L0 * r / 100), L1 = L0 + int1 - X;
        const nc = U.round(L1 * (1 + r / 100) - X);
        const ask = U.pick(['L0', 'int', 'L1', 'nc']);
        const ans = { L0, int: int1, L1, nc }[ask];
        return N({
          q: [`On 1 January 20X5 an entity leases a machine for ${n} years, paying ${$(X)} at the <b>end</b> of each year. The implicit rate is ${r}% and the ${n}-year annuity factor is ${af.toFixed(3)}. What is the ${{ L0: 'initial <b>lease liability</b>', int: '<b>interest expense</b> for 20X5', L1: '<b>total lease liability</b> at 31 December 20X5', nc: '<b>non-current</b> lease liability at 31 December 20X5' }[ask]}?`, `Ngày 1/1/20X5 doanh nghiệp thuê máy ${n} năm, trả ${$(X)} vào <b>cuối</b> mỗi năm. Lãi suất ngầm định ${r}%; hệ số niên kim ${n} năm = ${af.toFixed(3)}. ${{ L0: '<b>Nợ thuê ban đầu</b>', int: '<b>Chi phí lãi</b> năm 20X5', L1: '<b>Tổng nợ thuê</b> tại 31/12/20X5', nc: 'Phần <b>dài hạn</b> của nợ thuê tại 31/12/20X5' }[ask]} là bao nhiêu?`],
          answer: ans,
          distract: { L0: [X * n, U.round(X * (af - 1)), U.round(X * n / (1 + r / 100))], int: [U.round(X * n * r / 100), U.round((L0 - X) * r / 100), U.round(X * r / 100)], L1: [L0 - X, L0 + int1, U.round(L0 * (1 - 1 / n))], nc: [L1, U.round(L1 - X), U.round(L1 - int1)] }[ask],
          explain: [`Initial liability = ${$(X)} × ${af.toFixed(3)} = ${$(L0)}. Year 1 interest = ${$(int1)}. End of year 1 = ${$(L0)} + ${$(int1)} − ${$(X)} = ${$(L1)}. Year 2: interest ${$(U.round(L1 * r / 100))}, payment ${$(X)} → ${$(nc)} left (non-current). Current portion = ${$(L1 - nc)}.`, `Nợ ban đầu = ${$(X)} × ${af.toFixed(3)} = ${$(L0)}. Lãi năm 1 = ${$(int1)}. Cuối năm 1 = ${$(L0)} + ${$(int1)} − ${$(X)} = ${$(L1)}. Năm 2: lãi ${$(U.round(L1 * r / 100))}, trả ${$(X)} → còn ${$(nc)} (phần dài hạn). Phần ngắn hạn = ${$(L1 - nc)}.`],
          hint: ["Payments in arrears: opening + interest − payment. Non-current = the balance after next year's payment.", 'Trả cuối kỳ: số dư đầu + lãi − tiền trả. Phần dài hạn = số dư sau khoản trả năm tới.']
        });
      },
      function advance() {
        const X = U.ri(10, 60) * 10000, n = U.pick([4, 5, 6]), r = U.pick([6, 8, 10]), idc = U.ri(1, 5) * 2000;
        const af = U.af(r / 100, n - 1), L0 = U.round(X * af), rou = L0 + X + idc, int1 = U.round(L0 * r / 100);
        const L1 = L0 + int1, nc = L1 - X, dep = U.round(rou / n);
        const ask = U.pick(['rou', 'int', 'nc', 'dep']);
        const ans = { rou, int: int1, nc, dep }[ask];
        return N({
          q: [`On 1 January 20X5 an entity leases a vehicle for ${n} years (useful life 8 years), paying ${$(X)} at the <b>start</b> of each year, the first on 1 January 20X5. Initial direct costs are ${$(idc)}. The rate is ${r}% and the ${n - 1}-year annuity factor is ${af.toFixed(3)}. What is the ${{ rou: 'initial <b>right-of-use asset</b>', int: '<b>interest expense</b> for 20X5', nc: '<b>non-current</b> lease liability at 31 December 20X5', dep: '<b>depreciation</b> of the right-of-use asset for 20X5' }[ask]}?`, `Ngày 1/1/20X5 doanh nghiệp thuê xe ${n} năm (thời gian hữu ích 8 năm), trả ${$(X)} vào <b>đầu</b> mỗi năm, khoản đầu tiên trả ngày 1/1/20X5. Chi phí trực tiếp ban đầu ${$(idc)}. Lãi suất ${r}%; hệ số niên kim ${n - 1} năm = ${af.toFixed(3)}. ${{ rou: '<b>Tài sản quyền sử dụng</b> ban đầu', int: '<b>Chi phí lãi</b> năm 20X5', nc: 'Phần <b>dài hạn</b> của nợ thuê tại 31/12/20X5', dep: '<b>Khấu hao</b> tài sản quyền sử dụng năm 20X5' }[ask]} là bao nhiêu?`],
          answer: ans,
          distract: { rou: [L0, L0 + X, U.round(X * U.af(r / 100, n)) + idc], int: [U.round((L0 + X) * r / 100), U.round(X * n * r / 100), U.round((L0 - X) * r / 100)], nc: [L1, L0 - X, U.round(L1 - X + int1)], dep: [U.round(rou / 8), U.round(L0 / n), U.round((rou - idc) / n)] }[ask],
          explain: [`Initial liability = PV of the ${n - 1} remaining payments = ${$(X)} × ${af.toFixed(3)} = ${$(L0)}. Right-of-use asset = ${$(L0)} + ${$(X)} + ${$(idc)} = ${$(rou)}; depreciation ${$(rou)} ÷ ${n} = ${$(dep)}. Year 1 interest = ${$(int1)}. Liability at year end = ${$(L1)}; the ${$(X)} due on 1 January 20X6 is current → non-current ${$(nc)}.`, `Nợ ban đầu = PV ${n - 1} khoản còn lại = ${$(X)} × ${af.toFixed(3)} = ${$(L0)}. Tài sản quyền sử dụng = ${$(L0)} + ${$(X)} + ${$(idc)} = ${$(rou)}; khấu hao ${$(rou)} ÷ ${n} = ${$(dep)}. Lãi năm 1 = ${$(int1)}. Cuối năm nợ = ${$(L1)}; khoản trả ngày 1/1/20X6 ${$(X)} là ngắn hạn → dài hạn ${$(nc)}.`],
          hint: ["Payments in advance: liability = PV of unpaid amounts. The payment due next 1 January is current.", 'Trả đầu kỳ: nợ = PV các khoản chưa trả. Khoản trả ngày 1/1 năm sau là ngắn hạn.']
        });
      },
      function slb() {
        const CA = U.ri(20, 60) * 50000, FV = U.nice(CA * (1.4 + Math.random() * 0.6), 50000);
        const PVL = U.nice(FV * (0.3 + Math.random() * 0.3), 10000);
        const rou = U.round(CA * PVL / FV), gain = U.round((FV - CA) * (FV - PVL) / FV);
        const askGain = Math.random() < 0.6;
        return N({
          q: [`An entity sells a building (carrying amount ${$(CA)}) at its fair value of ${$(FV)} and leases it back for 10 years. The transaction qualifies as a sale under IFRS 15. The present value of the lease payments is ${$(PVL)}. What is the ${askGain ? '<b>gain</b> recognised on the sale' : 'initial <b>right-of-use asset</b>'}?`, `Doanh nghiệp bán một tòa nhà (giá trị ghi sổ ${$(CA)}) với giá bằng giá trị hợp lý ${$(FV)} rồi thuê lại 10 năm. Giao dịch thỏa mãn điều kiện bán theo IFRS 15. Giá trị hiện tại của tiền thuê là ${$(PVL)}. ${askGain ? '<b>Lãi</b> ghi nhận khi bán' : 'Giá trị ban đầu của <b>tài sản quyền sử dụng</b>'} là bao nhiêu?`],
          answer: askGain ? gain : rou, distract: askGain ? [FV - CA, U.round((FV - CA) * PVL / FV), FV - PVL] : [PVL, CA, U.round(FV * PVL / CA)],
          explain: [`Right-of-use asset = ${$(CA)} × ${$(PVL)}/${$(FV)} = ${$(rou)}. Total gain ${$(FV - CA)}; rights transferred = (${$(FV)} − ${$(PVL)})/${$(FV)} → gain recognised ${$(gain)}.`, `Tài sản quyền sử dụng = ${$(CA)} × ${$(PVL)}/${$(FV)} = ${$(rou)}. Tổng lãi ${$(FV - CA)}; phần quyền đã chuyển = (${$(FV)} − ${$(PVL)})/${$(FV)} → lãi ghi nhận ${$(gain)}.`],
          hint: ["ROU = carrying amount × PV of lease ÷ FV. Gain = total gain × (FV − PV of lease) ÷ FV.", 'ROU = giá trị ghi sổ × PV thuê ÷ FV. Lãi = tổng lãi × (FV − PV thuê) ÷ FV.']
        });
      }
    ]
  });

  /* ================= B8: IAS 37 / IAS 10 ================= */
  FR.topic({
    id: 'B8', region: 'R3', name: ["Provisions and events after the reporting period", 'Dự phòng & sự kiện sau kỳ'], std: 'IAS 37 · IAS 10',
    q: [
      S(["What are the three conditions for recognising a <b>provision</b> under IAS 37?", 'Ba điều kiện để ghi nhận <b>dự phòng</b> theo IAS 37 là gì?'],
        [["A present obligation from a past event; a probable outflow; a reliable estimate", 'Nghĩa vụ hiện tại từ sự kiện quá khứ; có khả năng phải chi trả; ước tính được đáng tin cậy'], ["A contract; certain payment; a fixed amount", 'Có hợp đồng; chắc chắn chi trả; số tiền cố định'], ["A board decision; a budget; auditor approval", 'Ban giám đốc quyết định; có ngân sách; có kiểm toán phê duyệt'], ["An invoice; payment due; a large amount", 'Có hóa đơn; đến hạn trả; số tiền lớn']],
        ["The obligation may be legal or constructive.", 'Nghĩa vụ có thể là pháp lý hoặc ngầm định (constructive).']),
      S(["A court case that the entity may <b>possibly</b> (not probably) lose is treated how?", 'Một vụ kiện mà doanh nghiệp <b>có thể</b> thua (possible, không phải probable) được xử lý thế nào?'],
        [["Disclosed as a contingent liability", 'Thuyết minh là nợ tiềm tàng (contingent liability)'], ["A provision is recognised", 'Ghi nhận dự phòng'], ["Nothing is shown", 'Không trình bày gì'], ["Revenue is reduced", 'Ghi giảm doanh thu']],
        ["If the chance is remote, no disclosure is needed.", 'Nếu khả năng xảy ra rất thấp (remote) thì không cần thuyết minh.']),
      S(["An entity is suing a competitor and is <b>virtually certain</b> to receive damages. Which treatment is right?", 'Doanh nghiệp kiện đối thủ và <b>gần như chắc chắn</b> (virtually certain) được bồi thường. Xử lý nào đúng?'],
        [["Recognise an asset (it is no longer a contingent asset)", 'Ghi nhận tài sản (không còn là tài sản tiềm tàng)'], ["Disclose only", 'Chỉ thuyết minh'], ["Show nothing", 'Không trình bày'], ["Take it to OCI", 'Ghi vào OCI']],
        ["If winning is only probable, disclose a contingent asset.", 'Nếu khả năng thắng chỉ là có khả năng (probable) thì thuyết minh tài sản tiềm tàng.']),
      S(["Is a provision recognised for <b>expected future operating losses</b>?", 'Dự phòng cho <b>khoản lỗ hoạt động dự kiến trong tương lai</b> có được ghi nhận không?'],
        [["No, because there is no present obligation", 'Không, vì không có nghĩa vụ hiện tại'], ["Yes, if they can be estimated", 'Có, nếu ước tính được'], ["Yes, if management approves", 'Có, nếu ban giám đốc phê duyệt'], ["Only 50% is recognised", 'Chỉ ghi nhận 50%']],
        ["Future operating losses do not arise from a past event. They may, however, indicate that assets are impaired.", 'Lỗ hoạt động trong tương lai không phát sinh từ sự kiện quá khứ. Tuy nhiên, đây có thể là dấu hiệu suy giảm giá trị tài sản.']),
      S(["When is a <b>restructuring</b> provision recognised?", 'Dự phòng <b>tái cơ cấu</b> được ghi nhận khi nào?'],
        [["When there is a detailed formal plan and it has been announced to those affected (a constructive obligation)", 'Khi có kế hoạch chính thức chi tiết và đã thông báo cho các bên bị ảnh hưởng (tạo nghĩa vụ ngầm định)'], ["When the board makes the decision", 'Khi hội đồng quản trị ra quyết định'], ["When the press reports a rumour", 'Khi có tin đồn trên báo'], ["When staff start to be made redundant", 'Khi bắt đầu sa thải nhân viên']],
        ["An internal decision that has not been announced creates no constructive obligation.", 'Quyết định nội bộ chưa thông báo không tạo ra nghĩa vụ ngầm định.']),
      S(["How is an <b>onerous contract</b> accounted for?", 'Hợp đồng <b>có rủi ro lỗ (onerous)</b> được xử lý thế nào?'],
        [["A provision for the lower of the cost of fulfilling it and the penalty for leaving it", 'Ghi nhận dự phòng bằng mức thấp hơn giữa chi phí thực hiện hợp đồng và chi phí phạt khi hủy'], ["Disclosed but not recognised", 'Thuyết minh, không ghi nhận'], ["Recognised at the contract value", 'Ghi nhận theo giá trị hợp đồng'], ["Recognised at the higher of the two costs", 'Ghi nhận mức cao hơn của hai chi phí']],
        ["The provision reflects the unavoidable cost of the contract.", 'Dự phòng phản ánh chi phí không thể tránh khỏi của hợp đồng.']),
      S(["After the reporting date a major customer goes into liquidation; the debt was already doubtful before the reporting date. What kind of event is this?", 'Sau ngày kết thúc kỳ, một khách hàng lớn phá sản; khoản nợ đã khó đòi từ trước ngày kết thúc kỳ. Đây là sự kiện gì?'],
        [["Adjusting event", 'Sự kiện cần điều chỉnh (adjusting event)'], ["Non-adjusting event", 'Sự kiện không cần điều chỉnh'], ["Irrelevant to the financial statements", 'Không liên quan đến BCTC'], ["Contingent liability", 'Nợ tiềm tàng']],
        ["It gives evidence of conditions that existed at the reporting date.", 'Sự kiện cung cấp bằng chứng về điều kiện đã tồn tại tại ngày kết thúc kỳ.']),
      S(["After the reporting date a fire destroys a warehouse. What does IAS 10 require?", 'Sau ngày kết thúc kỳ, hỏa hoạn phá hủy một nhà kho. Xử lý theo IAS 10?'],
        [["Non-adjusting event; disclose if material", 'Sự kiện không cần điều chỉnh; thuyết minh nếu trọng yếu'], ["Write down the assets at the reporting date", 'Điều chỉnh giảm tài sản tại ngày kết thúc kỳ'], ["Recognise a provision", 'Ghi nhận dự phòng'], ["Do nothing", 'Không cần làm gì']],
        ["The condition (the fire) arose after the reporting date.", 'Điều kiện (hỏa hoạn) phát sinh sau ngày kết thúc kỳ.']),
      S(["How is a dividend declared <b>after</b> the reporting date treated?", 'Cổ tức được công bố <b>sau</b> ngày kết thúc kỳ được xử lý thế nào?'],
        [["No liability is recognised; it is disclosed", 'Không ghi nhận nợ phải trả; thuyết minh'], ["Recognise a liability", 'Ghi nhận nợ phải trả'], ["Deduct it from this year's profit", 'Ghi giảm lợi nhuận năm nay'], ["Recognise a provision", 'Ghi nhận dự phòng']],
        ["No obligation to pay it existed at the reporting date.", 'Tại ngày kết thúc kỳ chưa tồn tại nghĩa vụ trả cổ tức.'])
    ],
    gens: [
      function decom() {
        const C = U.ri(10, 60) * 100000, n = U.pick([5, 10, 15, 20]), r = U.pick([5, 6, 8, 10]);
        const d = U.df(r / 100, n), PV = U.round(C * d), unw = U.round(PV * r / 100);
        const ask = U.pick(['pv', 'unw', 'close']);
        return N({
          q: [`On 1 January 20X5 an entity brings a drilling rig into use and must dismantle it in ${n} years at an estimated cost of ${$(C)}. The discount rate is ${r}% and the year-${n} discount factor is ${d.toFixed(3)}. What is the ${{ pv: '<b>initial provision</b>', unw: '<b>finance cost (unwinding)</b> for 20X5', close: '<b>provision</b> at 31 December 20X5' }[ask]}?`, `Ngày 1/1/20X5 doanh nghiệp đưa vào hoạt động một giàn khoan, có nghĩa vụ tháo dỡ sau ${n} năm với chi phí ước tính ${$(C)}. Lãi suất chiết khấu ${r}%; hệ số chiết khấu năm ${n} = ${d.toFixed(3)}. ${{ pv: '<b>Dự phòng ban đầu</b>', unw: '<b>Chi phí tài chính (unwinding)</b> năm 20X5', close: '<b>Dự phòng</b> tại 31/12/20X5' }[ask]} là bao nhiêu?`],
          answer: { pv: PV, unw, close: PV + unw }[ask],
          distract: { pv: [C, U.round(C / n), U.round(C * U.df(r / 100, n - 1))], unw: [U.round(C * r / 100), U.round(PV / n), U.round((C - PV) / n)], close: [PV, C, U.round(PV + PV / n)] }[ask],
          explain: [`Provision = ${$(C)} × ${d.toFixed(3)} = ${$(PV)} (also added to the cost of the rig). Unwinding = ${$(PV)} × ${r}% = ${$(unw)}. Closing = ${$(PV + unw)}.`, `Dự phòng = ${$(C)} × ${d.toFixed(3)} = ${$(PV)} (cũng được cộng vào nguyên giá giàn khoan). Unwinding = ${$(PV)} × ${r}% = ${$(unw)}. Cuối năm = ${$(PV + unw)}.`],
          hint: ["Provision = PV of the cost. Interest (unwinding) is added each year.", 'Dự phòng = PV chi phí. Mỗi năm cộng thêm lãi (unwinding).']
        });
      },
      function warranty() {
        const M1 = U.ri(2, 10) * 10000, M2 = U.ri(10, 40) * 10000, pb = U.pick([10, 15, 20]), pc = U.pick([2, 3, 5]);
        const ans = U.round(M1 * pb / 100 + M2 * pc / 100);
        return N({
          q: [`An entity gives warranties on goods sold in the year. If every item had a minor fault, repairs would cost ${$(M1)}; if every item had a major fault, ${$(M2)}. It expects ${100 - pb - pc}% with no fault, ${pb}% minor and ${pc}% major. What is the warranty provision?`, `Doanh nghiệp bảo hành sản phẩm bán trong năm. Nếu toàn bộ sản phẩm có lỗi nhỏ, chi phí sửa là ${$(M1)}; nếu toàn bộ có lỗi lớn, chi phí là ${$(M2)}. Ước tính ${100 - pb - pc}% không lỗi, ${pb}% lỗi nhỏ, ${pc}% lỗi lớn. Dự phòng bảo hành là bao nhiêu?`],
          answer: ans, distract: [M1 + M2, M2 * pc / 100, U.round((M1 + M2) / 2)],
          explain: [`Expected value = ${pb}% × ${$(M1)} + ${pc}% × ${$(M2)} = ${$(ans)}.`, `Giá trị kỳ vọng = ${pb}% × ${$(M1)} + ${pc}% × ${$(M2)} = ${$(ans)}.`],
          hint: ["A large population of similar items: use the expected value.", 'Nhiều sự kiện tương tự: dùng giá trị kỳ vọng.']
        });
      },
      function onerous() {
        const pay = U.ri(2, 10) * 10000, yrs = U.ri(2, 5), pen = U.nice(pay * yrs * (0.5 + Math.random() * 0.8), 5000);
        const ans = Math.min(pay * yrs, pen);
        return N({
          q: [`An entity has ${yrs} years left on a short-term warehouse lease (IFRS 16 exemption taken) at ${$(pay)} a year, but the warehouse is empty and cannot be sublet. The landlord will end the lease for a penalty of ${$(pen)}. What is the onerous contract provision? (Ignore discounting)`, `Doanh nghiệp còn ${yrs} năm hợp đồng thuê kho ngắn hạn (đã chọn miễn trừ IFRS 16), mỗi năm ${$(pay)}, nhưng kho đã bỏ trống và không thể cho thuê lại. Chủ kho cho phép chấm dứt hợp đồng với tiền phạt ${$(pen)}. Dự phòng hợp đồng bất lợi là bao nhiêu? (Bỏ qua chiết khấu)`],
          answer: ans, distract: [Math.max(pay * yrs, pen), pay, pay * yrs + pen].filter(x => x !== ans),
          explain: [`Cost of fulfilling = ${$(pay * yrs)}; cost of exiting = ${$(pen)}. Provision = the lower = ${$(ans)}.`, `Chi phí thực hiện = ${$(pay * yrs)}; chi phí thoát = ${$(pen)}. Dự phòng = mức thấp hơn = ${$(ans)}.`],
          hint: ["Unavoidable cost = MIN(cost of fulfilling, penalty).", 'Chi phí không thể tránh = MIN(chi phí thực hiện, tiền phạt).']
        });
      }
    ]
  });

  /* ================= B9: IAS 2 / IAS 41 ================= */
  FR.topic({
    id: 'B9', region: 'R3', name: ["Inventory and agriculture", 'Hàng tồn kho & nông nghiệp'], std: 'IAS 2 · IAS 41',
    q: [
      S(["At what value is inventory measured?", 'Hàng tồn kho được đo lường theo giá trị nào?'],
        [["The lower of cost and net realisable value (NRV)", 'Giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện (NRV)'], ["Cost", 'Giá gốc'], ["Fair value", 'Giá trị hợp lý'], ["Selling price", 'Giá bán']],
        ["NRV = estimated selling price − costs to complete − selling costs.", 'NRV = giá bán ước tính − chi phí hoàn thành − chi phí bán.']),
      M(["Which costs are included in the cost of inventory? (Select all that apply)", 'Những chi phí nào được tính vào giá gốc hàng tồn kho? (Chọn tất cả đáp án đúng)'],
        [["Direct materials", 'Chi phí nguyên vật liệu trực tiếp'], ["Fixed production overheads allocated on normal capacity", 'Chi phí sản xuất chung cố định phân bổ theo công suất bình thường'], ["Carriage inwards", 'Chi phí vận chuyển hàng mua về kho']],
        [["Abnormal waste", 'Hao hụt bất thường'], ["Selling costs", 'Chi phí bán hàng'], ["Administrative expenses", 'Chi phí quản lý doanh nghiệp']],
        ["Abnormal waste, selling costs, general administration and storage (unless needed in production) are expensed.", 'Hao hụt bất thường, chi phí bán hàng, quản lý chung và lưu kho (trừ khi cần cho sản xuất) được ghi vào chi phí.']),
      S(["Which inventory costing method is <b>prohibited</b> by IAS 2?", 'Phương pháp tính giá hàng tồn kho nào <b>bị cấm</b> theo IAS 2?'],
        [["LIFO (last in, first out)", 'LIFO (nhập sau xuất trước)'], 'FIFO', ["Weighted average", 'Bình quân gia quyền'], ["Specific identification", 'Thực tế đích danh']],
        ["LIFO does not reflect the actual flow of goods in most cases.", 'LIFO không phản ánh đúng dòng hàng thực tế trong hầu hết trường hợp.']),
      S(["How is a <b>biological asset</b> (such as a herd of cattle) measured under IAS 41?", '<b>Tài sản sinh học</b> (ví dụ đàn bò) được đo lường thế nào theo IAS 41?'],
        [["Fair value less costs to sell, with changes in profit or loss", 'Giá trị hợp lý trừ chi phí bán; thay đổi ghi vào lãi lỗ'], ["Cost less depreciation", 'Giá gốc trừ khấu hao'], ["Fair value, with changes in OCI", 'Giá trị hợp lý; thay đổi vào OCI'], ["Lower of cost and NRV", 'Giá thấp hơn giữa giá gốc và NRV']],
        ["Cost is used only when fair value cannot be measured reliably.", 'Chỉ khi không đo lường được giá trị hợp lý đáng tin cậy mới dùng giá gốc.']),
      S(["How is agricultural produce (such as milk) measured <b>at the point of harvest</b>?", 'Sản phẩm nông nghiệp (ví dụ sữa) <b>tại thời điểm thu hoạch</b> được đo lường thế nào?'],
        [["Fair value less costs to sell; IAS 2 applies afterwards", 'Giá trị hợp lý trừ chi phí bán; sau đó áp dụng IAS 2'], ["Cost", 'Giá gốc'], ["It is not recognised", 'Không ghi nhận'], ["Value in use", 'Giá trị sử dụng']],
        ["The value at harvest becomes the cost for IAS 2 purposes.", 'Giá trị tại thời điểm thu hoạch trở thành giá gốc cho mục đích IAS 2.']),
      S(["Which standard applies to <b>bearer plants</b> such as grape vines?", '<b>Cây lâu năm cho sản phẩm (bearer plants)</b> như vườn nho được hạch toán theo chuẩn mực nào?'],
        ['IAS 16', 'IAS 41', 'IAS 2', 'IAS 38'],
        ["Bearer plants are accounted for as property, plant and equipment. Produce growing on them (grapes) stays under IAS 41.", 'Cây cho sản phẩm được hạch toán như TSCĐ hữu hình. Sản phẩm đang phát triển trên cây (quả nho) vẫn theo IAS 41.'])
    ],
    gens: [
      function nrv() {
        const items = ['A', 'B', 'C'].map(k => {
          const c = U.ri(5, 40) * 1000, s = U.nice(c * (0.7 + Math.random() * 0.7), 500), comp = U.pick([0, 0, U.ri(1, 4) * 500]);
          return { k, c, s, comp };
        });
        const sc = U.pick([5, 10]);
        let tot = 0, totCost = 0;
        const rows = items.map(it => { const n = U.round(it.s * (1 - sc / 100) - it.comp); const v = Math.min(it.c, n); tot += v; totCost += it.c; it.nrv = n; it.v = v; return it; });
        const ans = tot;
        return N({
          q: FR.pair([`Closing inventory has three lines (selling costs = ${sc}% of selling price):`, `Hàng tồn kho cuối năm gồm ba mã hàng (chi phí bán hàng = ${sc}% giá bán):`], U.table([["Line", 'Mã'], ["Cost", 'Giá gốc'], ["Estimated selling price", 'Giá bán ước tính'], ["Costs to complete", 'Chi phí hoàn thành']], rows.map(r => [r.k, r.c, r.s, r.comp])), ["At what value is inventory shown in the financial statements?", 'Giá trị hàng tồn kho trên BCTC là bao nhiêu?']),
          answer: ans, distract: [totCost, rows.reduce((s, r) => s + Math.min(r.c, r.s), 0), rows.reduce((s, r) => s + Math.min(r.c, r.s - r.comp), 0)],
          explain: FR.pair(rows.map(r => `${r.k}: NRV = ${$(r.s)} × ${100 - sc}% − ${$(r.comp)} = ${$(r.nrv)} → ${$(r.v)}`).join('<br>'), [`<br>Total = <b>${$(ans)}</b> (compare line by line).`, `<br>Tổng = <b>${$(ans)}</b> (so sánh từng mã hàng).`]),
          hint: ["Compare cost and NRV line by line.", 'So sánh giá gốc và NRV cho từng mã hàng.']
        });
      },
      function overhead() {
        const v = U.ri(10, 40), F = U.ri(10, 50) * 10000, Nc = U.ri(10, 50) * 1000;
        const A = U.round(Nc * (0.7 + Math.random() * 0.2), -2) || Nc - 1000, Q = U.ri(1, 5) * 500;
        const unit = v + F / Nc;
        const ans = U.round(Q * unit);
        return N({
          q: [`Variable cost per unit is $${v}. Fixed production overheads for the year are ${$(F)}; normal capacity is ${U.fmt(Nc)} units but only ${U.fmt(A)} were made this year because of a breakdown. ${U.fmt(Q)} units are in closing inventory. What is the value of inventory?`, `Chi phí biến đổi mỗi sản phẩm $${v}. Chi phí sản xuất chung cố định năm ${$(F)}; công suất bình thường ${U.fmt(Nc)} sản phẩm nhưng năm nay chỉ sản xuất ${U.fmt(A)} sản phẩm do máy hỏng. Cuối năm còn tồn ${U.fmt(Q)} sản phẩm. Giá trị hàng tồn kho là bao nhiêu?`],
          answer: ans, distract: [U.round(Q * (v + F / A)), Q * v, U.round(Q * (v + F / Nc / 2))],
          explain: [`Overheads are allocated on normal capacity: ${$(F)} ÷ ${U.fmt(Nc)} = $${(F / Nc).toFixed(2)} a unit. Cost = ${U.fmt(Q)} × $${unit.toFixed(2)} = <b>${$(ans)}</b>. Unallocated overheads are expensed.`, `Chi phí chung phân bổ theo công suất bình thường: ${$(F)} ÷ ${U.fmt(Nc)} = $${(F / Nc).toFixed(2)}/sp. Giá gốc = ${U.fmt(Q)} × $${unit.toFixed(2)} = <b>${$(ans)}</b>. Phần chi phí chung không được phân bổ ghi vào chi phí.`],
          hint: ["Use normal capacity, not an abnormally low actual output.", 'Dùng công suất bình thường, không dùng sản lượng thực tế thấp bất thường.']
        });
      },
      function bio() {
        const n = U.ri(50, 300), v0 = U.ri(5, 15) * 100, v1 = v0 + U.ri(-2, 5) * 50, b = U.ri(10, 60), vb = U.ri(2, 5) * 100;
        const ans = n * (v1 - v0) + b * vb;
        return N({
          q: [`At the start of the year a farm has ${n} cows with a fair value less costs to sell of ${$(v0)} each. At the end of the year this is ${$(v1)} each. ${b} calves were born in the year, with a year-end fair value less costs to sell of ${$(vb)} each. No cattle were bought or sold. What gain (loss) goes to profit or loss? <i>(Enter a negative number for a loss)</i>`, `Đầu năm, trang trại có ${n} con bò, giá trị hợp lý trừ chi phí bán ${$(v0)}/con. Cuối năm giá trị này là ${$(v1)}/con. Trong năm có ${b} con bê được sinh ra, giá trị hợp lý trừ chi phí bán cuối năm ${$(vb)}/con. Không mua bán bò trong năm. Lãi (lỗ) ghi vào lãi lỗ là bao nhiêu? <i>(Nhập số âm nếu lỗ)</i>`],
          answer: ans, distract: [n * (v1 - v0), b * vb, (n + b) * (v1 - v0)].filter(x => x !== ans),
          explain: [`Change in the herd = ${n} × (${$(v1)} − ${$(v0)}) = ${$(n * (v1 - v0))}. New calves = ${b} × ${$(vb)} = ${$(b * vb)}. Total = <b>${$(ans)}</b>.`, `Thay đổi giá trị đàn bò = ${n} × (${$(v1)} − ${$(v0)}) = ${$(n * (v1 - v0))}. Bê mới sinh = ${b} × ${$(vb)} = ${$(b * vb)}. Tổng = <b>${$(ans)}</b>.`],
          hint: ["IAS 41: every change in fair value less costs to sell, including births, goes to P&L.", 'IAS 41: mọi thay đổi FV trừ chi phí bán, kể cả bê sinh ra, vào P&L.']
        });
      }
    ]
  });

  /* ================= B10: IAS 12 ================= */
  FR.topic({
    id: 'B10', region: 'R3', name: ["Income taxes", 'Thuế thu nhập'], std: 'IAS 12',
    q: [
      S(["Where does <b>deferred tax</b> come from?", '<b>Thuế hoãn lại</b> phát sinh từ đâu?'],
        [["Temporary differences between the carrying amount and the tax base of assets and liabilities", 'Chênh lệch tạm thời giữa giá trị ghi sổ và cơ sở tính thuế của tài sản, nợ phải trả'], ["The difference between revenue and profit", 'Chênh lệch giữa doanh thu và lợi nhuận'], ["Tax due but not yet paid", 'Thuế phải nộp chưa nộp'], ["Tax penalties", 'Khoản phạt thuế']],
        ["Taxable temporary differences create a deferred tax liability; deductible ones create a deferred tax asset.", 'Chênh lệch tạm thời chịu thuế tạo ra thuế hoãn lại phải trả; chênh lệch được khấu trừ tạo ra tài sản thuế hoãn lại.']),
      S(["Tax depreciation that is faster than accounting depreciation creates what?", 'Khấu hao theo thuế nhanh hơn khấu hao kế toán tạo ra gì?'],
        [["A deferred tax liability", 'Thuế hoãn lại phải trả'], ["A deferred tax asset", 'Tài sản thuế hoãn lại'], ["A higher current tax charge", 'Thuế hiện hành phải trả cao hơn'], ["No deferred tax effect", 'Không ảnh hưởng thuế hoãn lại']],
        ["Carrying amount exceeds tax base → taxable temporary difference.", 'Giá trị ghi sổ lớn hơn cơ sở tính thuế → chênh lệch tạm thời chịu thuế.']),
      S(["When is a deferred tax asset recognised for tax losses carried forward?", 'Lỗ tính thuế chuyển sang năm sau được ghi nhận tài sản thuế hoãn lại khi nào?'],
        [["When future taxable profits are probable against which the losses can be used", 'Khi có khả năng có lợi nhuận tính thuế trong tương lai để sử dụng khoản lỗ'], ["Always", 'Luôn luôn'], ["Never", 'Không bao giờ'], ["When the tax authority confirms it", 'Khi cơ quan thuế xác nhận']],
        ["A run of losses is strong evidence that there may be no future taxable profit.", 'Lỗ liên tiếp nhiều năm là bằng chứng mạnh cho thấy có thể không có lợi nhuận chịu thuế trong tương lai.']),
      S(["Where is deferred tax on a <b>revaluation surplus</b> on property recorded?", 'Thuế hoãn lại phát sinh từ <b>thặng dư đánh giá lại</b> TSCĐ được ghi vào đâu?'],
        [["In OCI (the same place as the surplus)", 'OCI (cùng nơi với thặng dư đánh giá lại)'], ["In profit or loss", 'Lãi lỗ'], ["Directly in retained earnings", 'Lợi nhuận giữ lại trực tiếp'], ["It is not recognised", 'Không ghi nhận']],
        ["Tax follows the underlying transaction.", 'Thuế được ghi nhận cùng chỗ với giao dịch gốc.']),
      S(["Last year an entity estimated tax of $50,000 but settled at $46,000. How is the difference treated this year?", 'Năm trước doanh nghiệp ước tính thuế $50.000 nhưng thực tế quyết toán $46.000. Khoản chênh lệch được xử lý thế nào năm nay?'],
        [["Reduce this year's tax charge by $4,000 (over-provision)", 'Ghi giảm chi phí thuế năm nay $4.000 (trích thừa)'], ["Restate last year retrospectively", 'Điều chỉnh hồi tố năm trước'], ["Increase this year's tax charge by $4,000", 'Ghi tăng chi phí thuế năm nay $4.000'], ["Take it to OCI", 'Ghi vào OCI']],
        ["Under- or over-provisions are changes in estimate, adjusted in the current year's tax charge.", 'Trích thừa hoặc thiếu năm trước là thay đổi ước tính, điều chỉnh vào chi phí thuế năm hiện tại.'])
    ],
    gens: [
      function taxExp() {
        const E = U.ri(10, 80) * 5000, u = U.ri(1, 6) * 1000, over = Math.random() < 0.5;
        const rate = U.pick([20, 25, 30]), TD = U.ri(10, 60) * 10000, DTo = U.nice(TD * rate / 100 * (0.6 + Math.random() * 0.6), 1000);
        const DTc = TD * rate / 100, ans = E + (over ? -u : u) + (DTc - DTo);
        return N({
          q: [`For 20X5:<ul><li>Estimated current tax: ${$(E)}</li><li>Tax for 20X4 settled ${over ? 'below' : 'above'} the amount provided by ${$(u)}</li><li>Taxable temporary differences at year end: ${$(TD)}, tax rate ${rate}%</li><li>Deferred tax liability at the start of the year: ${$(DTo)}</li></ul>What is the <b>tax expense</b> in profit or loss for 20X5?`, `Năm 20X5:<ul><li>Thuế thu nhập hiện hành ước tính: ${$(E)}</li><li>Thuế năm 20X4 đã quyết toán ${over ? 'thấp' : 'cao'} hơn số đã trích ${$(u)}</li><li>Chênh lệch tạm thời chịu thuế cuối năm: ${$(TD)}, thuế suất ${rate}%</li><li>Thuế hoãn lại phải trả đầu năm: ${$(DTo)}</li></ul><b>Chi phí thuế</b> trong lãi lỗ năm 20X5 là bao nhiêu?`],
          answer: ans, distract: [E + (over ? u : -u) + (DTc - DTo), E + DTc, E + (over ? -u : u)].filter(x => x !== ans),
          explain: [`Current tax ${$(E)} ${over ? '− over-provision' : '+ under-provision'} ${$(u)} + movement in deferred tax (${$(DTc)} − ${$(DTo)} = ${$(DTc - DTo)}) = <b>${$(ans)}</b>.`, `Thuế hiện hành ${$(E)} ${over ? '− trích thừa' : '+ trích thiếu'} ${$(u)} + tăng thuế hoãn lại (${$(DTc)} − ${$(DTo)} = ${$(DTc - DTo)}) = <b>${$(ans)}</b>.`],
          hint: ["Tax expense = current tax ± prior year difference + movement in deferred tax.", 'Chi phí thuế = thuế hiện hành ± chênh lệch năm trước + thay đổi thuế hoãn lại.']
        });
      },
      function dtl() {
        const C = U.ri(20, 100) * 10000, n = U.pick([5, 8, 10]), k = U.ri(1, 3), rate = U.pick([20, 25, 30]);
        const CA = C - C / n * k, TB = U.round(C * Math.pow(0.75, k));
        const ans = U.round((CA - TB) * rate / 100);
        return N({
          q: [`A machine costing ${$(C)} is depreciated straight line over ${n} years. Tax depreciation is 25% reducing balance. After ${k} years, with tax at ${rate}%, what is the deferred tax liability on the machine?`, `Một máy nguyên giá ${$(C)} được khấu hao kế toán đường thẳng ${n} năm. Cơ quan thuế cho khấu hao 25% theo số dư giảm dần. Sau ${k} năm, thuế suất ${rate}%. Thuế hoãn lại phải trả liên quan đến máy là bao nhiêu?`],
          answer: ans, distract: [CA - TB, U.round(CA * rate / 100), U.round(TB * rate / 100)],
          explain: [`Carrying amount = ${$(CA)}; tax base = ${$(C)} × 0.75^${k} = ${$(TB)}. Difference = ${$(CA - TB)} × ${rate}% = <b>${$(ans)}</b>.`, `Giá trị ghi sổ = ${$(CA)}; cơ sở tính thuế = ${$(C)} × 0,75^${k} = ${$(TB)}. Chênh lệch = ${$(CA - TB)} × ${rate}% = <b>${$(ans)}</b>.`],
          hint: ["(Carrying amount − tax base) × tax rate.", '(Giá trị ghi sổ − cơ sở tính thuế) × thuế suất.']
        });
      }
    ]
  });

  /* ================= Tình huống vùng 3 ================= */
  FR.addCase({
    id: 'CB2', region: 'R3', topic: 'B4', title: ["Case: Southern Star", 'Tình huống: Southern Star'],
    gen() {
      const S1 = U.ri(30, 60) * 1000, S2y = U.ri(8, 15) * 1000, T = U.nice((S1 + 2 * S2y) * 0.9, 1000);
      const p2 = T * 2 * S2y / (S1 + 2 * S2y), def = U.round(p2 * 18 / 24);
      const X = U.ri(10, 30) * 10000, n = 5, r = 8, af = U.af(0.08, 5), L0 = U.round(X * af), int1 = U.round(L0 * 0.08);
      const C = U.ri(10, 40) * 100000, dn = 10, d = U.df(0.08, 10), PV = U.round(C * d);
      const cost = U.ri(20, 60) * 1000, sell = U.nice(cost * 0.8, 1000), comp = U.ri(1, 3) * 1000;
      const scenario = [`<p><b>Southern Star</b> supplies medical equipment. Its year ends on 31 December 20X5.</p><ol>
        <li>On 1 July 20X5 it sold an ultrasound scanner with 2 years of servicing for ${$(T)}. Stand-alone prices: scanner ${$(S1)}, servicing ${$(S2y)} a year.</li>
        <li>On 1 January 20X5 it leased a warehouse for ${n} years, paying ${$(X)} at each year end, at ${r}% (5-year annuity factor = ${af.toFixed(3)}).</li>
        <li>A radiotherapy room brought into use on 1 January 20X5 must be dismantled after ${dn} years at an estimated cost of ${$(C)} (8% discount factor, year 10 = ${d.toFixed(3)}).</li>
        <li>A batch of old machines cost ${$(cost)}; they can be sold for ${$(sell)} after repairs costing ${$(comp)}.</li>
        <li>A patient is suing the company; lawyers say losing is "possible", not "probable".</li></ol>`, `<p><b>Southern Star</b> cung cấp thiết bị y tế. Năm tài chính kết thúc 31/12/20X5.</p><ol>
        <li>Ngày 1/7/20X5 bán máy siêu âm kèm 2 năm bảo trì với giá ${$(T)}. Giá bán riêng lẻ: máy ${$(S1)}, bảo trì ${$(S2y)}/năm.</li>
        <li>Ngày 1/1/20X5 thuê kho ${n} năm, trả ${$(X)} cuối mỗi năm, lãi suất ${r}% (hệ số niên kim 5 năm = ${af.toFixed(3)}).</li>
        <li>Phòng xạ trị đưa vào hoạt động 1/1/20X5 với nghĩa vụ tháo dỡ sau ${dn} năm, chi phí ước tính ${$(C)} (hệ số chiết khấu 8%, năm 10 = ${d.toFixed(3)}).</li>
        <li>Một lô máy cũ có giá gốc ${$(cost)}; có thể bán ${$(sell)} sau khi sửa chữa ${$(comp)}.</li>
        <li>Một bệnh nhân kiện công ty; luật sư cho rằng khả năng thua kiện là "có thể" (possible), không phải "nhiều khả năng".</li></ol>`];
      return {
        title: ["Case: Southern Star", 'Tình huống: Southern Star'], scenario,
        qs: [
          N({ q: ["What is the contract liability from contract (1) at 31 December 20X5?", 'Doanh thu chưa thực hiện (contract liability) từ hợp đồng (1) tại 31/12/20X5 là bao nhiêu?'], answer: def, distract: [U.round(p2), S2y * 1.5, U.round(p2 / 4)], topic: 'B4',
            explain: [`Allocated to servicing = ${$(T)} × ${$(2 * S2y)}/${$(S1 + 2 * S2y)} = ${$(U.round(p2))}. 6/24 months provided → 18/24 left = ${$(def)}.`, `Phân bổ cho bảo trì = ${$(T)} × ${$(2 * S2y)}/${$(S1 + 2 * S2y)} = ${$(U.round(p2))}. Đã cung cấp 6/24 tháng → còn 18/24 = ${$(def)}.`] }),
          N({ q: ["What is the interest expense on the warehouse lease (2) for 20X5?", 'Chi phí lãi thuê kho (2) năm 20X5 là bao nhiêu?'], answer: int1, distract: [U.round(X * n * 0.08), U.round(X * 0.08), U.round((L0 - X) * 0.08)], topic: 'B7',
            explain: [`Initial lease liability = ${$(X)} × ${af.toFixed(3)} = ${$(L0)}. Interest = 8% × ${$(L0)} = ${$(int1)}.`, `Nợ thuê ban đầu = ${$(X)} × ${af.toFixed(3)} = ${$(L0)}. Lãi = 8% × ${$(L0)} = ${$(int1)}.`] }),
          N({ q: ["What is the dismantling provision (3) at 31 December 20X5?", 'Dự phòng tháo dỡ (3) tại 31/12/20X5 là bao nhiêu?'], answer: PV + U.round(PV * 0.08), distract: [PV, C, U.round(C * 0.08)], topic: 'B8',
            explain: [`Initial provision = ${$(C)} × ${d.toFixed(3)} = ${$(PV)}. Add 8% unwinding ${$(U.round(PV * 0.08))} → ${$(PV + U.round(PV * 0.08))}.`, `Dự phòng ban đầu = ${$(C)} × ${d.toFixed(3)} = ${$(PV)}. Cộng unwinding 8% = ${$(U.round(PV * 0.08))} → ${$(PV + U.round(PV * 0.08))}.`] }),
          N({ q: ["At what value is the batch of old machines (4) shown?", 'Lô máy cũ (4) được ghi nhận trên BCTC với giá trị bao nhiêu?'], answer: Math.min(cost, sell - comp), distract: [cost, sell, sell + comp].filter(x => x !== Math.min(cost, sell - comp)), topic: 'B9',
            explain: [`NRV = ${$(sell)} − ${$(comp)} = ${$(sell - comp)}; compare with cost ${$(cost)} → ${$(Math.min(cost, sell - comp))}.`, `NRV = ${$(sell)} − ${$(comp)} = ${$(sell - comp)}; so với giá gốc ${$(cost)} → ${$(Math.min(cost, sell - comp))}.`] }),
          S(["How is the court case (5) treated?", 'Vụ kiện (5) được xử lý thế nào?'], [["Disclose a contingent liability", 'Thuyết minh là nợ tiềm tàng'], ["Recognise a provision", 'Ghi nhận dự phòng'], ["Show nothing", 'Không trình bày gì'], ["Recognise a contingent asset", 'Ghi nhận tài sản tiềm tàng']],
            ["\"Possible\": disclose a contingent liability only.", 'Khả năng "có thể" (possible): chỉ thuyết minh nợ tiềm tàng.'], { topic: 'B8' })
        ]
      };
    }
  });
})();
