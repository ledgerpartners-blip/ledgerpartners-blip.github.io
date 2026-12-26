/* Ledger & Partners — people, clients, emails, ethics calls and endings (original content, EN + VI) */
(function () {
  const L = FR.L;
  const G = (FR.G = {});

  /* ---------- People ----------
     avatar: skin, hair colour, hair style (short | bob | long | bun | buzz | side), shirt, glasses, beard */
  G.people = {
    mai: { name: 'Mai Tran', role: ['Audit Manager', 'Quản lý kiểm toán'], av: { skin: '#e9b48f', hair: '#1f1713', style: 'bob', shirt: '#2d3e50', outfit: 'suit', glasses: 1, earring: 1 } },
    david: { name: 'David Nguyen', role: ['Audit Senior', 'Trưởng nhóm kiểm toán'], av: { skin: '#d9a07a', hair: '#15100d', style: 'messy', shirt: '#3c6e8f', outfit: 'shirt' } },
    linh: { name: 'Linh Pham', role: ['Audit Associate', 'Trợ lý kiểm toán'], av: { skin: '#f0c6a4', hair: '#7a3b1e', style: 'pony', shirt: '#e7a5b8', outfit: 'dress', hat: 'bow' } },
    hale: { name: 'Richard Hale', role: ['Engagement Partner', 'Partner phụ trách'], av: { skin: '#f2cfb4', hair: '#a6a9ad', style: 'short', shirt: '#23272e', outfit: 'suit', beard: 1, age: 1, eye: '#4d6f8c' } },
    ha: { name: 'Ha Nguyen', role: ['Chief Accountant, Sunrise Furniture', 'Kế toán trưởng, Sunrise Furniture'], av: { skin: '#eab995', hair: '#2a1a12', style: 'bun', shirt: '#c98a2f', outfit: 'cardigan', earring: 1 } },
    tuan: { name: 'Tuan Le', role: ['CFO, Daybreak Steel', 'Giám đốc tài chính, Daybreak Steel'], av: { skin: '#d49c74', hair: '#1c1714', style: 'buzz', shirt: '#4c6a85', glasses: 1 } },
    anna: { name: 'Anna Vo', role: ['Finance Director, Southern Star', 'Giám đốc tài chính, Southern Star'], av: { skin: '#e7b38e', hair: '#4a2a1a', style: 'wavy', shirt: '#2f7f73', outfit: 'dress', earring: 1 } },
    khoa: { name: 'Khoa Dang', role: ['CFO, Red River Holdings', 'Giám đốc tài chính, Red River'], av: { skin: '#d9a582', hair: '#111111', style: 'crop', shirt: '#8c2f2f', outfit: 'shirt' } },
    son: { name: 'Son Ly', role: ['CEO, Thu River Retail', 'Tổng giám đốc, Thu River Retail'], av: { skin: '#cf9671', hair: '#2b2b2b', style: 'side', shirt: '#5a4f8c', outfit: 'cardigan', beard: 1, age: 1 } },
    vic: { name: 'Victoria Lam', role: ['Group FD, Dragon Group', 'Giám đốc tài chính tập đoàn, Dragon'], av: { skin: '#f3cdb0', hair: '#24160f', style: 'long', shirt: '#8d93a1', outfit: 'gown', hat: 'flower', earring: 1 } },
    friend: { name: 'Quan', role: ['Your university friend', 'Bạn đại học của bạn'], av: { skin: '#e2ab86', hair: '#2a1d14', style: 'curly', shirt: '#e0a400', outfit: 'hoodie', hat: 'headphones' } }
  };

  /* ---------- Clients (engagements) ---------- */
  G.clients = [
    { id: 'sunrise', region: 'R1', name: 'Sunrise Furniture Co', short: 'Sunrise', color: '#d98b2b', mark: 'S', contact: 'ha', topics: ['A1', 'A2'], case: 'CA', ready: true,
      part: ['Part A · Framework', 'Phần A · Khuôn khổ'], industry: ['Furniture maker', 'Sản xuất đồ gỗ'],
      brief: ['A family furniture maker preparing its first IFRS accounts. The chief accountant has lots of questions about the Conceptual Framework and how IFRS works.', 'Doanh nghiệp đồ gỗ gia đình lần đầu lập BCTC theo IFRS. Kế toán trưởng có nhiều câu hỏi về Khuôn khổ khái niệm và cách IFRS vận hành.'] },
    { id: 'daybreak', region: 'R2', name: 'Daybreak Steel Co', short: 'Daybreak', color: '#4c6a85', mark: 'D', contact: 'tuan', topics: ['B1', 'B2', 'B3'], case: 'CB1', ready: true,
      part: ['Part B · Non-current assets', 'Phần B · Tài sản dài hạn'], industry: ['Steel manufacturer', 'Sản xuất thép'],
      brief: ['A capital-heavy steel maker with new plant, a furnace under construction, a revalued head office and a green-technology project. Expect PPE, intangibles and impairment work.', 'Nhà sản xuất thép nhiều tài sản: máy mới, lò đang xây, văn phòng đánh giá lại và dự án công nghệ xanh. Công việc xoay quanh TSCĐ, tài sản vô hình và suy giảm giá trị.'] },
    { id: 'southern', region: 'R3', name: 'Southern Star Trading', short: 'Southern Star', color: '#2f7f73', mark: 'SS', contact: 'anna', topics: ['B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10'], case: 'CB2', ready: true,
      part: ['Part B · Transactions', 'Phần B · Giao dịch'], industry: ['Trading & distribution', 'Thương mại & phân phối'],
      brief: ['Revenue, leases, financial instruments, provisions, inventory and tax.', 'Doanh thu, thuê tài sản, công cụ tài chính, dự phòng, hàng tồn kho và thuế.'] },
    { id: 'redriver', region: 'R4', name: 'Red River Holdings', short: 'Red River', color: '#8c2f2f', mark: 'RR', contact: 'khoa', topics: ['B11', 'B12', 'B13'], case: 'CB3', ready: true,
      part: ['Part B · Performance', 'Phần B · Hiệu suất'], industry: ['Listed holding company', 'Công ty niêm yết'],
      brief: ['IAS 8, IFRS 5, earnings per share and foreign currency.', 'IAS 8, IFRS 5, lãi trên cổ phiếu và ngoại tệ.'] },
    { id: 'thuriver', region: 'R5', name: 'Thu River Retail', short: 'Thu River', color: '#5a4f8c', mark: 'TR', contact: 'son', topics: ['C1', 'C2', 'C3'], case: 'CC', ready: true,
      part: ['Part C · Analysis', 'Phần C · Phân tích'], industry: ['Retail chain', 'Chuỗi bán lẻ'],
      brief: ['Ratio analysis, limitations of financial statements, related parties and not-for-profit entities.', 'Phân tích tỷ số, hạn chế của BCTC, bên liên quan và đơn vị phi lợi nhuận.'] },
    { id: 'dragon', region: 'R6', name: 'Dragon Group', short: 'Dragon', color: '#1d5c4a', mark: 'DG', contact: 'vic', topics: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'], case: 'CD', ready: true,
      part: ['Part D · Group accounts', 'Phần D · BCTC hợp nhất'], industry: ['Conglomerate', 'Tập đoàn đa ngành'],
      brief: ['Consolidated statements, associates, disposals and the statement of cash flows.', 'BCTC hợp nhất, công ty liên kết, thanh lý công ty con và lưu chuyển tiền tệ.'] }
  ].map(c => Object.assign(c, { part: L(c.part), industry: L(c.industry), brief: L(c.brief) }));

  /* ---------- Email templates ----------
     kind: query (client, theory), calc (manager, calculation), post (senior, journal), check (manager, select all) */
  const T = (subj, intro) => ({ subj: L(subj), intro: L(intro) });
  G.mail = {
    query: [
      T(['Quick question on {topic}', 'Câu hỏi nhanh về {topic}'], ['Hi {me}, we are finalising the accounts and the board asked me about this. Could you confirm the right answer before Friday?', 'Chào {me}, chúng tôi đang hoàn thiện BCTC và hội đồng quản trị hỏi tôi điều này. Bạn xác nhận giúp đáp án đúng trước thứ Sáu nhé?']),
      T(['Need your view: {std}', 'Cần ý kiến của bạn: {std}'], ['Hello {me}, our team disagrees on this point. Which treatment is right under IFRS?', 'Chào {me}, nhóm chúng tôi đang tranh luận điểm này. Theo IFRS, cách xử lý nào đúng?']),
      T(['Board pack query — {topic}', 'Câu hỏi cho tài liệu HĐQT — {topic}'], ['Dear {me}, one of our directors raised this in the pre-meeting. I would appreciate a clear answer I can pass on.', 'Gửi {me}, một thành viên HĐQT nêu vấn đề này trong buổi họp trước. Mong bạn trả lời rõ để tôi chuyển lại.'])
    ],
    calc: [
      T(['Workpaper: {std} calculation', 'Giấy làm việc: tính toán {std}'], ['{me}, please run this number for the {client} file and enter it in the workpaper. I will review it tonight.', '{me}, em tính giúp số này cho hồ sơ {client} và nhập vào giấy làm việc nhé. Tối nay chị sẽ rà soát.']),
      T(['Recalculation needed — {topic}', 'Cần tính lại — {topic}'], ['The client\'s schedule looks off. Please do an independent recalculation so we can compare.', 'Bảng tính của khách hàng có vẻ sai. Em tính lại độc lập để mình đối chiếu nhé.']),
      T(['Can you check this figure?', 'Em kiểm tra giúp số này?'], ['Before I send our findings, I need this figure double-checked. Show me what you get.', 'Trước khi gửi phát hiện kiểm toán, chị cần kiểm tra lại số này. Em tính ra bao nhiêu?'])
    ],
    post: [
      T(['Adjusting entry — {std}', 'Bút toán điều chỉnh — {std}'], ['Can you draft the double entry for this one? Just the accounts, we will agree the amounts later.', 'Em soạn giúp bút toán kép cho việc này nhé? Chỉ cần tài khoản, số tiền mình thống nhất sau.']),
      T(['Journal for the proposed adjustments', 'Bút toán cho danh sách điều chỉnh'], ['Adding this to our list of proposed adjustments. Which accounts do we debit and credit?', 'Anh đưa việc này vào danh sách điều chỉnh đề xuất. Mình ghi Nợ và ghi Có tài khoản nào?'])
    ],
    check: [
      T(['Checklist — {std}', 'Danh mục kiểm tra — {std}'], ['Before we close this area, tick every item that applies. Careful, there is more than one.', 'Trước khi đóng phần này, em đánh dấu mọi mục đúng nhé. Cẩn thận, có nhiều hơn một mục.']),
      T(['Disclosure checklist review', 'Rà soát danh mục thuyết minh'], ['Please complete this part of the checklist. Select all that apply.', 'Em hoàn thành phần này của danh mục nhé. Chọn tất cả mục đúng.'])
    ],
    first: [
      T(['Something is wrong in this ledger', 'Sổ này có gì đó sai'], ['Welcome aboard, {me}! Here is a real one to start with. {client} sent us three documents and their purchases ledger. Two of the entries do not agree with the paper. Find them for me.', 'Chào mừng {me}! Bắt đầu bằng việc thật luôn nhé. {client} gửi mình ba chứng từ và sổ mua hàng. Có hai dòng không khớp với giấy tờ. Em tìm giúp chị.'])
    ],
    match: [
      T(['Documents against the ledger: {title}', 'Đối chiếu chứng từ với sổ: {title}'], ['{me}, the box with the papers is in the archive. Compare them with what {client} recorded and mark every line that is wrong.', '{me}, thùng giấy tờ ở kho hồ sơ. Em đối chiếu với những gì {client} đã ghi và đánh dấu mọi dòng sai nhé.']),
      T(['This does not add up: {title}', 'Chỗ này không khớp: {title}'], ['I had a quick look and something is off. Pull the documents and tell me which lines are wrong, and why.', 'Chị xem lướt thì thấy có gì đó không ổn. Em lấy chứng từ ra và cho chị biết dòng nào sai, vì sao.'])
    ],
    build: [
      T(['Build the entry: {topic}', 'Lập bút toán: {topic}'], ['Come over to my desk. I have the accounts and amounts on cards, some of them wrong ones. Put the right cards on each side until it balances.', 'Qua bàn anh nhé. Anh có sẵn tài khoản và số tiền trên các thẻ, có vài thẻ thừa. Em đặt đúng thẻ vào mỗi bên cho cân.']),
      T(['The client booked nothing for this: {topic}', 'Khách chưa ghi gì cho việc này: {topic}'], ['We need to propose the full entry, amounts included. Help me lay it out on the board.', 'Mình cần đề xuất bút toán đầy đủ, có cả số tiền. Em xếp lên bảng giúp anh.'])
    ],
    talk: [
      T(['{title}', '{title}'], ['Hello {me}, I am at your reception and I do not agree with your team. Can we talk about it in person?', 'Chào {me}, tôi đang ở lễ tân và không đồng ý với nhóm của bạn. Mình gặp nói chuyện trực tiếp được không?'])
    ]
  };
  G.kindOf = q => (q.type === 'match' ? 'match' : q.type === 'persuade' ? 'talk' : q.type === 'je' || q.type === 'drag' ? 'post' : q.type === 'multi' ? 'check' : q.type === 'num' ? 'calc' : 'query');
  G.senderOf = (kind, client) => (kind === 'query' || kind === 'talk' ? client.contact : kind === 'post' ? 'david' : 'mai');
  G.hoursOf = q => (q.first ? 1 : { je: 1.5, mcq: 1.5, multi: 2, num: 3, match: 2.5, drag: 2, persuade: 2 }[q.type] || 1.5);

  /* ---------- Team chat lines ---------- */
  G.briefing = [
    ['Morning! Day 1 at {client}. Check their papers against the ledger first, then we walk through the file together.', 'Chào buổi sáng! Ngày 1 tại {client}. Em đối chiếu giấy tờ của họ với sổ trước, rồi mình cùng xem hồ sơ.'],
    ['Day 2. Fieldwork starts today. Keep your workpapers tidy: if it isn\'t documented, it didn\'t happen.', 'Ngày 2. Hôm nay bắt đầu kiểm toán chi tiết. Giữ giấy làm việc gọn gàng: không ghi lại thì coi như chưa làm.'],
    ['Day 3. Halfway there. Watch out for anything that feels "too convenient" for the client.', 'Ngày 3. Đã đi được nửa đường. Để ý những gì có vẻ "quá thuận lợi" cho khách hàng.'],
    ['Day 4. Last day of fieldwork. Clear your inbox today. Tomorrow we meet the audit committee.', 'Ngày 4. Ngày cuối kiểm toán chi tiết. Em xử lý hết hộp thư hôm nay. Mai mình họp với ủy ban kiểm toán.'],
    ['Big day. The audit committee meeting is in your calendar. Bring your best answers.', 'Ngày quan trọng. Lịch họp với ủy ban kiểm toán đã có trong lịch. Chuẩn bị câu trả lời tốt nhất nhé.']
  ].map(L);
  G.banter = [
    ['linh', ['Coffee run at 3? The pantry machine is broken again ☕', 'Đi cà phê lúc 3h không? Máy pha ở pantry lại hỏng rồi ☕']],
    ['david', ['Tip: write the standard number next to every conclusion. Reviewers love that.', 'Mẹo: ghi số chuẩn mực cạnh mỗi kết luận. Người rà soát rất thích điều đó.']],
    ['linh', ['Did you see the new partner\'s desk plant? It has its own name. It\'s called Accrual.', 'Thấy cây cảnh mới trên bàn partner chưa? Nó có tên riêng đấy. Tên là Accrual.']],
    ['david', ['If a number looks too round, ask how it was estimated.', 'Nếu một con số tròn quá, hãy hỏi nó được ước tính thế nào.']],
    ['linh', ['Overtime again? I brought banh mi for the team 🥖', 'Lại tăng ca à? Mình mua bánh mì cho cả nhóm rồi 🥖']],
    ['mai', ['Remember: professional scepticism is not distrust. It is a questioning mind.', 'Nhớ nhé: hoài nghi nghề nghiệp không phải là nghi ngờ. Đó là tinh thần luôn đặt câu hỏi.']]
  ].map(b => [b[0], L(b[1])]);

  /* ---------- Ethics calls ---------- */
  const O = (t, i, k, f, res) => ({ t: L(t), i, k, f, res: L(res) });
  G.dilemmas = [
    { r: 'R1', from: 'ha', title: ['The "thank-you" holiday', 'Chuyến nghỉ dưỡng "cảm ơn"'], threat: ['Self-interest threat', 'Nguy cơ tư lợi'],
      text: ['Ha Nguyen calls: "You have all worked so hard. We booked you a free weekend at a five-star resort as a small thank-you. Please don\'t refuse!"', 'Chị Ha Nguyen gọi: "Các bạn làm việc vất vả quá. Chúng tôi đã đặt cho bạn một cuối tuần miễn phí ở resort 5 sao để cảm ơn. Đừng từ chối nhé!"'],
      opts: [
        O(['Decline politely and tell Mai about the offer.', 'Từ chối lịch sự và báo lại với chị Mai.'], 10, -5, 'giftRefused', ['Mai logs it in the firm\'s gifts register. Ha is a little disappointed but understands.', 'Chị Mai ghi vào sổ theo dõi quà tặng. Chị Ha hơi tiếc nhưng hiểu.']),
        O(['Accept, and promise yourself it won\'t affect your work.', 'Nhận và tự nhủ sẽ không để nó ảnh hưởng công việc.'], -15, 10, 'giftTaken', ['The weekend is lovely. But a gift that size creates a self-interest threat that anyone outside can see.', 'Cuối tuần rất vui. Nhưng một món quà lớn như vậy tạo nguy cơ tư lợi mà người ngoài nhìn thấy rõ.']),
        O(['Decline the resort; accept only a modest working lunch with the whole team.', 'Từ chối resort; chỉ nhận bữa trưa làm việc giản dị cùng cả nhóm.'], 5, 4, 'giftSmall', ['Gifts and hospitality that are trivial and normal in business are generally acceptable.', 'Quà tặng và tiếp đãi giá trị nhỏ, bình thường trong công việc thường được chấp nhận.'])
      ] },
    { r: 'R2', from: 'tuan', title: ['Do it yourself, audit it yourself', 'Tự làm, tự kiểm'], threat: ['Self-review threat', 'Nguy cơ tự kiểm tra'],
      echo: { giftTaken: ['Word about the free resort weekend reached the quality team. Mai asks you to re-read the Code of Ethics before your next file.', 'Tin về chuyến nghỉ dưỡng miễn phí đã đến bộ phận kiểm soát chất lượng. Chị Mai nhắc bạn đọc lại Quy tắc đạo đức trước khi nhận hồ sơ mới.'], giftRefused: ['Mai praised your openness about the Sunrise gift. You have been made lead associate on Daybreak.', 'Chị Mai khen bạn minh bạch về món quà ở Sunrise. Bạn được giao làm trợ lý chính ở Daybreak.'] },
      text: ['Tuan Le calls: "Our chief accountant is off sick at close. Could you just prepare the depreciation schedule and impairment entries? Your team can audit them straight after — saves us all time."', 'Anh Tuan Le gọi: "Kế toán trưởng của chúng tôi nghỉ ốm đúng mùa khóa sổ. Bạn lập giúp bảng khấu hao và bút toán suy giảm giá trị nhé? Nhóm bạn kiểm toán luôn ngay sau đó — đỡ mất thời gian."'],
      opts: [
        O(['Refuse and explain: an auditor cannot audit figures they prepared.', 'Từ chối và giải thích: kiểm toán viên không thể kiểm toán số liệu do mình lập.'], 10, -5, 'srRefused', ['Daybreak hires a temporary accountant. The file is a few days late but clean.', 'Daybreak thuê kế toán tạm thời. Hồ sơ chậm vài ngày nhưng sạch.']),
        O(['Prepare them to keep to the timetable — you know IAS 16 well.', 'Lập giúp để kịp tiến độ — dù sao bạn cũng hiểu IAS 16.'], -12, 10, 'selfReview', ['The numbers are done on time. But nobody independent will ever check the work you did.', 'Số liệu xong đúng hạn. Nhưng sẽ không ai kiểm tra độc lập phần việc bạn đã làm.']),
        O(['Pass it to Mai: any help must come from a separate team, with safeguards, and management must approve the figures.', 'Báo chị Mai: nếu hỗ trợ thì phải do nhóm tách biệt làm, có biện pháp bảo vệ, và ban giám đốc phải phê duyệt số liệu.'], 6, 3, 'srEscalated', ['The firm assesses the threat and applies safeguards. The client gets help without hurting independence.', 'Công ty đánh giá nguy cơ và áp dụng biện pháp bảo vệ. Khách hàng được hỗ trợ mà tính độc lập không bị ảnh hưởng.'])
      ] },
    { r: 'R3', from: 'anna', title: ['The midnight call', 'Cuộc gọi lúc nửa đêm'], threat: ['Intimidation threat', 'Nguy cơ bị đe dọa'],
      echo: { selfReview: ['The quality team found that you both prepared and audited Daybreak\'s depreciation. The file was reopened and you received a written warning.', 'Bộ phận chất lượng phát hiện bạn vừa lập vừa kiểm toán bảng khấu hao ở Daybreak. Hồ sơ bị mở lại và bạn bị nhắc nhở bằng văn bản.'], srRefused: ['Daybreak has since hired a new chief accountant, and Tuan thanked you for holding the line.', 'Daybreak đã tuyển kế toán trưởng mới, và anh Tuan cảm ơn bạn vì đã giữ nguyên tắc.'] },
      text: ['Southern Star booked revenue for goods shipped on 3 January into last year. At midnight the CEO calls: "Adjust this and we make a loss. Make trouble and we change auditors next year."', 'Southern Star ghi doanh thu của hàng giao ngày 3/1 vào năm cũ. Nửa đêm Tổng giám đốc gọi: "Điều chỉnh khoản này là chúng tôi lỗ. Gây khó dễ thì năm sau chúng tôi đổi công ty kiểm toán."'],
      opts: [
        O(['Hold your ground: require the IFRS 15 adjustment, note the call on file and escalate.', 'Giữ quan điểm: yêu cầu điều chỉnh theo IFRS 15, ghi nhận cuộc gọi vào hồ sơ và báo cáo cấp trên.'], 12, -10, 'cutoffFixed', ['Southern Star adjusts, unwillingly. The partner backs you fully: an audit opinion is not for sale.', 'Southern Star miễn cưỡng điều chỉnh. Partner ủng hộ bạn hoàn toàn: ý kiến kiểm toán không thể mua được.']),
        O(['Let it go — it is "close to" materiality.', 'Bỏ qua — nó "gần" mức trọng yếu thôi.'], -15, 12, 'cutoffIgnored', ['The client is happy. But the misstatement is now in signed accounts.', 'Khách hàng hài lòng. Nhưng sai sót đã nằm trong báo cáo được ký.']),
        O(['Suggest an extra disclosure but no adjustment.', 'Đề nghị thuyết minh thêm nhưng không điều chỉnh số liệu.'], -5, 5, 'cutoffDisclosed', ['Disclosure does not fix a recognition error. The numbers are still wrong — just mentioned.', 'Thuyết minh không sửa được sai sót ghi nhận. Số liệu vẫn sai, chỉ là được nhắc đến.'])
      ] },
    { r: 'R4', from: 'friend', title: ['A message from a friend', 'Tin nhắn từ bạn thân'], threat: ['Confidentiality', 'Nguyên tắc bảo mật'],
      echo: { cutoffIgnored: ['Southern Star has had to restate its revenue under IAS 8. Your name appears in the file review report.', 'Southern Star phải trình bày lại doanh thu theo IAS 8. Tên bạn xuất hiện trong biên bản rà soát hồ sơ.'], cutoffFixed: ['Southern Star kept the firm after all. Their CEO admitted that clean accounts made the bank loan easier.', 'Southern Star vẫn giữ công ty kiểm toán. Tổng giám đốc thừa nhận báo cáo đúng giúp họ vay ngân hàng dễ hơn.'] },
      text: ['A week before Red River announces its results, your friend Quan texts: "Heard you\'re on Red River. Good year? Thinking of buying some shares 😉"', 'Một tuần trước khi Red River công bố kết quả, bạn bạn là Quan nhắn tin: "Nghe nói cậu đang làm Red River à? Năm nay lãi tốt không? Tớ định mua ít cổ phiếu 😉"'],
      opts: [
        O(['Refuse and remind him you have a duty of confidentiality.', 'Từ chối và nhắc bạn rằng bạn có nghĩa vụ bảo mật.'], 10, 0, 'confKept', ['Quan is a bit deflated but understands. The client\'s information stays safe.', 'Quan hơi cụt hứng nhưng hiểu. Thông tin của khách hàng được giữ an toàn.']),
        O(['Hint: "Pretty good year. Go for it."', 'Gợi ý: "Năm nay khá đấy. Cứ mua đi."'], -25, 0, 'leaked', ['Just one line — but it is unpublished inside information.', 'Chỉ một câu thôi — nhưng đó là thông tin nội bộ chưa công bố.']),
        O(['Change the subject without saying clearly that you can\'t share.', 'Lảng sang chuyện khác mà không nói rõ là không thể chia sẻ.'], -2, 0, 'confVague', ['Nothing leaked, but next time say it plainly.', 'Không có gì bị lộ, nhưng lần sau nên nói rõ ràng hơn.'])
      ] },
    { r: 'R5', from: 'david', title: ['Keeping it in the family', 'Giao dịch "trong nhà"'], threat: ['Familiarity threat', 'Nguy cơ quen thuộc'],
      echo: { leaked: ['The securities regulator is looking into unusual trades in Red River shares before the results. They want a list of everyone with access.', 'Ủy ban Chứng khoán đang xem xét giao dịch bất thường cổ phiếu Red River trước ngày công bố. Họ yêu cầu danh sách những người tiếp cận thông tin.'], confKept: ['Red River\'s results came out smoothly. Mai has added another listed client to your portfolio.', 'Red River công bố kết quả suôn sẻ. Chị Mai giao thêm cho bạn một khách hàng niêm yết.'] },
      text: ['Thu River buys stock above market price from a company owned by the CEO\'s wife, with no disclosure. David, who has known the CEO for years, tells you: "It\'s small. Leave it."', 'Thu River mua hàng giá cao hơn thị trường từ công ty của vợ Tổng giám đốc mà không thuyết minh. Anh David, người quen thân Tổng giám đốc nhiều năm, bảo bạn: "Chuyện nhỏ. Bỏ qua đi."'],
      opts: [
        O(['Document it, require IAS 24 disclosure and tell the quality partner.', 'Ghi nhận vào hồ sơ, yêu cầu thuyết minh theo IAS 24 và báo partner phụ trách chất lượng.'], 12, -8, 'rpReported', ['Thu River adds the disclosure. David is rotated to another client to reduce the familiarity threat.', 'Thu River bổ sung thuyết minh. Anh David được luân chuyển sang khách hàng khác để giảm nguy cơ quen thuộc.']),
        O(['Go along with David — he is more experienced.', 'Nghe theo anh David vì anh ấy có kinh nghiệm hơn.'], -10, 8, 'rpIgnored', ['Nobody mentions it again. Investors never learn that profit was shifted to another company.', 'Không ai nhắc lại nữa. Nhà đầu tư không biết lợi nhuận đã bị "chuyển" sang công ty khác.']),
        O(['Make a note in the working papers and do nothing else.', 'Ghi chú vào giấy làm việc và không làm gì thêm.'], -3, 2, 'rpNoted', ['There is a trace on file, but the problem is still unsolved.', 'Có dấu vết trong hồ sơ, nhưng vấn đề vẫn chưa được giải quyết.'])
      ] },
    { r: 'R6', from: 'hale', title: ['Signing too early', 'Chữ ký trước hạn'], threat: ['Self-interest and intimidation', 'Tư lợi và bị đe dọa'],
      echo: { rpReported: ['The quality partner held up your Thu River work as an example of professional scepticism at the all-staff meeting.', 'Partner phụ trách chất lượng nêu tên bạn trong cuộc họp toàn công ty như một ví dụ về hoài nghi nghề nghiệp.'], rpIgnored: ['A Thu River investor has complained about the related party deal. Your team\'s file is under review.', 'Một nhà đầu tư Thu River khiếu nại về giao dịch bên liên quan. Hồ sơ của nhóm bạn đang bị xem xét lại.'] },
      text: ['Dragon Group\'s file still lacks evidence on the unrealised profit in intra-group inventory. Richard Hale wants you to sign off the section today: "Sign it. I\'ll put you forward in the next promotion round."', 'Hồ sơ Dragon Group vẫn thiếu bằng chứng về lợi nhuận chưa thực hiện trong hàng tồn kho nội bộ. Ông Richard Hale muốn bạn ký hoàn thành phần này hôm nay: "Ký đi. Đợt xét thăng chức tới tôi sẽ đề cử bạn."'],
      opts: [
        O(['Refuse to sign until there is sufficient appropriate evidence.', 'Từ chối ký cho đến khi có đủ bằng chứng thích hợp.'], 12, -5, 'refusedSign', ['The deadline slips two days. The new evidence shows a bigger URP, and the accounts are fixed in time.', 'Hạn nộp lùi hai ngày. Bằng chứng mới cho thấy URP lớn hơn ước tính, và báo cáo được sửa kịp thời.']),
        O(['Sign now. Promotions don\'t come often.', 'Ký ngay. Cơ hội thăng chức hiếm có.'], -15, 15, 'signedEarly', ['The file closes on time. But your signature confirms work you know is unfinished.', 'Hồ sơ đóng đúng hạn. Nhưng chữ ký của bạn xác nhận một việc bạn biết là chưa xong.']),
        O(['Sign with a note: "evidence to follow".', 'Ký kèm ghi chú "sẽ bổ sung bằng chứng sau".'], -6, 6, 'signedNote', ['A conditional signature is still a signature. Evidence after sign-off usually comes too late.', 'Chữ ký có điều kiện vẫn là chữ ký. Bằng chứng bổ sung sau ngày ký thường quá muộn.'])
      ] }
  ].map(d => Object.assign(d, { title: L(d.title), threat: L(d.threat), text: L(d.text), echo: d.echo ? Object.fromEntries(Object.entries(d.echo).map(([k, v]) => [k, L(v)])) : null }));

  /* ---------- Endings ---------- */
  const E = (id, name, hint, text) => ({ id, name: L(name), hint: L(hint), text: L(text) });
  G.endings = [
    E('legend', ['Legend of the profession', 'Huyền thoại nghề kiểm toán'], ['Choose principle in all six calls and pass the final exam.', 'Chọn nguyên tắc trong cả 6 cuộc gọi và vượt qua kỳ thi cuối.'],
      ['Six calls, six times you chose principle over convenience. You become the youngest partner at Ledger & Partners, and your story is told to every new joiner. Mai says: "Good auditors know the standards. Great ones know when to say no."', 'Sáu cuộc gọi, sáu lần bạn chọn nguyên tắc thay vì sự dễ dãi. Bạn trở thành partner trẻ nhất của Ledger & Partners, và câu chuyện của bạn được kể cho mọi nhân viên mới. Chị Mai nói: "Kiểm toán viên giỏi biết chuẩn mực. Kiểm toán viên vĩ đại biết khi nào phải nói không."']),
    E('insider', ['The interview room', 'Phòng thẩm vấn'], ['One leak of unpublished client information…', 'Một lần để lộ thông tin chưa công bố của khách hàng…'],
      ['The regulator traces the Red River trades back to your message. You are suspended and must cooperate with the investigation. No exam score can undo a breach of confidentiality.', 'Cơ quan quản lý lần theo các giao dịch cổ phiếu Red River đến tin nhắn của bạn. Bạn bị đình chỉ và phải hợp tác điều tra. Không điểm thi nào cứu được một lần vi phạm nghĩa vụ bảo mật.']),
    E('struck', ['Struck off', 'Bị đình chỉ hành nghề'], ['Let your professional reputation fall too low.', 'Để uy tín nghề nghiệp xuống quá thấp.'],
      ['The disciplinary committee reviews your record: the gift, the self-review, the ignored error, the early signature. You are struck off. Knowledge can be relearned; reputation is much harder to win back.', 'Hội đồng kỷ luật xem xét hồ sơ của bạn: quà tặng, tự kiểm tra, bỏ qua sai sót, ký trước hạn. Bạn bị đình chỉ hành nghề. Kiến thức có thể học lại, nhưng uy tín thì rất khó lấy lại.']),
    E('partner', ['Partner with integrity', 'Partner chính trực'], ['Pass the final exam with high reputation.', 'Vượt qua kỳ thi cuối với uy tín cao.'],
      ['You are made partner. Clients don\'t always like your opinion, but they trust it. That is the most valuable asset an audit firm has.', 'Bạn được bổ nhiệm làm partner. Khách hàng không phải lúc nào cũng thích ý kiến của bạn, nhưng họ tin nó. Đó là tài sản quý nhất của một công ty kiểm toán.']),
    E('pressured', ['Partner under pressure', 'Partner dưới áp lực'], ['Pass the final exam with only moderate reputation.', 'Vượt qua kỳ thi cuối nhưng uy tín chỉ ở mức trung bình.'],
      ['You make partner, but your files are always first in line for quality review. The "just this once" choices now come up at every appraisal.', 'Bạn trở thành partner, nhưng hồ sơ của bạn luôn được chọn rà soát chất lượng đầu tiên. Những lựa chọn "chỉ một lần thôi" giờ trở thành câu hỏi mỗi kỳ đánh giá.']),
    E('cfo', ['Moving to industry', 'Sang làm cho doanh nghiệp'], ['Fail the final exam but keep excellent client relationships.', 'Chưa qua kỳ thi cuối nhưng quan hệ khách hàng rất tốt.'],
      ['You accept an offer to become financial controller at a former client. Good pay, steady hours. Sometimes you still think about the partner track.', 'Bạn nhận lời làm kiểm soát viên tài chính cho một khách hàng cũ. Lương tốt, công việc ổn định. Thỉnh thoảng bạn vẫn nghĩ về con đường partner còn dang dở.']),
    E('retake', ['See you next sitting', 'Hẹn kỳ thi sau'], ['Fail the final exam but keep your reputation.', 'Chưa qua kỳ thi cuối nhưng vẫn giữ được uy tín.'],
      ['Not this time — but your record is clean. Mai pats your shoulder: "Knowledge can be revised. You already have the hard part." Head to Review notes and try again.', 'Lần này chưa được — nhưng hồ sơ của bạn sạch. Chị Mai vỗ vai: "Kiến thức thì ôn được. Em đã có phần khó nhất rồi." Hãy vào Ghi chú rà soát và thử lại.']),
    E('burnout', ['Time out', 'Tạm rời nghề'], ['Fail the final exam with low reputation and relationships.', 'Chưa qua kỳ thi cuối, uy tín và quan hệ đều thấp.'],
      ['Exam failed, clients distant, a record with marks on it. You decide to take a break and rethink. The door stays open if you want to start again.', 'Thi chưa đạt, khách hàng xa cách, hồ sơ có nhiều vết. Bạn quyết định nghỉ một thời gian để suy nghĩ lại. Cánh cửa vẫn mở nếu bạn muốn bắt đầu lại.'])
  ];
  G.STORY_START = { rep: 60, rel: 50 };
  G.computeEnding = function (st, passed) {
    const f = st.flags || {};
    if (f.leaked) return 'insider';
    if (st.rep < 30) return 'struck';
    if (passed && G.dilemmas.every(d => st.choices[d.r] === 0)) return 'legend';
    if (passed) return st.rep >= 70 ? 'partner' : 'pressured';
    if (st.rep >= 55) return 'retake';
    if (st.rel >= 70) return 'cfo';
    return 'burnout';
  };

  /* ---------- Career ladder ---------- */
  G.ranks = [[0, ['Audit Intern', 'Thực tập sinh']], [250, ['Audit Associate', 'Trợ lý kiểm toán']], [700, ['Senior Associate', 'Trợ lý kiểm toán cao cấp']], [1400, ['Audit Senior', 'Trưởng nhóm kiểm toán']], [2400, ['Assistant Manager', 'Phó phòng kiểm toán']], [3800, ['Audit Manager', 'Quản lý kiểm toán']], [5600, ['Senior Manager', 'Quản lý cấp cao']], [8000, ['Director', 'Giám đốc kiểm toán']]].map(r => [r[0], L(r[1])]);
})();
