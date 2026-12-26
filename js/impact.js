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
    const plain = (k, en, vi, gap) => ({ k, name: T(en, vi), gap });
    /* how much of a hands-on task was wrong decides how much it hurts */
    if (inst.type === 'match') { const all = inst.lines.filter(l => l.err).length, r = (resp && resp.flags) || {}, hit = Object.keys(r).filter(i => window.Hands.lineOk(inst, { flags: r }, +i)).length, n = Math.max(1, all - hit); return n < all ? plain(.7, 'One error missed', 'Sót một lỗi', T(`${n} wrong ${n > 1 ? 'entries' : 'entry'} left in the ledger`, `còn ${n} dòng sai trong sổ`)) : plain(1.2, 'Errors missed', 'Sót lỗi', T('every wrong entry is still in the ledger', 'mọi dòng sai vẫn còn trong sổ')); }
    if (inst.type === 'drag') { const p = (resp && resp.place) || {}, n = inst.cards.filter((c, i) => (p[i] || null) !== (c.side || null)).length; return n > 1 ? plain(1.1, 'Wrong entry', 'Bút toán sai') : plain(.8, 'One wrong line', 'Sai một dòng'); }
    if (inst.type === 'persuade') return plain(.9, 'Client not convinced', 'Chưa thuyết phục được khách', T('the client keeps their own treatment', 'khách vẫn giữ cách xử lý của họ'));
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
  /* pixel art on an 80 x 43 grid, one cell = 4 units; letters use half cells */
  const GLYPH = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', X: '101101010101101', Y: '101101010010010', Z: '111001010100111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', '&': '010101010101011', '.': '000000000000010', '-': '000000111000000' };
  const WIDE = { M: '1000111011101011000110001', W: '1000110001101011101110001', N: '1001110110111001' + '1001' };
  function word(text, cx, y, s, fill) {
    const list = text.toUpperCase().normalize('NFD').replace(/[^A-Z0-9&. -]/g, '').split(''), w = c => (c === ' ' ? 2 : c === 'N' ? 4 : WIDE[c] ? 5 : 3); let x = Math.round(cx - (list.reduce((n, c) => n + w(c) + 1, -1) * s) / 2), d = '';
    list.forEach(c => { const g = WIDE[c] || GLYPH[c], k = w(c); if (g) [...g].forEach((b, i) => { if (b === '1') d += `M${x + (i % k) * s} ${y + Math.floor(i / k) * s}h${s}v${s}h-${s}z`; }); x += (k + 1) * s; });
    return `<path d="${d}" fill="${fill}"/>`;
  }
  const px = (x, y, w, h, f, more = '') => `<rect x="${x * 4}" y="${y * 4}" width="${w * 4}" height="${h * 4}" fill="${f}"${more}/>`;
  const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
  IM.scene = function (h, color, name) {
    const st = IM.tier(h).id, good = st === 'good', bad = st === 'bad', gloom = bad || st === 'weak', line = '#2a1c16', id = 'im' + Math.random().toString(36).slice(2, 7);
    const sky = { good: ['#6fc3ef', '#9ad8f6', '#c9ecfb'], ok: ['#8fc4e0', '#b4d9ea', '#d8ebf2'], weak: ['#8b99a6', '#a9b4bd', '#c6ced3'], bad: ['#3f4854', '#55606c', '#727d88'] }[st], wall = { good: '#f1dfc0', ok: '#e6d3b3', weak: '#cdbfa8', bad: '#a39a8c' }[st], wd = shade(wall, .84), lit = { good: 10, ok: 7, weak: 3, bad: 0 }[st], sign = bad ? '#6f6a66' : color;
    const roof = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 3, order = [0, 5, 7, 3, 8, 1, 6, 2, 9, 4];
    const cloud = (x, y, f) => px(x + 2, y, 6, 1, f) + px(x, y + 1, 11, 2, f) + px(x + 1, y + 3, 8, 1, f);
    const hill = '#' + { good: '7fbf6a', ok: '86b073', weak: '7f8b74', bad: '4e584f' }[st], city = gloom ? (bad ? '#48515c' : '#8d98a2') : '#a9cbdc';
    const win = Array.from({ length: 10 }, (_, i) => { const x = 21 + (i % 5) * 8, y = 17 + (i > 4 ? 7 : 0), on = order.indexOf(i) < lit; return px(x - .5, y - .5, 6, 5, line) + px(x, y, 5, 4, on ? '#ffd766' : bad ? '#333b45' : '#5b7183', on && i % 5 === 2 ? ' class="im-fl"' : '') + (on ? px(x, y, 2, 1, '#fff2b8') : px(x, y, 1, 2, 'rgba(255,255,255,.22)')) + px(x - .5, y + 4.5, 6, .75, shade(wall, .7)) + (bad && i % 3 === 0 ? px(x - 1, y + .5, 7, 1.25, '#a9835a') + px(x - 1, y + 2.5, 7, 1.25, '#8f6b45') : ''); }).join('');
    /* people: big head, small body, dark outline, like the ones on the office floor */
    const man = (x, shirt, hair, cls, happy, box) => `<g transform="translate(${x * 4} 112)"><g class="${cls}">${[[0, 0, 5, 1, line], [-.5, .5, 6, 5, line], [0, .5, 5, 2, hair], [.5, 2, 4, 3, '#f0c09a'], [0, 2, 1, 1.5, hair], [1.25, 3, .75, 1, line], [3, 3, .75, 1, line], happy ? [2, 4.25, 1, .5, '#a8493a'] : [1.75, 4.5, 1.5, .25, '#7a3b2b'], [.25, 5, 4.5, 3.25, line], [.75, 5.25, 3.5, 2.5, shirt], [1, 8, 1.25, 1.5, line], [2.75, 8, 1.25, 1.5, line]].map(a => px(...a)).join('')}${box ? px(-.25, 5.5, 5.5, 3, line) + px(.25, 6, 4.5, 2, '#c69a64') + px(1, 4.5, 1, 1.5, '#4d8a4a') + px(3, 5, 1, 1, '#4d8a4a') : ''}</g></g>`;
    const truck = `<g class="im-truck">${px(0, 30.5, 9, 6, line) + px(.5, 31, 8, 5, color) + px(.5, 31, 8, 1, shade(color, 1.25)) + px(9, 32, 4, 4.5, line) + px(9, 32.5, 3.5, 3.5, '#eef1f2') + px(10, 33, 2, 1.5, '#7fb4d3') + px(1.5, 36, 2, 2, line) + px(9.5, 36, 2, 2, line) + px(2, 36.5, 1, 1, '#9aa1a8') + px(10, 36.5, 1, 1, '#9aa1a8')}</g>`;
    const board = (text, bgc, fg) => px(6, 31, 1, 6, '#5d4030') + px(14, 31, 1, 6, '#5d4030') + px(3, 24, 15, 7.5, line) + px(3.5, 24.5, 14, 6.5, bgc) + text.split(' ').map((w, i) => word(w, 42, 101 + i * 13, 2, fg)).join('');
    const tree = (x, dead) => px(x + 1.5, 32, 1, 5, '#6d4c3a') + (dead ? px(x, 30, 1, 2.5, '#6d4c3a') + px(x + 3, 29, 1, 3.5, '#6d4c3a') + px(x + 1, 31, 2.5, 1, '#6d4c3a') : px(x - .5, 27, 5, 5.5, line) + px(x, 27.5, 4, 4.5, '#4f9f5a') + px(x, 27.5, 2, 2, '#7cc77a'));
    const tops = roof === 0 ? px(17, 9, 46, 3, line) + px(17.5, 9.5, 45, 2, shade(wall, .7)) : roof === 1 ? [18, 27, 36, 45, 54].map(x => px(x, 5.5, 2, 6, line) + px(x + 2, 7, 2, 4, line) + px(x + 4, 8.5, 2, 3, line) + px(x + 6, 10, 2, 2, line) + px(x + .5, 6, 1, 5, '#b7cfdc') + px(x + 2, 7.5, 1.5, 4, '#8a5a44') + px(x + 4, 9, 1.5, 3, '#8a5a44')).join('') + px(17, 11, 46, 1, line) : px(17, 10, 46, 2, line) + px(24, 7, 32, 3, line) + px(24.5, 7.5, 31, 3, shade(color, bad ? .5 : .8)) + px(31, 5, 18, 2.5, line) + px(31.5, 5.5, 17, 2, shade(color, bad ? .5 : .95));
    return `<svg class="im-scene im-${st}" viewBox="0 0 320 172" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges" role="img" aria-label="${esc(name)}: ${esc(IM.tier(h).name.en)}">
      <defs><clipPath id="${id}"><rect width="320" height="172"/></clipPath></defs><g clip-path="url(#${id})">
      ${px(0, 0, 80, 13, sky[0]) + px(0, 13, 80, 10, sky[1]) + px(0, 23, 80, 14, sky[2]) + [0, 8, 16, 24, 32, 40, 48, 56, 64, 72].map(x => px(x, 12, 4, 1, sky[1]) + px(x + 4, 22, 4, 1, sky[2])).join('')}
      ${gloom ? '' : px(68, 4, 6, 8, '#ffd23e') + px(67, 5, 8, 6, '#ffd23e') + px(69, 5, 2, 2, '#fff2b8')}
      <g class="im-cloud">${cloud(6, 4, bad ? '#6a747e' : gloom ? '#d5dbdf' : '#fff')}</g><g class="im-cloud slow">${cloud(52, gloom ? 3 : 1, bad ? '#5d6771' : gloom ? '#c2cacf' : '#fff')}${gloom ? cloud(33, 1, bad ? '#6a747e' : '#d5dbdf') : ''}</g>
      ${[[2, 24, 6], [9, 20, 5], [65, 21, 6], [72, 17, 6]].map(([x, y, w]) => px(x, y, w, 37 - y, city)).join('')}${px(0, 33, 80, 4, hill) + [0, 9, 21, 60, 70].map((x, i) => px(x, 32, 6 + i, 1, hill)).join('')}
      ${good || st === 'ok' ? `<g class="im-sm">${px(57.5, 2, 3, 3, '#f4f4f0')}</g><g class="im-sm b">${px(57.5, 2, 3, 3, '#e4e6e4')}</g>` : ''}${px(57, 4, 4, 8, line) + px(57.5, 4.5, 3, 7, '#a5614a') + px(57.5, 6.5, 3, 1, '#8a4c3a')}${tops}
      ${px(18, 11.5, 44, 26, line) + px(18.5, 12, 43, 25, wall) + px(58.5, 12, 3, 25, wd)}${win}
      ${px(18, 7.5 + 4, 44, .5, line)}<g transform="translate(0 0)">${px(16, 9.5, 48, 5.5, line) + px(16.5, 10, 47, 4.5, sign) + px(16.5, 10, 47, 1, shade(sign, 1.22))}${word(name, 160, 43, name.length > 20 ? 1.5 : 2, '#fff')}</g>
      ${px(36, 29.5, 8, 8, line) + px(36.5, 30, 7, 7, bad ? '#4a3a30' : '#8a5a3c') + px(39.75, 30, .5, 7, line) + (bad ? px(37.5, 31.5, 5, 3.5, '#fff') + px(38, 32, 4, .5, '#b3261e') + px(38, 33, 4, .5, '#b3261e') + px(38, 34, 2, .5, '#b3261e') : px(41, 33.5, .75, .75, '#ffd766')) + px(35, 28, 10, 1.5, sign) + px(35, 29.5, 10, .5, line)}
      ${gloom ? px(52, 31, 1, 2, '#6f6558') + px(53, 33, 1, 2, '#6f6558') + px(52, 35, 1, 2, '#6f6558') + px(27, 15, 1, 1.5, '#6f6558') + px(28, 16, 1, 1, '#6f6558') : ''}
      ${px(0, 37, 80, 6, bad ? '#565b61' : '#878d92') + px(0, 37, 80, 1, bad ? '#777c82' : '#c3c8cb') + [2, 14, 26, 38, 50, 62, 74].map(x => px(x, 40, 5, .75, bad ? '#777c82' : '#e6e2c8')).join('')}
      ${tree(66, bad)}${gloom ? '' : tree(10)}
      ${good ? `${px(20, 1, .75, 9, line)}<g class="im-flag">${px(20.75, 1, 7, 4, line) + px(20.75, 1.5, 6.5, 3, color) + px(20.75, 1.5, 6.5, 1, shade(color, 1.25))}</g>` : ''}
      ${good ? man(47, '#2f7f73', '#5a3321', 'im-hop', 1) + man(54, '#d9622b', '#23272e', 'im-hop b', 1) + man(28, '#3c6e8f', '#7a4a24', 'im-hop c', 1) + truck : st === 'ok' ? man(49, '#3c6e8f', '#5a3321', 'im-idle', 1) + truck : st === 'weak' ? man(49, '#6b7785', '#5a3321', 'im-idle', 0) + board('NO JOBS', '#fff8ea', '#b3261e') : man(48, '#6b7785', '#5a3321', 'im-go', 0, 1) + man(54, '#7a5b6d', '#23272e', 'im-go b', 0, 1) + board('FOR SALE', '#b3261e', '#fff') + `<g class="im-rain">${Array.from({ length: 30 }, (_, i) => `<rect x="${(i * 37) % 320}" y="${(i * 53) % 172 - 12}" width="2" height="8" fill="#b9c8d6" opacity=".75"/>`).join('')}</g>`}
      </g></svg>`;
  };
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
})();
