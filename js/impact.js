/* What a wrong answer does to the client's business: consequences per topic, three meters,
   overnight escalation, corrections, and what the company looks like. Original content. */
(function () {
  const T = (en, vi) => ({ en, vi });
  const IM = (window.Impact = {});

  IM.START = 70;
  IM.meters = {
    inv: { name: T('Investors', 'Nhà đầu tư'), head: T('Investors lose patience with {client}', 'Nhà đầu tư mất kiên nhẫn với {client}'), events: [T('Shareholders ask for an extra meeting about the numbers.', 'Cổ đông yêu cầu họp bất thường về số liệu.'), T('A major shareholder puts their shares up for sale.', 'Một cổ đông lớn rao bán cổ phần.')] },
    bank: { name: T('Bank', 'Ngân hàng'), head: T('Bank takes a hard look at {client}', 'Ngân hàng soi kỹ {client}'), events: [T('The bank now wants figures every month before lending more.', 'Ngân hàng đòi xem số liệu hằng tháng mới cho vay tiếp.'), T('The bank stops new lending and reviews the existing loan.', 'Ngân hàng ngừng cho vay mới và xem xét lại khoản vay cũ.')] },
    reg: { name: T('Tax and regulator', 'Thuế và cơ quan quản lý'), head: T('{client} faces questions from the authorities', '{client} bị cơ quan quản lý chất vấn'), events: [T('A letter arrives: the authority has questions about the accounts.', 'Có công văn đến: cơ quan quản lý hỏi về báo cáo tài chính.'), T('A formal inspection of the accounts begins.', 'Cơ quan quản lý mở cuộc thanh tra chính thức.')] }
  };

  /* [hits, in the accounts, who is misled, if nobody corrects it] */
  const c = (hits, a, b, d) => ({ hits, books: T(a[0], a[1]), now: T(b[0], b[1]), later: T(d[0], d[1]) });
  IM.data = {
    A1: [
      c({ inv: 11, bank: 4 }, ['The accounts no longer give a faithful picture of the business.', 'Báo cáo không còn phản ánh trung thực tình hình doanh nghiệp.'], ['Investors compare the company with others using figures that mislead them.', 'Nhà đầu tư so sánh công ty với nơi khác bằng số liệu gây hiểu nhầm.'], ['An investor spots the problem, stops trusting the figures and pulls out of a planned share purchase.', 'Một nhà đầu tư phát hiện, không còn tin số liệu và rút khỏi thương vụ mua cổ phần.']),
      c({ bank: 11, inv: 4 }, ['Items are recognised or measured on the wrong basis.', 'Các khoản mục được ghi nhận hoặc đo lường sai cơ sở.'], ['The bank uses this balance sheet to decide how much to lend.', 'Ngân hàng dựa vào bảng cân đối này để quyết định cho vay bao nhiêu.'], ['The credit team finds the error and puts the new loan on hold, so a supplier is paid late.', 'Bộ phận tín dụng phát hiện lỗi và tạm dừng khoản vay mới, nhà cung cấp bị trả tiền trễ.']),
      c({ reg: 8, inv: 6 }, ['Readers are missing information they need, or are given it in a misleading way.', 'Người đọc thiếu thông tin cần thiết, hoặc nhận thông tin gây hiểu lầm.'], ['Management plans next year from the same misleading figures.', 'Ban giám đốc lập kế hoạch năm sau từ chính số liệu gây hiểu lầm đó.'], ['The plan falls apart and the board has to explain why the accounts gave no warning.', 'Kế hoạch đổ vỡ, hội đồng quản trị phải giải trình vì sao báo cáo không cảnh báo gì.'])
    ],
    A2: [
      c({ reg: 12, inv: 3 }, ['The company followed the wrong rule, or the wrong source of rules.', 'Công ty áp dụng sai quy định, hoặc sai nguồn quy định.'], ['The accounts may not be able to claim that they comply with IFRS.', 'Báo cáo có thể không được tuyên bố là tuân thủ IFRS.'], ['The regulator questions the compliance statement and the filing is delayed.', 'Cơ quan quản lý chất vấn tuyên bố tuân thủ và việc nộp báo cáo bị trễ.']),
      c({ inv: 9, reg: 6 }, ['The accounting policy rests on a misunderstanding of how the standards work.', 'Chính sách kế toán dựa trên cách hiểu sai về hệ thống chuẩn mực.'], ['Overseas investors expect IFRS accounts they can compare across countries.', 'Nhà đầu tư nước ngoài cần báo cáo IFRS để so sánh giữa các nước.'], ['A foreign partner asks for the accounts to be redone before talks continue.', 'Đối tác nước ngoài yêu cầu làm lại báo cáo rồi mới đàm phán tiếp.']),
      c({ reg: 9, bank: 6 }, ['The finance team is told something about the rules that is not true.', 'Phòng kế toán nhận hướng dẫn sai về quy định.'], ['They start applying it to other balances in the ledger as well.', 'Họ bắt đầu áp dụng luôn cho các số dư khác trong sổ.'], ['By the time it is noticed, a whole set of entries has to be reversed and the year-end slips by weeks.', 'Đến khi phát hiện, cả loạt bút toán phải đảo lại và việc khóa sổ trễ nhiều tuần.'])
    ],
    B1: [
      c({ inv: 8, reg: 7 }, ['The carrying amount of property, plant and equipment is wrong, and so is depreciation.', 'Giá trị ghi sổ của tài sản cố định bị sai, kéo theo khấu hao sai.'], ['Profit is wrong this year, and the error repeats every year of the asset’s life.', 'Lợi nhuận năm nay sai, và lỗi lặp lại suốt thời gian sử dụng tài sản.'], ['Directors approve a dividend based on the wrong profit, then have to explain it to shareholders.', 'Ban giám đốc duyệt cổ tức theo mức lợi nhuận sai, rồi phải giải trình với cổ đông.']),
      c({ bank: 12, inv: 3 }, ['The asset register does not match what the company really owns and uses.', 'Sổ tài sản không khớp với những gì công ty thật sự sở hữu và sử dụng.'], ['These assets are security for the bank loan, so the bank is looking at the wrong cover.', 'Đây là tài sản thế chấp khoản vay, nên ngân hàng đang nhìn sai mức bảo đảm.'], ['The bank orders its own valuation and charges the company for it.', 'Ngân hàng tự thuê định giá lại và bắt công ty trả phí.']),
      c({ inv: 6, bank: 6, reg: 3 }, ['Costs have ended up in the wrong place between the asset and profit or loss.', 'Chi phí bị đặt sai chỗ giữa tài sản và kết quả kinh doanh.'], ['Managers think the machine is cheaper or dearer to run than it is, and price orders from it.', 'Quản lý tưởng máy chạy rẻ hơn hoặc đắt hơn thực tế, rồi báo giá đơn hàng theo đó.'], ['Several orders go out at the wrong price and the margin disappears.', 'Nhiều đơn hàng báo giá sai và biên lợi nhuận biến mất.'])
    ],
    B2: [
      c({ inv: 12, bank: 3 }, ['Spending on ideas and research is mixed up with a real asset.', 'Chi cho ý tưởng và nghiên cứu bị lẫn với tài sản thật.'], ['Investors value the company on a project whose cost is shown wrongly.', 'Nhà đầu tư định giá công ty theo dự án có chi phí ghi sai.'], ['The figure has to be corrected in public and the investors feel misled.', 'Số liệu phải đính chính công khai và nhà đầu tư thấy mình bị lừa.']),
      c({ inv: 8, reg: 6 }, ['The intangible asset or its amortisation is misstated.', 'Tài sản vô hình hoặc phần phân bổ bị sai.'], ['The board decides whether to keep funding the project from this number.', 'Hội đồng quản trị dựa vào con số này để quyết định có rót vốn tiếp hay không.'], ['Money goes to the wrong project and the good one loses its team.', 'Tiền đổ nhầm dự án, còn dự án tốt thì mất đội ngũ.'])
    ],
    B3: [
      c({ bank: 10, inv: 6 }, ['The assets are not shown at an amount the business can really recover.', 'Tài sản không được ghi ở mức doanh nghiệp thật sự thu hồi được.'], ['The bank and the board see the wrong level of loss.', 'Ngân hàng và hội đồng quản trị nhìn sai mức độ tổn thất.'], ['The true loss comes out all at once and breaks a condition of the loan.', 'Khoản lỗ thật lộ ra cùng một lúc và vi phạm điều kiện khoản vay.']),
      c({ inv: 11, reg: 4 }, ['The impairment loss is wrong, or is charged to the wrong assets.', 'Lỗ suy giảm giá trị bị sai, hoặc phân bổ nhầm tài sản.'], ['Management cannot tell which part of the business is really in trouble.', 'Ban giám đốc không biết bộ phận nào thật sự gặp khó.'], ['They close a healthy line and keep the weak one running.', 'Họ đóng một dây chuyền đang tốt và giữ lại dây chuyền yếu.'])
    ],
    B4: [
      c({ inv: 11, reg: 5 }, ['Revenue is recorded in the wrong amount or the wrong period.', 'Doanh thu bị ghi sai số tiền hoặc sai kỳ.'], ['Sales growth, the first thing investors look at, is wrong.', 'Tăng trưởng doanh thu, thứ nhà đầu tư xem đầu tiên, bị sai.'], ['The company has to restate revenue, and people start asking whether it was deliberate.', 'Công ty phải trình bày lại doanh thu và người ta bắt đầu hỏi có cố ý không.']),
      c({ bank: 7, inv: 7 }, ['The contract is not accounted for the way it was promised to the customer.', 'Hợp đồng không được hạch toán đúng với cam kết với khách.'], ['Sales staff are paid bonuses on figures that will be reversed.', 'Nhân viên kinh doanh nhận thưởng theo số liệu sẽ bị đảo lại.'], ['Bonuses are clawed back and two of the best salespeople resign.', 'Công ty thu hồi tiền thưởng, hai nhân viên giỏi nhất nghỉ việc.'])
    ],
    B5: [
      c({ reg: 12, inv: 3 }, ['The government grant is not matched to what it was meant to pay for.', 'Trợ cấp chính phủ không khớp với khoản chi mà nó tài trợ.'], ['The grant office checks how the money is reported.', 'Cơ quan cấp trợ cấp kiểm tra cách báo cáo khoản tiền.'], ['They hold back the next instalment until the accounts are put right.', 'Họ giữ lại đợt giải ngân tiếp theo đến khi báo cáo được sửa.']),
      c({ reg: 9, inv: 5 }, ['Grant income appears in the wrong amount or the wrong year.', 'Thu nhập từ trợ cấp bị ghi sai số tiền hoặc sai năm.'], ['The company looks more, or less, able to stand on its own than it is.', 'Công ty trông tự chủ hơn hoặc kém hơn thực tế.'], ['The next grant application is turned down.', 'Hồ sơ xin trợ cấp lần sau bị từ chối.'])
    ],
    B6: [
      c({ bank: 12, inv: 3 }, ['A loan, share issue or investment is classified or measured wrongly.', 'Khoản vay, cổ phiếu hoặc khoản đầu tư bị phân loại hay đo lường sai.'], ['Debt and finance cost, the figures the bank watches, are wrong.', 'Nợ và chi phí tài chính, thứ ngân hàng theo dõi, bị sai.'], ['The bank recalculates the loan conditions and raises the interest rate.', 'Ngân hàng tính lại điều kiện khoản vay và tăng lãi suất.']),
      c({ inv: 8, bank: 7 }, ['Finance cost or the fair value movement is misstated.', 'Chi phí tài chính hoặc thay đổi giá trị hợp lý bị sai.'], ['The treasurer decides whether to refinance from these numbers.', 'Người phụ trách tài chính dựa vào số này để quyết định tái cấp vốn.'], ['The company refinances on worse terms than it needed to.', 'Công ty vay lại với điều kiện xấu hơn mức cần thiết.'])
    ],
    B7: [
      c({ bank: 13, inv: 3 }, ['The lease liability or right-of-use asset is wrong.', 'Nợ thuê hoặc quyền sử dụng tài sản bị sai.'], ['The bank cannot see how much the company really owes.', 'Ngân hàng không thấy được công ty thật sự nợ bao nhiêu.'], ['When the lease debt is corrected, gearing goes over the limit in the loan agreement.', 'Khi sửa lại nợ thuê, đòn bẩy vượt giới hạn trong hợp đồng vay.']),
      c({ inv: 8, bank: 6 }, ['The yearly cost of leased assets is misstated.', 'Chi phí hằng năm của tài sản thuê bị sai.'], ['Managers compare leasing with buying using the wrong cost.', 'Quản lý so sánh thuê và mua bằng chi phí sai.'], ['They sign another long lease that turns out to be the expensive option.', 'Họ ký thêm hợp đồng thuê dài hạn, hóa ra là phương án đắt hơn.'])
    ],
    B8: [
      c({ inv: 7, bank: 8 }, ['A likely payment is hidden, or a loss is shown that does not exist.', 'Một khoản có khả năng phải trả bị giấu, hoặc ghi khoản lỗ không có thật.'], ['Nobody sets the right amount of cash aside.', 'Không ai để dành đúng số tiền cần thiết.'], ['The claim is settled, the cash is not there and wages are paid three days late.', 'Vụ kiện ngã ngũ, công ty không đủ tiền và trả lương trễ ba ngày.']),
      c({ reg: 9, inv: 6 }, ['Events around the year end are treated the wrong way.', 'Sự kiện quanh ngày kết thúc năm bị xử lý sai.'], ['Shareholders vote at the annual meeting without the full story.', 'Cổ đông biểu quyết tại đại hội mà chưa biết đủ sự thật.'], ['The news comes out and the chair has to apologise.', 'Tin tức lộ ra và chủ tịch phải xin lỗi.'])
    ],
    B9: [
      c({ inv: 7, bank: 7 }, ['Inventory or biological assets are carried at the wrong value.', 'Hàng tồn kho hoặc tài sản sinh học ghi sai giá trị.'], ['Cost of sales and gross margin are wrong.', 'Giá vốn và biên lợi nhuận gộp bị sai.'], ['The buyer orders more of the wrong goods and the warehouse fills with stock nobody wants.', 'Bộ phận mua hàng nhập thêm nhầm mặt hàng, kho đầy đồ không ai mua.'])
      , c({ bank: 10, reg: 4 }, ['The closing inventory figure cannot be relied on.', 'Số dư hàng tồn kho cuối kỳ không đáng tin.'], ['The bank lends against this stock.', 'Ngân hàng cho vay dựa trên số hàng này.'], ['A surprise count shows a different value and the credit line is cut.', 'Kiểm kê đột xuất ra giá trị khác và hạn mức tín dụng bị cắt.'])
    ],
    B10: [
      c({ reg: 14, bank: 3 }, ['The tax charge or the tax liability is wrong.', 'Chi phí thuế hoặc nợ thuế bị sai.'], ['The company plans its cash around the wrong tax bill.', 'Công ty lập kế hoạch tiền mặt theo hóa đơn thuế sai.'], ['The tax authority asks for an explanation, and a supplier payment is delayed to cover the gap.', 'Cơ quan thuế yêu cầu giải trình, và một khoản trả nhà cung cấp phải lùi lại để bù.']),
      c({ reg: 8, inv: 7 }, ['Deferred tax does not reflect the tax the company will really pay later.', 'Thuế hoãn lại không phản ánh số thuế công ty thật sự sẽ trả sau này.'], ['Profit after tax, the base for dividends, is wrong.', 'Lợi nhuận sau thuế, cơ sở để chia cổ tức, bị sai.'], ['The dividend has to be cut at the last minute.', 'Cổ tức phải cắt vào phút chót.'])
    ],
    B11: [
      c({ inv: 12, reg: 3 }, ['A change or a one-off item is shown in the wrong year or the wrong place.', 'Một thay đổi hoặc khoản bất thường nằm sai năm hoặc sai chỗ.'], ['Investors cannot tell ongoing profit from one-off results.', 'Nhà đầu tư không tách được lợi nhuận thường xuyên với khoản bất thường.'], ['Their forecast is far out and an analyst publishes a critical note.', 'Dự báo của họ lệch xa và một chuyên viên phân tích đăng bài chỉ trích.']),
      c({ inv: 8, bank: 6 }, ['Assets held for sale or closed activities are not reported properly.', 'Tài sản giữ để bán hoặc hoạt động đã ngừng không được báo cáo đúng.'], ['A buyer is negotiating from these figures.', 'Một bên mua đang đàm phán dựa trên số liệu này.'], ['The buyer finds the error, loses confidence and lowers the offer.', 'Bên mua phát hiện lỗi, mất niềm tin và hạ giá.'])
    ],
    B12: [
      c({ inv: 15 }, ['Earnings per share is wrong.', 'Lãi trên cổ phiếu bị sai.'], ['It is the one number the financial press prints.', 'Đây là con số báo chí tài chính đăng lên đầu tiên.'], ['A correction is issued and the share price drops the same day.', 'Công ty phải đính chính và giá cổ phiếu giảm ngay trong ngày.']),
      c({ inv: 13, reg: 3 }, ['The number of shares or the earnings used for EPS is wrong.', 'Số cổ phiếu hoặc lợi nhuận dùng để tính EPS bị sai.'], ['Directors’ share bonuses depend on this figure.', 'Thưởng cổ phiếu của ban giám đốc phụ thuộc vào con số này.'], ['Shareholders ask why bonuses were paid on a figure that was wrong.', 'Cổ đông hỏi vì sao thưởng được trả theo một con số sai.'])
    ],
    B13: [
      c({ bank: 8, inv: 6 }, ['Foreign currency balances are translated at the wrong rate or the difference is misplaced.', 'Số dư ngoại tệ quy đổi sai tỷ giá hoặc chênh lệch ghi sai chỗ.'], ['The company misjudges how much a weaker currency costs it.', 'Công ty đánh giá sai thiệt hại khi đồng tiền mất giá.'], ['It leaves the next big order unprotected and loses money on the exchange rate.', 'Đơn hàng lớn tiếp theo không được phòng hộ và công ty lỗ vì tỷ giá.']),
      c({ inv: 9, bank: 5 }, ['Exchange gains and losses in profit are wrong.', 'Lãi lỗ tỷ giá trong kết quả kinh doanh bị sai.'], ['Export prices for next season are set from these results.', 'Giá xuất khẩu mùa tới được đặt theo kết quả này.'], ['The new price list is too low and has to be withdrawn.', 'Bảng giá mới quá thấp và phải thu hồi.'])
    ],
    C1: [
      c({ inv: 9, bank: 6 }, ['The analysis tells the wrong story about performance or liquidity.', 'Bản phân tích kể sai câu chuyện về hiệu quả hoặc khả năng thanh toán.'], ['The board makes decisions from your report.', 'Hội đồng quản trị ra quyết định từ báo cáo của bạn.'], ['They cut spending in the wrong department and the real problem gets worse.', 'Họ cắt chi phí nhầm phòng ban và vấn đề thật nặng thêm.']),
      c({ bank: 11, inv: 4 }, ['A key ratio is wrong or is read the wrong way.', 'Một tỷ số quan trọng bị tính sai hoặc hiểu sai.'], ['The same ratio is a condition in the bank loan.', 'Tỷ số này cũng là điều kiện trong khoản vay ngân hàng.'], ['The bank’s own figure does not match and it calls the finance director in.', 'Số của ngân hàng không khớp và họ mời giám đốc tài chính lên làm việc.']),
      c({ inv: 11, bank: 3 }, ['The comparison with other companies is misleading.', 'So sánh với công ty khác gây hiểu lầm.'], ['A buyer is choosing between two targets using it.', 'Một bên mua đang dùng nó để chọn giữa hai công ty.'], ['They pay too much for the wrong company.', 'Họ trả giá quá cao cho nhầm công ty.'])
    ],
    C2: [
      c({ inv: 12, bank: 3 }, ['The limits of the figures were not pointed out.', 'Hạn chế của số liệu không được nêu ra.'], ['Readers take the accounts as the whole truth.', 'Người đọc coi báo cáo là toàn bộ sự thật.'], ['A window-dressed year end fools them, and they invest at the wrong moment.', 'Họ bị đánh lừa bởi số liệu cuối năm được làm đẹp và đầu tư sai thời điểm.']),
      c({ inv: 8, reg: 6 }, ['Two sets of accounts are compared although they are not comparable.', 'Hai bộ báo cáo bị so sánh dù không so sánh được.'], ['Management believes it is beating its rivals.', 'Ban giám đốc tin rằng mình đang vượt đối thủ.'], ['It stops investing and the rivals move ahead.', 'Công ty ngừng đầu tư và đối thủ vượt lên.'])
    ],
    C3: [
      c({ reg: 10, inv: 5 }, ['A public or charity body is judged as if it were there to make a profit.', 'Đơn vị công hoặc từ thiện bị đánh giá như thể hoạt động vì lợi nhuận.'], ['Funders look at value for money, and the report does not show it.', 'Nhà tài trợ quan tâm hiệu quả sử dụng tiền, mà báo cáo không cho thấy.'], ['Funding for a useful service is cut because nobody explained what it achieves.', 'Một dịch vụ hữu ích bị cắt kinh phí vì không ai giải thích nó mang lại gì.']),
      c({ reg: 8, bank: 6 }, ['The wrong measures are used to report on the service.', 'Dùng sai thước đo để báo cáo về dịch vụ.'], ['Managers chase the measure and forget the people they serve.', 'Quản lý chạy theo chỉ tiêu mà quên người được phục vụ.'], ['Complaints rise and the trustees order a review.', 'Khiếu nại tăng và ban quản trị yêu cầu rà soát lại.'])
    ],
    D1: [
      c({ inv: 9, bank: 6 }, ['The group balance sheet is wrong: goodwill, NCI or balances between group companies.', 'Bảng cân đối hợp nhất sai: lợi thế thương mại, NCI hoặc số dư nội bộ.'], ['Readers cannot see what the group really owns and owes.', 'Người đọc không thấy tập đoàn thật sự có gì và nợ gì.'], ['The group’s bank finds the same balance counted twice and stops a planned loan.', 'Ngân hàng phát hiện một khoản bị tính hai lần và dừng khoản vay đã lên kế hoạch.']),
      c({ inv: 12, reg: 3 }, ['The price paid for the subsidiary is not explained correctly.', 'Giá mua công ty con không được giải trình đúng.'], ['Shareholders ask whether the takeover was worth it.', 'Cổ đông hỏi thương vụ thâu tóm có đáng không.'], ['The answer changes twice and the group chief executive comes under pressure.', 'Câu trả lời đổi hai lần và tổng giám đốc tập đoàn chịu sức ép.'])
    ],
    D2: [
      c({ inv: 11, bank: 4 }, ['Group profit is wrong: internal sales, unrealised profit or months owned.', 'Lợi nhuận tập đoàn sai: bán hàng nội bộ, lãi chưa thực hiện hoặc số tháng nắm giữ.'], ['The group appears to have earned money from selling to itself, or to have earned too little.', 'Tập đoàn trông như kiếm tiền nhờ bán cho chính mình, hoặc kiếm quá ít.'], ['Analysts take the group profit apart in public and the shares fall.', 'Chuyên viên phân tích mổ xẻ lợi nhuận tập đoàn trước công chúng và cổ phiếu giảm.']),
      c({ inv: 8, reg: 6 }, ['Profit is split wrongly between the parent and the non-controlling interest.', 'Lợi nhuận chia sai giữa công ty mẹ và cổ đông không kiểm soát.'], ['Minority shareholders see the wrong share of their company’s profit.', 'Cổ đông thiểu số thấy sai phần lợi nhuận của mình.'], ['They bring in a lawyer to check how they have been treated.', 'Họ thuê luật sư xem mình có bị đối xử công bằng không.'])
    ],
    D3: [
      c({ inv: 11, reg: 4 }, ['The gain or loss on selling the subsidiary is wrong.', 'Lãi hoặc lỗ khi bán công ty con bị sai.'], ['Shareholders judge the sale by this figure.', 'Cổ đông đánh giá thương vụ bán theo con số này.'], ['A gain turns out to be something else, and the sale is debated all over again.', 'Khoản lãi hóa ra không phải vậy, và thương vụ bị đem ra tranh cãi lại.'])
    ],
    D4: [
      c({ inv: 10, bank: 4 }, ['The associate is included at the wrong amount, or as if the group controlled it.', 'Công ty liên kết được ghi sai giá trị, hoặc như thể tập đoàn kiểm soát nó.'], ['The group looks bigger or smaller than it is.', 'Tập đoàn trông lớn hơn hoặc nhỏ hơn thực tế.'], ['The bank lends against assets the group does not control, then asks for the money back.', 'Ngân hàng cho vay dựa trên tài sản tập đoàn không kiểm soát, rồi đòi lại tiền.'])
    ],
    D5: [
      c({ reg: 10, inv: 5 }, ['Items sit under the wrong heading in the statements.', 'Các khoản mục nằm sai chỗ trên báo cáo.'], ['A long-term debt can look short-term, or the other way round.', 'Nợ dài hạn có thể trông như ngắn hạn, hoặc ngược lại.'], ['The filing is sent back and has to be printed again.', 'Hồ sơ nộp bị trả lại và phải in lại.'])
    ],
    D6: [
      c({ bank: 12, inv: 3 }, ['The cash flow statement shows cash coming from the wrong place.', 'Báo cáo lưu chuyển tiền tệ cho thấy tiền đến từ sai nguồn.'], ['The bank reads this statement first to see whether loans can be repaid.', 'Ngân hàng đọc báo cáo này đầu tiên để xem công ty có trả được nợ không.'], ['The company looks safe, runs short of cash and has to borrow in a hurry.', 'Công ty trông an toàn, rồi cạn tiền và phải vay gấp.']),
      c({ bank: 8, inv: 6 }, ['Cash from operations is misstated.', 'Dòng tiền từ hoạt động kinh doanh bị sai.'], ['Managers believe the cash is there to spend.', 'Quản lý tin là có sẵn tiền để chi.'], ['A new truck is ordered and the fuel bill cannot be paid.', 'Xe tải mới đã đặt mà tiền nhiên liệu thì không trả nổi.'])
    ]
  };

  /* what each consequence costs the client if the error is left overnight, in the same order as the stories above */
  const F = {
    A1: [[40, 'Adviser fees on a share sale that fell through', 'Phí tư vấn cho thương vụ bán cổ phần bị hủy'], [25, 'Late payment charge from a supplier', 'Phí trả chậm cho nhà cung cấp'], [25, 'Cost of redoing the budget', 'Chi phí lập lại ngân sách']],
    A2: [[45, 'Late filing penalty', 'Phạt nộp báo cáo trễ'], [35, 'Cost of redoing the accounts', 'Chi phí làm lại báo cáo'], [25, 'Overtime to reverse the entries', 'Tiền tăng ca để đảo bút toán']],
    B1: [[30, 'Legal advice on the dividend', 'Phí tư vấn pháp lý về cổ tức'], [35, 'Bank valuation fee', 'Phí định giá của ngân hàng'], [50, 'Lost margin on wrongly priced orders', 'Lỗ do báo giá sai đơn hàng']],
    B2: [[40, 'Cost of a public correction', 'Chi phí đính chính công khai'], [60, 'Money spent on the wrong project', 'Tiền đổ nhầm dự án']],
    B3: [[50, 'Fee for breaking the loan condition', 'Phí vi phạm điều kiện khoản vay'], [65, 'Cost of closing the wrong line', 'Thiệt hại do đóng nhầm dây chuyền']],
    B4: [[50, 'Cost of restating revenue', 'Chi phí trình bày lại doanh thu'], [35, 'Cost of replacing two salespeople', 'Chi phí tuyển hai nhân viên thay thế']],
    B5: [[45, 'Grant instalment held back', 'Đợt trợ cấp bị giữ lại'], [20, 'Cost of the failed application', 'Chi phí hồ sơ bị từ chối']],
    B6: [[45, 'Extra interest on the loan', 'Tiền lãi vay tăng thêm'], [50, 'Extra cost of the new loan', 'Chi phí tăng thêm của khoản vay mới']],
    B7: [[50, 'Fee for going over the loan limit', 'Phí vượt giới hạn khoản vay'], [45, 'Extra rent on the new lease', 'Tiền thuê trả đắt hơn']],
    B8: [[40, 'Emergency borrowing to pay wages', 'Vay gấp để trả lương'], [30, 'Cost of an extra shareholder meeting', 'Chi phí họp cổ đông bất thường']],
    B9: [[50, 'Unsold stock written down', 'Giảm giá trị hàng không bán được'], [40, 'Cost of replacing the credit line', 'Chi phí tìm hạn mức tín dụng mới']],
    B10: [[60, 'Tax penalty and late interest', 'Phạt thuế và lãi chậm nộp'], [30, 'Cost of redoing the tax computation', 'Chi phí tính lại thuế']],
    B11: [[40, 'Cost of restating the accounts', 'Chi phí trình bày lại báo cáo'], [60, 'Lower price from the buyer', 'Bên mua hạ giá']],
    B12: [[45, 'Cost of a public correction', 'Chi phí đính chính công khai'], [45, 'Bonuses paid by mistake', 'Tiền thưởng trả nhầm']],
    B13: [[55, 'Exchange loss on the unprotected order', 'Lỗ tỷ giá của đơn hàng không phòng hộ'], [30, 'Cost of withdrawing the price list', 'Chi phí thu hồi bảng giá']],
    C1: [[35, 'Cost of undoing the cuts', 'Chi phí khôi phục phần bị cắt nhầm'], [30, 'Bank review fee', 'Phí rà soát của ngân hàng'], [50, 'Settling the buyer’s complaint', 'Dàn xếp khiếu nại của bên mua']],
    C2: [[40, 'Settling an investor’s complaint', 'Dàn xếp khiếu nại của nhà đầu tư'], [50, 'Sales lost to rivals', 'Doanh số mất vào tay đối thủ']],
    C3: [[50, 'Funding lost', 'Kinh phí bị mất'], [30, 'Cost of the review', 'Chi phí rà soát']],
    D1: [[45, 'Fees on the cancelled loan', 'Phí của khoản vay bị hủy'], [40, 'Independent review of the takeover', 'Thuê đánh giá độc lập thương vụ']],
    D2: [[50, 'Cost of restating group profit', 'Chi phí trình bày lại lợi nhuận tập đoàn'], [45, 'Legal costs', 'Chi phí pháp lý']],
    D3: [[45, 'Legal and adviser fees', 'Phí pháp lý và tư vấn']],
    D4: [[50, 'Early repayment charge', 'Phí trả nợ trước hạn']],
    D5: [[30, 'Late filing and reprinting fee', 'Phí nộp trễ và in lại']],
    D6: [[50, 'Interest on the emergency loan', 'Lãi khoản vay gấp'], [35, 'Late payment charges', 'Phí trả chậm']]
  };
  IM.CASH = 400000;
  IM.cashName = T('Company cash', 'Tiền của công ty');
  IM.fines = F;
  /* the fine for one error, and what the firm takes from your pay for the rework */
  IM.fine = x => { const l = F[x.topic] || F.A1, f = l[x.v % l.length]; return { amount: Math.round(f[0] * (x.k || 1)) * 1000, name: T(f[1], f[2]) }; };
  IM.cut = 0; /* a better archive makes the penalty smaller, in percent */
  IM.share = x => Math.round(((x.k || 1) < 1 ? 20 : (x.k || 1) > 1 ? 50 : 35) * (1 - IM.cut / 100));
  IM.snap = b => ({ inv: b.inv, bank: b.bank, reg: b.reg, cash: b.cash });
  IM.paid = b => b.issues.reduce((n, x) => n + (x.paid || 0), 0);

  const clamp = n => Math.max(0, Math.min(100, Math.round(n)));
  const M = Object.keys(IM.meters);
  IM.biz = e => { const b = e.biz || (e.biz = { inv: IM.START, bank: IM.START, reg: IM.START, issues: [], hit: {}, n: 0 }); if (b.cash == null) b.cash = IM.CASH; return b; };
  /* trust decides how the company is doing, but a company without cash is in trouble whatever people think of it */
  IM.health = b => Math.min(Math.round((b.inv + b.bank + b.reg) / 3), b.cash <= 0 ? 25 : b.cash < IM.CASH * 0.25 ? 50 : 100);
  IM.open = b => b.issues.filter(x => !x.fixed);
  IM.tiers = [
    { id: 'good', min: 80, name: T('Thriving', 'Phát triển tốt'), bonus: 0.2, rep: 1, year: T('A year later the company has opened a second site. The bank offered the loan at a lower rate because the accounts could be trusted.', 'Một năm sau, công ty mở thêm cơ sở thứ hai. Ngân hàng cho vay lãi suất thấp hơn vì báo cáo đáng tin.') },
    { id: 'ok', min: 55, name: T('Steady', 'Ổn định'), bonus: 0, rep: 0, year: T('A year later the company is still trading steadily. A few questions about the accounts took time to answer, but nobody lost their job.', 'Một năm sau, công ty vẫn hoạt động ổn định. Vài thắc mắc về báo cáo mất thời gian giải đáp, nhưng không ai mất việc.') },
    { id: 'weak', min: 35, name: T('Under pressure', 'Gặp khó khăn'), bonus: -0.2, rep: -1, year: T('A year later the accounts have been restated. The bank raised its rate, the expansion was cancelled and hiring is frozen.', 'Một năm sau, báo cáo phải trình bày lại. Ngân hàng tăng lãi suất, kế hoạch mở rộng bị hủy và công ty ngừng tuyển người.') },
    { id: 'bad', min: 0, name: T('In crisis', 'Khủng hoảng'), bonus: -0.5, rep: -3, year: T('A year later the bank has called in its loan. One site is closed, staff have lost their jobs, and people ask why the auditors did not catch it.', 'Một năm sau, ngân hàng đòi lại khoản vay. Một cơ sở đóng cửa, nhân viên mất việc, và người ta hỏi vì sao kiểm toán không phát hiện.') }
  ];
  IM.tier = h => IM.tiers.find(x => h >= x.min);
  IM.variant = (topic, i) => { const d = IM.data[topic] || IM.data.A1; return d[i % d.length]; };

  /* how far out was the answer? */
  IM.size = function (inst, resp) {
    if (inst.type !== 'num') return { k: 1, name: T('Wrong treatment', 'Xử lý sai') };
    const v = FR.parseNum(resp, inst.dp), a = inst.answer, d = v - a, rel = Math.abs(d) / Math.max(Math.abs(a), 1e-9);
    const s = rel < 0.05 ? { k: 0.6, name: T('Small error', 'Sai lệch nhỏ') } : rel < 0.25 ? { k: 1, name: T('Clear error', 'Sai lệch đáng kể') } : { k: 1.35, name: T('Serious error', 'Sai lệch nghiêm trọng') };
    const f = x => FR.fmtVal(x, inst.unit, inst.dp), pc = Math.round(rel * 100), hi = d > 0;
    const gap = f(Math.abs(d)), p = pc >= 1 && pc < 1000 && a ? ` (${pc}%)` : '';
    s.gap = T(`${FR.en(gap)}${p} too ${hi ? 'high' : 'low'}`, `${hi ? 'cao' : 'thấp'} hơn ${FR.vi(gap)}${p}`);
    return s;
  };
  function hit(b, key, n, out) {
    const was = b[key]; b[key] = clamp(was - n);
    [[55, 0], [30, 1]].forEach(([lim, i]) => { if (b[key] < lim && !b.hit[key + i]) { b.hit[key + i] = 1; out.push({ key, i, text: IM.meters[key].events[i] }); } });
  }
  /* a wrong answer: returns what changed so the screen can show it */
  IM.wrong = function (e, info) {
    const b = IM.biz(e), before = IM.snap(b), events = [], pool = IM.data[info.topic] || IM.data.A1;
    const used = b.issues.filter(x => x.topic === info.topic).length, v = pool[used % pool.length], size = info.size, lost = {};
    M.forEach(k => { if (v.hits[k]) { const n = Math.round(v.hits[k] * size.k); hit(b, k, n, events); lost[k] = before[k] - b[k]; } });
    const issue = { id: ++b.n, topic: info.topic, v: used % pool.length, mail: info.mail || null, raw: info.rawId || '', day: e.day, lost, level: 0, size: size.name, gap: size.gap || null, k: size.k };
    b.issues.push(issue);
    return { issue, before, events };
  };
  IM.right = function (e) { const b = IM.biz(e), k = M.slice().sort((x, y) => b[x] - b[y])[0]; b[k] = clamp(b[k] + 3); };
  /* overnight, mistakes that nobody corrected get worse (once each) */
  IM.night = function (e) {
    const b = IM.biz(e), events = [], stories = [], was0 = b.cash; let share = 0;
    IM.open(b).filter(x => x.level < 1).forEach(x => {
      const v = IM.variant(x.topic, x.v), k = M.filter(m => v.hits[m]).sort((p, q) => v.hits[q] - v.hits[p])[0], was = b[k];
      x.level = 1; hit(b, k, Math.round(6 * (x.k || 1)), events); x.lost[k] = (x.lost[k] || 0) + was - b[k];
      const f = IM.fine(x); x.paid = Math.min(b.cash, f.amount); b.cash -= x.paid; share += IM.share(x);
      stories.push({ issue: x.id, key: k, topic: x.topic, text: v.later, fine: x.paid, name: f.name });
    });
    const low = IM.CASH * 0.25;
    if (was0 > 0 && b.cash <= 0) events.push({ key: 'cash', i: 1, text: T('The company has run out of cash. It cannot pay its suppliers.', 'Công ty đã cạn tiền và không trả nổi nhà cung cấp.') });
    else if (was0 >= low && b.cash < low) events.push({ key: 'cash', i: 0, text: T('Cash is running low. New spending is stopped.', 'Tiền sắp cạn. Mọi khoản chi mới bị dừng.') });
    return { stories, events, share, fined: was0 - b.cash };
  };
  IM.fix = function (e, id) {
    const b = IM.biz(e), x = b.issues.find(i => i.id === id), before = IM.snap(b);
    if (!x || x.fixed) return { before };
    x.fixed = true;
    /* caught the same day it is all put right; later, some trust is gone for good */
    M.forEach(k => { if (x.lost[k]) b[k] = clamp(b[k] + x.lost[k] * (x.level ? 0.7 : 1)); });
    return { before, issue: x };
  };

  /* ---------- What the company looks like ---------- */
  IM.scene = function (h, color, name) {
    const st = IM.tier(h).id, lit = { good: 12, ok: 9, weak: 4, bad: 0 }[st], sky = { good: ['#8fd0f5', '#e2f4ff'], ok: ['#a9cfe6', '#eaf3f7'], weak: ['#93a1ad', '#d3d9dd'], bad: ['#4b5561', '#8a939c'] }[st];
    const order = [0, 5, 10, 3, 8, 1, 6, 11, 2, 7, 4, 9], wall = { good: '#f3e9da', ok: '#ece2d3', weak: '#d8cfc3', bad: '#b5aea5' }[st], id = 'im' + Math.random().toString(36).slice(2, 7);
    const win = Array.from({ length: 12 }, (_, i) => { const x = 88 + (i % 6) * 25, y = 66 + (i > 5 ? 26 : 0), on = order.indexOf(i) < lit; return `<rect x="${x}" y="${y}" width="17" height="17" rx="1.5" fill="${on ? '#ffd977' : st === 'bad' ? '#39424c' : '#5b6873'}" ${on && i % 5 === 1 ? 'class="im-fl"' : ''}/>${st === 'bad' && i % 3 === 0 ? `<path d="M${x - 1} ${y + 3}l19 11M${x - 1} ${y + 14}l19 -11" stroke="#a9835a" stroke-width="4"/>` : `<path d="M${x + 8.5} ${y}v17M${x} ${y + 8.5}h17" stroke="${wall}" stroke-width="1.6"/>`}`; }).join('');
    const man = (x, shirt, cls, mood, box) => `<g transform="translate(${x} 128)"><g class="${cls}"><path d="M-3.5 16v10M3.5 16v10" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/><rect x="-7" y="1" width="14" height="17" rx="5" fill="${shirt}"/><circle cy="-6" r="7" fill="#eab58f"/><path d="M-7 -7a7 7 0 0 1 14 0q-7 -4 -14 0" fill="#2a201b"/><circle cx="-2.4" cy="-5" r=".9" fill="#222"/><circle cx="2.4" cy="-5" r=".9" fill="#222"/><path d="${mood ? 'M-2.4 -2q2.4 2 4.8 0' : 'M-2.4 -.8q2.4 -2 4.8 0'}" stroke="#7a3b2b" stroke-width="1" fill="none"/>${box ? '<rect x="-8" y="4" width="16" height="11" fill="#c69a64" stroke="#93703f"/><path d="M-3 4v-5M2 4v-7" stroke="#4d8a4a" stroke-width="2"/>' : ''}</g></g>`;
    const truck = `<g class="im-truck"><rect x="0" y="118" width="34" height="24" rx="2" fill="${color}"/><path d="M34 126h11l7 8v8H34z" fill="#e8ecef"/><rect x="38" y="129" width="7" height="6" fill="#7fb4d3"/><circle cx="10" cy="144" r="5" fill="#25292e"/><circle cx="42" cy="144" r="5" fill="#25292e"/></g>`;
    const label = esc(name), fs = Math.min(15, 150 / Math.max(6, name.length) * 1.5);
    return `<svg class="im-scene im-${st}" viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}: ${esc(IM.tier(h).name.en)}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><clipPath id="${id}c"><rect width="320" height="170" rx="12"/></clipPath></defs><g clip-path="url(#${id}c)">
      <rect width="320" height="170" fill="url(#${id})"/>${st === 'good' || st === 'ok' ? `<circle cx="276" cy="34" r="16" fill="#ffc940" opacity="${st === 'good' ? 1 : .6}"/>` : ''}
      <g fill="${st === 'bad' ? '#6a747e' : st === 'weak' ? '#b7c0c7' : '#fff'}" opacity=".9"><g class="im-cloud"><ellipse cx="46" cy="34" rx="24" ry="9"/><ellipse cx="58" cy="28" rx="15" ry="9"/></g>${st === 'bad' || st === 'weak' ? '<g class="im-cloud slow"><ellipse cx="220" cy="26" rx="34" ry="11"/><ellipse cx="240" cy="19" rx="20" ry="11"/></g>' : ''}</g>
      <g fill="#7f8c96" opacity=".35"><rect x="8" y="78" width="26" height="70"/><rect x="38" y="94" width="24" height="54"/><rect x="262" y="84" width="24" height="64"/><rect x="290" y="70" width="26" height="78"/></g>
      <rect y="146" width="320" height="24" fill="${st === 'bad' ? '#5f656b' : '#8d9399'}"/><rect y="146" width="320" height="4" fill="#c9cdd0"/>
      <rect x="226" y="34" width="13" height="30" fill="#9a6b56"/>${st === 'good' || st === 'ok' ? '<g fill="#fff" opacity=".85"><circle class="im-sm" cx="232" cy="30" r="5"/><circle class="im-sm b" cx="232" cy="30" r="5"/><circle class="im-sm c" cx="232" cy="30" r="5"/></g>' : ''}
      <rect x="76" y="40" width="172" height="108" fill="${wall}"/><rect x="76" y="40" width="172" height="20" fill="${st === 'bad' ? '#777' : color}"/><text x="162" y="55" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#fff" font-family="inherit">${label}</text>${win}
      <rect x="150" y="120" width="24" height="28" fill="${st === 'bad' ? '#4a3a30' : '#6d4c3a'}"/>${st === 'bad' ? '<rect x="154" y="125" width="16" height="13" fill="#fff"/><path d="M156 129h12M156 132h12M156 135h7" stroke="#b3261e" stroke-width="1.3"/>' : '<circle cx="169" cy="135" r="1.5" fill="#ffd977"/>'}
      ${st === 'weak' || st === 'bad' ? '<path d="M206 148l-5 -13 7 -7 -4 -10M96 60l5 12 -5 7" fill="none" stroke="#857a6d" stroke-width="1.8"/>' : ''}
      ${st === 'good' ? `<path d="M84 40V14" stroke="#777" stroke-width="2"/><path class="im-flag" d="M85 14h22l-5 6 5 6H85z" fill="${color}"/>` : ''}
      ${st === 'good' ? man(196, '#2f7f73', 'im-hop', 1) + man(216, '#d9622b', 'im-hop b', 1) + man(122, '#3c6e8f', 'im-hop c', 1) + truck : st === 'ok' ? man(204, '#3c6e8f', 'im-idle', 1) + truck : st === 'weak' ? man(204, '#6b7785', 'im-idle', 0) + '<g><path d="M44 148v-30M66 148v-30" stroke="#7a5b3d" stroke-width="3"/><rect x="34" y="104" width="42" height="20" rx="2" fill="#fff" stroke="#b3261e" stroke-width="2"/><text x="55" y="118" text-anchor="middle" font-size="8.4" font-weight="700" fill="#b3261e" font-family="inherit">NO JOBS</text></g>'
        : man(206, '#6b7785', 'im-go', 0, 1) + man(232, '#7a5b6d', 'im-go b', 0, 1) + '<g><path d="M44 148v-30M66 148v-30" stroke="#7a5b3d" stroke-width="3"/><rect x="32" y="102" width="46" height="22" rx="2" fill="#b3261e"/><text x="55" y="117" text-anchor="middle" font-size="8.4" font-weight="700" fill="#fff" font-family="inherit">FOR SALE</text></g>' + `<g class="im-rain" stroke="#c6d3de" stroke-width="1.4" opacity=".7">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 37) % 330} ${(i * 53) % 170 - 20}l-4 13"/>`).join('')}</g>`}
      </g></svg>`;
  };
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
})();
