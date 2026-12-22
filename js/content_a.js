/* PART A — The conceptual and regulatory framework (original content, EN + VI) */
(function () {
  const { S, M, N, U } = FR;
  const $ = U.money;

  FR.topic({
    id: 'A1', region: 'R1', name: ['Conceptual Framework', 'Khuôn khổ khái niệm'], std: 'Conceptual Framework',
    q: [
      S(['Under the Conceptual Framework, what are the two <b>fundamental</b> qualitative characteristics of useful financial information?', 'Theo Khuôn khổ khái niệm, hai đặc tính chất lượng <b>cơ bản</b> của thông tin tài chính là gì?'],
        [['Relevance and faithful representation', 'Thích hợp và trình bày trung thực'], ['Comparability and timeliness', 'Có thể so sánh và kịp thời'], ['Understandability and verifiability', 'Dễ hiểu và có thể kiểm chứng'], ['Prudence and consistency', 'Thận trọng và nhất quán']],
        ['The fundamental characteristics are relevance and faithful representation. Comparability, verifiability, timeliness and understandability are the four <b>enhancing</b> characteristics.', 'Hai đặc tính cơ bản là thích hợp và trình bày trung thực. Có thể so sánh, có thể kiểm chứng, kịp thời và dễ hiểu là bốn đặc tính <b>nâng cao</b>.']),
      S(['Which of the following is an <b>enhancing</b> qualitative characteristic?', 'Đặc tính nào sau đây là đặc tính chất lượng <b>nâng cao</b>?'],
        [['Comparability', 'Có thể so sánh'], ['Relevance', 'Thích hợp'], ['Faithful representation', 'Trình bày trung thực'], ['Materiality', 'Trọng yếu']],
        ['Comparability is an enhancing characteristic. Materiality is an entity-specific aspect of relevance.', 'Có thể so sánh là đặc tính nâng cao. Trọng yếu là một khía cạnh của tính thích hợp, xét theo từng doanh nghiệp.']),
      S(['How does the Conceptual Framework define an <b>asset</b>?', 'Theo Khuôn khổ khái niệm, <b>tài sản</b> được định nghĩa là gì?'],
        [['A present economic resource controlled by the entity as a result of past events', 'Nguồn lực kinh tế hiện tại do doanh nghiệp kiểm soát, phát sinh từ sự kiện trong quá khứ'], ['Any cash the entity expects to receive in the future', 'Mọi khoản tiền doanh nghiệp dự kiến nhận được trong tương lai'], ['A resource the entity legally owns', 'Nguồn lực doanh nghiệp sở hữu hợp pháp'], ['Expenditure capitalised in the statement of financial position', 'Khoản chi đã được vốn hóa trên bảng cân đối']],
        ['An economic resource is a right that has the potential to produce economic benefits. Control does not require legal ownership.', 'Nguồn lực kinh tế là quyền có tiềm năng tạo ra lợi ích kinh tế. Kiểm soát không đòi hỏi sở hữu pháp lý.']),
      S(['Which is the correct definition of a <b>liability</b>?', 'Đâu là định nghĩa đúng của <b>nợ phải trả</b>?'],
        [['A present obligation to transfer an economic resource as a result of past events', 'Nghĩa vụ hiện tại phải chuyển giao một nguồn lực kinh tế, phát sinh từ sự kiện trong quá khứ'], ['An expense expected to arise next year', 'Khoản chi phí dự kiến phát sinh trong năm tới'], ['An obligation that must be backed by a legally binding contract', 'Nghĩa vụ phải có hợp đồng ràng buộc pháp lý'], ['An amount payable in cash within 12 months', 'Khoản tiền phải trả bằng tiền mặt trong vòng 12 tháng']],
        ['An obligation can be legal or constructive. An intention to spend money in future does not create a liability.', 'Nghĩa vụ có thể là pháp lý hoặc ngầm định. Ý định chi tiêu trong tương lai không tạo ra nợ phải trả.']),
      S(['How is <b>equity</b> defined?', '<b>Vốn chủ sở hữu</b> được định nghĩa là gì?'],
        [['The residual interest in the assets after deducting all liabilities', 'Phần lợi ích còn lại trong tài sản sau khi trừ toàn bộ nợ phải trả'], ['The total amount shareholders have invested', 'Tổng số tiền cổ đông đã góp'], ['The market value of the shares', 'Giá trị thị trường của cổ phiếu'], ['Total retained earnings', 'Tổng lợi nhuận giữ lại']],
        ['Equity is a residual interest, so its amount depends on how assets and liabilities are measured.', 'Vốn chủ sở hữu là lợi ích còn lại. Giá trị của nó phụ thuộc vào cách đo lường tài sản và nợ phải trả.']),
      S(['What is <b>income</b> under the Conceptual Framework?', '<b>Thu nhập</b> theo Khuôn khổ khái niệm là gì?'],
        [['Increases in assets or decreases in liabilities that increase equity, other than contributions from holders of equity claims', 'Sự tăng tài sản hoặc giảm nợ phải trả làm tăng vốn chủ sở hữu, không bao gồm phần góp vốn của chủ sở hữu'], ['All cash received in the period', 'Mọi khoản tiền thu vào trong kỳ'], ['Sales revenue less cost of sales', 'Doanh thu bán hàng trừ giá vốn'], ['An increase in equity from issuing shares', 'Khoản tăng vốn do phát hành cổ phiếu']],
        ['Income excludes contributions from holders of equity claims, such as a share issue.', 'Thu nhập loại trừ các khoản góp vốn từ chủ sở hữu, như phát hành cổ phiếu.']),
      S(['What does <b>neutrality</b> mean?', 'Tính <b>trung lập</b> có nghĩa là gì?'],
        [['Information is without bias in its selection or presentation', 'Thông tin không bị thiên lệch trong việc lựa chọn hoặc trình bày'], ['Information is always measured at market price', 'Thông tin luôn được đo lường theo giá thị trường'], ['Information must not contain estimates', 'Thông tin không được chứa ước tính'], ['Information serves investors only', 'Thông tin chỉ phục vụ nhà đầu tư']],
        ['Neutrality is a component of faithful representation, together with completeness and freedom from error.', 'Trung lập là một thành phần của trình bày trung thực, cùng với đầy đủ và không có sai sót.']),
      S(['How does the 2018 Conceptual Framework describe <b>prudence</b>?', 'Khuôn khổ khái niệm 2018 mô tả <b>tính thận trọng</b> như thế nào?'],
        [['The exercise of caution when making judgements under uncertainty, which supports neutrality', 'Sự cẩn trọng khi đưa ra xét đoán trong điều kiện không chắc chắn, hỗ trợ cho tính trung lập'], ['Always recognise losses early and delay gains', 'Luôn ghi nhận lỗ sớm và trì hoãn ghi nhận lãi'], ['Deliberately understating assets to be safe', 'Cố tình đánh giá thấp tài sản để an toàn'], ['A fundamental qualitative characteristic', 'Một đặc tính chất lượng cơ bản']],
        ['Prudence does not allow assets to be deliberately understated or liabilities overstated, because that would destroy neutrality.', 'Thận trọng không cho phép cố tình đánh giá thấp tài sản hay đánh giá cao nợ phải trả, vì như vậy sẽ làm mất tính trung lập.']),
      S(['What is the underlying assumption of financial statements under the Conceptual Framework?', 'Giả định nền tảng của BCTC theo Khuôn khổ khái niệm là gì?'],
        [['Going concern', 'Hoạt động liên tục'], ['Historical cost', 'Giá gốc'], ['Accruals as required by tax law', 'Dồn tích theo luật thuế'], ['Prudence', 'Tính thận trọng']],
        ['Financial statements are normally prepared on the assumption that the entity will continue in operation for the foreseeable future. If not, another basis is used and disclosed.', 'BCTC thường được lập với giả định doanh nghiệp tiếp tục hoạt động trong tương lai gần. Nếu không, phải lập theo cơ sở khác và thuyết minh.']),
      S(['An entity has decided to close down all its operations within the next few months. On what basis should its financial statements be prepared?', 'Doanh nghiệp đã quyết định ngừng toàn bộ hoạt động trong vài tháng tới. BCTC nên được lập trên cơ sở nào?'],
        [['A break-up basis, with disclosure', 'Cơ sở thanh lý, có thuyết minh'], ['The usual going concern basis', 'Cơ sở hoạt động liên tục như thường lệ'], ['No financial statements are needed', 'Không cần lập BCTC'], ['Historical cost with no disclosure', 'Cơ sở giá gốc, không cần thuyết minh']],
        ['When the going concern assumption is no longer appropriate, assets are measured at the amounts recoverable on break-up.', 'Khi giả định hoạt động liên tục không còn phù hợp, tài sản được đo lường theo giá trị có thể thu hồi khi thanh lý.']),
      S(['Which measurement basis is a <b>current value</b> measure?', 'Cơ sở đo lường nào thuộc nhóm <b>giá trị hiện hành</b>?'],
        [['Fair value', 'Giá trị hợp lý'], ['Historical cost', 'Giá gốc'], ['Amortised cost', 'Chi phí phân bổ'], ['Cost less depreciation', 'Nguyên giá trừ khấu hao']],
        ['Current value measures are fair value, value in use / fulfilment value and current cost. Amortised cost is a historical cost measure.', 'Nhóm giá trị hiện hành gồm giá trị hợp lý, giá trị sử dụng / giá trị thực hiện nghĩa vụ và chi phí hiện hành. Chi phí phân bổ là cách đo theo giá gốc.']),
      S(['Under the 2018 Framework, when is an item <b>recognised</b> in the financial statements?', 'Theo Khuôn khổ 2018, khi nào một khoản mục được <b>ghi nhận</b> trên BCTC?'],
        [['When it meets the definition of an element and recognition gives relevant information and a faithful representation', 'Khi thỏa mãn định nghĩa của một yếu tố và việc ghi nhận cung cấp thông tin thích hợp, trình bày trung thực'], ['When cash flows are 100% certain', 'Khi chắc chắn 100% sẽ có dòng tiền'], ['When an invoice exists', 'Khi có hóa đơn'], ['When the board approves it', 'Khi ban giám đốc phê duyệt']],
        ['The 2018 Framework removed the rigid "probable" test and replaced it with judgement about relevance and faithful representation.', 'Khuôn khổ 2018 bỏ tiêu chí "có khả năng xảy ra" cứng nhắc và thay bằng xét đoán về tính thích hợp và trình bày trung thực.']),
      S(['When is information <b>material</b>?', 'Thông tin được coi là <b>trọng yếu</b> khi nào?'],
        [['When omitting, misstating or obscuring it could reasonably be expected to influence the decisions of primary users', 'Khi việc bỏ sót, trình bày sai hoặc che khuất nó có thể ảnh hưởng hợp lý đến quyết định của người dùng chính'], ['When it exceeds 5% of profit', 'Khi giá trị vượt 5% lợi nhuận'], ['When the auditor asks for it', 'Khi kiểm toán viên yêu cầu'], ['When it involves cash', 'Khi liên quan đến tiền mặt']],
        ['Materiality depends on the nature and/or size of the information for a particular entity. There is no fixed percentage.', 'Trọng yếu xét theo bản chất và/hoặc độ lớn của thông tin, gắn với từng doanh nghiệp. Không có ngưỡng % cố định.']),
      S(['Who are the <b>primary users</b> of general purpose financial reports?', 'Ai là <b>người dùng chính</b> của BCTC mục đích chung?'],
        [['Existing and potential investors, lenders and other creditors', 'Nhà đầu tư, người cho vay và chủ nợ khác hiện tại và tiềm năng'], ['The tax authority', 'Cơ quan thuế'], ['Management', 'Ban giám đốc'], ['Employees and the public', 'Nhân viên và công chúng']],
        ['They cannot require the entity to give them information directly, so they rely on general purpose reports.', 'Họ không thể yêu cầu doanh nghiệp cung cấp thông tin trực tiếp nên phải dựa vào BCTC mục đích chung.']),
      S(['An entity sells inventory to a bank for $1 million and agrees to buy it back in one year for $1.1 million. Applying <b>substance over form</b>, how is this accounted for?', 'Doanh nghiệp bán hàng tồn kho cho ngân hàng giá $1 triệu và cam kết mua lại sau một năm giá $1,1 triệu. Theo nguyên tắc <b>bản chất hơn hình thức</b>, giao dịch này được hạch toán thế nào?'],
        [['As a secured loan: the inventory stays on the books and $100,000 of interest is recognised', 'Khoản vay có đảm bảo; hàng tồn kho vẫn ghi trên sổ; ghi nhận chi phí lãi $100.000'], ['Revenue of $1 million', 'Doanh thu $1 triệu'], ['Revenue of $1 million and a provision of $1.1 million', 'Doanh thu $1 triệu và dự phòng $1,1 triệu'], ['Other income of $100,000', 'Thu nhập khác $100.000']],
        ['The entity keeps the risks and rewards of the inventory, so in substance it has borrowed at 10% interest.', 'Doanh nghiệp vẫn giữ rủi ro và lợi ích của hàng tồn kho, nên bản chất là một khoản vay với chi phí lãi 10%.']),
      M(['Which are components of <b>faithful representation</b>? (Select all that apply)', 'Những thành phần nào tạo nên <b>trình bày trung thực</b>? (Chọn tất cả đáp án đúng)'],
        [['Complete', 'Đầy đủ'], ['Neutral', 'Trung lập'], ['Free from error', 'Không có sai sót']], [['Timely', 'Kịp thời'], ['Comparable', 'Có thể so sánh']],
        ['Faithful representation has three components: complete, neutral and free from error. Timeliness and comparability are enhancing characteristics.', 'Trình bày trung thực gồm ba thành phần: đầy đủ, trung lập và không có sai sót. Kịp thời và có thể so sánh là đặc tính nâng cao.'])
    ]
  });

  FR.topic({
    id: 'A2', region: 'R1', name: ['Regulatory framework', 'Khung pháp lý'], std: 'IFRS Foundation · IAS 8',
    q: [
      S(['Which body issues IFRS Accounting Standards?', 'Tổ chức nào ban hành các chuẩn mực IFRS?'],
        ['IASB (International Accounting Standards Board)', 'IFRS Advisory Council', 'IFAC', 'IOSCO'],
        ['The IASB is the independent standard-setting body of the IFRS Foundation.', 'IASB là cơ quan ban hành chuẩn mực độc lập thuộc IFRS Foundation.']),
      S(['What is the role of the <b>IFRS Interpretations Committee</b>?', 'Vai trò của <b>IFRS Interpretations Committee</b> là gì?'],
        [['To review application issues and develop interpretations (IFRICs) for IASB approval', 'Xem xét các vấn đề áp dụng và xây dựng hướng dẫn giải thích (IFRIC), trình IASB phê duyệt'], ['To appoint IASB members', 'Bổ nhiệm thành viên IASB'], ['To fund the IFRS Foundation', 'Cấp vốn cho IFRS Foundation'], ['To audit how companies apply IFRS', 'Kiểm toán việc áp dụng IFRS tại các công ty']],
        ['The Committee deals with issues that arise when standards are applied. Interpretations take effect once the IASB ratifies them.', 'Ủy ban xử lý các vấn đề phát sinh khi áp dụng chuẩn mực. Hướng dẫn giải thích có hiệu lực sau khi IASB phê chuẩn.']),
      S(['What is the role of the <b>IFRS Advisory Council</b>?', 'Vai trò của <b>IFRS Advisory Council</b> là gì?'],
        [['To advise the IASB and the Trustees on agenda and priorities', 'Tư vấn cho IASB và các Trustees về chương trình nghị sự và thứ tự ưu tiên'], ['To issue standards', 'Ban hành chuẩn mực'], ['To interpret standards', 'Giải thích chuẩn mực'], ['To enforce IFRS', 'Cưỡng chế áp dụng IFRS']],
        ['The Advisory Council is a forum of representatives of stakeholder groups.', 'Advisory Council là diễn đàn tư vấn gồm đại diện các nhóm bên liên quan.']),
      S(['What is the role of the IFRS Foundation <b>Trustees</b>?', 'Vai trò của các <b>Trustees</b> của IFRS Foundation là gì?'],
        [['Governance, oversight, fundraising and appointing IASB members', 'Quản trị, giám sát, huy động tài chính và bổ nhiệm thành viên IASB'], ['Writing draft standards', 'Viết các dự thảo chuẩn mực'], ['Approving each interpretation', 'Phê duyệt từng hướng dẫn giải thích'], ['Auditing financial statements', 'Kiểm toán BCTC']],
        ['The Trustees govern and oversee; they do not write standards themselves.', 'Trustees chịu trách nhiệm quản trị và giám sát; họ không trực tiếp soạn chuẩn mực.']),
      S(['What is the usual order of the <b>due process</b> for a new standard?', 'Thứ tự thông thường của <b>quy trình soạn thảo</b> một chuẩn mực mới là gì?'],
        [['Discussion Paper → Exposure Draft → Standard', 'Tài liệu thảo luận → Dự thảo lấy ý kiến → Chuẩn mực'], ['Exposure Draft → Discussion Paper → Standard', 'Dự thảo → Tài liệu thảo luận → Chuẩn mực'], ['Standard → Exposure Draft → Guidance', 'Chuẩn mực → Dự thảo → Hướng dẫn'], ['Discussion Paper → Standard → Exposure Draft', 'Tài liệu thảo luận → Chuẩn mực → Dự thảo']],
        ['The process usually runs from a discussion paper, through a public exposure draft, to the final standard.', 'Quy trình thường đi từ tài liệu thảo luận, qua dự thảo lấy ý kiến công chúng, đến khi ban hành chuẩn mực.']),
      S(['What is one advantage of a <b>principles-based</b> system such as IFRS?', 'Một ưu điểm của hệ thống chuẩn mực <b>dựa trên nguyên tắc</b> như IFRS là gì?'],
        [['It is harder to structure transactions to get round specific rules', 'Khó thiết kế giao dịch để "né" quy định cụ thể'], ['It removes the need for judgement', 'Loại bỏ hoàn toàn nhu cầu xét đoán'], ['Every company will report identical figures', 'Mọi công ty sẽ cho ra con số giống hệt nhau'], ['No disclosure is required', 'Không cần thuyết minh']],
        ['Principles force entities to consider substance. The downside is that more judgement is needed.', 'Nguyên tắc buộc doanh nghiệp xem xét bản chất. Nhược điểm là cần nhiều xét đoán hơn.']),
      S(['Which is <b>not</b> a benefit of international harmonisation of accounting standards?', 'Lợi ích nào <b>không</b> phải là lợi ích của việc hòa hợp chuẩn mực kế toán quốc tế?'],
        [['It removes the need for accountants to use judgement', 'Loại bỏ hoàn toàn nhu cầu xét đoán của kế toán'], ['Better comparability between countries', 'Tăng khả năng so sánh giữa các quốc gia'], ['Lower reporting costs for multinational groups', 'Giảm chi phí lập BCTC cho tập đoàn đa quốc gia'], ['Easier cross-border fundraising', 'Giúp huy động vốn xuyên biên giới dễ hơn']],
        ['Even with common standards, judgement is still needed, for example when estimating useful lives.', 'Dù có chuẩn mực chung, việc áp dụng vẫn cần xét đoán, như ước tính thời gian sử dụng hữu ích.']),
      S(['When may an entity use the <b>IFRS for SMEs</b> Accounting Standard?', 'Doanh nghiệp được phép áp dụng <b>IFRS for SMEs</b> khi nào?'],
        [['When it does not have public accountability', 'Khi doanh nghiệp không có trách nhiệm giải trình công chúng'], ['When revenue is below $10 million', 'Khi doanh thu dưới $10 triệu'], ['When it is a small listed company', 'Khi là công ty niêm yết nhỏ'], ['When its bank allows it', 'Khi được ngân hàng cho phép']],
        ['Listed companies and entities that hold assets in a fiduciary capacity (such as banks) have public accountability, so they cannot use it.', 'Công ty niêm yết và tổ chức nắm giữ tài sản ủy thác (như ngân hàng) có trách nhiệm giải trình công chúng nên không được áp dụng.']),
      S(['Under IAS 8, what must management do when no standard applies specifically to a transaction?', 'Theo IAS 8, khi không có chuẩn mực nào áp dụng trực tiếp cho một giao dịch, ban giám đốc phải làm gì?'],
        [['Use judgement, looking first to IFRS dealing with similar issues and then to the Conceptual Framework', 'Dùng xét đoán, tham chiếu IFRS cho vấn đề tương tự rồi đến Khuôn khổ khái niệm'], ['Apply tax law', 'Áp dụng luật thuế'], ['Not recognise the transaction', 'Không ghi nhận giao dịch'], ['Do whatever the auditor says', 'Làm theo ý kiến kiểm toán viên']],
        ['IAS 8 gives an order: standards dealing with similar issues, then the definitions and criteria in the Conceptual Framework.', 'IAS 8 đưa ra thứ tự: chuẩn mực xử lý vấn đề tương tự, sau đó là định nghĩa và tiêu chí trong Khuôn khổ khái niệm.']),
      S(['What does the <b>ISSB</b> issue?', '<b>ISSB</b> ban hành gì?'],
        [['Sustainability disclosure standards (IFRS S1, IFRS S2)', 'Chuẩn mực công bố thông tin phát triển bền vững (IFRS S1, IFRS S2)'], ['Public sector accounting standards', 'Chuẩn mực kế toán khu vực công'], ['Auditing standards', 'Chuẩn mực kiểm toán'], ['International tax standards', 'Chuẩn mực thuế quốc tế']],
        ['The ISSB was set up in 2021 within the IFRS Foundation, alongside the IASB.', 'ISSB được thành lập năm 2021 trong IFRS Foundation, song song với IASB.']),
      S(['Is the Conceptual Framework a standard, and does it override an IFRS when they conflict?', 'Khuôn khổ khái niệm <b>có phải là chuẩn mực</b> và có ưu tiên hơn IFRS khi mâu thuẫn không?'],
        [['No. It is not a standard and does not override any specific IFRS', 'Không. Khuôn khổ không phải chuẩn mực và không ghi đè IFRS cụ thể'], ['Yes, it always takes priority', 'Có, Khuôn khổ luôn ưu tiên'], ['Yes, if management chooses', 'Có, nếu ban giám đốc chọn'], ['Only for listed companies', 'Chỉ ưu tiên với công ty niêm yết']],
        ['The Framework helps the IASB develop standards and helps preparers develop policies when no standard applies.', 'Khuôn khổ hỗ trợ IASB xây dựng chuẩn mực và giúp doanh nghiệp xây dựng chính sách khi không có chuẩn mực áp dụng.']),
      M(['Which bodies are part of the <b>IFRS Foundation</b> structure? (Select all that apply)', 'Những tổ chức nào thuộc cấu trúc của <b>IFRS Foundation</b>? (Chọn tất cả đáp án đúng)'],
        ['IASB', 'IFRS Interpretations Committee', 'ISSB'], ['IFAC', ['US Securities and Exchange Commission (SEC)', 'Ủy ban Chứng khoán Mỹ (SEC)']],
        ['IFAC is the global federation of accountancy bodies and the SEC is the US securities regulator. Neither is part of the IFRS Foundation.', 'IFAC là liên đoàn nghề nghiệp kế toán quốc tế, còn SEC là cơ quan quản lý chứng khoán Mỹ. Cả hai không thuộc IFRS Foundation.'])
    ]
  });

  /* Handbook cards */
  FR.card('A1', ['Definition of an asset', 'Định nghĩa tài sản'], ['A present economic resource controlled by the entity as a result of past events. An economic resource is a right that can produce economic benefits. A plan or wish to buy something is not an asset.', 'Nguồn lực kinh tế hiện tại do đơn vị kiểm soát, phát sinh từ sự kiện quá khứ. Nguồn lực kinh tế là một quyền có tiềm năng tạo ra lợi ích kinh tế. Chỉ dự định mua thì chưa phải tài sản.'], 'Conceptual Framework, ch. 4');
  FR.card('A1', ['Qualitative characteristics', 'Đặc tính chất lượng'], ['Fundamental: relevance (including materiality) and faithful representation (complete, neutral, free from error). Enhancing: comparability, verifiability, timeliness, understandability.', 'Cơ bản: thích hợp (gồm trọng yếu) và trình bày trung thực (đầy đủ, trung lập, không sai sót). Nâng cao: có thể so sánh, có thể kiểm chứng, kịp thời, dễ hiểu.'], 'Conceptual Framework, ch. 2');
  FR.card('A1', ['Substance over form', 'Bản chất hơn hình thức'], ['Faithful representation means showing the economic substance of a transaction. A sale with a commitment to buy back at a higher price is usually a secured loan, not revenue.', 'Trình bày trung thực đòi hỏi phản ánh bản chất kinh tế. Bán rồi cam kết mua lại với giá cao hơn thường là khoản vay có đảm bảo, không phải doanh thu.'], 'Conceptual Framework · IFRS 15');
  FR.card('A2', ['How IFRS are made', 'Hệ thống ban hành IFRS'], ['The IFRS Foundation oversees the IASB (standards) and the Interpretations Committee (interpretations). Due process: discussion paper, exposure draft, then the standard.', 'IFRS Foundation giám sát IASB (ban hành chuẩn mực) và Interpretations Committee (giải thích). Quy trình: tài liệu thảo luận, dự thảo lấy ý kiến, rồi chuẩn mực.'], 'IFRS Foundation');
  FR.card('A2', ['Policies, estimates and errors', 'Chính sách, ước tính và sai sót'], ['Change of accounting policy and correction of a material prior period error: retrospective. Change of accounting estimate (useful life, residual value): prospective.', 'Thay đổi chính sách kế toán và sửa sai sót trọng yếu kỳ trước: hồi tố. Thay đổi ước tính (thời gian sử dụng, giá trị còn lại): phi hồi tố.'], 'IAS 8');

  /* Audit committee case — Sunrise Furniture */
  FR.addCase({
    id: 'CA', region: 'R1', topic: 'A1',
    gen() {
      const loan = U.ri(10, 30) * 100000, rate = U.pick([0.08, 0.1, 0.12]);
      const repay = U.round(loan * Math.pow(1 + rate, 2)), int1 = U.round(loan * rate), int2 = U.round((loan + int1) * rate);
      const cost = $(U.round(loan * 0.7));
      return {
        title: ['Sunrise Furniture Co — year-end issues', 'Sunrise Furniture Co — các vấn đề cuối năm'],
        scenario: [
          `<p><b>Sunrise Furniture Co</b> makes wooden furniture. Its year ends 31 December 20X5. The chief accountant raises these points:</p><ol>
            <li>On 1 January 20X5 the company sold a batch of rare timber (cost ${cost}) to a bank for ${$(loan)} and agreed to buy it back on 31 December 20X6 for ${$(repay)}. The timber is still in the company's warehouse.</li>
            <li>The "Sunrise Wood" brand has been built up over 20 years. A specialist values it at $5 million.</li>
            <li>The skilled carpenters are described as "the company's most valuable asset".</li>
            <li>The managing director wants to stop depreciating the factory this year "to hit the profit target".</li></ol>`,
          `<p><b>Sunrise Furniture Co</b> sản xuất đồ gỗ. Năm tài chính kết thúc 31/12/20X5. Kế toán trưởng nêu các vấn đề sau:</p><ol>
            <li>Ngày 1/1/20X5 công ty bán một lô gỗ quý (giá gốc ${cost}) cho ngân hàng giá ${$(loan)} và cam kết mua lại ngày 31/12/20X6 giá ${$(repay)}. Lô gỗ vẫn nằm trong kho của công ty.</li>
            <li>Thương hiệu "Sunrise Wood" được xây dựng trong 20 năm. Chuyên gia định giá ở mức $5 triệu.</li>
            <li>Đội thợ mộc lành nghề được coi là "tài sản quý giá nhất" của công ty.</li>
            <li>Giám đốc muốn ngừng khấu hao nhà xưởng năm nay "để đạt chỉ tiêu lợi nhuận".</li></ol>`],
        qs: [
          S(['Applying substance over form, how should transaction (1) be recorded on 1 January 20X5?', 'Theo nguyên tắc bản chất hơn hình thức, giao dịch (1) được ghi nhận thế nào ngày 1/1/20X5?'],
            [[`A loan of ${$(loan)}; the timber stays in inventory`, `Khoản vay ${$(loan)}; lô gỗ vẫn là hàng tồn kho`], [`Revenue of ${$(loan)}`, `Doanh thu ${$(loan)}`], [`Revenue of ${$(loan)} and a profit on sale`, `Doanh thu ${$(loan)} và lãi bán hàng`], ['Nothing until 20X6', 'Không ghi nhận gì cho đến năm 20X6']],
            ['The company must buy the timber back at a fixed higher price, so it keeps the risks and rewards. In substance it is a secured loan.', 'Công ty phải mua lại với giá cố định cao hơn nên vẫn giữ rủi ro và lợi ích. Bản chất là khoản vay có đảm bảo.']),
          N({ q: [`What finance cost should be recognised for 20X5 on transaction (1)? (Implicit interest rate ${rate * 100}% a year)`, `Chi phí lãi vay ghi nhận năm 20X5 cho giao dịch (1) là bao nhiêu? (Lãi suất ngầm định ${rate * 100}%/năm)`],
            answer: int1, distract: [U.round((repay - loan) / 2), repay - loan, int2],
            explain: [`20X5 interest = ${$(loan)} × ${rate * 100}% = ${$(int1)}. (Check: ${$(loan)} × ${(1 + rate).toFixed(2)}² = ${$(repay)}.)`, `Lãi năm 20X5 = ${$(loan)} × ${rate * 100}% = ${$(int1)}. (Kiểm tra: ${$(loan)} × ${(1 + rate).toFixed(2)}² = ${$(repay)}.)`],
            hint: ['Interest = opening loan balance × implicit rate.', 'Lãi = số dư khoản vay đầu kỳ × lãi suất ngầm định.'] }),
          N({ q: ['What is the loan balance in the statement of financial position at 31 December 20X5?', 'Số dư khoản vay trên BCTC ngày 31/12/20X5 là bao nhiêu?'],
            answer: loan + int1, distract: [loan, repay, loan + U.round((repay - loan) / 2)],
            explain: [`Balance = ${$(loan)} + accrued interest ${$(int1)} = ${$(loan + int1)}.`, `Số dư = ${$(loan)} + lãi cộng dồn ${$(int1)} = ${$(loan + int1)}.`],
            hint: ['The loan grows by the unpaid interest.', 'Khoản vay tăng dần do lãi cộng dồn chưa trả.'] }),
          S(['How should the "Sunrise Wood" brand (2) and the carpenters (3) be treated?', 'Thương hiệu "Sunrise Wood" (2) và đội thợ mộc (3) được xử lý thế nào?'],
            [['Recognise neither as an asset', 'Không ghi nhận cả hai là tài sản'], ['Recognise the brand at $5m; not the carpenters', 'Ghi nhận thương hiệu $5 triệu; không ghi nhận đội thợ'], ['Recognise both as intangible assets', 'Ghi nhận cả hai là tài sản vô hình'], ['Recognise the carpenters; not the brand', 'Ghi nhận đội thợ; không ghi nhận thương hiệu']],
            ['IAS 38 prohibits recognising internally generated brands. The company does not control its staff closely enough to treat them as an asset.', 'IAS 38 cấm ghi nhận thương hiệu tự tạo. Doanh nghiệp không đủ kiểm soát nhân viên để ghi nhận như tài sản.']),
          S(['Which characteristic does stopping factory depreciation (4) breach most clearly?', 'Đề xuất ngừng khấu hao nhà xưởng (4) vi phạm đặc tính nào rõ nhất?'],
            [['Faithful representation, specifically neutrality', 'Trình bày trung thực, cụ thể là tính trung lập'], ['Timeliness', 'Tính kịp thời'], ['Verifiability', 'Tính có thể kiểm chứng'], ['Understandability', 'Tính dễ hiểu']],
            ['Adjusting figures to hit a target makes information biased and hides the consumption of the asset.', 'Cố tình điều chỉnh số liệu để đạt chỉ tiêu làm thông tin thiên lệch và che giấu việc tài sản bị tiêu hao.'])
        ]
      };
    }
  });
})();
