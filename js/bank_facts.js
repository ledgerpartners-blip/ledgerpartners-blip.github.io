/* Ledger & Partners: statement bank (original content).
   FR.facts(topic, rows): [1 true | 0 false, English, Vietnamese, why English, why Vietnamese]. Two or more statements are combined into
   "which are correct" questions, so one chapter gives many different questions.
   FR.sorting(topic, bank): items to put into categories. */
(function () {
  const FR = window.FR, U = FR.U, T = (en, vi) => ({ en, vi });
  Object.values(FR.topics).forEach(t => { t.mix = t.mix || []; });
  const mark = r => (r[0] ? T('Correct.', 'Đúng.') : T('Incorrect.', 'Sai.'));
  const reason = r => (r[3] ? FR.cat(mark(r), ' ', T(r[3], r[4])) : mark(r));
  const lines = (list, f) => FR.cat('<ol class="stm">', ...list.flatMap(r => ['<li>', f(r), '</li>']), '</ol>');
  FR.facts = (topic, rows) => {
    const t = FR.topics[topic]; t.facts = (t.facts || []).concat(rows);
    if (t.factsOn) return; t.factsOn = 1;
    t.mix.push(function pair() {
      const two = U.shuffle(t.facts).slice(0, 2), k = two[0][0] * 2 + two[1][0];
      return { type: 'mcq', keepOrder: true, q: FR.cat(T('Which of these statements is/are correct?', 'Nhận định nào sau đây đúng?'), lines(two, r => T(r[1], r[2]))),
        opts: [T('1 only', 'Chỉ 1'), T('2 only', 'Chỉ 2'), T('Both 1 and 2', 'Cả 1 và 2'), T('Neither 1 nor 2', 'Không nhận định nào')], ans: [3, 1, 0, 2][k], explain: lines(two, reason) };
    }, function several() {
      const yes = U.shuffle(t.facts.filter(r => r[0])), no = U.shuffle(t.facts.filter(r => !r[0])), n = U.ri(2, 3), all = yes.slice(0, n).concat(no.slice(0, 5 - n));
      return { type: 'multi', q: T('Which of these statements are correct? (Select all that apply)', 'Những nhận định nào sau đây đúng? (Chọn tất cả đáp án đúng)'), opts: all.map(r => T(r[1], r[2])), ans: all.slice(0, n).map((_, i) => i),
        explain: FR.cat(T('The others are wrong:', 'Các ý còn lại sai:'), '<ul class="stm">', ...all.slice(n).flatMap(r => ['<li>', T(r[3], r[4]), '</li>']), '</ul>') };
    });
  };
  FR.sorting = (topic, b) => {
    const cats = Object.keys(b.cats), name = k => T(...b.cats[k]);
    FR.topics[topic].mix.push(function sort() {
      if (cats.length > 2 && Math.random() < 0.5) {
        const it = U.pick(b.items);
        return { type: 'mcq', keepOrder: true, q: FR.cat(T(...b.one), '<br><b>', T(it[1], it[2]), '</b>'), opts: cats.map(name), ans: cats.indexOf(it[0]), explain: FR.cat(name(it[0]), '. ', T(it[3], it[4])) };
      }
      const k = U.pick(cats), yes = U.shuffle(b.items.filter(i => i[0] === k)), no = U.shuffle(b.items.filter(i => i[0] !== k)), n = Math.min(yes.length, U.ri(2, 3)), all = yes.slice(0, n).concat(no.slice(0, 5 - n));
      return { type: 'multi', q: FR.cat(T(...b.many), ' <b>', name(k), '</b>? ', T('(Select all that apply)', '(Chọn tất cả đáp án đúng)')), opts: all.map(i => T(i[1], i[2])), ans: all.slice(0, n).map((_, i) => i),
        explain: FR.cat('<ul class="stm">', ...all.flatMap(i => ['<li><b>', T(i[1], i[2]), '</b>: ', name(i[0]), '. ', T(i[3], i[4]), '</li>']), '</ul>') };
    });
  };
  const F = FR.facts, G = FR.sorting;

  F('A1', [
    [1, 'Relevant information can make a difference to the decisions of users', 'Thông tin thích hợp có thể tạo khác biệt trong quyết định của người dùng'],
    [1, 'Comparability is an enhancing characteristic, not a fundamental one', 'Tính so sánh được là đặc điểm nâng cao, không phải đặc điểm cơ bản'],
    [1, 'An asset can exist even when it is not certain that benefits will flow from it', 'Một tài sản có thể tồn tại dù chưa chắc chắn sẽ đem lại lợi ích'],
    [1, 'A liability needs a present obligation that exists because of past events', 'Nợ phải trả cần một nghĩa vụ hiện tại phát sinh từ sự kiện trong quá khứ'],
    [1, 'Fair value is an exit price from the view of market participants', 'Giá trị hợp lý là giá bán ra theo góc nhìn của các bên tham gia thị trường'],
    [1, 'Fulfilment value is a current value measure used for liabilities', 'Giá trị thực hiện nghĩa vụ là thước đo giá trị hiện hành dùng cho nợ phải trả'],
    [1, 'Substance over form is part of representing a transaction faithfully', 'Bản chất hơn hình thức là một phần của việc trình bày trung thực'],
    [0, 'Faithful representation means the figures are accurate in every respect', 'Trình bày trung thực nghĩa là số liệu chính xác về mọi mặt', 'Free from error means no errors in the description and process. Estimates can still be faithful.', 'Không có sai sót nghĩa là không sai trong mô tả và quy trình. Ước tính vẫn có thể trung thực.'],
    [0, 'Prudence allows an entity to create hidden reserves in good years', 'Thận trọng cho phép doanh nghiệp tạo quỹ ngầm trong những năm lãi', 'Prudence is caution under uncertainty. Deliberate understatement breaks neutrality.', 'Thận trọng là cẩn trọng khi chưa chắc chắn. Cố ý ghi thấp là vi phạm tính trung lập.'],
    [0, 'Legal ownership is needed before an asset can be recognised', 'Phải có quyền sở hữu pháp lý mới được ghi nhận tài sản', 'Control is what matters, as with a right-of-use asset.', 'Điều quan trọng là quyền kiểm soát, ví dụ tài sản quyền sử dụng.'],
    [0, 'Verifiability means that all observers must reach exactly the same figure', 'Có thể kiểm chứng nghĩa là mọi người phải ra đúng cùng một con số', 'It means informed observers could broadly agree that the picture is faithful.', 'Nghĩa là những người có hiểu biết có thể đồng thuận rằng thông tin trung thực.'],
    [0, 'Money contributed by shareholders is income', 'Tiền cổ đông góp là thu nhập', 'Income excludes contributions from holders of equity claims.', 'Thu nhập không gồm khoản góp vốn của chủ sở hữu.'],
    [0, 'Historical cost always gives the most relevant information', 'Giá gốc luôn cho thông tin thích hợp nhất', 'The best measurement basis depends on the item. For investments, current value is often more relevant.', 'Cơ sở đo lường phù hợp tùy khoản mục. Với khoản đầu tư, giá trị hiện hành thường thích hợp hơn.']
  ]);
  F('A2', [
    [1, 'The IASB issues a discussion paper before some projects to gather early views', 'IASB phát hành tài liệu thảo luận cho một số dự án để lấy ý kiến sớm'],
    [1, 'An exposure draft invites public comment before a standard is final', 'Bản dự thảo lấy ý kiến công chúng trước khi chuẩn mực được chốt'],
    [1, 'Interpretations are followed as strictly as the standards themselves', 'Các hướng dẫn diễn giải phải được tuân thủ như chuẩn mực'],
    [1, 'A principles-based system relies on professional judgement', 'Hệ thống dựa trên nguyên tắc cần đến xét đoán nghề nghiệp'],
    [1, 'Harmonised standards can make it cheaper to raise finance abroad', 'Chuẩn mực hài hòa giúp huy động vốn nước ngoài rẻ hơn'],
    [1, 'National standard setters can adopt IFRS or use it as a base for local rules', 'Cơ quan chuẩn mực quốc gia có thể áp dụng IFRS hoặc dựa vào đó để soạn chuẩn mực trong nước'],
    [0, 'The IASB can fine a company that breaks an IFRS', 'IASB có thể phạt công ty vi phạm IFRS', 'The IASB only sets standards. Enforcement belongs to national regulators.', 'IASB chỉ ban hành chuẩn mực. Việc thực thi thuộc cơ quan quản lý từng nước.'],
    [0, 'A rules-based system leaves no room to structure deals around the rules', 'Hệ thống dựa trên quy tắc không để chỗ cho việc lách luật', 'Detailed rules are easier to design around than principles.', 'Quy tắc chi tiết dễ bị lách hơn nguyên tắc.'],
    [0, 'The IFRS Foundation Trustees approve the technical content of each standard', 'Hội đồng tín thác duyệt nội dung chuyên môn của từng chuẩn mực', 'The Trustees oversee and fund. Technical decisions are made by the IASB.', 'Hội đồng tín thác giám sát và lo tài chính. Quyết định chuyên môn thuộc IASB.'],
    [0, 'When there is no specific standard, tax law comes first', 'Khi không có chuẩn mực cụ thể thì áp dụng luật thuế trước', 'IAS 8 looks first to IFRSs on similar issues, then to the Conceptual Framework.', 'IAS 8 yêu cầu xem IFRS về vấn đề tương tự trước, rồi đến Khuôn khổ khái niệm.'],
    [0, 'Every country in the world must use IFRS', 'Mọi quốc gia đều phải dùng IFRS', 'Adoption is a national decision. The United States uses US GAAP for domestic companies.', 'Áp dụng hay không do từng nước quyết định. Hoa Kỳ dùng US GAAP cho công ty trong nước.'],
    [0, 'Any listed company may choose the IFRS for SMEs', 'Công ty niêm yết được chọn IFRS cho SMEs', 'It is only for entities without public accountability.', 'Chỉ dành cho đơn vị không có trách nhiệm giải trình công chúng.']
  ]);
  F('B1', [
    [1, 'Testing costs to see that a machine works properly are part of its cost', 'Chi phí chạy thử để biết máy hoạt động tốt là một phần nguyên giá'],
    [1, 'The estimated cost of dismantling an asset at the end of its life is added to its cost if there is an obligation', 'Chi phí tháo dỡ ước tính khi hết hạn dùng được cộng vào nguyên giá nếu có nghĩa vụ'],
    [1, 'Depreciation starts when an asset is available for use', 'Khấu hao bắt đầu khi tài sản sẵn sàng sử dụng'],
    [1, 'A gain on revaluation goes to profit or loss as far as it reverses an earlier loss there', 'Lãi đánh giá lại ghi vào lãi lỗ trong phạm vi hoàn nhập khoản lỗ trước đó'],
    [1, 'Residual value and useful life are reviewed at least every year end', 'Giá trị thanh lý và thời gian hữu ích được xem lại ít nhất mỗi cuối năm'],
    [1, 'Investment property under the fair value model is not depreciated', 'Bất động sản đầu tư theo mô hình giá trị hợp lý không khấu hao'],
    [1, 'Borrowing costs stop being capitalised while active work is suspended for a long time', 'Ngừng vốn hóa chi phí đi vay khi việc xây dựng tạm dừng trong thời gian dài'],
    [0, 'Staff training on a new machine is capitalised with it', 'Chi phí đào tạo nhân viên dùng máy mới được vốn hóa cùng máy', 'The entity does not control its staff, so training is an expense.', 'Doanh nghiệp không kiểm soát nhân viên nên chi phí đào tạo là chi phí trong kỳ.'],
    [0, 'An asset that stands idle is not depreciated', 'Tài sản để không thì không khấu hao', 'Depreciation continues while the asset is idle, unless it is held for sale or fully depreciated.', 'Vẫn khấu hao khi tài sản để không, trừ khi giữ để bán hoặc đã khấu hao hết.'],
    [0, 'On disposal of a revalued asset, the surplus is transferred to profit or loss', 'Khi thanh lý tài sản đã đánh giá lại, thặng dư được chuyển vào lãi lỗ', 'It may be transferred to retained earnings, never through profit or loss.', 'Có thể chuyển thẳng sang lợi nhuận giữ lại, không qua lãi lỗ.'],
    [0, 'An entity can revalue only the buildings whose value has risen', 'Doanh nghiệp được chọn chỉ đánh giá lại những tòa nhà tăng giá', 'The whole class must be revalued.', 'Phải đánh giá lại toàn bộ nhóm tài sản.'],
    [0, 'Land and buildings bought together are depreciated as one asset', 'Đất và nhà mua cùng nhau được khấu hao như một tài sản', 'They are separate. Land normally has an unlimited life and is not depreciated.', 'Hai phần tách riêng. Đất thường có thời gian dùng vô hạn nên không khấu hao.'],
    [0, 'A change of depreciation method needs last year\'s figures to be restated', 'Đổi phương pháp khấu hao phải trình bày lại số liệu năm trước', 'It is a change in estimate, applied from now on.', 'Đây là thay đổi ước tính, áp dụng từ hiện tại trở đi.']
  ]);
  F('B2', [
    [1, 'An intangible asset must be identifiable', 'Tài sản vô hình phải xác định được riêng biệt'],
    [1, 'Development costs written off earlier cannot be reinstated as an asset later', 'Chi phí phát triển đã ghi vào chi phí trước đây không được ghi lại thành tài sản'],
    [1, 'Amortisation of development costs starts when the product is ready for sale or use', 'Phân bổ chi phí phát triển bắt đầu khi sản phẩm sẵn sàng bán hoặc sử dụng'],
    [1, 'A development project that is not yet ready for use is tested for impairment every year', 'Dự án phát triển chưa sẵn sàng sử dụng phải kiểm tra suy giảm hằng năm'],
    [1, 'A brand bought in a business combination is recognised separately from goodwill', 'Thương hiệu mua trong hợp nhất kinh doanh được ghi nhận tách khỏi goodwill'],
    [1, 'Development costs that meet all the criteria must be capitalised, not just may be', 'Chi phí phát triển đủ tiêu chí thì bắt buộc vốn hóa, không phải tùy chọn'],
    [0, 'A trained workforce can be recognised as an intangible asset', 'Đội ngũ nhân viên lành nghề được ghi nhận là tài sản vô hình', 'The entity cannot control its staff, who may leave.', 'Doanh nghiệp không kiểm soát được nhân viên, họ có thể nghỉ việc.'],
    [0, 'Advertising that will lift sales for two years is capitalised', 'Quảng cáo giúp tăng doanh số trong hai năm được vốn hóa', 'Advertising is always an expense when it is incurred.', 'Quảng cáo luôn là chi phí khi phát sinh.'],
    [0, 'Every intangible asset is amortised over at most ten years', 'Mọi tài sản vô hình được phân bổ tối đa mười năm', 'There is no ten-year limit. An indefinite life means no amortisation.', 'Không có giới hạn mười năm. Thời gian vô hạn thì không phân bổ.'],
    [0, 'Costs of the research phase are capitalised once the project succeeds', 'Chi phí giai đoạn nghiên cứu được vốn hóa khi dự án thành công', 'Research is expensed and never brought back.', 'Chi phí nghiên cứu ghi vào chi phí và không được đưa trở lại.'],
    [0, 'Internally generated goodwill is recognised at its fair value', 'Goodwill tự tạo được ghi nhận theo giá trị hợp lý', 'It cannot be measured reliably, so it is not recognised.', 'Không đo lường được đáng tin cậy nên không ghi nhận.']
  ]);
  F('B3', [
    [1, 'An asset is impaired when its carrying amount is above its recoverable amount', 'Tài sản bị suy giảm khi giá trị ghi sổ cao hơn giá trị có thể thu hồi'],
    [1, 'Recoverable amount is the higher of value in use and fair value less costs of disposal', 'Giá trị có thể thu hồi là số cao hơn giữa giá trị sử dụng và giá trị hợp lý trừ chi phí bán'],
    [1, 'A cash-generating unit is the smallest group of assets with largely independent cash inflows', 'CGU là nhóm tài sản nhỏ nhất tạo ra dòng tiền vào phần lớn độc lập'],
    [1, 'After an impairment, depreciation is based on the new carrying amount', 'Sau khi suy giảm, khấu hao tính trên giá trị ghi sổ mới'],
    [1, 'A reversal cannot lift an asset above what its carrying amount would have been without the impairment', 'Hoàn nhập không được đưa tài sản vượt mức đáng lẽ có nếu không suy giảm'],
    [1, 'No asset in a unit is written down below its own fair value less costs of disposal', 'Không ghi giảm tài sản nào trong CGU xuống dưới giá trị hợp lý trừ chi phí bán của nó'],
    [0, 'Every asset must be tested for impairment every year', 'Mọi tài sản phải kiểm tra suy giảm hằng năm', 'Most assets are tested only when there is an indicator.', 'Đa số tài sản chỉ kiểm tra khi có dấu hiệu.'],
    [0, 'Value in use includes tax payments and finance costs', 'Giá trị sử dụng gồm cả tiền thuế và chi phí lãi vay', 'Cash flows for value in use exclude financing and income tax.', 'Dòng tiền tính giá trị sử dụng không gồm tài chính và thuế thu nhập.'],
    [0, 'An impairment of goodwill is reversed when the business recovers', 'Suy giảm goodwill được hoàn nhập khi việc kinh doanh hồi phục', 'A goodwill impairment is never reversed.', 'Suy giảm goodwill không bao giờ hoàn nhập.'],
    [0, 'Impairment of an asset held at cost goes to other comprehensive income', 'Suy giảm tài sản theo giá gốc ghi vào OCI', 'It goes to profit or loss. Only a revalued asset can use its surplus first.', 'Ghi vào lãi lỗ. Chỉ tài sản đã đánh giá lại mới dùng thặng dư trước.'],
    [0, 'Value in use may include cash flows from a restructuring that is only planned', 'Giá trị sử dụng được tính dòng tiền từ kế hoạch tái cơ cấu chưa cam kết', 'Cash flows are for the asset in its present condition.', 'Dòng tiền tính theo tình trạng hiện tại của tài sản.']
  ]);
  F('B4', [
    [1, 'Goods or services that are distinct are separate performance obligations', 'Hàng hóa, dịch vụ tách biệt là các nghĩa vụ thực hiện riêng'],
    [1, 'Revenue is recognised when control passes to the customer', 'Doanh thu được ghi nhận khi quyền kiểm soát chuyển cho khách hàng'],
    [1, 'A discount on a bundle is normally shared in proportion to stand-alone selling prices', 'Chiết khấu của gói hàng thường phân bổ theo tỷ lệ giá bán riêng lẻ'],
    [1, 'Goods on consignment stay in the inventory of the supplier until they are sold on', 'Hàng ký gửi vẫn là tồn kho của bên giao cho đến khi bán được'],
    [1, 'Sales tax collected for the government is not revenue', 'Thuế bán hàng thu hộ nhà nước không phải doanh thu'],
    [1, 'If the outcome of a contract cannot be measured but costs should be recovered, revenue is limited to those costs', 'Nếu chưa đo được kết quả hợp đồng nhưng chi phí thu hồi được thì doanh thu chỉ ghi bằng chi phí đó'],
    [0, 'Revenue is recognised when the customer pays', 'Doanh thu được ghi nhận khi khách trả tiền', 'Payment before control passes gives a contract liability.', 'Tiền nhận trước khi chuyển quyền kiểm soát là nợ phải trả theo hợp đồng.'],
    [0, 'A sale with an option to buy the goods back at a higher price is always ordinary revenue', 'Bán hàng có quyền mua lại với giá cao hơn luôn là doanh thu bình thường', 'It is a financing arrangement: a loan secured on the goods.', 'Đây là giao dịch tài chính: khoản vay có hàng làm bảo đảm.'],
    [0, 'An agent reports the full selling price as revenue', 'Đại lý ghi toàn bộ giá bán là doanh thu', 'An agent reports only its fee or commission.', 'Đại lý chỉ ghi phí hoặc hoa hồng.'],
    [0, 'A legally required warranty is a separate performance obligation', 'Bảo hành theo luật là một nghĩa vụ thực hiện riêng', 'It assures the product works. It is a provision under IAS 37.', 'Đó là bảo đảm sản phẩm hoạt động tốt, ghi dự phòng theo IAS 37.'],
    [0, 'The loss on a loss-making contract is spread over the contract', 'Khoản lỗ của hợp đồng lỗ được phân bổ suốt hợp đồng', 'The whole expected loss is recognised at once.', 'Toàn bộ khoản lỗ dự kiến ghi nhận ngay.']
  ]);
  F('B5', [
    [1, 'A grant is not recognised until there is reasonable assurance that its conditions will be met', 'Chưa ghi nhận trợ cấp cho đến khi có đảm bảo hợp lý sẽ đáp ứng điều kiện'],
    [1, 'A grant for past costs with no further conditions goes to profit or loss at once', 'Trợ cấp cho chi phí đã qua, không còn điều kiện, ghi ngay vào lãi lỗ'],
    [1, 'Deducting a grant from the cost of an asset lowers its yearly depreciation', 'Ghi giảm nguyên giá bằng trợ cấp làm khấu hao hằng năm thấp đi'],
    [1, 'Both methods for asset grants give the same profit each year', 'Hai phương pháp cho trợ cấp tài sản cho lợi nhuận hằng năm như nhau'],
    [1, 'Deferred income to be released next year is a current liability', 'Phần thu nhập chưa thực hiện sẽ phân bổ năm sau là nợ ngắn hạn'],
    [0, 'A grant is credited to share capital because it comes from outside', 'Trợ cấp ghi vào vốn cổ phần vì đến từ bên ngoài', 'IAS 20 uses the income approach: grants reach profit or loss, not equity.', 'IAS 20 dùng cách tiếp cận thu nhập: trợ cấp đi vào lãi lỗ, không vào vốn.'],
    [0, 'Free government advice must be valued and recorded as a grant', 'Tư vấn miễn phí của nhà nước phải định giá và ghi nhận là trợ cấp', 'Help that cannot reasonably be valued is not a grant.', 'Hỗ trợ không thể định giá hợp lý thì không phải trợ cấp.'],
    [0, 'Repaying a grant leads to restating earlier years', 'Hoàn trả trợ cấp dẫn đến trình bày lại các năm trước', 'It is a change in estimate, dealt with in the current year.', 'Đó là thay đổi ước tính, xử lý trong năm hiện tại.'],
    [0, 'A grant towards wages for the next two years is income in full when received', 'Trợ cấp lương cho hai năm tới là thu nhập toàn bộ khi nhận', 'It is matched with the wages over the two years.', 'Ghi nhận dần theo chi phí lương trong hai năm.']
  ]);
  F('B6', [
    [1, 'The issuer of a convertible bond splits it into a liability and an equity part', 'Bên phát hành trái phiếu chuyển đổi tách thành phần nợ và phần vốn'],
    [1, 'Investments in shares are measured at fair value', 'Khoản đầu tư cổ phiếu được đo theo giá trị hợp lý'],
    [1, 'Transaction costs reduce the opening carrying amount of a loan at amortised cost', 'Chi phí giao dịch làm giảm giá trị ghi nhận ban đầu của khoản vay theo giá phân bổ'],
    [1, 'Dividends on redeemable preference shares classed as debt are finance costs', 'Cổ tức cổ phiếu ưu đãi hoàn lại (phân loại nợ) là chi phí tài chính'],
    [1, 'A loss allowance is needed even before a customer misses a payment', 'Cần lập dự phòng tổn thất ngay cả khi khách chưa trễ hạn'],
    [1, 'Receivables sold without recourse are derecognised', 'Khoản phải thu bán không truy đòi được dừng ghi nhận'],
    [0, 'Gains on shares designated at fair value through OCI are recycled to profit or loss on sale', 'Lãi của cổ phiếu FVOCI được chuyển sang lãi lỗ khi bán', 'For equity investments they are never recycled.', 'Với khoản đầu tư vốn thì không bao giờ chuyển sang lãi lỗ.'],
    [0, 'Costs of issuing shares are charged to profit or loss', 'Chi phí phát hành cổ phiếu ghi vào lãi lỗ', 'They are deducted from equity.', 'Ghi giảm vốn chủ sở hữu.'],
    [0, 'The finance cost of a bond at amortised cost equals the cash interest paid', 'Chi phí lãi trái phiếu theo giá phân bổ bằng tiền lãi đã trả', 'It is the opening balance times the effective rate.', 'Bằng số dư đầu kỳ nhân lãi suất thực tế.'],
    [0, 'Interest-free loans are recorded at the cash amount lent', 'Khoản cho vay không lãi ghi theo số tiền cho vay', 'They are recorded at fair value: the present value of the receipts.', 'Ghi theo giá trị hợp lý: giá trị hiện tại của số tiền thu về.'],
    [0, 'Transaction costs on assets at fair value through profit or loss are added to their cost', 'Chi phí giao dịch của tài sản FVTPL được cộng vào giá gốc', 'They are expensed at once.', 'Ghi vào chi phí ngay.']
  ]);
  F('B7', [
    [1, 'A lease gives the right to control the use of an identified asset for a period', 'Hợp đồng thuê trao quyền kiểm soát việc dùng một tài sản xác định trong một thời gian'],
    [1, 'Lease payments made before the start date are added to the right-of-use asset', 'Tiền thuê trả trước ngày bắt đầu được cộng vào tài sản quyền sử dụng'],
    [1, 'Each payment in arrears covers interest first and then reduces the liability', 'Mỗi lần trả cuối kỳ gồm tiền lãi trước, phần còn lại giảm nợ thuê'],
    [1, 'If ownership passes at the end, the asset is depreciated over its useful life', 'Nếu quyền sở hữu chuyển giao khi kết thúc, khấu hao theo thời gian hữu ích của tài sản'],
    [1, 'Payments under an exempt short-term lease are spread evenly over the lease term', 'Tiền thuê ngắn hạn được miễn trừ phân bổ đều theo thời gian thuê'],
    [1, 'Recognising a lease usually raises both gearing and assets', 'Ghi nhận hợp đồng thuê thường làm tăng cả đòn bẩy lẫn tài sản'],
    [0, 'A lessee can ignore every lease of equipment shorter than two years', 'Bên thuê được bỏ qua mọi hợp đồng thuê thiết bị dưới hai năm', 'The short-term exemption is 12 months or less.', 'Miễn trừ ngắn hạn là từ 12 tháng trở xuống.'],
    [0, 'A leased car counts as a low-value asset because it is used', 'Xe ô tô thuê là tài sản giá trị thấp vì đã qua sử dụng', 'Low value is judged on the asset when new. Cars do not qualify.', 'Giá trị thấp xét theo giá khi còn mới. Ô tô không đủ điều kiện.'],
    [0, 'Variable payments based on the lessee\'s sales are part of the lease liability', 'Tiền thuê biến đổi theo doanh số của bên thuê nằm trong nợ thuê', 'They are expensed when incurred. Only payments tied to an index or rate are included.', 'Ghi chi phí khi phát sinh. Chỉ khoản theo chỉ số hoặc lãi suất mới tính vào.'],
    [0, 'The lease liability is measured at the total of all payments with no discounting', 'Nợ thuê bằng tổng các khoản trả, không chiết khấu', 'It is the present value of the payments not yet made.', 'Là giá trị hiện tại của các khoản chưa trả.'],
    [0, 'In a genuine sale and leaseback the seller takes the full gain to profit', 'Bán và thuê lại thật sự thì bên bán ghi toàn bộ lãi', 'Only the gain on the rights transferred to the buyer is recognised.', 'Chỉ ghi phần lãi của quyền đã chuyển cho bên mua.']
  ]);
  F('B8', [
    [1, 'A constructive obligation can arise from an entity\'s published policy or past practice', 'Nghĩa vụ ngầm định có thể phát sinh từ chính sách công bố hoặc thông lệ'],
    [1, 'A provision for many small claims is measured at the expected value', 'Dự phòng cho nhiều khoản nhỏ được đo theo giá trị kỳ vọng'],
    [1, 'For one obligation, the most likely outcome is often the best estimate', 'Với một nghĩa vụ đơn lẻ, kết quả có khả năng nhất thường là ước tính tốt nhất'],
    [1, 'A provision can only be used for the spending it was made for', 'Dự phòng chỉ được dùng cho đúng khoản chi đã lập'],
    [1, 'Selling inventory below cost after the year end is usually an adjusting event', 'Bán tồn kho dưới giá gốc sau cuối năm thường là sự kiện cần điều chỉnh'],
    [1, 'Unwinding the discount on a provision is a finance cost', 'Hoàn nhập chiết khấu dự phòng là chi phí tài chính'],
    [1, 'If going concern is lost after the year end, the financial statements change their basis', 'Nếu mất khả năng hoạt động liên tục sau cuối năm thì BCTC đổi cơ sở lập'],
    [0, 'A decision by the board that nobody has been told about creates a restructuring provision', 'Quyết định của hội đồng quản trị chưa thông báo cho ai cũng tạo dự phòng tái cơ cấu', 'There must be a detailed plan and a valid expectation in those affected.', 'Phải có kế hoạch chi tiết và người bị ảnh hưởng có kỳ vọng hợp lý.'],
    [0, 'Retraining staff who stay is part of a restructuring provision', 'Đào tạo lại nhân viên ở lại nằm trong dự phòng tái cơ cấu', 'It relates to the future business, so it is excluded.', 'Đó là chi phí cho hoạt động tương lai nên không tính.'],
    [0, 'A contingent asset is recognised when it is probable', 'Tài sản tiềm tàng được ghi nhận khi có khả năng xảy ra', 'It is only disclosed when probable. Recognition needs virtual certainty.', 'Có khả năng thì chỉ thuyết minh. Gần như chắc chắn mới ghi nhận.'],
    [0, 'A fall in share prices after the year end is an adjusting event', 'Giá cổ phiếu giảm sau cuối năm là sự kiện cần điều chỉnh', 'It reflects conditions that arose later.', 'Nó phản ánh điều kiện phát sinh sau đó.'],
    [0, 'A future repair that the entity could avoid by selling the asset needs a provision', 'Chi phí sửa chữa tương lai có thể tránh bằng cách bán tài sản cần lập dự phòng', 'There is no present obligation if the entity can avoid the cost.', 'Tránh được chi phí thì chưa có nghĩa vụ hiện tại.']
  ]);
  F('B9', [
    [1, 'Fixed production overheads are shared using normal capacity', 'Chi phí sản xuất chung cố định phân bổ theo công suất bình thường'],
    [1, 'Net realisable value is the estimated selling price less costs to complete and sell', 'NRV là giá bán ước tính trừ chi phí hoàn thiện và chi phí bán'],
    [1, 'Inventory is compared with net realisable value item by item, or by group of similar items', 'So sánh tồn kho với NRV theo từng mặt hàng hoặc nhóm tương tự'],
    [1, 'Raw materials are not written down if the finished goods will sell at or above cost', 'Nguyên liệu không ghi giảm nếu thành phẩm bán được từ giá gốc trở lên'],
    [1, 'A write-down is reversed if net realisable value later recovers', 'Hoàn nhập khoản ghi giảm nếu NRV phục hồi'],
    [1, 'A gain on first recognising a calf goes to profit or loss', 'Lãi khi ghi nhận ban đầu một con bê ghi vào lãi lỗ'],
    [0, 'Storage of finished goods is part of the cost of inventory', 'Chi phí lưu kho thành phẩm là một phần giá gốc tồn kho', 'Storage is an expense unless it is needed before a further production stage.', 'Lưu kho là chi phí, trừ khi cần thiết trước công đoạn sản xuất tiếp theo.'],
    [0, 'Abnormal waste of materials is included in cost', 'Hao hụt nguyên liệu bất thường được tính vào giá gốc', 'Abnormal waste is expensed.', 'Hao hụt bất thường ghi vào chi phí.'],
    [0, 'Total write-downs can be avoided by netting gains on some lines against losses on others', 'Có thể tránh ghi giảm bằng cách bù lãi mặt hàng này cho lỗ mặt hàng khác', 'Unlike lines are not netted.', 'Không bù trừ các mặt hàng khác nhau.'],
    [0, 'Changes in the fair value of livestock go to other comprehensive income', 'Thay đổi giá trị hợp lý của gia súc ghi vào OCI', 'They go to profit or loss.', 'Ghi vào lãi lỗ.'],
    [0, 'Grapes growing on the vine are covered by IAS 16', 'Nho đang trên cây thuộc IAS 16', 'The vine is IAS 16. The growing grapes are IAS 41.', 'Cây nho thuộc IAS 16. Quả đang lớn thuộc IAS 41.']
  ]);
  F('B10', [
    [1, 'Deferred tax uses the tax rate expected when the temporary difference reverses', 'Thuế hoãn lại dùng thuế suất dự kiến khi chênh lệch tạm thời đảo chiều'],
    [1, 'Deferred tax balances are not discounted', 'Số dư thuế hoãn lại không được chiết khấu'],
    [1, 'An under-provision for last year increases this year\'s tax expense', 'Thiếu thuế năm trước làm tăng chi phí thuế năm nay'],
    [1, 'Carrying amount above tax base for an asset gives a taxable temporary difference', 'Giá trị ghi sổ của tài sản cao hơn cơ sở tính thuế tạo chênh lệch tạm thời chịu thuế'],
    [1, 'The tax expense in profit or loss combines current tax and the movement in deferred tax', 'Chi phí thuế trong lãi lỗ gồm thuế hiện hành và biến động thuế hoãn lại'],
    [0, 'All of the closing deferred tax balance is charged to profit for the year', 'Toàn bộ số dư thuế hoãn lại cuối kỳ ghi vào lãi lỗ trong năm', 'Only the movement is charged, and part of it may belong in OCI.', 'Chỉ ghi phần biến động, và một phần có thể thuộc OCI.'],
    [0, 'The current tax liability always equals the tax expense', 'Thuế phải nộp luôn bằng chi phí thuế', 'The liability is this year\'s estimate. The expense also has prior-year and deferred tax items.', 'Thuế phải nộp là ước tính năm nay. Chi phí còn gồm khoản năm trước và thuế hoãn lại.'],
    [0, 'A fine that is never tax deductible creates deferred tax', 'Tiền phạt không bao giờ được trừ thuế tạo ra thuế hoãn lại', 'It never reverses, so no deferred tax arises.', 'Khoản này không đảo chiều nên không có thuế hoãn lại.'],
    [0, 'A deferred tax asset is always recognised for tax losses', 'Luôn ghi tài sản thuế hoãn lại cho lỗ tính thuế', 'Only to the extent that future taxable profits are probable.', 'Chỉ trong phạm vi có khả năng có lợi nhuận chịu thuế.'],
    [0, 'Deferred tax on a property revaluation is charged to profit or loss', 'Thuế hoãn lại do đánh giá lại bất động sản ghi vào lãi lỗ', 'It follows the gain, so it goes to OCI.', 'Đi theo khoản lãi nên ghi vào OCI.']
  ]);
  F('B11', [
    [1, 'Moving from cost to fair value for investment property is a change of accounting policy', 'Chuyển từ giá gốc sang giá trị hợp lý cho bất động sản đầu tư là thay đổi chính sách'],
    [1, 'A new estimate of bad debts changes this year\'s profit, not last year\'s', 'Ước tính nợ xấu mới ảnh hưởng lợi nhuận năm nay, không phải năm trước'],
    [1, 'Fraud found this year that affected last year\'s figures is a prior period error', 'Gian lận phát hiện năm nay ảnh hưởng số liệu năm trước là sai sót kỳ trước'],
    [1, 'Assets held for sale are shown separately within current assets', 'Tài sản giữ để bán trình bày riêng trong tài sản ngắn hạn'],
    [1, 'Depreciation stops when an asset is classified as held for sale', 'Ngừng khấu hao khi tài sản được phân loại giữ để bán'],
    [1, 'Results of a discontinued operation for last year are shown again on the new basis', 'Kết quả năm trước của hoạt động chấm dứt được trình bày lại theo cách mới'],
    [0, 'A company can change an accounting policy just because it gives a higher profit', 'Công ty được đổi chính sách kế toán chỉ vì cho lợi nhuận cao hơn', 'A change needs a new standard, or must give reliable and more relevant information.', 'Phải do chuẩn mực mới, hoặc cho thông tin đáng tin cậy và thích hợp hơn.'],
    [0, 'An asset that will be scrapped can be classified as held for sale', 'Tài sản sẽ bỏ đi được phân loại giữ để bán', 'Its value is not recovered through a sale.', 'Giá trị không được thu hồi qua việc bán.'],
    [0, 'Any closed shop is a discontinued operation', 'Mọi cửa hàng đóng cửa đều là hoạt động chấm dứt', 'It must be a separate major line of business or area.', 'Phải là một mảng kinh doanh hoặc khu vực địa lý chính riêng biệt.'],
    [0, 'A prior period error is corrected through this year\'s profit', 'Sai sót kỳ trước được sửa qua lợi nhuận năm nay', 'Comparatives and opening retained earnings are restated.', 'Trình bày lại số so sánh và lợi nhuận giữ lại đầu kỳ.'],
    [0, 'A held-for-sale asset is measured at fair value even when that gives a gain', 'Tài sản giữ để bán đo theo giá trị hợp lý kể cả khi có lãi', 'It is the lower of carrying amount and fair value less costs to sell.', 'Là số thấp hơn giữa giá trị ghi sổ và giá trị hợp lý trừ chi phí bán.']
  ]);
  F('B12', [
    [1, 'New shares issued at full market price are weighted from the date of issue', 'Cổ phiếu phát hành đúng giá thị trường tính bình quân từ ngày phát hành'],
    [1, 'After a bonus issue last year\'s EPS is restated', 'Sau khi phát hành cổ phiếu thưởng, EPS năm trước được trình bày lại'],
    [1, 'A rights issue has a bonus element because the price is below market value', 'Phát hành quyền mua có yếu tố thưởng vì giá thấp hơn thị trường'],
    [1, 'Potential shares that would raise EPS are left out of diluted EPS', 'Cổ phiếu tiềm năng làm tăng EPS không được tính vào EPS pha loãng'],
    [1, 'A listed company must present basic and diluted EPS even when they are negative', 'Công ty niêm yết phải trình bày EPS cơ bản và pha loãng kể cả khi âm'],
    [0, 'EPS is based on total comprehensive income', 'EPS tính trên tổng thu nhập toàn diện', 'It uses profit attributable to ordinary shareholders.', 'Dùng lợi nhuận thuộc về cổ đông phổ thông.'],
    [0, 'Ordinary dividends are deducted from profit before calculating EPS', 'Trừ cổ tức phổ thông khỏi lợi nhuận trước khi tính EPS', 'Only preference dividends on equity shares are deducted.', 'Chỉ trừ cổ tức ưu đãi của cổ phiếu là vốn.'],
    [0, 'Profit attributable to the non-controlling interest is included in group EPS', 'Lợi nhuận của NCI được tính vào EPS tập đoàn', 'Only the share of the owners of the parent counts.', 'Chỉ tính phần của cổ đông công ty mẹ.'],
    [0, 'A bonus issue on 1 October is weighted for three months only', 'Cổ phiếu thưởng ngày 1/10 chỉ tính bình quân ba tháng', 'It is treated as if the shares had always been in issue.', 'Coi như số cổ phiếu này đã lưu hành từ đầu.'],
    [0, 'A higher EPS proves that a company is better than a competitor', 'EPS cao hơn chứng tỏ công ty tốt hơn đối thủ', 'EPS depends on the number of shares, so the trend matters more.', 'EPS phụ thuộc số cổ phiếu nên xu hướng quan trọng hơn.']
  ]);
  F('B13', [
    [1, 'Inventory bought in a foreign currency is not retranslated at the year end', 'Tồn kho mua bằng ngoại tệ không quy đổi lại cuối năm'],
    [1, 'Foreign currency loans are monetary items', 'Khoản vay ngoại tệ là khoản mục tiền tệ'],
    [1, 'Exchange differences on a trade payable go to profit or loss', 'Chênh lệch tỷ giá của phải trả người bán ghi vào lãi lỗ'],
    [1, 'The functional currency is normally the one that mainly affects selling prices and costs', 'Đồng tiền chức năng thường là đồng ảnh hưởng chủ yếu đến giá bán và chi phí'],
    [1, 'When a payable is settled, the difference since the last translation is recognised', 'Khi thanh toán khoản phải trả, ghi nhận chênh lệch so với lần quy đổi gần nhất'],
    [0, 'A deposit paid for a machine is retranslated at the closing rate', 'Tiền đặt cọc mua máy được quy đổi lại theo tỷ giá cuối kỳ', 'A prepayment for goods is non-monetary.', 'Trả trước cho hàng hóa là khoản phi tiền tệ.'],
    [0, 'All foreign currency balances are translated at the average rate', 'Mọi số dư ngoại tệ quy đổi theo tỷ giá bình quân', 'Monetary items use the closing rate. Others keep the historical rate.', 'Khoản tiền tệ dùng tỷ giá cuối kỳ. Khoản khác giữ tỷ giá lịch sử.'],
    [0, 'A company can pick any functional currency it likes', 'Công ty được chọn bất kỳ đồng tiền chức năng nào', 'It is a matter of fact, based on the main economic environment.', 'Được xác định theo thực tế môi trường kinh tế chính.'],
    [0, 'Exchange gains are shown only when cash is received', 'Lãi tỷ giá chỉ ghi khi nhận tiền', 'Unsettled monetary items are retranslated at each year end.', 'Khoản tiền tệ chưa thanh toán được quy đổi lại mỗi cuối năm.']
  ]);
  F('C1', [
    [1, 'ROCE can fall in a year of heavy investment even when the business is healthy', 'ROCE có thể giảm trong năm đầu tư lớn dù doanh nghiệp vẫn tốt'],
    [1, 'A rise in inventory days can point to slow-moving goods', 'Số ngày tồn kho tăng có thể cho thấy hàng bán chậm'],
    [1, 'Selling a site at a profit can lift one year\'s margin without better trading', 'Bán một địa điểm có lãi có thể nâng biên lợi nhuận một năm mà kinh doanh không tốt hơn'],
    [1, 'A current ratio that is too high may mean idle cash or excess stock', 'Hệ số thanh toán hiện hành quá cao có thể do tiền nhàn rỗi hoặc tồn kho thừa'],
    [1, 'Replacing loans with new shares lowers gearing', 'Thay nợ vay bằng cổ phiếu mới làm giảm đòn bẩy'],
    [1, 'Supermarkets often have low margins and high asset turnover', 'Siêu thị thường có biên thấp và vòng quay tài sản cao'],
    [0, 'Longer payables days always show good management', 'Số ngày phải trả dài luôn cho thấy quản lý tốt', 'It can be a sign that the company cannot pay its suppliers.', 'Có thể là dấu hiệu công ty không trả nổi nhà cung cấp.'],
    [0, 'Gross margin is affected by head office rent', 'Biên lợi nhuận gộp bị ảnh hưởng bởi tiền thuê trụ sở', 'Head office rent is an administrative expense, below gross profit.', 'Tiền thuê trụ sở là chi phí quản lý, nằm dưới lợi nhuận gộp.'],
    [0, 'A growing company cannot run out of cash', 'Công ty đang tăng trưởng không thể hết tiền', 'Overtrading ties cash up in inventory and receivables.', 'Tăng trưởng quá nóng làm tiền bị kẹt ở tồn kho và phải thu.'],
    [0, 'Interest cover improves when a company borrows more at the same profit', 'Khả năng trả lãi tốt lên khi vay thêm mà lợi nhuận không đổi', 'More interest on the same profit lowers cover.', 'Lãi vay tăng trên cùng lợi nhuận làm hệ số giảm.'],
    [0, 'A high dividend yield always means the dividend is safe', 'Tỷ suất cổ tức cao luôn nghĩa là cổ tức an toàn', 'The yield may be high because the share price has dropped.', 'Có thể cao do giá cổ phiếu đã giảm mạnh.']
  ]);
  F('C2', [
    [1, 'Different accounting policies can make two similar companies look different', 'Chính sách kế toán khác nhau làm hai công ty giống nhau trông khác nhau'],
    [1, 'A sale to a director\'s family company may not be at a normal price', 'Bán hàng cho công ty của người nhà giám đốc có thể không theo giá bình thường'],
    [1, 'Year-end figures may not represent the rest of the year', 'Số liệu cuối năm có thể không đại diện cho cả năm'],
    [1, 'Financial statements leave out factors such as staff skill and reputation', 'BCTC không thể hiện các yếu tố như tay nghề nhân viên và danh tiếng'],
    [1, 'A company bought just before the year end adds its assets but little profit', 'Công ty mua sát cuối năm đóng góp tài sản nhưng ít lợi nhuận'],
    [0, 'Two companies are related parties simply because they trade a lot', 'Hai công ty là bên liên quan chỉ vì giao dịch nhiều với nhau', 'Economic dependence alone does not make a party related.', 'Chỉ phụ thuộc về kinh tế thì chưa phải bên liên quan.'],
    [0, 'Related party transactions are disclosed only if the price was unfair', 'Chỉ thuyết minh giao dịch với bên liên quan khi giá không hợp lý', 'They are disclosed whatever the price.', 'Phải thuyết minh dù giá thế nào.'],
    [0, 'An audit guarantees that ratios can be compared between companies', 'Kiểm toán bảo đảm tỷ số giữa các công ty so sánh được', 'An audit does not remove differences in policy, size or business.', 'Kiểm toán không xóa khác biệt về chính sách, quy mô, ngành nghề.'],
    [0, 'Revaluing property makes ROCE look better', 'Đánh giá lại bất động sản làm ROCE trông tốt hơn', 'Capital employed rises and profit falls, so ROCE drops.', 'Vốn sử dụng tăng và lợi nhuận giảm nên ROCE giảm.'],
    [0, 'Creative accounting always breaks the law', 'Kế toán sáng tạo luôn phạm luật', 'It often stays within the rules while giving a misleading picture.', 'Nhiều khi vẫn trong khuôn khổ nhưng gây hiểu sai.']
  ]);
  F('C3', [
    [1, 'Economy means getting inputs of the right quality at the lowest cost', 'Tiết kiệm nghĩa là có đầu vào đúng chất lượng với chi phí thấp nhất'],
    [1, 'Donors want to know how much of their money reaches the cause', 'Nhà tài trợ muốn biết bao nhiêu tiền của họ đến được mục đích'],
    [1, 'Public sector bodies usually have no shareholders', 'Đơn vị khu vực công thường không có cổ đông'],
    [1, 'Non-financial measures matter more in a school than earnings per share', 'Thước đo phi tài chính quan trọng với trường học hơn là EPS'],
    [1, 'A charity still needs enough cash to carry on', 'Tổ chức từ thiện vẫn cần đủ tiền để hoạt động'],
    [0, 'A surplus is the main sign of success for a charity', 'Thặng dư là dấu hiệu thành công chính của tổ chức từ thiện', 'Success is meeting its aims. A large surplus may mean money is not being used.', 'Thành công là đạt mục tiêu. Thặng dư lớn có thể nghĩa là tiền chưa được dùng.'],
    [0, 'Accounting standards are of no use to not-for-profit bodies', 'Chuẩn mực kế toán vô ích với đơn vị phi lợi nhuận', 'Many concepts apply, and IPSAS are based on IFRS.', 'Nhiều khái niệm vẫn áp dụng, và IPSAS dựa trên IFRS.'],
    [0, 'Effectiveness compares outputs with inputs', 'Hiệu lực so sánh đầu ra với đầu vào', 'That is efficiency. Effectiveness is whether the aims were met.', 'Đó là hiệu suất. Hiệu lực là có đạt mục tiêu hay không.'],
    [0, 'P/E ratio is a key measure for a public hospital', 'P/E là thước đo chính của bệnh viện công', 'It has no traded shares.', 'Đơn vị này không có cổ phiếu giao dịch.']
  ]);
  F('D1', [
    [1, 'Control can exist with less than half of the votes', 'Có thể kiểm soát với dưới một nửa quyền biểu quyết'],
    [1, 'Assets of a subsidiary are measured at fair value at the acquisition date', 'Tài sản của công ty con đo theo giá trị hợp lý tại ngày mua'],
    [1, 'Only the share capital of the parent appears in the consolidated statement', 'BCTC hợp nhất chỉ có vốn cổ phần của công ty mẹ'],
    [1, 'Intragroup balances are removed in full, whatever the shareholding', 'Số dư nội bộ được loại trừ toàn bộ, bất kể tỷ lệ sở hữu'],
    [1, 'Contingent consideration is included in goodwill at its fair value', 'Khoản thanh toán có điều kiện được tính vào goodwill theo giá trị hợp lý'],
    [1, 'All the inventory of an 80% subsidiary is added in, not 80% of it', 'Cộng toàn bộ tồn kho của công ty con 80%, không phải 80% số đó'],
    [0, 'A subsidiary in a different industry can be left out of consolidation', 'Công ty con khác ngành được loại khỏi hợp nhất', 'All controlled entities are consolidated.', 'Mọi đơn vị bị kiểm soát đều phải hợp nhất.'],
    [0, 'Goodwill is amortised over its useful life', 'Goodwill được phân bổ theo thời gian hữu ích', 'It is tested for impairment every year instead.', 'Thay vào đó phải kiểm tra suy giảm hằng năm.'],
    [0, 'Professional fees for the purchase are added to goodwill', 'Phí tư vấn cho việc mua được cộng vào goodwill', 'They are expensed.', 'Ghi vào chi phí.'],
    [0, 'Profits earned by the subsidiary before acquisition go to group retained earnings', 'Lợi nhuận của công ty con trước ngày mua vào lợi nhuận giữ lại của tập đoàn', 'They are part of the net assets bought.', 'Chúng là một phần tài sản thuần đã mua.'],
    [0, 'A contingent liability of the subsidiary is never recognised on acquisition', 'Nợ tiềm tàng của công ty con không bao giờ ghi nhận khi mua', 'It is recognised at fair value if it is a present obligation that can be measured.', 'Được ghi theo giá trị hợp lý nếu là nghĩa vụ hiện tại đo được.']
  ]);
  F('D2', [
    [1, 'Results of a subsidiary are included only from the date control is gained', 'Kết quả công ty con chỉ được tính từ ngày có quyền kiểm soát'],
    [1, 'Unrealised profit on goods sold by the subsidiary is shared with the non-controlling interest', 'Lãi chưa thực hiện của hàng do công ty con bán được chia cho NCI'],
    [1, 'Interest on an intragroup loan is removed from both income and expense', 'Lãi khoản vay nội bộ được loại khỏi cả thu nhập và chi phí'],
    [1, 'Extra depreciation on fair value increases lowers the profit of the subsidiary', 'Khấu hao thêm do đánh giá tăng làm giảm lợi nhuận của công ty con'],
    [1, 'The share of profit of an associate is shown after its tax', 'Phần lãi từ công ty liên kết trình bày sau thuế của công ty đó'],
    [0, 'Revenue of a 60% subsidiary is included at 60%', 'Doanh thu công ty con 60% được tính 60%', 'All of it is included. The other 40% shows up as non-controlling interest.', 'Tính toàn bộ. 40% còn lại thể hiện ở NCI.'],
    [0, 'Intragroup sales are removed only if goods remain in inventory', 'Chỉ loại trừ bán nội bộ khi hàng còn trong kho', 'Sales and cost of sales are removed in full. Inventory affects only the unrealised profit.', 'Doanh thu và giá vốn loại toàn bộ. Tồn kho chỉ ảnh hưởng lãi chưa thực hiện.'],
    [0, 'Dividends paid by the parent reduce consolidated profit', 'Cổ tức công ty mẹ trả làm giảm lợi nhuận hợp nhất', 'They go through the statement of changes in equity.', 'Chúng nằm ở báo cáo thay đổi vốn chủ sở hữu.'],
    [0, 'Goodwill impairment is charged to the non-controlling interest when it is measured at its share of net assets', 'Suy giảm goodwill được phân bổ cho NCI khi NCI đo theo tỷ lệ tài sản thuần', 'Under that method all the goodwill belongs to the parent.', 'Theo phương pháp đó toàn bộ goodwill thuộc công ty mẹ.']
  ]);
  F('D3', [
    [1, 'On loss of control the non-controlling interest is removed from the group accounts', 'Khi mất quyền kiểm soát, NCI được loại khỏi BCTC hợp nhất'],
    [1, 'The gain in the parent\'s own accounts is proceeds less the cost of the investment', 'Lãi trên BCTC riêng của mẹ là tiền thu trừ giá gốc khoản đầu tư'],
    [1, 'The subsidiary\'s results are included up to the date of disposal', 'Kết quả công ty con được tính đến ngày bán'],
    [1, 'Goodwill still carried at the date of sale is part of what is given up', 'Goodwill còn lại tại ngày bán là một phần giá trị đã chuyển giao'],
    [0, 'The group gain and the parent\'s own gain are normally equal', 'Lãi của tập đoàn và lãi riêng của mẹ thường bằng nhau', 'The group has already recorded the subsidiary\'s profits since acquisition.', 'Tập đoàn đã ghi nhận lợi nhuận của công ty con từ ngày mua.'],
    [0, 'A subsidiary sold in the year is left out of the whole year\'s results', 'Công ty con bán trong năm bị loại khỏi kết quả cả năm', 'It is included until control is lost.', 'Vẫn tính đến ngày mất quyền kiểm soát.'],
    [0, 'Tax on the gain is always part of the calculation of goodwill', 'Thuế trên khoản lãi luôn nằm trong phép tính goodwill', 'Tax is part of the tax charge. Goodwill was fixed at acquisition.', 'Thuế nằm trong chi phí thuế. Goodwill đã xác định khi mua.'],
    [0, 'Every subsidiary sold is a discontinued operation', 'Mọi công ty con đã bán đều là hoạt động chấm dứt', 'Only if it is a separate major line of business or area.', 'Chỉ khi là mảng kinh doanh hoặc khu vực chính riêng biệt.']
  ]);
  F('D4', [
    [1, 'Holding 20% to 50% of votes usually points to significant influence', 'Nắm 20% đến 50% quyền biểu quyết thường cho thấy ảnh hưởng đáng kể'],
    [1, 'Balances owed by an associate stay in the group statement of financial position', 'Số dư phải thu từ công ty liên kết vẫn nằm trên BCTHTC hợp nhất'],
    [1, 'Under IFRS 18 the share of an associate\'s profit is in the investing category', 'Theo IFRS 18, phần lãi từ công ty liên kết thuộc nhóm đầu tư'],
    [1, 'A seat on the board can be evidence of significant influence', 'Có ghế trong hội đồng quản trị là bằng chứng ảnh hưởng đáng kể'],
    [1, 'The investment in an associate is one line in non-current assets', 'Đầu tư vào công ty liên kết là một dòng trong tài sản dài hạn'],
    [0, 'Goodwill of an associate is shown together with goodwill of subsidiaries', 'Goodwill của công ty liên kết trình bày chung với goodwill công ty con', 'It stays inside the carrying amount of the investment.', 'Nó nằm trong giá trị khoản đầu tư.'],
    [0, 'The group adds its share of each asset of the associate', 'Tập đoàn cộng phần của mình trong từng tài sản của công ty liên kết', 'The equity method uses one line, not line-by-line addition.', 'Phương pháp vốn chủ dùng một dòng, không cộng từng dòng.'],
    [0, 'Dividends received from an associate are income in the group accounts', 'Cổ tức nhận từ công ty liên kết là thu nhập trên BCTC hợp nhất', 'They reduce the investment.', 'Chúng làm giảm khoản đầu tư.'],
    [0, 'An associate has a non-controlling interest in the group accounts', 'Công ty liên kết có NCI trên BCTC hợp nhất', 'Non-controlling interest arises only for subsidiaries.', 'NCI chỉ có với công ty con.']
  ]);
  F('D5', [
    [1, 'IFRS 18 requires a subtotal for operating profit', 'IFRS 18 yêu cầu dòng cộng lợi nhuận hoạt động'],
    [1, 'Operating is the residual category in the statement of profit or loss', 'Nhóm hoạt động là nhóm còn lại trong báo cáo lãi lỗ'],
    [1, 'Interest on a bank loan is in the financing category', 'Lãi vay ngân hàng thuộc nhóm tài chính'],
    [1, 'Dividends paid are shown in the statement of changes in equity', 'Cổ tức đã trả nằm ở báo cáo thay đổi vốn chủ sở hữu'],
    [1, 'A loan due within 12 months is current even if the company plans to refinance it later', 'Khoản vay đến hạn trong 12 tháng là ngắn hạn dù công ty dự định tái cấp vốn sau đó'],
    [1, 'Management-defined performance measures are reconciled in a note', 'Thước đo hiệu quả do ban giám đốc tự đặt phải được đối chiếu trong thuyết minh'],
    [0, 'An unusual loss can be shown as an extraordinary item below tax', 'Khoản lỗ bất thường được trình bày là khoản mục đặc biệt sau thuế', 'Extraordinary items are not allowed.', 'Không được có khoản mục đặc biệt.'],
    [0, 'Interest received on spare cash is always operating', 'Lãi tiền gửi nhàn rỗi luôn thuộc nhóm hoạt động', 'For most companies it is investing.', 'Với đa số công ty là nhóm đầu tư.'],
    [0, 'A group of immaterial items must each be shown on its own line', 'Các khoản không trọng yếu phải trình bày từng dòng riêng', 'Small similar items are aggregated.', 'Các khoản nhỏ tương tự được gộp lại.'],
    [0, 'A revaluation surplus is part of profit for the year', 'Thặng dư đánh giá lại là một phần lợi nhuận trong năm', 'It is other comprehensive income.', 'Nó thuộc thu nhập toàn diện khác.'],
    [0, 'Showing comparative figures is optional', 'Trình bày số liệu so sánh là tùy chọn', 'Comparatives are required for amounts in the statements.', 'Bắt buộc có số so sánh.']
  ]);
  F('D6', [
    [1, 'A bonus issue does not appear in the statement of cash flows', 'Phát hành cổ phiếu thưởng không xuất hiện trên báo cáo lưu chuyển tiền tệ'],
    [1, 'The direct and indirect methods give the same operating cash flow', 'Phương pháp trực tiếp và gián tiếp cho cùng dòng tiền hoạt động'],
    [1, 'A fall in inventory is added to operating profit', 'Tồn kho giảm được cộng vào lợi nhuận hoạt động'],
    [1, 'Proceeds of a share issue are financing', 'Tiền phát hành cổ phiếu là hoạt động tài chính'],
    [1, 'A new right-of-use asset is a non-cash addition', 'Tài sản quyền sử dụng mới là khoản tăng không bằng tiền'],
    [1, 'Dividends received are investing for most companies', 'Cổ tức nhận được thuộc hoạt động đầu tư với đa số công ty'],
    [0, 'A profitable company always has positive operating cash flow', 'Công ty có lãi luôn có dòng tiền hoạt động dương', 'Working capital can absorb the cash.', 'Vốn lưu động có thể hút hết tiền.'],
    [0, 'The gain on selling a machine is an investing cash flow', 'Khoản lãi khi bán máy là dòng tiền đầu tư', 'The proceeds are the cash flow. The gain is an adjustment in operating.', 'Dòng tiền là số tiền thu được. Khoản lãi chỉ là điều chỉnh ở phần hoạt động.'],
    [0, 'An increase in payables is deducted', 'Phải trả tăng thì trừ đi', 'It is added, because cash has not yet been paid.', 'Phải cộng, vì chưa trả tiền.'],
    [0, 'A revaluation gain is an investing inflow', 'Lãi đánh giá lại là dòng tiền vào của hoạt động đầu tư', 'No cash moves.', 'Không có tiền phát sinh.'],
    [0, 'Moving cash into a 30-day deposit is an investing outflow', 'Chuyển tiền sang tiền gửi 30 ngày là dòng ra đầu tư', 'It is a move within cash and cash equivalents.', 'Đó là dịch chuyển trong tiền và tương đương tiền.']
  ]);

  /* ---------- Sorting banks ---------- */
  G('B1', { one: ['How is this cost treated?', 'Chi phí này được xử lý thế nào?'], many: ['Which of these costs are', 'Những chi phí nào sau đây là'], cats: { cap: ['added to the cost of the asset', 'cộng vào nguyên giá'], exp: ['an expense', 'chi phí trong kỳ'] }, items: [
    ['cap', 'Import duty on a new machine', 'Thuế nhập khẩu máy mới', 'It is needed to bring the asset to the site.', 'Cần thiết để đưa tài sản về nơi sử dụng.'], ['cap', 'Site preparation before installation', 'Chuẩn bị mặt bằng trước khi lắp đặt', 'It is directly attributable.', 'Là chi phí liên quan trực tiếp.'], ['cap', 'Architect\'s fees for a new building', 'Phí kiến trúc sư cho tòa nhà mới', 'Professional fees for construction are directly attributable.', 'Phí chuyên môn cho xây dựng liên quan trực tiếp.'], ['cap', 'Replacing a furnace lining that is a separate component', 'Thay lớp lót lò là một bộ phận riêng', 'A new component is capitalised and the old one is removed.', 'Bộ phận mới được vốn hóa, bộ phận cũ bị ghi giảm.'], ['cap', 'An extension that adds capacity', 'Mở rộng làm tăng công suất', 'It brings extra future benefits.', 'Đem lại thêm lợi ích tương lai.'],
    ['exp', 'A three-year maintenance contract', 'Hợp đồng bảo trì ba năm', 'Servicing is spread as an expense over the three years.', 'Bảo trì được phân bổ vào chi phí trong ba năm.'], ['exp', 'Repainting a factory wall', 'Sơn lại tường nhà máy', 'It keeps the asset in its present condition.', 'Chỉ duy trì tình trạng hiện tại.'], ['exp', 'Launch party for a new plant', 'Tiệc khai trương nhà máy', 'It is not needed to make the asset work.', 'Không cần thiết để tài sản hoạt động.'], ['exp', 'Wages lost through an installation mistake', 'Tiền lương lãng phí do lắp đặt sai', 'Abnormal costs are expensed.', 'Chi phí bất thường ghi vào chi phí.'], ['exp', 'Training operators', 'Đào tạo thợ vận hành', 'Staff are not controlled by the entity.', 'Doanh nghiệp không kiểm soát nhân viên.']] });
  G('B2', { one: ['How is this item treated?', 'Khoản này được xử lý thế nào?'], many: ['Which of these are', 'Những khoản nào sau đây là'], cats: { asset: ['recognised as an intangible asset', 'ghi nhận là tài sản vô hình'], exp: ['expensed or not recognised', 'ghi vào chi phí hoặc không ghi nhận'] }, items: [
    ['asset', 'A patent bought from an inventor', 'Bằng sáng chế mua của nhà phát minh', 'It is purchased, so cost is reliable.', 'Được mua nên giá gốc đáng tin cậy.'], ['asset', 'A software licence bought for five years', 'Bản quyền phần mềm mua dùng năm năm', 'It is separable and controlled.', 'Tách riêng được và có kiểm soát.'], ['asset', 'Development costs after all the criteria are met', 'Chi phí phát triển sau khi đủ mọi tiêu chí', 'Capitalisation is then required.', 'Khi đó bắt buộc vốn hóa.'], ['asset', 'A customer list bought with a subsidiary', 'Danh sách khách hàng có được khi mua công ty con', 'Acquired in a business combination, it is identified separately.', 'Có được khi hợp nhất nên ghi nhận riêng.'],
    ['exp', 'Costs of comparing possible materials', 'Chi phí so sánh các vật liệu khả thi', 'This is research.', 'Đây là nghiên cứu.'], ['exp', 'A brand the company built itself', 'Thương hiệu công ty tự xây dựng', 'Its cost cannot be separated from running the business.', 'Không tách được chi phí khỏi hoạt động chung.'], ['exp', 'A campaign to launch a product', 'Chiến dịch ra mắt sản phẩm', 'Promotion is always an expense.', 'Quảng bá luôn là chi phí.'], ['exp', 'Costs of opening a new branch', 'Chi phí khai trương chi nhánh mới', 'Start-up costs are expensed.', 'Chi phí thành lập ghi vào chi phí.'], ['exp', 'Development costs before the product was shown to be feasible', 'Chi phí phát triển trước khi chứng minh khả thi', 'The criteria were not yet met.', 'Chưa đủ tiêu chí.']] });
  G('B3', { one: ['What kind of indicator is this?', 'Đây là loại dấu hiệu nào?'], many: ['Which of these are', 'Những dấu hiệu nào sau đây là'], cats: { ext: ['external indicators of impairment', 'dấu hiệu suy giảm từ bên ngoài'], int: ['internal indicators of impairment', 'dấu hiệu suy giảm từ bên trong'], no: ['not indicators of impairment', 'không phải dấu hiệu suy giảm'] }, items: [
    ['ext', 'Market interest rates have risen sharply', 'Lãi suất thị trường tăng mạnh', 'A higher discount rate lowers value in use.', 'Lãi suất chiết khấu cao làm giảm giá trị sử dụng.'], ['ext', 'A new law bans the product the machine makes', 'Luật mới cấm sản phẩm do máy làm ra', 'The legal environment has turned against the asset.', 'Môi trường pháp lý bất lợi cho tài sản.'], ['ext', 'Net assets are above the company\'s market value', 'Tài sản thuần cao hơn giá trị vốn hóa thị trường', 'The market thinks the assets are worth less.', 'Thị trường cho rằng tài sản kém giá trị hơn.'],
    ['int', 'The machine was damaged by water', 'Máy bị hỏng do ngập nước', 'Physical damage is internal evidence.', 'Hư hỏng vật chất là bằng chứng nội bộ.'], ['int', 'The factory is to be closed next year', 'Nhà máy sẽ đóng cửa năm sau', 'Plans to stop using an asset count.', 'Kế hoạch ngừng dùng là một dấu hiệu.'], ['int', 'The branch earns much less than budgeted', 'Chi nhánh lãi thấp hơn nhiều so với dự toán', 'Internal reports show weak performance.', 'Báo cáo nội bộ cho thấy kết quả kém.'],
    ['no', 'The asset has been depreciated as planned', 'Tài sản khấu hao đúng kế hoạch', 'Normal depreciation is expected.', 'Khấu hao bình thường là điều dự kiến.'], ['no', 'The company has repaid a loan', 'Công ty đã trả một khoản vay', 'It says nothing about the asset.', 'Không nói gì về tài sản.'], ['no', 'Demand for the product is growing', 'Nhu cầu sản phẩm đang tăng', 'This points the other way.', 'Điều này cho thấy ngược lại.']] });
  G('B4', { one: ['When is this revenue recognised?', 'Doanh thu này được ghi nhận khi nào?'], many: ['For which of these is revenue recognised', 'Trường hợp nào doanh thu được ghi nhận'], cats: { over: ['over time', 'theo thời gian'], point: ['at a point in time', 'tại một thời điểm'] }, items: [
    ['over', 'Weekly office cleaning for a year', 'Dọn văn phòng hằng tuần trong một năm', 'The customer receives the benefit as the work is done.', 'Khách nhận lợi ích ngay khi thực hiện.'], ['over', 'Building an extension on the customer\'s own land', 'Xây phần mở rộng trên đất của khách', 'The customer controls the asset as it is built.', 'Khách kiểm soát tài sản trong lúc xây.'], ['over', 'A made-to-order satellite with payment due for work to date', 'Vệ tinh đặt riêng, được trả tiền theo phần đã làm', 'No alternative use and a right to payment.', 'Không có công dụng khác và có quyền được thanh toán.'], ['over', 'A 12-month software support line', 'Dịch vụ hỗ trợ phần mềm 12 tháng', 'Support is used as it is given.', 'Hỗ trợ được dùng ngay khi cung cấp.'],
    ['point', 'Selling a sofa delivered next week', 'Bán ghế sofa giao tuần sau', 'Control passes on delivery.', 'Quyền kiểm soát chuyển khi giao hàng.'], ['point', 'Standard machines made for stock', 'Máy tiêu chuẩn sản xuất để tồn kho', 'They can be sold to anyone.', 'Có thể bán cho bất kỳ ai.'], ['point', 'Phone sold in a shop', 'Điện thoại bán tại cửa hàng', 'Control passes at the till.', 'Quyền kiểm soát chuyển tại quầy.'], ['point', 'Goods on consignment sold to a shopper', 'Hàng ký gửi bán cho người mua', 'Revenue arises when the final customer buys.', 'Doanh thu phát sinh khi khách cuối mua hàng.']] });
  G('B6', { one: ['How is this instrument classified by the company that holds or issues it?', 'Công cụ này được phân loại thế nào?'], many: ['Which of these are normally', 'Những khoản nào sau đây thường là'], cats: { am: ['measured at amortised cost', 'đo theo giá trị phân bổ'], fv: ['measured at fair value', 'đo theo giá trị hợp lý'], eq: ['equity of the issuer', 'vốn chủ sở hữu của bên phát hành'] }, items: [
    ['am', 'Trade receivables', 'Phải thu khách hàng', 'Held to collect cash.', 'Giữ để thu tiền.'], ['am', 'A bank loan the company owes', 'Khoản vay ngân hàng của công ty', 'Ordinary borrowing.', 'Khoản vay thông thường.'], ['am', 'Bonds bought to hold and collect interest and principal', 'Trái phiếu mua để giữ thu lãi và gốc', 'Both the business model and cash flow tests are met.', 'Đạt cả kiểm tra mô hình kinh doanh và dòng tiền.'],
    ['fv', 'Shares bought to resell soon', 'Cổ phiếu mua để bán lại sớm', 'Held for trading.', 'Nắm giữ để kinh doanh.'], ['fv', 'A 5% holding in a listed company', 'Khoản nắm 5% công ty niêm yết', 'Equity investments are at fair value.', 'Đầu tư vốn đo theo giá trị hợp lý.'], ['fv', 'A derivative contract', 'Hợp đồng phái sinh', 'Derivatives are at fair value.', 'Phái sinh đo theo giá trị hợp lý.'],
    ['eq', 'Ordinary shares issued', 'Cổ phiếu phổ thông đã phát hành', 'No obligation to pay cash.', 'Không có nghĩa vụ trả tiền.'], ['eq', 'Irredeemable preference shares with optional dividends', 'Cổ phiếu ưu đãi không hoàn lại, cổ tức tùy ý', 'There is no contractual obligation.', 'Không có nghĩa vụ theo hợp đồng.'], ['eq', 'The conversion option inside a convertible bond', 'Quyền chuyển đổi trong trái phiếu chuyển đổi', 'It will be settled in a fixed number of shares.', 'Sẽ được thanh toán bằng số cổ phiếu cố định.']] });
  G('B8', { one: ['How should this be reported?', 'Khoản này được báo cáo thế nào?'], many: ['Which of these need', 'Trường hợp nào sau đây cần'], cats: { prov: ['a provision or adjustment', 'lập dự phòng hoặc điều chỉnh'], note: ['disclosure only', 'chỉ thuyết minh'], none: ['nothing at all', 'không làm gì'] }, items: [
    ['prov', 'Lawyers say the company will probably lose a claim from this year', 'Luật sư nói công ty có khả năng thua vụ kiện phát sinh năm nay', 'Present obligation and probable payment.', 'Nghĩa vụ hiện tại và có khả năng phải trả.'], ['prov', 'A customer who owed money at the year end goes bankrupt in January', 'Khách còn nợ cuối năm phá sản vào tháng 1', 'It gives evidence about the year-end debt.', 'Là bằng chứng về khoản nợ cuối năm.'], ['prov', 'Goods sold with a one-year repair promise', 'Hàng bán kèm cam kết sửa chữa một năm', 'The sale creates the obligation.', 'Việc bán hàng tạo ra nghĩa vụ.'],
    ['note', 'A claim against the company that it will possibly lose', 'Vụ kiện công ty có thể thua nhưng ít chắc chắn', 'A contingent liability.', 'Nợ tiềm tàng.'], ['note', 'A major flood in February after a December year end', 'Trận lụt lớn tháng 2 sau năm tài chính tháng 12', 'A material non-adjusting event.', 'Sự kiện trọng yếu không cần điều chỉnh.'], ['note', 'A claim by the company that it will probably win', 'Vụ kiện công ty khởi kiện và có khả năng thắng', 'A contingent asset is disclosed when probable.', 'Tài sản tiềm tàng thuyết minh khi có khả năng.'],
    ['none', 'A threatened claim that lawyers call remote', 'Lời đe dọa kiện mà luật sư cho là rất khó xảy ra', 'Remote items are ignored.', 'Khả năng rất thấp thì bỏ qua.'], ['none', 'Losses the company expects to make next year', 'Khoản lỗ dự kiến của năm sau', 'Future operating losses are not obligations.', 'Lỗ hoạt động tương lai không phải nghĩa vụ.'], ['none', 'A repaint of the shop planned for next year', 'Kế hoạch sơn lại cửa hàng năm sau', 'The company can still avoid it.', 'Công ty vẫn tránh được.']] });
  G('B9', { one: ['Is this part of the cost of inventory?', 'Khoản này có nằm trong giá gốc tồn kho không?'], many: ['Which of these are', 'Những khoản nào sau đây là'], cats: { yes: ['part of the cost of inventory', 'một phần giá gốc tồn kho'], no: ['expensed', 'ghi vào chi phí'] }, items: [
    ['yes', 'Carriage inwards', 'Chi phí vận chuyển mua hàng', 'It brings goods to their location.', 'Để đưa hàng về nơi hiện tại.'], ['yes', 'Direct labour', 'Nhân công trực tiếp', 'A conversion cost.', 'Chi phí chế biến.'], ['yes', 'Factory rent at normal capacity', 'Tiền thuê xưởng theo công suất bình thường', 'A fixed production overhead.', 'Chi phí sản xuất chung cố định.'], ['yes', 'Import duty that cannot be recovered', 'Thuế nhập khẩu không được hoàn', 'A cost of purchase.', 'Chi phí mua.'],
    ['no', 'Carriage outwards', 'Chi phí vận chuyển bán hàng', 'A selling cost.', 'Chi phí bán hàng.'], ['no', 'Sales team pay', 'Lương nhân viên bán hàng', 'A selling cost.', 'Chi phí bán hàng.'], ['no', 'Unused factory capacity in a slow month', 'Công suất nhàn rỗi tháng ít việc', 'Idle capacity is expensed.', 'Công suất nhàn rỗi ghi vào chi phí.'], ['no', 'Finished goods warehouse', 'Kho thành phẩm', 'Storage after production is expensed.', 'Lưu kho sau sản xuất là chi phí.']] });
  G('B11', { one: ['What kind of change is this?', 'Đây là loại thay đổi nào?'], many: ['Which of these are', 'Những trường hợp nào sau đây là'], cats: { pol: ['a change of accounting policy', 'thay đổi chính sách kế toán'], est: ['a change of accounting estimate', 'thay đổi ước tính kế toán'], err: ['a prior period error', 'sai sót kỳ trước'] }, items: [
    ['pol', 'Starting to revalue land that was held at cost', 'Bắt đầu đánh giá lại đất trước đây theo giá gốc', 'The measurement basis changes. IAS 16 has its own rules for this first change.', 'Cơ sở đo lường thay đổi. IAS 16 có quy định riêng cho lần đầu.'], ['pol', 'Moving from FIFO to weighted average for inventory', 'Chuyển từ FIFO sang bình quân gia quyền', 'The cost formula is a policy.', 'Công thức tính giá là chính sách.'], ['pol', 'Investment property moves from cost to fair value', 'Bất động sản đầu tư chuyển từ giá gốc sang giá trị hợp lý', 'The measurement basis changes.', 'Cơ sở đo lường thay đổi.'],
    ['est', 'A machine\'s life is cut from 10 to 7 years', 'Thời gian dùng máy giảm từ 10 xuống 7 năm', 'New information about useful life.', 'Có thông tin mới về thời gian hữu ích.'], ['est', 'The warranty provision rate rises to 4%', 'Tỷ lệ dự phòng bảo hành tăng lên 4%', 'A new judgement of an amount.', 'Đánh giá mới về số tiền.'], ['est', 'Straight-line depreciation becomes reducing balance', 'Khấu hao đường thẳng đổi sang số dư giảm dần', 'IAS 16 treats the method as an estimate.', 'IAS 16 coi phương pháp là ước tính.'],
    ['err', 'Last year\'s stock sheets were added up wrongly', 'Năm trước cộng sai phiếu kiểm kê', 'Reliable information was available then.', 'Khi đó đã có thông tin đáng tin cậy.'], ['err', 'A warehouse was left out of last year\'s count', 'Bỏ sót một kho khi kiểm kê năm trước', 'It should have been included.', 'Đáng lẽ phải tính vào.'], ['err', 'Sales of January were booked in the previous December', 'Doanh thu tháng 1 ghi vào tháng 12 năm trước', 'A cut-off mistake.', 'Sai niên độ.']] });
  G('B13', { one: ['Is this item monetary?', 'Khoản này có phải tiền tệ không?'], many: ['Which of these foreign currency items are', 'Những khoản ngoại tệ nào sau đây là'], cats: { mon: ['retranslated at the closing rate', 'quy đổi lại theo tỷ giá cuối kỳ'], non: ['kept at the rate on the transaction date', 'giữ tỷ giá ngày giao dịch'] }, items: [
    ['mon', 'Trade payable in dollars', 'Phải trả người bán bằng đô la', 'It will be settled in money.', 'Sẽ thanh toán bằng tiền.'], ['mon', 'Euro bank account', 'Tài khoản ngân hàng bằng euro', 'Money itself.', 'Chính là tiền.'], ['mon', 'Loan in yen', 'Khoản vay bằng yên', 'A fixed amount of money is owed.', 'Nợ một số tiền cố định.'], ['mon', 'Export receivable in pounds', 'Phải thu xuất khẩu bằng bảng Anh', 'Money will be received.', 'Sẽ nhận bằng tiền.'],
    ['non', 'Machine bought from abroad, held at cost', 'Máy mua nước ngoài, theo giá gốc', 'A non-monetary asset.', 'Tài sản phi tiền tệ.'], ['non', 'Inventory bought in euros', 'Tồn kho mua bằng euro', 'Non-monetary at cost.', 'Phi tiền tệ theo giá gốc.'], ['non', 'Deposit paid for equipment', 'Tiền đặt cọc mua thiết bị', 'It will be settled in goods.', 'Sẽ nhận bằng hàng.'], ['non', 'Share capital raised abroad', 'Vốn cổ phần huy động nước ngoài', 'Equity is not retranslated.', 'Vốn không quy đổi lại.']] });
  G('C1', { one: ['Which group does this ratio belong to?', 'Tỷ số này thuộc nhóm nào?'], many: ['Which of these ratios measure', 'Những tỷ số nào sau đây đo'], cats: { prof: ['profitability', 'khả năng sinh lời'], liq: ['liquidity and working capital', 'thanh khoản và vốn lưu động'], gear: ['long-term finance and risk', 'cơ cấu vốn và rủi ro'], inv: ['investor returns', 'lợi ích nhà đầu tư'] }, items: [
    ['prof', 'Gross profit margin', 'Biên lợi nhuận gộp', 'Profit against sales.', 'Lợi nhuận so với doanh thu.'], ['prof', 'Return on capital employed', 'ROCE', 'Profit against capital.', 'Lợi nhuận so với vốn.'], ['prof', 'Operating profit margin', 'Biên lợi nhuận hoạt động', 'Profit against sales.', 'Lợi nhuận so với doanh thu.'],
    ['liq', 'Current ratio', 'Hệ số thanh toán hiện hành', 'Can short-term debts be paid?', 'Có trả được nợ ngắn hạn không?'], ['liq', 'Receivables collection period', 'Kỳ thu tiền', 'Speed of collecting cash.', 'Tốc độ thu tiền.'], ['liq', 'Inventory days', 'Số ngày tồn kho', 'Speed of selling goods.', 'Tốc độ bán hàng.'],
    ['gear', 'Interest cover', 'Khả năng trả lãi', 'Can profit pay the interest?', 'Lợi nhuận có đủ trả lãi không?'], ['gear', 'Debt to equity', 'Nợ vay trên vốn chủ', 'Share of borrowed finance.', 'Tỷ trọng vốn vay.'],
    ['inv', 'P/E ratio', 'P/E', 'Price against earnings per share.', 'Giá so với EPS.'], ['inv', 'Dividend yield', 'Tỷ suất cổ tức', 'Dividend against price.', 'Cổ tức so với giá.'], ['inv', 'Dividend cover', 'Hệ số chi trả cổ tức', 'Earnings against dividend.', 'Lợi nhuận so với cổ tức.']] });
  G('C2', { one: ['Under IAS 24, is this a related party of the company?', 'Theo IAS 24, đây có phải bên liên quan của công ty không?'], many: ['Under IAS 24, which of these are', 'Theo IAS 24, những đối tượng nào sau đây là'], cats: { yes: ['related parties', 'bên liên quan'], no: ['not related parties', 'không phải bên liên quan'] }, items: [
    ['yes', 'The finance director', 'Giám đốc tài chính', 'Key management.', 'Nhân sự quản lý chủ chốt.'], ['yes', 'The chief executive\'s wife or husband', 'Vợ hoặc chồng của tổng giám đốc', 'Close family of key management.', 'Người thân của quản lý chủ chốt.'], ['yes', 'A fellow subsidiary of the same parent', 'Công ty con khác cùng công ty mẹ', 'Members of one group.', 'Cùng một tập đoàn.'], ['yes', 'An associate of the company', 'Công ty liên kết của công ty', 'Significant influence.', 'Có ảnh hưởng đáng kể.'],
    ['no', 'The company\'s bank', 'Ngân hàng của công ty', 'Providers of finance are excluded.', 'Bên cung cấp vốn được loại trừ.'], ['no', 'A customer that buys 40% of output', 'Khách hàng mua 40% sản lượng', 'Dependence alone is not enough.', 'Chỉ phụ thuộc thì chưa đủ.'], ['no', 'The electricity supplier', 'Công ty điện lực', 'Public utilities are excluded.', 'Đơn vị tiện ích công được loại trừ.'], ['no', 'A trade union', 'Công đoàn', 'Excluded in normal dealings.', 'Loại trừ trong giao dịch bình thường.']] });
  G('C3', { one: ['Which of the 3Es does this measure?', 'Thước đo này thuộc chữ E nào trong 3E?'], many: ['Which of these measure', 'Những thước đo nào sau đây đo'], cats: { econ: ['economy', 'tính tiết kiệm'], eff: ['efficiency', 'hiệu suất'], effe: ['effectiveness', 'hiệu lực'] }, items: [
    ['econ', 'Price paid for each box of gloves', 'Giá mua mỗi hộp găng tay', 'Cost of inputs.', 'Chi phí đầu vào.'], ['econ', 'Hourly pay of agency nurses', 'Tiền công giờ của y tá thuê ngoài', 'Cost of inputs.', 'Chi phí đầu vào.'], ['econ', 'Rent per square metre of the clinic', 'Tiền thuê mỗi mét vuông phòng khám', 'Cost of inputs.', 'Chi phí đầu vào.'],
    ['eff', 'Patients seen per doctor per day', 'Số bệnh nhân mỗi bác sĩ mỗi ngày', 'Output per input.', 'Đầu ra trên mỗi đầu vào.'], ['eff', 'Cost per pupil taught', 'Chi phí cho mỗi học sinh', 'Input per output.', 'Đầu vào trên mỗi đầu ra.'], ['eff', 'Bed occupancy rate', 'Tỷ lệ sử dụng giường bệnh', 'Use made of resources.', 'Mức sử dụng nguồn lực.'],
    ['effe', 'Share of patients who recover', 'Tỷ lệ bệnh nhân hồi phục', 'Were the aims met?', 'Có đạt mục tiêu không?'], ['effe', 'Exam pass rate of a school', 'Tỷ lệ đỗ của trường học', 'Were the aims met?', 'Có đạt mục tiêu không?'], ['effe', 'Fall in road deaths after a safety plan', 'Số ca tử vong giao thông giảm sau kế hoạch an toàn', 'Were the aims met?', 'Có đạt mục tiêu không?']] });
  G('D4', { one: ['How is this investment treated in the group accounts?', 'Khoản đầu tư này được xử lý thế nào trên BCTC hợp nhất?'], many: ['Which of these investments are', 'Những khoản đầu tư nào sau đây được'], cats: { sub: ['consolidated line by line', 'hợp nhất từng dòng'], ass: ['accounted for by the equity method', 'dùng phương pháp vốn chủ sở hữu'], fin: ['a financial asset under IFRS 9', 'ghi là tài sản tài chính theo IFRS 9'] }, items: [
    ['sub', '70% of the ordinary shares', 'Nắm 70% cổ phiếu phổ thông', 'Majority of votes gives control.', 'Đa số phiếu cho quyền kiểm soát.'], ['sub', '45% of the shares and the right to appoint most directors', 'Nắm 45% và có quyền bổ nhiệm đa số thành viên hội đồng quản trị', 'Control through the board.', 'Kiểm soát qua hội đồng quản trị.'], ['sub', '48% of the shares and an agreement giving 5% more votes', 'Nắm 48% và thỏa thuận có thêm 5% phiếu', 'More than half the votes in total.', 'Tổng cộng hơn nửa số phiếu.'],
    ['ass', '30% of the shares and one board seat', 'Nắm 30% và một ghế trong hội đồng quản trị', 'Significant influence.', 'Ảnh hưởng đáng kể.'], ['ass', '25% of the shares, no other links', 'Nắm 25%, không có quan hệ khác', 'Significant influence is presumed.', 'Mặc định có ảnh hưởng đáng kể.'], ['ass', 'A 50:50 joint venture company', 'Công ty liên doanh 50:50', 'IFRS 11 also uses the equity method.', 'IFRS 11 cũng dùng phương pháp vốn chủ.'],
    ['fin', '6% of a listed company', 'Nắm 6% công ty niêm yết', 'No influence.', 'Không có ảnh hưởng.'], ['fin', '10% of a supplier, no board seat', 'Nắm 10% nhà cung cấp, không có ghế', 'Below 20% with no other power.', 'Dưới 20% và không có quyền khác.'], ['fin', 'Shares held for quick resale', 'Cổ phiếu giữ để bán nhanh', 'Held for trading.', 'Nắm giữ để kinh doanh.']] });
  G('D5', { one: ['Under IFRS 18, which category does this belong to for a manufacturer?', 'Theo IFRS 18, khoản này của công ty sản xuất thuộc nhóm nào?'], many: ['For a manufacturer under IFRS 18, which of these are in the category', 'Theo IFRS 18, với công ty sản xuất, khoản nào thuộc nhóm'], cats: { op: ['operating', 'hoạt động'], iv: ['investing', 'đầu tư'], fi: ['financing', 'tài chính'], tx: ['income taxes', 'thuế thu nhập'] }, items: [
    ['op', 'Cost of sales', 'Giá vốn hàng bán', 'Main business.', 'Hoạt động chính.'], ['op', 'Restructuring costs', 'Chi phí tái cơ cấu', 'Unusual costs still belong in the residual category.', 'Chi phí bất thường vẫn thuộc nhóm còn lại.'], ['op', 'Gain on selling an old lorry', 'Lãi bán xe tải cũ', 'The lorry was used in operations.', 'Xe dùng cho hoạt động kinh doanh.'], ['op', 'Impairment of a factory', 'Suy giảm giá trị nhà máy', 'The factory is used in operations.', 'Nhà máy dùng cho hoạt động kinh doanh.'],
    ['iv', 'Share of profit of an associate', 'Phần lãi từ công ty liên kết', 'Equity-accounted results are investing.', 'Kết quả theo phương pháp vốn chủ thuộc nhóm đầu tư.'], ['iv', 'Dividends from listed shares', 'Cổ tức từ cổ phiếu niêm yết', 'Return from an asset that earns on its own.', 'Lợi tức từ tài sản tự sinh lời.'], ['iv', 'Interest on a bank deposit', 'Lãi tiền gửi ngân hàng', 'Income from cash and cash equivalents.', 'Thu nhập từ tiền và tương đương tiền.'],
    ['fi', 'Interest on loan notes', 'Lãi trái phiếu phát hành', 'Cost of raising finance.', 'Chi phí huy động vốn.'], ['fi', 'Interest on a lease liability', 'Lãi trên nợ thuê tài sản', 'Interest on other liabilities is financing.', 'Lãi của nợ phải trả khác thuộc nhóm tài chính.'], ['fi', 'Unwinding of the discount on a provision', 'Hoàn nhập chiết khấu dự phòng', 'Interest on other liabilities is financing.', 'Lãi của nợ phải trả khác thuộc nhóm tài chính.'],
    ['tx', 'Current tax charge', 'Thuế thu nhập hiện hành', 'Within IAS 12.', 'Thuộc IAS 12.'], ['tx', 'Increase in deferred tax through profit or loss', 'Tăng thuế hoãn lại qua lãi lỗ', 'Within IAS 12.', 'Thuộc IAS 12.']] });
  G('D6', { one: ['Where does this appear for a retailer using the indirect method?', 'Khoản này nằm ở đâu với công ty bán lẻ dùng phương pháp gián tiếp?'], many: ['For a retailer, which of these are', 'Với công ty bán lẻ, những khoản nào sau đây là'], cats: { op: ['operating activities', 'hoạt động kinh doanh'], iv: ['investing activities', 'hoạt động đầu tư'], fi: ['financing activities', 'hoạt động tài chính'], no: ['not in the statement at all', 'không xuất hiện trên báo cáo'] }, items: [
    ['op', 'Income tax paid', 'Thuế thu nhập đã nộp', 'Tax is normally operating.', 'Thuế thường thuộc hoạt động kinh doanh.'], ['op', 'Increase in receivables', 'Phải thu tăng', 'Working capital adjustment.', 'Điều chỉnh vốn lưu động.'], ['op', 'Depreciation added back', 'Khấu hao cộng lại', 'A non-cash expense.', 'Chi phí không bằng tiền.'],
    ['iv', 'Purchase of a shop', 'Mua cửa hàng', 'Buying long-term assets.', 'Mua tài sản dài hạn.'], ['iv', 'Interest received on deposits', 'Lãi tiền gửi đã nhận', 'Received interest is investing under IFRS 18 changes.', 'Theo sửa đổi của IFRS 18, lãi nhận được là đầu tư.'], ['iv', 'Cash from selling a van', 'Tiền bán xe tải', 'Sale of a long-term asset.', 'Bán tài sản dài hạn.'],
    ['fi', 'Loan repaid', 'Trả nợ gốc vay', 'Changes borrowing.', 'Thay đổi nợ vay.'], ['fi', 'Interest paid on a loan', 'Lãi vay đã trả', 'Paid interest is financing under IFRS 18 changes.', 'Theo sửa đổi của IFRS 18, lãi đã trả là tài chính.'], ['fi', 'Dividends paid', 'Cổ tức đã trả', 'A return to owners.', 'Phần trả cho chủ sở hữu.'], ['fi', 'Lease principal repaid', 'Trả gốc nợ thuê', 'Repays a lease liability.', 'Trả nợ thuê tài sản.'],
    ['no', 'Bonus issue of shares', 'Phát hành cổ phiếu thưởng', 'No cash moves.', 'Không phát sinh tiền.'], ['no', 'Revaluation of land', 'Đánh giá lại đất', 'No cash moves.', 'Không phát sinh tiền.'], ['no', 'Debt swapped for shares', 'Chuyển nợ thành cổ phiếu', 'No cash moves.', 'Không phát sinh tiền.']] });
})();
