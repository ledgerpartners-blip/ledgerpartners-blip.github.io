/* Hands-on tasks: match documents to the ledger, build a journal by drag and drop, win a client over with evidence.
   Original content; figures are generated each time. English first, Vietnamese second. */
(function () {
  const U = FR.U, L = FR.L, T = (en, vi) => ({ en, vi }), TK = (window.TK = {});
  const $f = n => '$' + U.fmt(n);
  Object.entries({
    Prepayments: 'Chi phí trả trước', Accruals: 'Chi phí phải trả', 'Investment in subsidiary': 'Đầu tư vào công ty con', 'Non-controlling interest': 'Lợi ích cổ đông không kiểm soát',
    'Equity component of loan': 'Phần vốn của khoản vay chuyển đổi', 'Gain on disposal': 'Lãi thanh lý', 'Loss on disposal': 'Lỗ thanh lý', 'Repairs expense': 'Chi phí sửa chữa', 'Staff costs': 'Chi phí nhân viên',
    "Owner's account": 'Tài khoản của chủ sở hữu', 'Dividend income': 'Thu nhập cổ tức', 'Sales tax payable': 'Thuế bán hàng phải nộp'
  }).forEach(([k, v]) => { if (!FR.ACC[k]) FR.ACC[k] = v; });
  const acc = k => FR.accName(k);

  /* ================= 1. Match documents to the ledger ================= */
  const REASON = { amt: T('Wrong amount', 'Sai số tiền'), per: T('Wrong period', 'Sai kỳ'), acc: T('Wrong account', 'Sai tài khoản'), dup: T('Entered twice', 'Ghi hai lần'), doc: T('No document', 'Không có chứng từ') };
  const swap = n => { const s = String(n); for (let i = 0; i < s.length - 1; i++) if (s[i] !== s[i + 1] && s[i + 1] !== '0') return +(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2)); return n * 10; };
  /* an item: [document, sender, what (en), what (vi), low, high, right column, wrong column, why (en), why (vi)] */
  const TH = {
    A1: { title: T('Purchases ledger', 'Sổ mua hàng'), col: T('Account', 'Tài khoản'), kinds: ['amt', 'per', 'acc', 'dup', 'doc'], late: [0, 2], items: [
      ['Invoice', 'Viet Timber', 'Oak boards for the workshop', 'Gỗ sồi cho xưởng', 3000, 9000, 'Inventory', 'Administrative expenses', 'Boards still to be used are a resource the company controls, so they are an asset.', 'Gỗ chưa dùng là nguồn lực công ty kiểm soát nên là tài sản.'],
      ['Invoice', 'City Power', 'Electricity for December', 'Tiền điện tháng 12', 800, 2400, 'Administrative expenses', 'Inventory', 'Electricity already used brings no future benefit, so it is an expense.', 'Điện đã dùng không còn lợi ích tương lai nên là chi phí.'],
      ['Invoice', 'Delta Machines', 'Band saw, used for 8 years', 'Máy cưa, dùng 8 năm', 6000, 18000, 'Property, plant and equipment', 'Administrative expenses', 'The saw brings benefits for years, so it is an asset, not an expense of one year.', 'Máy cưa đem lại lợi ích nhiều năm nên là tài sản, không phải chi phí một năm.'],
      ['Invoice', 'Harbour Insurance', 'Insurance for the year 20X6', 'Bảo hiểm cho năm 20X6', 2400, 6000, 'Prepayments', 'Administrative expenses', 'The cover belongs to next year. Accruals accounting puts the cost in the year it relates to.', 'Bảo hiểm thuộc năm sau. Cơ sở dồn tích đưa chi phí vào đúng năm liên quan.'],
      ['Receipt', 'Lotus Restaurant', "Birthday dinner for the owner's son", 'Tiệc sinh nhật con trai chủ công ty', 300, 900, "Owner's account", 'Administrative expenses', "The company and its owner are separate. A family dinner is not a company expense.", 'Công ty và chủ sở hữu là hai thực thể riêng. Tiệc gia đình không phải chi phí công ty.']] },
    B1: { title: T('Asset additions', 'Tài sản tăng trong năm'), col: T('Account', 'Tài khoản'), kinds: ['acc', 'amt', 'per', 'dup'], late: [0, 1, 2, 4], items: [
      ['Invoice', 'Kobe Presses', 'New rolling press', 'Máy cán mới', 40000, 95000, 'Property, plant and equipment', 'Repairs expense', 'The purchase price is part of cost under IAS 16.', 'Giá mua là một phần nguyên giá theo IAS 16.'],
      ['Invoice', 'Haiphong Haulage', 'Delivery and installation of the press', 'Vận chuyển và lắp đặt máy cán', 3000, 8000, 'Property, plant and equipment', 'Repairs expense', 'Costs of bringing the asset to its place and condition are part of cost.', 'Chi phí đưa tài sản đến nơi và vào trạng thái sẵn sàng là một phần nguyên giá.'],
      ['Invoice', 'CraneCare', 'Yearly crane service', 'Bảo dưỡng cần cẩu hằng năm', 1500, 5000, 'Repairs expense', 'Property, plant and equipment', 'Day-to-day servicing keeps the asset going. It is an expense.', 'Bảo dưỡng thường xuyên chỉ giữ tài sản hoạt động nên là chi phí.'],
      ['Invoice', 'SafeWork Academy', 'Training staff to use the press', 'Đào tạo nhân viên dùng máy cán', 1200, 4000, 'Staff costs', 'Property, plant and equipment', 'IAS 16 does not allow training costs in the cost of an asset.', 'IAS 16 không cho phép tính chi phí đào tạo vào nguyên giá.'],
      ['Invoice', 'Metro Testing', 'Safety test before first use', 'Kiểm tra an toàn trước khi dùng', 900, 3000, 'Property, plant and equipment', 'Repairs expense', 'Testing whether the asset works properly is a directly attributable cost.', 'Chi phí kiểm tra tài sản hoạt động đúng là chi phí trực tiếp.']] },
    B2: { title: T('Project costs', 'Chi phí dự án'), col: T('Account', 'Tài khoản'), kinds: ['acc', 'amt', 'dup', 'doc'], items: [
      ['Invoice', 'Green Lab', 'Early study of new alloys', 'Nghiên cứu ban đầu về hợp kim mới', 4000, 12000, 'Research expense', 'Intangible asset', 'Research is always an expense under IAS 38.', 'Chi phí nghiên cứu luôn là chi phí theo IAS 38.'],
      ['Invoice', 'ProtoWorks', 'Prototype, all six development criteria met', 'Nguyên mẫu, đã đạt đủ sáu tiêu chí phát triển', 9000, 30000, 'Intangible asset', 'Research expense', 'Once all the criteria are met, development costs must be capitalised.', 'Khi đạt đủ tiêu chí, chi phí phát triển phải được vốn hóa.'],
      ['Invoice', 'SoftLine', 'Design software, 3-year licence', 'Phần mềm thiết kế, giấy phép 3 năm', 3000, 9000, 'Intangible asset', 'Administrative expenses', 'A purchased licence that will be used for years is an intangible asset.', 'Giấy phép mua về dùng nhiều năm là tài sản vô hình.'],
      ['Invoice', 'Bright Media', 'Adverts for the product launch', 'Quảng cáo ra mắt sản phẩm', 2000, 8000, 'Distribution costs', 'Intangible asset', 'Advertising is always an expense when incurred.', 'Quảng cáo luôn là chi phí khi phát sinh.']] },
    B4: { title: T('Sales ledger', 'Sổ bán hàng'), col: T('Account', 'Tài khoản'), kinds: ['acc', 'per', 'amt', 'dup'], late: [0, 3], items: [
      ['Delivery note', 'Saigon Stores', 'Goods delivered and signed for', 'Hàng đã giao và khách đã ký nhận', 5000, 16000, 'Revenue', 'Contract liability', 'Control passed when the customer signed, so it is revenue.', 'Quyền kiểm soát chuyển khi khách ký nhận nên là doanh thu.'],
      ['Receipt', 'Can Tho Mart', 'Deposit for goods not yet delivered', 'Tiền cọc cho hàng chưa giao', 2000, 7000, 'Contract liability', 'Revenue', 'Nothing has been delivered yet. The company owes the customer goods.', 'Chưa giao gì cả. Công ty còn nợ khách hàng hóa.'],
      ['Contract', 'Hue Hotels', 'Servicing for 20X6, paid in advance', 'Bảo trì năm 20X6, trả trước', 1800, 6000, 'Contract liability', 'Revenue', 'The service is performed next year, so the revenue is next year\'s.', 'Dịch vụ thực hiện năm sau nên doanh thu thuộc năm sau.'],
      ['Delivery note', 'Da Lat Foods', 'Goods delivered, 30 days to pay', 'Hàng đã giao, trả sau 30 ngày', 4000, 14000, 'Revenue', 'Contract liability', 'Revenue does not wait for the cash. Delivery is what counts.', 'Doanh thu không đợi tiền về. Việc giao hàng mới quyết định.'],
      ['Tax summary', 'Tax office', 'Sales tax collected from customers', 'Thuế bán hàng thu hộ', 900, 3000, 'Sales tax payable', 'Revenue', 'Tax collected for the government is not the company\'s revenue.', 'Thuế thu hộ nhà nước không phải doanh thu của công ty.']] },
    B7: { title: T('Lease register', 'Danh sách hợp đồng thuê'), col: T('Treatment', 'Cách xử lý'), accR: T('Wrong treatment', 'Sai cách xử lý'), kinds: ['acc', 'amt', 'dup'], note: T('The company uses both lessee exemptions wherever they are allowed.', 'Công ty dùng cả hai miễn trừ của bên thuê khi được phép.'),
      names: { on: T('Right-of-use asset', 'Tài sản quyền sử dụng'), ex: T('Expense as paid', 'Ghi chi phí khi trả') }, items: [
      ['Lease', 'Tower One', 'Office floor for 5 years', 'Sàn văn phòng, 5 năm', 60000, 150000, 'on', 'ex', 'The lease is longer than 12 months, so it goes on the balance sheet.', 'Hợp đồng dài hơn 12 tháng nên phải lên bảng cân đối.'],
      ['Lease', 'Lift & Shift', 'Forklift for 10 months, no option to buy', 'Xe nâng 10 tháng, không có quyền mua', 3000, 8000, 'ex', 'on', 'Up to 12 months with no purchase option is a short-term lease.', 'Không quá 12 tháng và không có quyền mua là thuê ngắn hạn.'],
      ['Lease', 'PC World Rentals', 'Laptops, low value when new', 'Máy tính xách tay giá trị thấp', 1000, 3000, 'ex', 'on', 'Low-value items may be expensed.', 'Tài sản giá trị thấp được ghi thẳng vào chi phí.'],
      ['Lease', 'Mekong Motors', 'Delivery vans for 3 years', 'Xe giao hàng, 3 năm', 30000, 80000, 'on', 'ex', 'A three-year lease creates an asset and a liability.', 'Hợp đồng ba năm tạo ra tài sản và nợ phải trả.'],
      ['Lease', 'Port Storage', 'Warehouse for 8 months with an option to buy', 'Kho 8 tháng, có quyền mua', 20000, 60000, 'on', 'ex', 'A purchase option rules out the short-term exemption.', 'Có quyền mua thì không được miễn trừ thuê ngắn hạn.']] },
    B8: { title: T('Provisions schedule', 'Bảng dự phòng'), col: T('Treatment', 'Cách xử lý'), accR: T('Wrong treatment', 'Sai cách xử lý'), kinds: ['acc', 'amt', 'dup'],
      names: { pv: T('Provision', 'Lập dự phòng'), ds: T('Disclose only', 'Chỉ thuyết minh'), no: T('Nothing', 'Không ghi nhận') }, items: [
      ['Lawyer letter', 'Le & Partners', 'Injury claim, company will probably pay', 'Kiện thương tích, nhiều khả năng phải trả', 20000, 70000, 'pv', 'ds', 'A present obligation, probable payment and a reliable estimate: IAS 37 requires a provision.', 'Nghĩa vụ hiện tại, khả năng chi trả cao và ước tính được: IAS 37 yêu cầu lập dự phòng.'],
      ['Lawyer letter', 'Pham Legal', 'Patent claim, 20% chance of losing', 'Kiện bằng sáng chế, 20% khả năng thua', 30000, 90000, 'ds', 'pv', 'Payment is possible, not probable, so it is a contingent liability.', 'Chỉ có thể xảy ra, chưa chắc chắn, nên là nợ tiềm tàng.'],
      ['Board minutes', 'Board', 'Losses expected next year', 'Khoản lỗ dự kiến năm sau', 25000, 80000, 'no', 'pv', 'Future operating losses are not a present obligation.', 'Lỗ hoạt động trong tương lai không phải nghĩa vụ hiện tại.'],
      ['Claims report', 'Service desk', 'Warranty repairs on goods already sold', 'Sửa bảo hành cho hàng đã bán', 8000, 24000, 'pv', 'no', 'The sale created the obligation, so the repairs are provided for now.', 'Việc bán hàng đã tạo ra nghĩa vụ nên phải lập dự phòng ngay.'],
      ['Memo', 'Site manager', 'Roof repair planned for next year', 'Dự định sửa mái nhà năm sau', 10000, 40000, 'no', 'pv', 'The company could decide not to do it, so there is no obligation yet.', 'Công ty có thể không làm nên chưa có nghĩa vụ.']] },
    B11: { title: T('Changes this year', 'Các thay đổi trong năm'), col: T('Treatment', 'Cách xử lý'), accR: T('Wrong treatment', 'Sai cách xử lý'), kinds: ['acc', 'amt', 'dup'],
      names: { re: T('Restate prior years', 'Trình bày lại năm trước'), fw: T('This year onwards', 'Từ năm nay trở đi') }, items: [
      ['Memo', 'Asset team', 'Machine life cut from 10 to 7 years', 'Giảm thời gian dùng máy từ 10 xuống 7 năm', 6000, 20000, 'fw', 're', 'A change in useful life is a change in estimate.', 'Thay đổi thời gian sử dụng là thay đổi ước tính.'],
      ['Count sheet', 'Warehouse', "Inventory left out of last year's count (material)", 'Hàng bị bỏ sót khi kiểm kê năm trước (trọng yếu)', 30000, 80000, 're', 'fw', 'A material prior period error is corrected by restating.', 'Sai sót trọng yếu kỳ trước phải trình bày lại.'],
      ['Policy note', 'Finance team', 'Inventory policy moved from FIFO to weighted average', 'Đổi chính sách hàng tồn kho từ FIFO sang bình quân', 9000, 30000, 're', 'fw', 'A change in accounting policy is applied retrospectively.', 'Thay đổi chính sách kế toán được áp dụng hồi tố.'],
      ['Memo', 'Credit control', 'New estimate of bad debts', 'Ước tính mới về nợ xấu', 4000, 15000, 'fw', 're', 'New information about an estimate changes this year and later years only.', 'Thông tin mới về ước tính chỉ ảnh hưởng năm nay và các năm sau.'],
      ['Memo', 'Asset team', 'Vans moved from straight line to reducing balance', 'Xe chuyển khấu hao đường thẳng sang số dư giảm dần', 5000, 18000, 'fw', 're', 'IAS 8 and IAS 16 treat a new depreciation method as a change in estimate.', 'IAS 8 và IAS 16 coi việc đổi phương pháp khấu hao là thay đổi ước tính.']] },
    C2: { title: T('Related party list', 'Danh sách bên liên quan'), col: T('Treatment', 'Cách xử lý'), accR: T('Wrong treatment', 'Sai cách xử lý'), kinds: ['acc', 'amt', 'dup'],
      names: { rp: T('Related party', 'Bên liên quan'), or: T('Ordinary party', 'Bên thông thường') }, items: [
      ['Contract', 'Ly Interiors', "Shop fittings bought from the CEO's wife's company", 'Mua nội thất từ công ty của vợ tổng giám đốc', 20000, 70000, 'rp', 'or', 'A company controlled by close family of key management is a related party.', 'Công ty do người thân của ban điều hành kiểm soát là bên liên quan.'],
      ['Contract', 'Dawn Dairy', 'Largest supplier, no shared owners', 'Nhà cung cấp lớn nhất, không chung chủ', 60000, 160000, 'or', 'rp', 'Buying a lot from someone does not make them related.', 'Mua nhiều hàng không làm họ thành bên liên quan.'],
      ['Payroll', 'HR', "Directors' salaries and bonuses", 'Lương thưởng của ban giám đốc', 50000, 120000, 'rp', 'or', 'Pay of key management must be disclosed under IAS 24.', 'Thù lao nhân sự chủ chốt phải thuyết minh theo IAS 24.'],
      ['Loan letter', 'Delta Bank', 'Ordinary bank loan', 'Khoản vay ngân hàng thông thường', 40000, 150000, 'or', 'rp', 'A lender is not related just because it lends.', 'Bên cho vay không phải bên liên quan chỉ vì cho vay.'],
      ['Invoice', 'Riverside Cafe', 'Sales to an associate (30% owned)', 'Bán hàng cho công ty liên kết (sở hữu 30%)', 15000, 45000, 'rp', 'or', 'An associate is a related party.', 'Công ty liên kết là bên liên quan.']] },
    C3: { title: T('Charity receipts', 'Khoản thu của quỹ từ thiện'), col: T('Account', 'Tài khoản'), kinds: ['acc', 'amt', 'per', 'dup'], names: { inc: T('Donation income', 'Thu nhập tài trợ'), def: T('Deferred income', 'Thu nhập hoãn lại'), oth: T('Trading income', 'Thu nhập bán hàng') }, late: [0, 2, 3], items: [
      ['Receipt', 'Nguyen family', 'Gift with no conditions', 'Quà tặng không điều kiện', 1000, 5000, 'inc', 'def', 'A gift with no conditions is income when received.', 'Quà tặng không điều kiện là thu nhập khi nhận.'],
      ['Grant letter', 'City fund', 'Clinic grant, returned if the clinic is not built', 'Trợ cấp xây phòng khám, phải trả lại nếu không xây', 20000, 60000, 'def', 'inc', 'Until the condition is met the money may have to go back.', 'Khi chưa đạt điều kiện, tiền có thể phải trả lại.'],
      ['Till report', 'Charity shop', 'Sale of second-hand clothes', 'Bán quần áo cũ', 800, 4000, 'oth', 'inc', 'Customers received goods, so this is a sale and not a gift.', 'Khách nhận hàng nên đây là bán hàng, không phải quà tặng.'],
      ['Receipt', 'Blue Harbor Co', 'Company donation for general use', 'Doanh nghiệp tài trợ dùng chung', 3000, 9000, 'inc', 'def', 'It can be spent on anything, so nothing is deferred.', 'Dùng vào việc gì cũng được nên không hoãn lại.']] },
    D1: { title: T('Group balances', 'Số dư trong tập đoàn'), col: T('On consolidation', 'Khi hợp nhất'), accR: T('Wrong treatment', 'Sai cách xử lý'), kinds: ['acc', 'amt', 'dup'],
      names: { ca: T('Cancel', 'Loại trừ'), ke: T('Keep', 'Giữ lại') }, items: [
      ['Loan agreement', 'Parent and subsidiary', 'Loan from the parent to its subsidiary', 'Công ty mẹ cho công ty con vay', 40000, 120000, 'ca', 'ke', 'A group cannot owe money to itself.', 'Tập đoàn không thể nợ chính mình.'],
      ['Statement', 'Outside supplier', 'Subsidiary owes an outside supplier', 'Công ty con nợ nhà cung cấp bên ngoài', 9000, 40000, 'ke', 'ca', 'The supplier is outside the group, so the debt is real.', 'Nhà cung cấp ở ngoài tập đoàn nên khoản nợ là thật.'],
      ['Dividend notice', 'Subsidiary', 'Dividend paid by the subsidiary to the parent', 'Công ty con trả cổ tức cho công ty mẹ', 10000, 30000, 'ca', 'ke', 'Money moving inside the group is not income of the group.', 'Tiền chuyển trong nội bộ không phải thu nhập của tập đoàn.'],
      ['Invoice', 'Parent', 'Management fee charged to the subsidiary', 'Phí quản lý công ty mẹ tính cho công ty con', 6000, 20000, 'ca', 'ke', 'The income of one is the expense of the other.', 'Thu nhập bên này là chi phí bên kia.'],
      ['Invoice', 'Outside customer', 'Sale by the subsidiary to an outside customer', 'Công ty con bán cho khách bên ngoài', 15000, 60000, 'ke', 'ca', 'A sale to an outsider is a sale of the group.', 'Bán cho bên ngoài là doanh thu của tập đoàn.']] },
    D6: { title: T('Cash flow workings', 'Bảng tính lưu chuyển tiền tệ'), col: T('Section', 'Mục'), accR: T('Wrong section', 'Sai mục'), kinds: ['acc', 'amt', 'per', 'dup'],
      names: { op: T('Operating', 'Hoạt động kinh doanh'), iv: T('Investing', 'Hoạt động đầu tư'), fi: T('Financing', 'Hoạt động tài chính') }, late: [0, 1, 2, 3, 4, 5], items: [
      ['Bank advice', 'Kobe Presses', 'Paid for a new press', 'Trả tiền mua máy cán mới', 40000, 95000, 'iv', 'op', 'Buying long-term assets is investing.', 'Mua tài sản dài hạn là hoạt động đầu tư.'],
      ['Bank advice', 'Delta Bank', 'New bank loan received', 'Nhận khoản vay ngân hàng mới', 50000, 150000, 'fi', 'iv', 'Borrowing changes how the company is funded.', 'Đi vay làm thay đổi nguồn vốn của công ty.'],
      ['Bank advice', 'Shareholders', 'Dividend paid', 'Trả cổ tức', 10000, 40000, 'fi', 'op', 'A dividend is a return to the owners who provide finance.', 'Cổ tức là phần trả cho chủ sở hữu, những người góp vốn.'],
      ['Bank advice', 'Customers', 'Cash received from customers', 'Thu tiền từ khách hàng', 60000, 180000, 'op', 'fi', 'Selling is what the company does every day.', 'Bán hàng là hoạt động hằng ngày của công ty.'],
      ['Bank advice', 'Van buyer', 'Old van sold', 'Bán xe cũ', 4000, 12000, 'iv', 'op', 'Cash from selling a long-term asset is investing.', 'Tiền bán tài sản dài hạn là hoạt động đầu tư.'],
      ['Bank advice', 'Tower One', 'Lease principal repaid', 'Trả nợ gốc thuê tài sản', 8000, 26000, 'fi', 'op', 'Repaying the principal of a lease is financing.', 'Trả nợ gốc thuê tài sản là hoạt động tài chính.']] }
  };
  const colName = (th, k) => (th.names && th.names[k]) || acc(k);
  const pfx = { Invoice: 'INV', Receipt: 'RCT', 'Delivery note': 'DN', Contract: 'CON', Lease: 'LSE' };
  const KINDVI = { Invoice: 'Hóa đơn', Receipt: 'Biên nhận', 'Delivery note': 'Phiếu giao hàng', Contract: 'Hợp đồng', Lease: 'Hợp đồng thuê', 'Tax summary': 'Bảng thuế', 'Lawyer letter': 'Thư luật sư', 'Board minutes': 'Biên bản họp', 'Claims report': 'Báo cáo khiếu nại', Memo: 'Ghi chú nội bộ', 'Count sheet': 'Phiếu kiểm kê', 'Policy note': 'Ghi chú chính sách', Payroll: 'Bảng lương', 'Loan letter': 'Thư vay vốn', 'Grant letter': 'Thư trợ cấp', 'Till report': 'Báo cáo quầy', 'Loan agreement': 'Hợp đồng vay', Statement: 'Bảng đối chiếu', 'Dividend notice': 'Thông báo cổ tức', 'Bank advice': 'Giấy báo ngân hàng' };
  const task = n => T(`Compare each line with its document. ${n === 1 ? 'One line is' : `${n === 2 ? 'Two' : 'Three'} lines are`} wrong. Tap a wrong line and say what the problem is.`, `So từng dòng với chứng từ. Có ${n} dòng sai. Bấm vào dòng sai rồi chọn lỗi.`);

  function build(topic, th, items, errs) {
    let no = U.ri(110, 640); const docs = [], lines = [];
    items.forEach((it, i) => {
      const [kind, from, en, vi, lo, hi, right, wrong, wEn, wVi] = it, err = errs[i], n = U.nice(U.ri(lo, hi), 10) + (hi < 20000 ? 0 : 0), ref = `${pfx[kind] || 'DOC'}-${no += U.ri(2, 9)}`;
      const d = err === 'per' ? U.ri(3, 11) : U.ri(5, 27), date = err === 'per' ? T(`${d} Jan 20X6`, `${d}/1/20X6`) : T(`${d} Dec 20X5`, `${d}/12/20X5`);
      docs.push({ ref, kind: T(kind, KINDVI[kind] || kind), from, what: T(en, vi), date, n });
      const l = { ref, what: T(en, vi), date: err === 'per' ? T('31 Dec 20X5', '31/12/20X5') : date, col: colName(th, err === 'acc' ? wrong : right), n: err === 'amt' ? swap(n) : n, err: err && err !== 'dup' ? err : null };
      l.note = err === 'amt' ? T(`${ref}: the document says ${$f(n)}, the ledger says ${$f(l.n)}.`, `${ref}: chứng từ ghi ${$f(n)}, sổ ghi ${$f(l.n)}.`)
        : err === 'per' ? T(`${ref}: this happened on ${date.en}, after the year end of 31 December 20X5. It belongs to next year.`, `${ref}: việc này diễn ra ngày ${date.vi}, sau ngày kết thúc năm 31/12/20X5. Khoản này thuộc năm sau.`)
        : err === 'acc' ? T(`${ref}: should be "${colName(th, right).en}". ${wEn}`, `${ref}: phải là "${colName(th, right).vi}". ${wVi}`) : null;
      lines.push(l);
      if (err === 'dup') { l.grp = 1; lines.push(Object.assign({}, l, { err: 'dup', note: T(`${ref} is in the ledger twice, but there is only one document.`, `${ref} được ghi hai lần trong sổ nhưng chỉ có một chứng từ.`) })); }
    });
    if (errs.doc) {
      const [kind, , en, vi, lo, hi, right] = errs.doc, ref = `${pfx[kind] || 'DOC'}-${no + U.ri(12, 40)}`;
      lines.push({ ref, what: T(en, vi), date: T(`${U.ri(12, 29)} Dec 20X5`, '12/20X5'), col: colName(th, right), n: U.nice(U.ri(lo, hi), 10), err: 'doc', note: T(`${ref}: there is no document for this line, so nothing supports it.`, `${ref}: không có chứng từ cho dòng này nên không có gì chứng minh.`) });
    }
    const first = lines[0]; const mixed = [first].concat(U.shuffle(lines.slice(1)));
    /* the repeat must come after the original */
    const g = mixed.map((l, i) => (l.grp ? i : -1)).filter(i => i >= 0); if (g.length === 2) { const o = mixed[g[0]], p = mixed[g[1]]; if (o.err === 'dup') { mixed[g[0]] = p; mixed[g[1]] = o; } }
    const bad = mixed.filter(l => l.err), kinds = th.kinds.slice();
    return { type: 'match', topic, generated: true, id: topic + '-match', title: th.title, note: th.note || null, col: th.col, docs: U.shuffle(docs), lines: mixed, reasons: kinds.map(k => ({ k, t: k === 'acc' && th.accR ? th.accR : REASON[k] })),
      q: task(bad.length), explain: FR.cat(...bad.map((l, i) => FR.cat(i ? '<br>' : '', l.note))) };
  }
  TK.themes = TH;
  function matchGeneric(topic) {
    const th = TH[topic], n = Math.min(th.items.length, 4), pool = U.shuffle(th.items), items = pool.slice(0, n), errs = {};
    const kinds = ['acc'].concat(U.shuffle(th.kinds.filter(k => k !== 'acc' && !(k === 'doc' && !pool[n])))).slice(0, 2), idx = U.shuffle(items.map((_, i) => i));
    const late = i => (th.late || []).includes(th.items.indexOf(items[i]));
    kinds.sort((a, b) => (b === 'per') - (a === 'per')).forEach(k => {
      if (k === 'doc') return void (errs.doc = pool[n]);
      if (k === 'per' && !idx.some(late)) k = 'amt';
      const at = k === 'per' ? idx.findIndex(late) : 0; errs[idx.splice(at, 1)[0]] = k;
    });
    return build(topic, th, items, errs);
  }
  const R3 = { cost: T('Should be at cost', 'Phải ghi theo giá gốc'), nrv: T('Should be at NRV', 'Phải ghi theo NRV'), amt: REASON.amt, close: T('Needs the closing rate', 'Phải dùng tỷ giá cuối kỳ'), hist: T('Needs the rate on the day', 'Phải dùng tỷ giá ngày giao dịch') };
  function matchB9() {
    const names = U.shuffle([['Lamps', 'Đèn bàn'], ['Rice cookers', 'Nồi cơm điện'], ['School bags', 'Cặp sách'], ['Fans', 'Quạt máy'], ['Kettles', 'Ấm đun nước'], ['Radios', 'Máy thu thanh']]).slice(0, 5), errs = U.shuffle(['nrv', U.pick(['cost', 'nrv']), null, null, null]);
    let no = U.ri(200, 600); const docs = [], lines = [];
    names.forEach((nm, i) => {
      const e = errs[i], low = e === 'nrv' || (e == null && Math.random() < .4), cost = U.nice(U.ri(4000, 15000), 100), sell = low ? U.nice(cost * U.pick([.8, .9, 1.0]), 100) : U.nice(cost * U.pick([1.3, 1.5, 1.6]), 100), out = U.nice(cost * .1, 100) || 100, nrv = sell - out, val = Math.min(cost, nrv), ref = 'CS-' + (no += U.ri(2, 8));
      docs.push({ ref, kind: T('Count sheet', 'Phiếu kiểm kê'), from: 'Warehouse', what: T(nm[0], nm[1]), date: T('31 Dec 20X5', '31/12/20X5'), rows: [[T('Cost', 'Giá gốc'), cost], [T('Selling price', 'Giá bán'), sell], [T('Costs to sell', 'Chi phí bán'), out]] });
      const n = e === 'nrv' ? cost : e === 'cost' ? nrv : val;
      lines.push({ ref, what: T(nm[0], nm[1]), date: T('31 Dec 20X5', '31/12/20X5'), col: T('Inventory', 'Hàng tồn kho'), n, err: e, note: e ? T(`${ref}: cost ${$f(cost)}, NRV ${$f(sell)} − ${$f(out)} = ${$f(nrv)}. The lower is ${$f(val)}.`, `${ref}: giá gốc ${$f(cost)}, NRV ${$f(sell)} − ${$f(out)} = ${$f(nrv)}. Số thấp hơn là ${$f(val)}.`) : null });
    });
    const bad = lines.filter(l => l.err);
    return { type: 'match', topic: 'B9', generated: true, id: 'B9-match', title: T('Inventory valuation', 'Định giá hàng tồn kho'), col: T('Account', 'Tài khoản'), docs: U.shuffle(docs), lines, reasons: ['cost', 'nrv'].map(k => ({ k, t: R3[k] })), q: task(bad.length),
      note: T('IAS 2: inventory is carried at the lower of cost and net realisable value (NRV).', 'IAS 2: hàng tồn kho ghi theo số thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện (NRV).'), explain: FR.cat(...bad.map((l, i) => FR.cat(i ? '<br>' : '', l.note))) };
  }
  function matchB13() {
    const close = U.pick([1.2, 1.25, 1.3]), items = U.shuffle([['Owed to a supplier in Lyon', 'Nợ nhà cung cấp ở Lyon', 1], ['Goods from Milan, still in store', 'Hàng từ Milan, còn trong kho', 0], ['Owed by a customer in Madrid', 'Khách ở Madrid còn nợ', 1], ['Machine bought from Munich', 'Máy mua từ Munich', 0], ['Cash in a euro account', 'Tiền trong tài khoản euro', 1]]).slice(0, 5), errI = U.shuffle([0, 1, 2, 3, 4]).slice(0, 2);
    let no = U.ri(200, 600); const docs = [], lines = [];
    items.forEach((it, i) => {
      const e = errI.includes(i), r0 = U.pick([1.1, 1.15, 1.4]), eur = U.ri(4, 40) * 1000, mon = it[2], right = Math.round(eur * (mon ? close : r0)), wrong = Math.round(eur * (mon ? r0 : close)), ref = 'FX-' + (no += U.ri(2, 8));
      docs.push({ ref, kind: T('Document', 'Chứng từ'), from: 'Euro', what: T(it[0], it[1]), date: T(`${U.ri(3, 28)} Oct 20X5`, 'Tháng 10/20X5'), rows: [[T('Amount', 'Số tiền'), '€' + U.fmt(eur)], [T('Rate on the day', 'Tỷ giá ngày giao dịch'), '$' + r0.toFixed(2)], [T('Closing rate', 'Tỷ giá cuối kỳ'), '$' + close.toFixed(2)]] });
      lines.push({ ref, what: T(it[0], it[1]), date: T('31 Dec 20X5', '31/12/20X5'), col: T(mon ? 'Monetary item' : 'Non-monetary item', mon ? 'Khoản mục tiền tệ' : 'Khoản mục phi tiền tệ'), n: e ? wrong : right, err: e ? (mon ? 'close' : 'hist') : null,
        note: e ? (mon ? T(`${ref}: money items use the closing rate: €${U.fmt(eur)} × ${close.toFixed(2)} = ${$f(right)}.`, `${ref}: khoản mục tiền tệ dùng tỷ giá cuối kỳ: €${U.fmt(eur)} × ${close.toFixed(2)} = ${$f(right)}.`) : T(`${ref}: this is not money, so it stays at the rate on the day: €${U.fmt(eur)} × ${r0.toFixed(2)} = ${$f(right)}.`, `${ref}: đây không phải tiền nên giữ tỷ giá ngày giao dịch: €${U.fmt(eur)} × ${r0.toFixed(2)} = ${$f(right)}.`)) : null });
    });
    const bad = lines.filter(l => l.err);
    return { type: 'match', topic: 'B13', generated: true, id: 'B13-match', title: T('Euro balances at the year end', 'Số dư euro cuối năm'), col: T('Type', 'Loại'), docs: U.shuffle(docs), lines, reasons: ['close', 'hist'].map(k => ({ k, t: R3[k] })), q: task(bad.length), explain: FR.cat(...bad.map((l, i) => FR.cat(i ? '<br>' : '', l.note))) };
  }
  const MATCH = Object.assign({}, ...Object.keys(TH).map(k => ({ [k]: () => matchGeneric(k) })), { B9: matchB9, B13: matchB13 });
  /* the very first case: small, with two errors that are easy to see once you look at the paper */
  TK.first = () => { const i = TH.A1.items, r = build('A1', TH.A1, [i[0], i[2], i[1]], { 0: 'amt', 1: 'acc' }); r.first = 1; return r; };

  /* ================= 2. Build the journal ================= */
  const PP = 'Property, plant and equipment', AD = 'Accumulated depreciation', FC = 'Finance costs';
  const D = {
    A1: [
      () => { const p = U.ri(4, 20) * 1200, u = p / 4; return [[`On 1 October the company pays ${$f(p)} for 12 months of insurance. The year ends on 31 December. Record the payment and the year-end split in one entry.`, `Ngày 1/10 công ty trả ${$f(p)} cho 12 tháng bảo hiểm. Năm tài chính kết thúc 31/12. Lập một bút toán gồm khoản trả và phần phân bổ cuối năm.`], [['Administrative expenses', u], ['Prepayments', p - u]], [['Cash', p]], [['Administrative expenses', p], ['Accruals', p - u]], [`Three of the 12 months are used: ${$f(u)} is this year's expense. The other nine months, ${$f(p - u)}, are an asset.`, `Đã dùng 3/12 tháng: ${$f(u)} là chi phí năm nay. Chín tháng còn lại, ${$f(p - u)}, là tài sản.`]]; },
      () => { const a = U.ri(8, 40) * 100; return [[`December's electricity, about ${$f(a)}, has been used but the bill has not arrived. What is the year-end entry?`, `Điện tháng 12, khoảng ${$f(a)}, đã dùng nhưng chưa có hóa đơn. Bút toán cuối năm là gì?`], [['Administrative expenses', a]], [['Accruals', a]], [['Prepayments', a], ['Cash', a], ['Inventory', a]], ['Accruals accounting records the cost when it is used, not when the bill comes.', 'Cơ sở dồn tích ghi chi phí khi sử dụng, không đợi hóa đơn.']]; },
      () => { const a = U.ri(5, 30) * 10000; return [[`The company "sells" timber to a bank for ${$f(a)} and must buy it back in a year at a higher price. The timber never leaves the yard. Record the cash received.`, `Công ty "bán" gỗ cho ngân hàng lấy ${$f(a)} và phải mua lại sau một năm với giá cao hơn. Gỗ vẫn nằm trong kho. Ghi nhận số tiền nhận được.`], [['Cash', a]], [['Loan', a]], [['Revenue', a], ['Inventory', a], ['Other income', a]], ['In substance this is a loan with the timber as security, so there is no sale.', 'Về bản chất đây là khoản vay có gỗ làm bảo đảm, nên không có giao dịch bán.']]; }],
    A2: [() => { const a = U.ri(10, 60) * 1000; return [[`Last year's closing inventory was overstated by ${$f(a)}, a material error. That inventory has since been sold. How are this year's opening balances corrected?`, `Hàng tồn kho cuối năm trước bị ghi cao hơn ${$f(a)}, một sai sót trọng yếu. Số hàng đó nay đã bán. Sửa số dư đầu năm nay thế nào?`], [['Retained earnings', a]], [['Inventory', a]], [['Cost of sales', a], ['Revenue', a], ['Administrative expenses', a]], ['IAS 8: a material prior period error goes through opening retained earnings, not this year\'s profit.', 'IAS 8: sai sót trọng yếu kỳ trước điều chỉnh vào lợi nhuận giữ lại đầu kỳ, không vào lãi lỗ năm nay.']]; }],
    B1: [
      () => { const c = U.ri(6, 20) * 10000, ac = U.nice(c * U.pick([.4, .5, .6]), 1000), ca = c - ac, gain = Math.random() < .5, g = U.ri(2, 8) * 1000, p = gain ? ca + g : ca - g; return [[`A machine that cost ${$f(c)}, with accumulated depreciation of ${$f(ac)}, is sold for ${$f(p)} cash.`, `Máy có nguyên giá ${$f(c)}, hao mòn lũy kế ${$f(ac)}, được bán thu ${$f(p)} tiền mặt.`], [['Cash', p], [AD, ac]].concat(gain ? [] : [['Loss on disposal', g]]), [[PP, c]].concat(gain ? [['Gain on disposal', g]] : []), [[PP, ca], ['Revenue', p]].concat(gain ? [] : [['Gain on disposal', g]]), [`Carrying amount ${$f(c)} − ${$f(ac)} = ${$f(ca)}. Sold for ${$f(p)}, so there is a ${gain ? 'gain' : 'loss'} of ${$f(g)}.`, `Giá trị ghi sổ ${$f(c)} − ${$f(ac)} = ${$f(ca)}. Bán được ${$f(p)} nên ${gain ? 'lãi' : 'lỗ'} ${$f(g)}.`]]; },
      () => { const c = U.ri(20, 80) * 10000, d = U.ri(2, 9) * 10000; return [[`A furnace is bought for ${$f(c)} cash. The company must remove it at the end of its life; the present value of that cost is ${$f(d)}.`, `Mua lò nung ${$f(c)} trả bằng tiền. Công ty phải tháo dỡ khi hết thời gian dùng; giá trị hiện tại của chi phí đó là ${$f(d)}.`], [[PP, c + d]], [['Cash', c], ['Provision', d]], [[PP, c], ['Repairs expense', d]], ['IAS 16 includes the present value of dismantling costs in the cost of the asset, with a provision under IAS 37.', 'IAS 16 tính giá trị hiện tại của chi phí tháo dỡ vào nguyên giá, đối ứng dự phòng theo IAS 37.']]; }],
    B2: [() => { const r = U.ri(5, 20) * 1000, d = U.ri(10, 40) * 1000; return [[`The company pays ${$f(r + d)} for a project: ${$f(r)} on research, and ${$f(d)} on development after all the IAS 38 criteria were met.`, `Công ty trả ${$f(r + d)} cho một dự án: ${$f(r)} cho nghiên cứu và ${$f(d)} cho phát triển sau khi đạt đủ tiêu chí IAS 38.`], [['Research expense', r], ['Intangible asset', d]], [['Cash', r + d]], [['Intangible asset', r + d], ['Provision', d]], ['Research is always an expense. Development is capitalised only from the date all the criteria are met.', 'Nghiên cứu luôn là chi phí. Phát triển chỉ được vốn hóa từ ngày đạt đủ tiêu chí.']]; }],
    B3: [() => { const s = U.ri(2, 8) * 10000, x = U.ri(2, 8) * 10000; return [[`A building that was revalued upwards is now impaired by ${$f(s + x)}. Its revaluation surplus is ${$f(s)}.`, `Tòa nhà từng được đánh giá tăng nay suy giảm ${$f(s + x)}. Thặng dư đánh giá lại của tài sản này là ${$f(s)}.`], [['Revaluation surplus', s], ['Impairment loss', x]], [[PP, s + x]], [['Impairment loss', s + x], ['Provision', x]], [`The loss first uses up the surplus of ${$f(s)}. Only the remaining ${$f(x)} goes to profit or loss.`, `Khoản lỗ dùng hết thặng dư ${$f(s)} trước. Chỉ phần còn lại ${$f(x)} vào lãi lỗ.`]]; }],
    B4: [() => { const g = U.ri(8, 40) * 1000, s = U.ri(1, 8) * 1000; return [[`Goods are delivered on credit with a year of servicing included. The total price is ${$f(g + s)}: ${$f(g)} belongs to the goods and ${$f(s)} to the servicing, which starts next month.`, `Giao hàng bán chịu kèm một năm bảo trì. Tổng giá ${$f(g + s)}: ${$f(g)} cho hàng và ${$f(s)} cho bảo trì, bắt đầu từ tháng sau.`], [['Trade receivables', g + s]], [['Revenue', g], ['Contract liability', s]], [['Revenue', g + s], ['Cash', g + s]], ['There are two promises. The goods are delivered; the servicing is still owed to the customer.', 'Có hai cam kết. Hàng đã giao; bảo trì thì còn nợ khách.']]; }],
    B5: [() => { const a = U.ri(4, 20) * 10000, y = U.pick([5, 8, 10]); return [[`A grant of ${$f(a)} was received at the start of the year for equipment with a ${y}-year life. All of it is still in deferred income. Record this year's release.`, `Đầu năm nhận trợ cấp ${$f(a)} cho thiết bị dùng ${y} năm. Toàn bộ vẫn nằm ở thu nhập hoãn lại. Ghi nhận phần phân bổ năm nay.`], [['Deferred income', a / y]], [['Other income', a / y]], [['Deferred income', a], ['Cash', a / y], ['Revenue', a / y]], [`${$f(a)} ÷ ${y} years = ${$f(a / y)} goes to profit or loss each year.`, `${$f(a)} ÷ ${y} năm = ${$f(a / y)} vào lãi lỗ mỗi năm.`]]; }],
    B6: [() => { const t = U.ri(20, 80) * 10000, e = U.nice(t * U.pick([.06, .08, .1]), 1000); return [[`Convertible loan notes are issued for ${$f(t)} cash. The present value of the payments, using the rate for a loan without conversion, is ${$f(t - e)}.`, `Phát hành trái phiếu chuyển đổi thu ${$f(t)}. Giá trị hiện tại của các khoản trả, theo lãi suất của khoản vay không chuyển đổi, là ${$f(t - e)}.`], [['Cash', t]], [['Loan', t - e], ['Equity component of loan', e]], [['Loan', t], ['Finance income', e]], [`The liability is the present value, ${$f(t - e)}. What is left, ${$f(e)}, is equity.`, `Nợ phải trả là giá trị hiện tại ${$f(t - e)}. Phần còn lại ${$f(e)} là vốn chủ sở hữu.`]]; }],
    B7: [
      () => { const li = U.ri(8, 30) * 10000, r = U.pick([5, 6, 8, 10]), i = li * r / 100, p = U.nice(i + li * .2, 1000); return [[`The lease liability at the start of the year is ${$f(li)} and the rate is ${r}%. The yearly payment of ${$f(p)} is made on the last day. Record the interest and the payment in one entry.`, `Nợ thuê đầu năm là ${$f(li)}, lãi suất ${r}%. Tiền thuê năm ${$f(p)} trả vào ngày cuối năm. Gộp lãi và khoản trả vào một bút toán.`], [[FC, i], ['Lease liability', p - i]], [['Cash', p]], [['Lease liability', p], ['Depreciation expense', p - i]], [`Interest ${$f(li)} × ${r}% = ${$f(i)}. The rest of the payment, ${$f(p - i)}, reduces the liability.`, `Lãi ${$f(li)} × ${r}% = ${$f(i)}. Phần còn lại ${$f(p - i)} giảm nợ gốc.`]]; },
      () => { const pv = U.ri(10, 40) * 10000, d = U.ri(1, 6) * 10000; return [[`A lease starts. The company pays a deposit of ${$f(d)} today, and the present value of the future payments is ${$f(pv)}.`, `Bắt đầu thuê tài sản. Công ty trả trước ${$f(d)} hôm nay, giá trị hiện tại của các khoản còn lại là ${$f(pv)}.`], [['Right-of-use asset', pv + d]], [['Lease liability', pv], ['Cash', d]], [['Right-of-use asset', pv], [FC, d]], ['The asset includes the payment made on day one. The liability covers only what is still to be paid.', 'Tài sản gồm cả khoản trả ngày đầu. Nợ phải trả chỉ gồm phần chưa trả.']]; }],
    B8: [() => { const p = U.ri(5, 20) * 10000, s = p - U.ri(1, 4) * 10000; return [[`A claim provided for at ${$f(p)} is settled in cash for ${$f(s)}. The provision was charged to administrative expenses.`, `Vụ kiện đã dự phòng ${$f(p)} được dàn xếp bằng tiền ${$f(s)}. Dự phòng trước đây ghi vào chi phí quản lý.`], [['Provision', p]], [['Cash', s], ['Administrative expenses', p - s]], [['Provision', s], ['Revenue', p - s]], [`The provision has done its job. The unused ${$f(p - s)} goes back to the same expense line.`, `Dự phòng đã hết vai trò. Phần không dùng ${$f(p - s)} hoàn nhập vào chính dòng chi phí đó.`]]; }],
    B9: [() => { const c = U.ri(10, 40) * 1000, sell = U.nice(c * .85, 100), k = U.nice(c * .05, 100), w = c - (sell - k); return [[`Goods that cost ${$f(c)} can now be sold for only ${$f(sell)}, after spending ${$f(k)} to sell them. Record the year-end adjustment.`, `Hàng có giá gốc ${$f(c)} nay chỉ bán được ${$f(sell)}, và tốn ${$f(k)} để bán. Ghi bút toán điều chỉnh cuối năm.`], [['Cost of sales', w]], [['Inventory', w]], [['Cost of sales', c - sell], ['Inventory', c - sell], ['Provision', w]], [`NRV is ${$f(sell)} − ${$f(k)} = ${$f(sell - k)}. The write-down is ${$f(c)} − ${$f(sell - k)} = ${$f(w)}.`, `NRV là ${$f(sell)} − ${$f(k)} = ${$f(sell - k)}. Mức giảm là ${$f(c)} − ${$f(sell - k)} = ${$f(w)}.`]]; }],
    B10: [() => { const a = U.ri(20, 80) * 1000, b = U.ri(2, 12) * 1000; return [[`The tax bill for the year is estimated at ${$f(a)}. The deferred tax liability must also rise by ${$f(b)}, all through profit or loss.`, `Thuế phải nộp năm nay ước tính ${$f(a)}. Thuế hoãn lại phải trả cũng tăng ${$f(b)}, toàn bộ ghi vào lãi lỗ.`], [['Tax expense', a + b]], [['Current tax payable', a], ['Deferred tax liability', b]], [['Tax expense', a], ['Retained earnings', b]], ['The tax charge is current tax plus the movement in deferred tax.', 'Chi phí thuế gồm thuế hiện hành cộng biến động thuế hoãn lại.']]; }],
    B11: [() => { const c = U.ri(20, 60) * 10000, l = U.ri(2, 9) * 10000; return [[`Land with a carrying amount of ${$f(c)} now meets the conditions to be held for sale. Its fair value less costs to sell is ${$f(c - l)}.`, `Khu đất có giá trị ghi sổ ${$f(c)} nay đủ điều kiện nắm giữ để bán. Giá trị hợp lý trừ chi phí bán là ${$f(c - l)}.`], [['Asset held for sale', c - l], ['Impairment loss', l]], [[PP, c]], [['Asset held for sale', c], ['Revaluation surplus', l]], ['IFRS 5 uses the lower of carrying amount and fair value less costs to sell.', 'IFRS 5 dùng số thấp hơn giữa giá trị ghi sổ và giá trị hợp lý trừ chi phí bán.']]; }],
    B12: [() => { const n = U.ri(10, 60) * 10000, p = U.pick([1.5, 2, 2.5, 3]); return [[`A rights issue sells ${U.fmt(n)} new $1 shares at $${p.toFixed(2)} each, all paid in cash.`, `Phát hành quyền mua ${U.fmt(n)} cổ phiếu mới mệnh giá $1 với giá $${p.toFixed(2)}, thu đủ bằng tiền.`], [['Cash', n * p]], [['Share capital', n], ['Share premium', n * p - n]], [['Share capital', n * p], ['Retained earnings', n * p - n]], ['Share capital takes the nominal value. Everything above it goes to share premium.', 'Vốn cổ phần ghi theo mệnh giá. Phần cao hơn vào thặng dư vốn.']]; }],
    B13: [() => { const e = U.ri(10, 60) * 1000, r0 = U.pick([1.1, 1.15]), r1 = U.pick([1.2, 1.25]), a = Math.round(e * r0), b = Math.round(e * r1); return [[`Goods were bought on credit for €${U.fmt(e)} when €1 was $${r0.toFixed(2)}. The supplier is paid in the same year, when €1 is $${r1.toFixed(2)}. Record the payment.`, `Mua chịu hàng €${U.fmt(e)} khi €1 = $${r0.toFixed(2)}. Trả nhà cung cấp trong cùng năm, khi €1 = $${r1.toFixed(2)}. Ghi nhận khoản thanh toán.`], [['Trade payables', a], ['Foreign exchange loss', b - a]], [['Cash', b]], [['Trade payables', b], ['Inventory', b - a]], [`The debt was recorded at ${$f(a)} but takes ${$f(b)} to settle. The difference is an exchange loss.`, `Khoản nợ ghi ${$f(a)} nhưng phải trả ${$f(b)}. Chênh lệch là lỗ tỷ giá.`]]; }],
    C3: [() => { const a = U.ri(4, 20) * 1000, b = U.ri(10, 40) * 1000; return [[`A charity receives ${$f(a + b)}: ${$f(a)} with no conditions, and ${$f(b)} that must be returned unless a clinic opens next year.`, `Quỹ từ thiện nhận ${$f(a + b)}: ${$f(a)} không điều kiện và ${$f(b)} phải trả lại nếu năm sau không mở phòng khám.`], [['Cash', a + b]], [['Other income', a], ['Deferred income', b]], [['Other income', a + b], ['Share capital', b]], ['Money that may have to go back is not income yet.', 'Tiền có thể phải trả lại thì chưa phải thu nhập.']]; }],
    D1: [
      () => { const sc = U.ri(10, 30) * 10000, re = U.ri(10, 40) * 10000, gw = U.ri(4, 15) * 10000, nci = U.nice((sc + re) * .2, 1000) + 10000, inv = sc + re + gw - nci; return [[`A parent buys 80% of a subsidiary for ${$f(inv)}. On that date the subsidiary has share capital of ${$f(sc)} and retained earnings of ${$f(re)}, and the NCI is valued at ${$f(nci)}. Record the consolidation entry.`, `Công ty mẹ mua 80% công ty con với giá ${$f(inv)}. Ngày mua, công ty con có vốn cổ phần ${$f(sc)}, lợi nhuận giữ lại ${$f(re)}, và NCI được định giá ${$f(nci)}. Lập bút toán hợp nhất.`], [['Share capital', sc], ['Retained earnings', re], ['Goodwill', gw]], [['Investment in subsidiary', inv], ['Non-controlling interest', nci]], [['Cash', inv], ['Goodwill', gw + nci]], [`Goodwill = ${$f(inv)} + ${$f(nci)} − ${$f(sc + re)} = ${$f(gw)}.`, `Lợi thế thương mại = ${$f(inv)} + ${$f(nci)} − ${$f(sc + re)} = ${$f(gw)}.`]]; }],
    D2: [() => { const s = U.ri(10, 40) * 10000, u = U.ri(1, 6) * 5000; return [[`During the year the parent sold goods to its subsidiary for ${$f(s)}. Goods with an unrealised profit of ${$f(u)} are still in the subsidiary's store. Record the consolidation entry.`, `Trong năm công ty mẹ bán hàng cho công ty con ${$f(s)}. Hàng có lãi chưa thực hiện ${$f(u)} vẫn còn trong kho công ty con. Lập bút toán hợp nhất.`], [['Revenue', s]], [['Cost of sales', s - u], ['Inventory', u]], [['Cost of sales', s], ['Goodwill', u]], ['The sale inside the group is cancelled, and the profit still in inventory is removed.', 'Loại trừ giao dịch bán nội bộ và loại phần lãi còn nằm trong hàng tồn kho.']]; }],
    D3: [() => { const c = U.ri(20, 60) * 10000, g = U.ri(4, 20) * 10000; return [[`In its own books, a parent sells all its shares in a subsidiary for ${$f(c + g)} cash. The shares had cost ${$f(c)}. Ignore tax.`, `Trên sổ riêng, công ty mẹ bán toàn bộ cổ phần công ty con thu ${$f(c + g)}. Cổ phần có giá gốc ${$f(c)}. Bỏ qua thuế.`], [['Cash', c + g]], [['Investment in subsidiary', c], ['Gain on disposal', g]], [['Goodwill', g], ['Revenue', c + g]], ['In the parent\'s own books the gain is the proceeds less the cost of the shares. The group gain is worked out differently.', 'Trên sổ riêng của công ty mẹ, lãi là tiền thu trừ giá gốc cổ phần. Lãi của tập đoàn tính theo cách khác.']]; }],
    D4: [() => { const p = U.ri(10, 40) * 10000, s = p * .3, d = U.nice(s * .4, 1000); return [[`An associate, 30% owned, makes a profit of ${$f(p)} and pays the investor a dividend of ${$f(d)}. Record both in the group accounts in one entry.`, `Công ty liên kết sở hữu 30% lãi ${$f(p)} và trả cho nhà đầu tư ${$f(d)} cổ tức. Ghi cả hai vào BCTC tập đoàn bằng một bút toán.`], [['Cash', d], ['Investment in associate', s - d]], [['Share of profit of associate', s]], [['Dividend income', d], ['Investment in associate', s]], [`Share of profit 30% × ${$f(p)} = ${$f(s)}. The dividend is not income; it reduces the investment.`, `Phần lãi 30% × ${$f(p)} = ${$f(s)}. Cổ tức không phải thu nhập mà làm giảm khoản đầu tư.`]]; }]
  };
  const CR_FIRST = new Set();
  TK.drag = function (topic) {
    const l = D[topic]; if (!l) return null;
    const [q, dr, cr, ex, why] = U.pick(l)(), seen = new Set(), cards = [];
    [[dr, 'dr'], [cr, 'cr'], [ex, null]].forEach(([list, side]) => list.forEach(([a, n]) => { const k = a + n; if (seen.has(k) || !(n > 0)) return; seen.add(k); cards.push({ a, n: Math.round(n), side }); }));
    return { type: 'drag', topic, generated: true, id: topic + '-drag', q: L(q), cards, explain: L(why) };
  };

  /* ================= 3. Win the client over ================= */
  /* a card: [what you show (en), (vi), strength, reaction (en), reaction (vi)]; two strong ones are needed out of three tries */
  const P = [
    ['A1', ['The client wants to leave out a loan from the owner', 'Khách muốn bỏ khoản vay của chủ sở hữu ra khỏi báo cáo'], ['It is family money. Nobody outside needs to know about it.', 'Đó là tiền trong nhà. Người ngoài không cần biết.'], [
      ['The signed loan agreement with a repayment date', 'Hợp đồng vay có chữ ký và ngày trả nợ', 2, 'I did sign that. So the company really does owe it.', 'Đúng là tôi đã ký. Vậy công ty có nợ thật.'],
      ['The definition of a liability: a present obligation from a past event', 'Định nghĩa nợ phải trả: nghĩa vụ hiện tại từ sự kiện quá khứ', 2, 'The money came in, and it has to go out again. I see it.', 'Tiền đã vào và sẽ phải trả ra. Tôi hiểu rồi.'],
      ['Other family companies also disclose loans like this', 'Các công ty gia đình khác cũng trình bày khoản vay kiểu này', 1, 'That helps a little, but we are not them.', 'Cũng có lý chút, nhưng chúng tôi khác họ.'],
      ["The company's sales grew by 12%", 'Doanh số công ty tăng 12%', 0, 'Nice, but what does that have to do with the loan?', 'Hay đấy, nhưng liên quan gì đến khoản vay?'],
      ['"The auditor always decides"', '"Kiểm toán viên luôn là người quyết định"', -1, 'These are our accounts, not yours.', 'Đây là báo cáo của chúng tôi, không phải của bạn.']], ['Evidence (the agreement) plus the reason (the definition) works better than authority. The directors are responsible for the accounts, not the auditor.', 'Bằng chứng (hợp đồng) cộng lý do (định nghĩa) có sức nặng hơn quyền uy. Ban giám đốc chịu trách nhiệm về báo cáo, không phải kiểm toán.']],
    ['A1', ['The client wants to delay a bad result', 'Khách muốn hoãn ghi nhận kết quả xấu'], ['Let us book the damaged stock next year. This year already looks poor.', 'Để sang năm hãy ghi số hàng hỏng. Năm nay kết quả đã kém rồi.'], [
      ['Photos and the count sheet showing the damage on 31 December', 'Ảnh và phiếu kiểm kê cho thấy hàng hỏng ngày 31/12', 2, 'It was damaged before the year end, then.', 'Vậy là hàng hỏng trước cuối năm thật.'],
      ['Neutrality: information must not be slanted to look better', 'Tính trung lập: thông tin không được bóp méo cho đẹp hơn', 2, 'Put that way, moving it would mislead the bank.', 'Nói vậy thì dời đi sẽ làm ngân hàng hiểu sai.'],
      ['The bank reads these accounts in March', 'Ngân hàng sẽ đọc báo cáo này vào tháng Ba', 1, 'True. They would ask me about it.', 'Đúng, họ sẽ hỏi tôi.'],
      ['The warehouse was painted last year', 'Nhà kho được sơn lại năm ngoái', 0, 'I do not see the connection.', 'Tôi không thấy liên quan.'],
      ['"You are trying to cheat"', '"Anh chị đang muốn gian lận"', -1, 'Excuse me? This meeting is getting unpleasant.', 'Sao cơ? Cuộc họp này bắt đầu khó chịu rồi đấy.']], ['The date of the damage decides the year, and neutrality explains why it matters. An accusation closes the conversation.', 'Ngày hàng hỏng quyết định năm ghi nhận, và tính trung lập giải thích vì sao quan trọng. Buộc tội chỉ làm cuộc nói chuyện khép lại.']],
    ['A2', ['The client says a rule of thumb is enough', 'Khách nói làm theo thói quen là đủ'], ['No standard covers this deal, so we can choose any treatment.', 'Không chuẩn mực nào nói về giao dịch này nên chúng tôi muốn làm sao cũng được.'], [
      ['IAS 8: first look at standards on similar issues', 'IAS 8: trước hết xem chuẩn mực về vấn đề tương tự', 2, 'So there is an order to follow after all.', 'Vậy là vẫn có trình tự phải theo.'],
      ['Then use the definitions in the Conceptual Framework', 'Sau đó dùng các định nghĩa trong Khuôn khổ khái niệm', 2, 'That gives us something firm to test it against.', 'Vậy là có cơ sở chắc chắn để kiểm tra.'],
      ['What another firm in the industry did', 'Cách một công ty cùng ngành đã làm', 1, 'Useful, though they may be wrong too.', 'Có ích, dù họ cũng có thể sai.'],
      ['The old local rules from ten years ago', 'Quy định cũ trong nước từ mười năm trước', 0, 'We left those rules behind.', 'Chúng tôi đã bỏ các quy định đó.'],
      ['"It is only a small note, nobody checks"', '"Chỉ là thuyết minh nhỏ, không ai kiểm tra"', -1, 'Then why are we even discussing it?', 'Vậy bàn làm gì?']], ['When no standard applies, IAS 8 points to similar standards first and then to the Conceptual Framework.', 'Khi không có chuẩn mực cụ thể, IAS 8 yêu cầu xem chuẩn mực tương tự trước rồi đến Khuôn khổ khái niệm.']],
    ['B1', ['The client wants to capitalise repairs', 'Khách muốn vốn hóa chi phí sửa chữa'], ['We spent a lot on the crane. Surely that makes it worth more.', 'Chúng tôi chi rất nhiều cho cần cẩu. Rõ ràng nó phải có giá trị hơn.'], [
      ['The job sheet: oil, filters and worn cables replaced', 'Phiếu công việc: thay dầu, lọc và cáp mòn', 2, 'Yes, that is ordinary upkeep.', 'Ừ, đó là bảo dưỡng bình thường.'],
      ['The crane lifts the same load for the same number of years', 'Cần cẩu nâng tải như cũ, thời gian dùng như cũ', 2, 'So nothing new was gained. Fair point.', 'Vậy là không có gì mới. Có lý.'],
      ['The same work was an expense last year', 'Năm ngoái việc này được ghi vào chi phí', 1, 'We should be consistent, I suppose.', 'Chắc cũng nên nhất quán.'],
      ['The size of the bill', 'Số tiền trên hóa đơn', 0, 'It was large. That is my whole argument!', 'Nó lớn. Đó chính là lập luận của tôi!'],
      ['"It would spoil our audit file"', '"Như vậy sẽ làm hỏng hồ sơ kiểm toán"', -1, 'Your file is not my problem.', 'Hồ sơ của các bạn không phải việc của tôi.']], ['What was done decides the treatment, not how much it cost. Servicing that only keeps an asset going is an expense.', 'Việc đã làm mới quyết định cách ghi, không phải số tiền. Bảo dưỡng chỉ giữ tài sản hoạt động là chi phí.']],
    ['B2', ['The client wants to capitalise early research', 'Khách muốn vốn hóa chi phí nghiên cứu'], ['Our scientists are brilliant. This money is an investment.', 'Các nhà khoa học của chúng tôi rất giỏi. Số tiền này là đầu tư.'], [
      ['Project diary: no product had been chosen by June', 'Nhật ký dự án: đến tháng Sáu chưa chọn sản phẩm', 2, 'We were still exploring, that is true.', 'Đúng là lúc đó vẫn đang tìm hiểu.'],
      ['The six IAS 38 criteria, with the date each was met', 'Sáu tiêu chí IAS 38 kèm ngày đạt từng tiêu chí', 2, 'So only the later costs qualify. Clear.', 'Vậy chỉ chi phí về sau mới đủ điều kiện. Rõ rồi.'],
      ['The budget approved in July', 'Ngân sách được duyệt tháng Bảy', 1, 'That shows when we got serious.', 'Cái đó cho thấy lúc chúng tôi bắt đầu làm thật.'],
      ["The scientists' awards", 'Giải thưởng của các nhà khoa học', 0, 'I agree they are brilliant. And?', 'Đồng ý là họ giỏi. Rồi sao?'],
      ['"Research never leads to anything"', '"Nghiên cứu chẳng bao giờ ra gì"', -1, 'You clearly do not know this industry.', 'Rõ là bạn không hiểu ngành này.']], ['Research is an expense. Development is capitalised only from the date all six criteria are met.', 'Nghiên cứu là chi phí. Phát triển chỉ vốn hóa từ ngày đạt đủ sáu tiêu chí.']],
    ['B3', ['The client says an idle plant is not impaired', 'Khách nói nhà máy ngừng chạy không bị suy giảm'], ['The machines are in perfect condition. There is nothing to write down.', 'Máy móc còn hoàn hảo. Không có gì phải ghi giảm.'], [
      ['The order book: the main customer left in October', 'Sổ đơn hàng: khách hàng lớn nhất rời đi tháng Mười', 2, 'Those orders are not coming back.', 'Những đơn đó không quay lại nữa.'],
      ['The cash flow forecast, below the carrying amount', 'Dự báo dòng tiền, thấp hơn giá trị ghi sổ', 2, 'Then we cannot get that value back from it.', 'Vậy là không thu hồi được giá trị đó.'],
      ['A rival has just closed a similar plant', 'Một đối thủ vừa đóng nhà máy tương tự', 1, 'Yes, the whole market is weak.', 'Ừ, cả thị trường đang yếu.'],
      ['The maintenance record', 'Hồ sơ bảo trì', 0, 'See? Perfect condition, as I said.', 'Thấy chưa? Máy hoàn hảo như tôi nói.'],
      ['"Everyone writes something down in a bad year"', '"Năm xấu thì ai cũng ghi giảm một ít"', -1, 'That is not a reason. That is a habit.', 'Đó không phải lý do, đó là thói quen.']], ['Impairment is about the cash an asset can still bring in, not how good it looks. A lost customer is a clear indicator.', 'Suy giảm giá trị là về dòng tiền tài sản còn đem lại, không phải vẻ ngoài. Mất khách lớn là dấu hiệu rõ.']],
    ['B4', ['The client wants to record a sale early', 'Khách muốn ghi doanh thu sớm'], ['The customer has paid the deposit and signed. It is a December sale.', 'Khách đã đặt cọc và ký. Đây là doanh thu tháng 12.'], [
      ['The delivery note dated 9 January', 'Phiếu giao hàng ngày 9/1', 2, 'The goods were still here at New Year.', 'Đến Tết hàng vẫn còn ở đây.'],
      ['The contract: the customer can cancel until delivery', 'Hợp đồng: khách được hủy đến khi giao hàng', 2, 'So they did not control anything yet.', 'Vậy là họ chưa kiểm soát gì.'],
      ['Our stock count, which included these goods', 'Bảng kiểm kê có cả lô hàng này', 1, 'Right, we did count them as ours.', 'Đúng, chúng tôi đã đếm là hàng của mình.'],
      ['The receipt for the deposit', 'Biên nhận tiền cọc', 0, 'Exactly, they paid! That is my point.', 'Đúng rồi, họ đã trả! Đó là ý tôi.'],
      ['"Sales teams always do this"', '"Phòng kinh doanh lúc nào cũng vậy"', -1, 'Leave my team out of it.', 'Đừng lôi nhóm của tôi vào.']], ['Revenue follows control, not cash. The delivery date and the right to cancel both show control had not passed.', 'Doanh thu đi theo quyền kiểm soát, không theo tiền. Ngày giao hàng và quyền hủy cho thấy quyền kiểm soát chưa chuyển.']],
    ['B7', ['The client wants a lease kept off the balance sheet', 'Khách muốn để hợp đồng thuê ngoài bảng cân đối'], ['We only rent the warehouse. We do not own it.', 'Chúng tôi chỉ thuê kho. Đâu có sở hữu.'], [
      ['The contract: five years, no exit', 'Hợp đồng: năm năm, không được chấm dứt', 2, 'We are committed to those payments, yes.', 'Đúng là chúng tôi buộc phải trả.'],
      ['Only we decide how the warehouse is used', 'Chỉ chúng tôi quyết định dùng kho thế nào', 2, 'So we control it, even without owning it.', 'Vậy là kiểm soát dù không sở hữu.'],
      ['Lenders already ask about lease debts', 'Bên cho vay vẫn hỏi về nợ thuê tài sản', 1, 'They did ask, last spring.', 'Họ có hỏi hồi mùa xuân.'],
      ["The landlord's ownership papers", 'Giấy tờ sở hữu của chủ nhà', 0, 'Which proves it is theirs, not ours.', 'Chứng tỏ là của họ, không phải của chúng tôi.'],
      ['"It is just paperwork"', '"Chỉ là giấy tờ thôi mà"', -1, 'It changes our debt figures. That is not just paperwork.', 'Nó làm đổi số nợ. Không phải chỉ là giấy tờ.']], ['IFRS 16 looks at the right to control the use of an asset, not at who owns it.', 'IFRS 16 xét quyền kiểm soát việc sử dụng tài sản, không xét ai sở hữu.']],
    ['B8', ['The client wants a provision "to be safe"', 'Khách muốn lập dự phòng "cho an toàn"'], ['Next year will be hard. Let us put some profit aside now.', 'Năm sau sẽ khó. Để dành ít lợi nhuận từ bây giờ đi.'], [
      ['IAS 37: no past event, no provision', 'IAS 37: không có sự kiện quá khứ thì không có dự phòng', 2, 'Nothing has actually happened yet. Hmm.', 'Thật ra chưa có gì xảy ra. Hừm.'],
      ['Nobody is owed anything on 31 December', 'Ngày 31/12 công ty không nợ ai khoản này', 2, 'I could not name anyone, no.', 'Đúng là tôi không kể ra được ai.'],
      ['The regulator looks closely at reserves like this', 'Cơ quan quản lý soi rất kỹ khoản dự phòng kiểu này', 1, 'I would rather not get that letter.', 'Tôi không muốn nhận công văn đó.'],
      ['The forecast for next year', 'Dự báo năm sau', 0, 'You see how bad it looks!', 'Bạn thấy nó xấu thế nào chưa!'],
      ['"Prudence means the lowest profit"', '"Thận trọng nghĩa là lợi nhuận thấp nhất"', -1, 'Then you agree with me!', 'Vậy là bạn đồng ý với tôi!']], ['A provision needs a present obligation from a past event. Prudence is care under uncertainty, not hiding profit.', 'Dự phòng cần nghĩa vụ hiện tại từ sự kiện quá khứ. Thận trọng là cẩn thận khi chưa chắc chắn, không phải giấu lợi nhuận.']],
    ['B9', ['The client will not write old stock down', 'Khách không muốn giảm giá hàng cũ'], ['Those phones cost us good money. They stay at cost.', 'Lô điện thoại đó tốn nhiều tiền. Cứ để giá gốc.'], [
      ['January invoices: sold below cost', 'Hóa đơn tháng Một: bán dưới giá gốc', 2, 'We did take a loss on those.', 'Đúng là chúng tôi lỗ lô đó.'],
      ['The new price list, 40% lower', 'Bảng giá mới, giảm 40%', 2, 'We cannot sell them for what they cost.', 'Không thể bán bằng giá gốc.'],
      ['No units were sold since August', 'Từ tháng Tám không bán được chiếc nào', 1, 'They have been slow, I admit.', 'Tôi thừa nhận là bán chậm.'],
      ['The original purchase invoice', 'Hóa đơn mua ban đầu', 0, 'Yes. That is the cost, as I said.', 'Đúng, đó là giá gốc như tôi nói.'],
      ['"Nobody wants your phones"', '"Chẳng ai cần điện thoại của anh chị"', -1, 'There is no need to be rude.', 'Không cần phải nói khó nghe vậy.']], ['IAS 2 uses the lower of cost and NRV. Sales after the year end are the best evidence of NRV.', 'IAS 2 dùng số thấp hơn giữa giá gốc và NRV. Giá bán sau cuối năm là bằng chứng tốt nhất về NRV.']],
    ['B11', ['The client calls an error a change of estimate', 'Khách gọi sai sót là thay đổi ước tính'], ['We changed our mind about last year. It is only an estimate.', 'Chúng tôi đổi ý về năm ngoái. Chỉ là ước tính thôi.'], [
      ["Last year's count sheet, with a page missing from the total", 'Phiếu kiểm kê năm trước, thiếu một trang khi cộng', 2, 'The information was there. We missed it.', 'Thông tin có sẵn mà chúng tôi bỏ sót.'],
      ['IAS 8: errors come from information available at the time', 'IAS 8: sai sót đến từ thông tin đã có vào lúc đó', 2, 'Then it is an error. We will restate.', 'Vậy là sai sót. Chúng tôi sẽ trình bày lại.'],
      ['The amount is larger than our materiality level', 'Số tiền lớn hơn mức trọng yếu', 1, 'It is not small, no.', 'Đúng là không nhỏ.'],
      ["This year's budget", 'Ngân sách năm nay', 0, 'That is about this year, not last year.', 'Đó là năm nay, không phải năm ngoái.'],
      ['"Restating looks bad, but rules are rules"', '"Trình bày lại thì xấu mặt, nhưng luật là luật"', -1, 'You are not helping me explain this to the board.', 'Nói vậy thì tôi giải thích với HĐQT sao được.']], ['If the information was available and missed, it is an error. A change in estimate comes from new information.', 'Nếu thông tin đã có mà bỏ sót thì là sai sót. Thay đổi ước tính đến từ thông tin mới.']],
    ['B12', ['The client ignores share options in EPS', 'Khách bỏ quyền chọn cổ phiếu khỏi EPS'], ['The options have not been used. They do not count.', 'Quyền chọn chưa được dùng nên không tính.'], [
      ['The options can be used at half the market price', 'Quyền chọn được mua bằng nửa giá thị trường', 2, 'Then people will certainly use them.', 'Vậy chắc chắn họ sẽ dùng.'],
      ['IAS 33: show basic and diluted EPS together', 'IAS 33: trình bày cả EPS cơ bản và EPS pha loãng', 2, 'So both figures go in. Understood.', 'Vậy phải có cả hai số. Đã hiểu.'],
      ['Investors compare diluted EPS with other companies', 'Nhà đầu tư so sánh EPS pha loãng giữa các công ty', 1, 'They do ask for it.', 'Họ có hỏi thật.'],
      ['The names of the option holders', 'Danh sách người giữ quyền chọn', 0, 'I know who they are.', 'Tôi biết họ là ai.'],
      ['"A lower EPS is more honest"', '"EPS thấp hơn thì trung thực hơn"', -1, 'Are you calling our figure dishonest?', 'Bạn nói số của chúng tôi không trung thực à?']], ['Diluted EPS warns shareholders how far EPS could fall if the options are used.', 'EPS pha loãng cảnh báo cổ đông EPS có thể giảm đến đâu nếu quyền chọn được dùng.']],
    ['B13', ['The client keeps a euro debt at the old rate', 'Khách giữ khoản nợ euro theo tỷ giá cũ'], ['We bought at 1.10. That is what the goods cost, so that is the debt.', 'Chúng tôi mua lúc 1,10. Hàng giá đó thì nợ cũng vậy.'], [
      ['The rate on 31 December: 1.25', 'Tỷ giá ngày 31/12: 1,25', 2, 'So paying it today takes more dollars.', 'Vậy trả hôm nay sẽ tốn nhiều đô hơn.'],
      ['IAS 21: money items use the closing rate', 'IAS 21: khoản mục tiền tệ dùng tỷ giá cuối kỳ', 2, 'The debt moves, and the goods do not. I see.', 'Nợ thay đổi, còn hàng thì không. Hiểu rồi.'],
      ['The January payment at 1.26', 'Khoản trả tháng Một theo tỷ giá 1,26', 1, 'That did hurt.', 'Lần đó đau thật.'],
      ["The supplier's address", 'Địa chỉ nhà cung cấp', 0, 'I have it already, thanks.', 'Tôi có rồi, cảm ơn.'],
      ['"Exchange rates always come back"', '"Tỷ giá rồi sẽ quay lại thôi"', -1, 'Then we should wait, as I said.', 'Vậy cứ đợi như tôi nói.']], ['A foreign currency debt is a monetary item, so it is retranslated at the closing rate. Inventory stays at the rate on the day.', 'Nợ ngoại tệ là khoản mục tiền tệ nên quy đổi lại theo tỷ giá cuối kỳ. Hàng tồn kho giữ tỷ giá ngày giao dịch.']],
    ['C1', ['The client blames the market for low margins', 'Khách đổ lỗi thị trường khi biên lợi nhuận giảm'], ['Our gross margin fell because the whole market fell.', 'Biên lợi nhuận gộp giảm vì cả thị trường giảm.'], [
      ['Three rivals kept their margins', 'Ba đối thủ vẫn giữ được biên lợi nhuận', 2, 'So it is only us. That is uncomfortable.', 'Vậy chỉ có mình chúng tôi. Khó nghe thật.'],
      ['The discount report: price cuts from June', 'Báo cáo giảm giá: hạ giá từ tháng Sáu', 2, 'We did cut prices to clear the shops.', 'Đúng là chúng tôi hạ giá để dọn cửa hàng.'],
      ['Supplier prices rose by 2%', 'Giá nhà cung cấp tăng 2%', 1, 'That is part of it, yes.', 'Đó cũng là một phần.'],
      ['The new store opening photos', 'Ảnh khai trương cửa hàng mới', 0, 'Lovely photos. What about margin?', 'Ảnh đẹp đấy. Còn biên lợi nhuận?'],
      ['"The ratio speaks for itself"', '"Tỷ số tự nói lên tất cả"', -1, 'It says nothing about why.', 'Nó không nói lý do vì sao.']], ['A ratio tells you that something changed. You need a comparison and a cause to explain it.', 'Tỷ số cho biết có thay đổi. Phải có so sánh và nguyên nhân mới giải thích được.']],
    ['C2', ['The client hides a deal with family', 'Khách giấu giao dịch với người nhà'], ["My wife's company gave us a fair price. No need to mention it.", 'Công ty của vợ tôi bán giá phải chăng. Không cần nhắc tới.'], [
      ['IAS 24: disclose it even at a fair price', 'IAS 24: phải thuyết minh dù giá hợp lý', 2, 'So the price is not the question. All right.', 'Vậy vấn đề không phải ở giá. Được rồi.'],
      ["The company register showing his wife's shares", 'Đăng ký kinh doanh ghi cổ phần của vợ', 2, 'It is public anyway, I suppose.', 'Dù sao thông tin này cũng công khai.'],
      ['Shareholders asked about it last year', 'Năm ngoái cổ đông có hỏi', 1, 'They did, and I had no good answer.', 'Có, và tôi không trả lời được.'],
      ['Quotes from two other suppliers', 'Báo giá của hai nhà cung cấp khác', 0, 'You see? The price was fair.', 'Thấy chưa? Giá hợp lý mà.'],
      ['"People will find out and talk"', '"Người ta sẽ biết và bàn tán"', -1, 'Is that a threat?', 'Bạn đe dọa tôi à?']], ['Readers need to know about the relationship and the transaction so they can judge for themselves.', 'Người đọc cần biết mối quan hệ và giao dịch để tự đánh giá.']],
    ['D1', ['The client leaves a subsidiary out of the group', 'Khách bỏ một công ty con khỏi hợp nhất'], ['We own only 45% of it. It is not a subsidiary.', 'Chúng tôi chỉ có 45%. Không phải công ty con.'], [
      ['The agreement: we appoint most of the board', 'Thỏa thuận: chúng tôi bổ nhiệm đa số HĐQT', 2, 'Yes, the board does follow our lead.', 'Đúng là HĐQT theo ý chúng tôi.'],
      ['IFRS 10: control is power, returns and the link between them', 'IFRS 10: kiểm soát là quyền lực, lợi ích và mối liên hệ giữa hai điều đó', 2, 'So it is about control, not 50%.', 'Vậy quan trọng là quyền kiểm soát, không phải 50%.'],
      ['Their budget is approved in our office', 'Ngân sách của họ do chúng tôi duyệt', 1, 'We do sign it off every year.', 'Năm nào chúng tôi cũng duyệt.'],
      ['The share certificate for 45%', 'Giấy chứng nhận cổ phần 45%', 0, 'There, 45%. As I told you.', 'Đấy, 45%. Tôi nói rồi mà.'],
      ['"The bank would like bigger totals"', '"Ngân hàng thích con số lớn hơn"', -1, 'That is a strange reason to consolidate.', 'Lý do hợp nhất gì lạ vậy.']], ['Control decides, not the percentage. The right to appoint most of the board gives power.', 'Quyền kiểm soát quyết định, không phải tỷ lệ. Quyền bổ nhiệm đa số HĐQT tạo ra quyền lực.']],
    ['D4', ['The client wants to add all of an associate\'s sales', 'Khách muốn cộng toàn bộ doanh thu công ty liên kết'], ['We own 30%. Adding their revenue shows how big we are.', 'Chúng tôi có 30%. Cộng doanh thu của họ cho thấy quy mô của mình.'], [
      ['We have influence there, but no control', 'Chúng ta có ảnh hưởng nhưng không kiểm soát', 2, 'True, we have been outvoted before.', 'Đúng, chúng tôi từng bị bỏ phiếu thua.'],
      ['IAS 28: one line for our share of the profit', 'IAS 28: một dòng cho phần lợi nhuận của mình', 2, 'One line. Simpler than I thought.', 'Một dòng thôi. Đơn giản hơn tôi nghĩ.'],
      ["Last year's accounts used one line", 'Báo cáo năm trước dùng một dòng', 1, 'We should not switch without a reason.', 'Không nên đổi khi không có lý do.'],
      ["The associate's sales brochure", 'Tờ giới thiệu bán hàng của công ty liên kết', 0, 'Good products, yes.', 'Sản phẩm tốt mà.'],
      ['"Thirty percent is nothing"', '"Ba mươi phần trăm chẳng là gì"', -1, 'We paid a great deal for that nothing.', 'Chúng tôi trả rất nhiều cho cái chẳng là gì đó.']], ['Only controlled companies are added line by line. An associate is one line: the share of its profit.', 'Chỉ công ty bị kiểm soát mới cộng từng dòng. Công ty liên kết là một dòng: phần lợi nhuận được chia.']],
    ['D6', ['The client thinks profit means cash', 'Khách nghĩ có lãi là có tiền'], ['We made a record profit. There cannot be a cash problem.', 'Chúng tôi lãi kỷ lục. Làm gì có vấn đề về tiền.'], [
      ['Customers now take 95 days to pay, not 40', 'Khách nay trả sau 95 ngày thay vì 40', 2, 'So the profit is sitting in unpaid invoices.', 'Vậy lợi nhuận đang nằm ở hóa đơn chưa thu.'],
      ['Operating cash flow is negative', 'Dòng tiền từ hoạt động kinh doanh đang âm', 2, 'Negative? In a record year?', 'Âm à? Trong năm kỷ lục?'],
      ['The overdraft doubled', 'Khoản thấu chi tăng gấp đôi', 1, 'I had noticed that.', 'Tôi cũng có để ý.'],
      ['The profit figure again', 'Nhắc lại con số lợi nhuận', 0, 'Yes! A record!', 'Đúng! Kỷ lục mà!'],
      ['"You will be bankrupt by June"', '"Tháng Sáu là phá sản"', -1, 'That is an outrageous thing to say.', 'Nói vậy thật quá đáng.']], ['Profit is recorded when it is earned. The statement of cash flows shows whether the money has arrived.', 'Lợi nhuận ghi khi phát sinh. Báo cáo lưu chuyển tiền tệ cho biết tiền đã về hay chưa.']]
  ];
  const TALK = {};
  P.forEach(([topic, title, claim, cards, why], i) => {
    (TALK[topic] = TALK[topic] || []).push({ type: 'persuade', topic, generated: true, id: 'talk-' + i, title: L(title), claim: L(claim), cards: cards.map(c => ({ t: T(c[0], c[1]), v: c[2], r: T(c[3], c[4]) })), explain: L(why),
      q: T('Choose what to show. You have three tries, and you need two strong points to win them over.', 'Chọn thứ để đưa ra. Bạn có ba lượt và cần hai luận điểm mạnh để thuyết phục.') });
  });
  TK.TRIES = 3; TK.NEED = 80;
  const gain = v => (v === 2 ? 40 : v === 1 ? 20 : v === 0 ? 0 : -20);
  TK.trust = (it, plays) => Math.max(0, Math.min(100, plays.reduce((n, i) => n + gain(it.cards[i].v), 0)));

  /* ================= Picking ================= */
  TK.has = { match: k => !!MATCH[k], drag: k => !!D[k], persuade: k => !!TALK[k] };
  TK.make = function (type, topics, used = []) {
    const can = topics.filter(TK.has[type]); if (!can.length) return null;
    if (type === 'persuade') { const all = can.flatMap(k => TALK[k]), fresh = all.filter(x => !used.includes(x.id)); return fresh.length ? JSON.parse(JSON.stringify(U.pick(fresh))) : null; }
    const k = U.pick(can); return type === 'match' ? MATCH[k]() : TK.drag(k);
  };
  /* questions that only test memory: they belong in the warm-up, not in a client's email */
  const n = (p, l) => l.map(i => p + '-s' + i);
  TK.recall = new Set(n('A1', [1, 2, 3, 4, 5, 6, 7, 8, 9]).concat(n('A2', [1, 2, 3, 4, 5, 7, 10, 12])));

  /* ================= Hook into the question engine ================= */
  const inst0 = FR.instantiate, grade0 = FR.grade, text0 = FR.answerText;
  FR.instantiate = function (raw, mode) {
    if (!['match', 'drag', 'persuade'].includes(raw.type)) return inst0(raw, mode);
    const q = JSON.parse(JSON.stringify(raw)); if (q.type !== 'match') q.cards = U.shuffle(q.cards); return q;
  };
  FR.grade = function (q, r) {
    if (q.type === 'match') {
      const f = (r && r.flags) || {}, seen = {};
      const flagged = Object.keys(f).map(Number), bad = q.lines.map((l, i) => i).filter(i => q.lines[i].err);
      if (flagged.length !== bad.length) return false;
      return flagged.every(i => { const l = q.lines[i], e = l.err || (l.grp ? 'dup' : null); if (!e || seen[e + l.ref]) return false; seen[e + l.ref] = 1; return f[i] === e; });
    }
    if (q.type === 'drag') return !!r && q.cards.every((c, i) => (c.side || null) === ((r.place || {})[i] || null));
    if (q.type === 'persuade') return !!r && TK.trust(q, r.plays || []) >= TK.NEED;
    return grade0(q, r);
  };
  FR.answerText = function (q) {
    if (q.type === 'match') return FR.cat(...q.lines.filter(l => l.err).flatMap((l, i) => [i ? ', ' : '', `${l.ref} (`, q.reasons.find(r => r.k === l.err).t, ')']));
    if (q.type === 'drag') { const f = s => q.cards.filter(c => c.side === s).flatMap((c, i) => [i ? ', ' : '', acc(c.a), ' ' + U.fmt(c.n)]); return FR.cat('Dr ', ...f('dr'), ' · Cr ', ...f('cr')); }
    if (q.type === 'persuade') return FR.cat(...q.cards.filter(c => c.v === 2).flatMap((c, i) => [i ? '; ' : '', c.t]));
    return text0(q);
  };

  /* ================= What a colleague can tell you ================= */
  /* who knows something, by kind of task */
  TK.knows = { match: ['david', 'linh'], drag: ['mai', 'linh'], je: ['mai', 'linh'], num: ['david', 'mai'], mcq: ['mai', 'linh'], multi: ['linh', 'david'], persuade: ['hale', 'linh'] };
  const strip = s => FR.en(s);
  TK.clue = function (it, who) {
    const q = x => FR.cat('"', x, '"');
    if (who === 'mai') { const k = FR.cards.filter(c => c.topic === it.topic); if (k.length) { const c = U.pick(k); return FR.cat('<b>', c.title, '</b><br>', c.body); } return T('Go back to the definition first, then the numbers.', 'Xem lại định nghĩa trước rồi mới đến con số.'); }
    if (it.type === 'match') {
      const bad = it.lines.filter(l => l.err), l = U.pick(bad), fine = it.lines.filter(x => !x.err && !x.grp);
      if (who === 'david') return FR.cat(T('I saw one problem already: ', 'Anh thấy một lỗi rồi: '), it.reasons.find(r => r.k === l.err).t, T('. I did not note which line.', '. Nhưng quên ghi dòng nào.'));
      const f = U.pick(fine); return f ? T(`I checked ${f.ref} yesterday. That one agrees.`, `Hôm qua mình kiểm tra ${f.ref} rồi. Dòng đó khớp.`) : T('Look at the dates as well as the amounts.', 'Nhớ xem cả ngày tháng, không chỉ số tiền.');
    }
    if (it.type === 'drag') { const c = U.pick(it.cards.filter(x => !x.side)); return FR.cat(T('You do not need this card: ', 'Bạn không cần thẻ này: '), acc(c.a), ` ${U.fmt(c.n)}.`); }
    if (it.type === 'je') { const w = it.accts.filter((_, i) => i !== it.ans.dr && i !== it.ans.cr), two = U.shuffle(w).slice(0, 3); return FR.cat(T('It has nothing to do with ', 'Không liên quan đến '), ...two.flatMap((a, i) => [i ? ', ' : '', acc(a)]), '.'); }
    if (it.type === 'num') { const a = it.answer, r = x => FR.fmtVal(it.dp ? U.round(x, it.dp) : U.nice(x, Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.max(1, Math.abs(a)))) - 1))), it.unit, it.dp), lo = a * U.pick([.7, .8, .9]), hi = a * U.pick([1.15, 1.25, 1.35]); return FR.cat(T('For a check of reason: I would expect between ', 'Để kiểm tra tính hợp lý: anh nghĩ kết quả nằm giữa '), r(Math.min(lo, hi)), T(' and ', ' và '), r(Math.max(lo, hi)), '.'); }
    if (it.type === 'mcq') { const w = it.opts.map((_, i) => i).filter(i => i !== it.ans); return FR.cat(T('I am sure it is not this one: ', 'Mình chắc chắn không phải câu này: '), q(it.opts[U.pick(w)])); }
    if (it.type === 'multi') return who === 'linh' ? T(`I remember there were ${it.ans.length} right ones.`, `Mình nhớ là có ${it.ans.length} mục đúng.`) : FR.cat(T('This one is certainly right: ', 'Mục này chắc chắn đúng: '), q(it.opts[U.pick(it.ans)]));
    if (it.type === 'persuade') { const s = U.pick(it.cards.filter(c => c.v === (who === 'hale' ? 2 : -1))); return who === 'hale' ? FR.cat(T('Lead with this: ', 'Nên mở đầu bằng: '), s.t) : FR.cat(T('Whatever you do, avoid this: ', 'Làm gì thì làm, tránh nói câu này: '), s.t); }
    return T('Take your time with it.', 'Cứ từ từ mà làm.');
  };
})();
