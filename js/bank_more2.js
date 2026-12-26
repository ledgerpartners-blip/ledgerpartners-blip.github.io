/* Ledger & Partners: more short scenarios (original content), one block per question.
   # chapter / ? question / + correct / - wrong / = why. Every line is "English | Vietnamese". Add new blocks at the end of a chapter. */
(function () {
  const FR = window.FR, two = s => s.split(' | ').map(x => x.trim());
  FR.textBank = text => {
    let topic, q = null; const done = () => { if (q) FR.addQ(topic, [q.good.length > 1 ? FR.M(q.q, q.good, q.bad, q.why) : FR.S(q.q, [q.good[0], ...q.bad], q.why)]); q = null; };
    text.trim().split('\n').forEach(l => {
      const c = l[0], v = l.slice(1).trim();
      if (c === '#') { done(); topic = v; } else if (c === '?') { done(); q = { q: two(v), good: [], bad: [] }; } else if (c === '+') q.good.push(two(v)); else if (c === '-') q.bad.push(two(v)); else if (c === '=') q.why = two(v);
    }); done();
  };
  FR.textBank(`
# A1
? A company buys a van on credit and uses it for deliveries. Who controls the van? | Công ty mua chịu một xe tải để giao hàng. Ai kiểm soát chiếc xe?
+ The company, because it decides how the van is used and gets the benefits | Công ty, vì công ty quyết định cách dùng xe và hưởng lợi ích
- The supplier, until it is paid | Nhà cung cấp, đến khi được trả tiền
- The bank | Ngân hàng
- Nobody, until the loan is settled | Chưa ai, đến khi trả hết nợ
= Control is about directing use and getting benefits. Payment does not matter. | Kiểm soát là quyền quyết định cách dùng và hưởng lợi ích. Việc đã trả tiền hay chưa không quan trọng.
? A football club trains a young player from its own academy. Why is the player's skill not an asset in its accounts? | Câu lạc bộ đào tạo cầu thủ trẻ từ học viện của mình. Vì sao kỹ năng của cầu thủ không được ghi là tài sản?
+ Its cost and value cannot be measured in a way that gives useful information | Không đo được chi phí và giá trị để cho thông tin hữu ích
- Players are liabilities | Cầu thủ là nợ phải trả
- Assets must be physical | Tài sản phải có hình thái vật chất
- Clubs may not own assets | Câu lạc bộ không được sở hữu tài sản
= Recognition needs relevant information and faithful representation. | Ghi nhận cần thông tin thích hợp và trình bày trung thực.
? Two accountants check the same inventory count and reach the same total. Which characteristic does this show? | Hai kế toán kiểm lại cùng một lần kiểm kê và ra cùng tổng số. Điều này thể hiện đặc điểm nào?
+ Verifiability | Tính kiểm chứng được
- Understandability | Tính dễ hiểu
- Materiality | Tính trọng yếu
- Timeliness | Tính kịp thời
= Independent people can agree on it. | Những người độc lập có thể đi đến thống nhất.
? A company reports a building at the price it would get today between willing market participants. Which basis is this? | Công ty ghi tòa nhà theo giá bán được hôm nay giữa các bên tham gia thị trường. Đây là cơ sở đo lường nào?
+ Fair value | Giá trị hợp lý
- Current cost | Giá hiện hành
- Historical cost | Giá gốc
- Value in use | Giá trị sử dụng
= It is an exit price seen by the market. | Đó là giá đầu ra theo góc nhìn thị trường.
? A company sells a machine to a finance company and leases it straight back for its whole life. What does looking at substance suggest? | Công ty bán máy cho công ty tài chính rồi thuê lại ngay cho đến hết đời máy. Xét bản chất thì sao?
+ It has borrowed money with the machine as security | Công ty đã vay tiền và dùng máy làm bảo đảm
- It has made a normal sale at a profit | Công ty đã bán hàng bình thường có lãi
- It has given the machine away | Công ty đã cho không chiếc máy
- Nothing has happened, so nothing is recorded | Không có gì xảy ra nên không ghi gì
= The company keeps the use and the risks. | Công ty vẫn giữ quyền sử dụng và rủi ro.
? Which are current value bases? (Select all that apply) | Đâu là cơ sở giá trị hiện hành? (Chọn tất cả đáp án đúng)
+ Fair value | Giá trị hợp lý
+ Current cost | Giá hiện hành
+ Value in use | Giá trị sử dụng
- Historical cost | Giá gốc
- Amortised historical cost | Giá gốc đã phân bổ
= The first three use conditions at the measurement date. | Ba cơ sở đầu dùng điều kiện tại ngày đo lường.
? Prices rise all year. A trader measures profit after keeping enough money to buy the same goods again. Which idea is this? | Giá tăng cả năm. Một thương nhân tính lợi nhuận sau khi giữ đủ tiền mua lại lượng hàng như cũ. Đây là khái niệm nào?
+ Physical capital maintenance | Bảo toàn vốn vật chất
- Money financial capital maintenance | Bảo toàn vốn tài chính danh nghĩa
- Accrual accounting | Kế toán dồn tích
- Materiality | Tính trọng yếu
= It protects the ability to operate at the same level. | Nó bảo vệ khả năng hoạt động ở cùng mức.
? A lawyer's letter shows that a claim against the company may cost between $0 and $9 million, with no way to estimate it. Which problem affects recognition? | Thư luật sư cho biết vụ kiện có thể tốn từ $0 đến $9 triệu, không có cách ước tính. Vấn đề nào ảnh hưởng đến ghi nhận?
+ High measurement uncertainty | Mức độ không chắc chắn khi đo lường quá cao
- Poor comparability with other firms | Khó so sánh với công ty khác
- The claim is too old | Vụ kiện đã quá lâu
- A lack of prudence | Thiếu thận trọng
= A figure that cannot be estimated may not represent anything faithfully, so it is disclosed. | Con số không ước tính được có thể không trình bày trung thực, nên được thuyết minh.
# A2
? Two countries both use IFRS but one enforces it weakly. What is the likely result? | Hai nước đều dùng IFRS nhưng một nước thực thi lỏng lẻo. Kết quả có thể là gì?
+ Accounts from the two countries may still not be fully comparable | BCTC hai nước vẫn có thể chưa hoàn toàn so sánh được
- The IASB fines the weaker country | IASB phạt nước đó
- IFRS stops applying in both countries | IFRS ngừng áp dụng ở cả hai nước
- Accounts become identical | BCTC trở nên giống hệt nhau
= The same rules need the same quality of use and checking. | Cùng quy định vẫn cần cùng chất lượng áp dụng và kiểm tra.
? The IASB asks the public which problems a future standard should solve, before proposing any rules. Which document is this? | IASB hỏi công chúng chuẩn mực tương lai cần giải quyết vấn đề gì, trước khi đề xuất quy định. Đây là tài liệu nào?
+ A discussion paper | Tài liệu thảo luận
- An exposure draft | Bản dự thảo
- An IFRS | Một IFRS
- An interpretation | Một hướng dẫn diễn giải
= It opens the debate. The exposure draft proposes the actual text. | Nó mở đầu thảo luận. Bản dự thảo mới đề xuất nội dung cụ thể.
? Why may a small family company prefer the IFRS for SMEs? | Vì sao một công ty gia đình nhỏ có thể thích IFRS cho DNVVN?
+ It is simpler and asks for fewer disclosures | Đơn giản hơn và yêu cầu ít thuyết minh hơn
- It lets the company skip all estimates | Cho phép bỏ mọi ước tính
- It gives a lower tax rate | Cho thuế suất thấp hơn
- It can be used by listed companies too | Công ty niêm yết cũng dùng được
= It is made for entities without public accountability. | Dành cho đơn vị không có trách nhiệm công bố ra công chúng.
? Which groups would normally be hurt first if financial reporting were not regulated? | Nhóm nào thường chịu thiệt trước nếu báo cáo tài chính không được quản lý?
+ Investors and lenders who rely on published accounts | Nhà đầu tư và bên cho vay dựa vào BCTC công bố
- Directors of the company | Giám đốc công ty
- The internal accountants | Kế toán nội bộ
- The company's cleaners | Nhân viên vệ sinh
= Outsiders cannot demand their own information. | Người ngoài không thể tự yêu cầu thông tin riêng.
? A regulator finds that a listed company has broken an IFRS. What can the IASB do? | Cơ quan quản lý phát hiện công ty niêm yết vi phạm IFRS. IASB có thể làm gì?
+ Nothing directly, because enforcement is national | Không làm gì trực tiếp, vì việc thực thi thuộc từng nước
- Fine the company | Phạt công ty
- Remove its directors | Bãi nhiệm giám đốc
- Rewrite its accounts | Viết lại BCTC
= The IASB sets standards. National bodies enforce them. | IASB ban hành chuẩn mực. Cơ quan trong nước thực thi.
? Which are parts of the due process for a new IFRS? (Select all that apply) | Đâu là các bước trong quy trình ban hành IFRS mới? (Chọn tất cả đáp án đúng)
+ Public comment on an exposure draft | Lấy ý kiến công chúng về bản dự thảo
+ A review after the standard has been in use | Rà soát sau khi chuẩn mực đã áp dụng
- A vote by all listed companies | Bỏ phiếu của mọi công ty niêm yết
- Approval by the International Monetary Fund | Phê duyệt của Quỹ Tiền tệ Quốc tế
= The IASB consults widely but takes the decision itself. | IASB lấy ý kiến rộng rãi nhưng tự quyết định.
? A group has subsidiaries in nine countries. What saving is most likely if all of them use IFRS? | Tập đoàn có công ty con ở chín nước. Tiết kiệm nào dễ xảy ra nhất nếu tất cả dùng IFRS?
+ Less work to bring the accounts together for consolidation | Ít việc hơn khi tập hợp BCTC để hợp nhất
- No need for local tax returns | Không cần tờ khai thuế trong nước
- No need for a head office | Không cần trụ sở chính
- No more exchange differences | Không còn chênh lệch tỷ giá
= Common policies reduce the adjustments. | Chính sách chung giúp giảm bút toán điều chỉnh.
# B1
? A company buys land with an old house for a new factory. It pays to knock the house down. How is that cost treated? | Công ty mua đất có ngôi nhà cũ để xây nhà máy và trả tiền phá dỡ. Chi phí này xử lý thế nào?
+ Added to the cost of getting the site ready | Cộng vào chi phí chuẩn bị mặt bằng
- Charged as repairs | Ghi vào chi phí sửa chữa
- Shown as a provision | Trình bày là dự phòng
- Taken to other comprehensive income | Ghi vào OCI
= It is directly attributable to bringing the asset to its working condition. | Đây là chi phí trực tiếp để đưa tài sản vào trạng thái sẵn sàng.
? A new oven was ready on 1 March but baking started on 1 June. When does depreciation begin? | Lò nướng sẵn sàng ngày 1/3 nhưng đến 1/6 mới dùng. Khấu hao bắt đầu khi nào?
+ 1 March | 1/3
- 1 June | 1/6
- At the next year end | Cuối năm tài chính
- When the first cake is sold | Khi bán chiếc bánh đầu tiên
= Depreciation starts when the asset is available for use. | Khấu hao bắt đầu khi tài sản sẵn sàng sử dụng.
? A strike stops work on a new hotel for five months. What happens to borrowing costs in that time? | Đình công làm dừng xây khách sạn mới năm tháng. Chi phí vay trong thời gian đó thế nào?
+ They are expensed, because active work has stopped | Ghi vào chi phí, vì công việc đã ngừng
- They are capitalised as usual | Vẫn vốn hóa như thường
- They are deferred until the hotel opens | Hoãn đến khi khách sạn mở cửa
- They reduce the cost of the hotel | Làm giảm nguyên giá khách sạn
= Capitalisation is suspended during long interruptions. | Việc vốn hóa tạm dừng khi gián đoạn kéo dài.
? A company moves out of its office and starts to rent it to others, using the fair value model for investment property. The office is worth more than its carrying amount. Where does the increase at that date go? | Công ty dọn khỏi văn phòng và cho thuê, dùng mô hình giá trị hợp lý cho bất động sản đầu tư. Giá trị cao hơn giá ghi sổ. Phần tăng tại ngày đó ghi vào đâu?
+ Other comprehensive income | Thu nhập toàn diện khác
- Profit or loss | Lãi lỗ
- Retained earnings directly | Thẳng vào lợi nhuận giữ lại
- Deferred income | Thu nhập chưa thực hiện
= Up to the change of use it is treated as an IAS 16 revaluation. | Đến ngày đổi mục đích, xử lý như đánh giá lại theo IAS 16.
? A revalued building is sold. What happens to the surplus that remains for it? | Tòa nhà đã đánh giá lại được bán. Phần thặng dư còn lại xử lý thế nào?
+ It may be moved to retained earnings, without going through profit or loss | Có thể chuyển sang lợi nhuận giữ lại, không qua lãi lỗ
- It is added to the gain on disposal | Cộng vào lãi thanh lý
- It is paid to shareholders | Trả cho cổ đông
- It stays in the surplus of the next building | Chuyển sang thặng dư của tòa nhà kế tiếp
= The surplus was already reported in other comprehensive income. | Thặng dư đã được báo cáo trong OCI.
? Which of these costs of a new bakery oven are expensed? (Select all that apply) | Chi phí nào liên quan lò nướng mới được ghi vào lãi lỗ? (Chọn tất cả đáp án đúng)
+ A two-year service contract | Hợp đồng bảo dưỡng hai năm
+ A course to teach bakers how to use it | Khóa học dạy thợ dùng lò
- Delivery to the bakery | Vận chuyển đến tiệm
- Fitting a stronger power line for it | Lắp đường điện mạnh hơn cho lò
= Service and training do not bring the oven to its working condition. | Bảo dưỡng và đào tạo không giúp đưa lò vào trạng thái sẵn sàng.
? A company changes the depreciation method because the asset is now used mostly in its early years. What is this? | Công ty đổi phương pháp khấu hao vì tài sản được dùng nhiều nhất trong những năm đầu. Đây là gì?
+ A change in accounting estimate | Thay đổi ước tính kế toán
- A change in accounting policy | Thay đổi chính sách kế toán
- A prior period error | Sai sót kỳ trước
- A revaluation | Đánh giá lại
= It reflects a new pattern of use and applies from now on. | Nó phản ánh cách sử dụng mới và áp dụng từ nay.
? Plant is revalued every five years, but prices in that market have doubled in one year. What should the company do? | Máy được đánh giá lại năm năm một lần, nhưng giá thị trường tăng gấp đôi trong một năm. Công ty nên làm gì?
+ Revalue now, because the carrying amount is far from fair value | Đánh giá lại ngay, vì giá trị ghi sổ lệch xa giá trị hợp lý
- Wait for the five years to pass | Đợi đủ năm năm
- Go back to cost | Quay về giá gốc
- Revalue half of the plant | Đánh giá lại một nửa số máy
= Revaluations must be frequent enough to stay close to fair value. | Phải đánh giá đủ thường xuyên để gần với giá trị hợp lý.
# B2
? A chemist spends $90,000 testing whether a new idea for glue could work at all. How is this treated? | Nhà hóa học chi $90.000 thử xem ý tưởng keo mới có khả thi không. Xử lý thế nào?
+ Expensed as research | Ghi chi phí nghiên cứu
- Capitalised as development | Vốn hóa là phát triển
- Added to inventory | Cộng vào tồn kho
- Shown as goodwill | Ghi là goodwill
= Technical feasibility has not been shown yet. | Tính khả thi kỹ thuật chưa được chứng minh.
? A bank buys another bank. The customer relationships are valued at $5 million. How are they shown in the group accounts? | Một ngân hàng mua ngân hàng khác. Quan hệ khách hàng được định giá $5 triệu. Trình bày thế nào trên BCTC hợp nhất?
+ As a separate intangible asset | Là tài sản vô hình riêng
- Always inside goodwill | Luôn nằm trong goodwill
- As a deduction from equity | Trừ vào vốn chủ
- Not at all, because they were built internally | Không ghi, vì tự tạo nội bộ
= Bought in a business combination, they can be valued reliably and shown apart from goodwill. | Mua qua hợp nhất nên định giá được và tách khỏi goodwill.
? Which cost can be part of a capitalised development project? | Chi phí nào có thể nằm trong dự án phát triển được vốn hóa?
+ Salaries of the engineers who build the product | Lương kỹ sư làm ra sản phẩm
- The launch party | Tiệc ra mắt
- General head office costs | Chi phí chung của trụ sở
- A survey made before the idea was chosen | Khảo sát trước khi chọn ý tưởng
= Only directly attributable costs after the criteria are met count. | Chỉ tính chi phí trực tiếp sau khi đủ tiêu chí.
? A company has expensed $200,000 of development costs because the criteria were not met. They are met in the next year. What about the $200,000? | Công ty đã ghi chi phí $200.000 phát triển vì chưa đủ tiêu chí. Năm sau đủ tiêu chí. Khoản $200.000 thì sao?
+ It stays expensed | Vẫn là chi phí
- It is moved back to assets | Chuyển lại thành tài sản
- It is moved to other comprehensive income | Chuyển sang OCI
- It is added to share capital | Cộng vào vốn cổ phần
= Costs once expensed are never reinstated. | Chi phí đã ghi lãi lỗ không bao giờ được phục hồi.
? Why does a software company usually have a market value far above its net assets? | Vì sao công ty phần mềm thường có giá trị thị trường cao hơn nhiều so với tài sản thuần?
+ Many of its internally built intangibles are not recognised | Nhiều tài sản vô hình tự tạo không được ghi nhận
- Its assets are counted twice | Tài sản bị tính hai lần
- It has no liabilities | Không có nợ phải trả
- IFRS does not apply to software | IFRS không áp dụng cho phần mềm
= Staff skills, brands and customer base mostly stay off the books. | Kỹ năng nhân viên, thương hiệu, khách hàng hầu như không lên sổ.
? The useful life of a brand changes from indefinite to 10 years. What must the company do? | Thời gian hữu ích của thương hiệu đổi từ không xác định sang 10 năm. Công ty phải làm gì?
+ Test it for impairment and amortise it over 10 years from now | Kiểm tra suy giảm và phân bổ trong 10 năm kể từ nay
- Restate last year's accounts | Trình bày lại BCTC năm trước
- Remove it at once | Xóa sổ ngay
- Carry on without any amortisation | Tiếp tục không phân bổ
= The change of life is a change in estimate and a sign of impairment. | Đổi thời gian là thay đổi ước tính và là dấu hiệu suy giảm.
? A company builds a website that only shows adverts for its goods. How is the cost treated? | Công ty làm website chỉ để quảng cáo hàng của mình. Chi phí xử lý thế nào?
+ As an expense | Ghi vào chi phí
- As an intangible asset for ever | Là tài sản vô hình mãi mãi
- As property, plant and equipment | Là TSCĐ hữu hình
- As inventory | Là hàng tồn kho
= It cannot show that the site itself will bring in future revenue. | Không chứng minh được bản thân website tạo doanh thu tương lai.
# B3
? A shop is losing money, but a buyer has offered more than its carrying amount after costs. Is there an impairment loss? | Cửa hàng đang lỗ nhưng có người trả giá, sau chi phí bán, cao hơn giá trị ghi sổ. Có lỗ suy giảm không?
+ No, because recoverable amount is above carrying amount | Không, vì giá trị có thể thu hồi cao hơn giá trị ghi sổ
- Yes, because the shop is losing money | Có, vì cửa hàng đang lỗ
- Yes, but only on the goodwill | Có, nhưng chỉ với goodwill
- Only if the directors agree | Chỉ khi giám đốc đồng ý
= Losses are a sign to test. The test itself shows no loss. | Lỗ là dấu hiệu cần kiểm tra. Kết quả kiểm tra cho thấy không suy giảm.
? The head office earns no cash itself. How is it included in impairment tests? | Trụ sở chính không tự tạo tiền. Đưa vào kiểm tra suy giảm thế nào?
+ Its carrying amount is shared among the units that use it | Phân bổ giá trị ghi sổ cho các đơn vị sử dụng nó
- It is ignored | Bỏ qua
- It is written off each year | Xóa sổ mỗi năm
- It is tested only when sold | Chỉ kiểm tra khi bán
= Corporate assets are allocated on a reasonable basis. | Tài sản chung được phân bổ trên cơ sở hợp lý.
? Value in use was based on plans for a big expansion that has not been approved. What is wrong? | Giá trị sử dụng dựa trên kế hoạch mở rộng lớn chưa được duyệt. Sai ở đâu?
+ Cash flows must be for the asset in its current condition | Dòng tiền phải tính cho tài sản ở trạng thái hiện tại
- Expansion always lowers value | Mở rộng luôn làm giảm giá trị
- The discount rate should be zero | Lãi suất chiết khấu phải bằng không
- Only past cash flows count | Chỉ tính dòng tiền quá khứ
= Future improvements that are not committed are left out. | Không tính các cải tiến tương lai chưa cam kết.
? An impairment loss on a machine is reversed two years later. What limits the new carrying amount? | Lỗ suy giảm của máy được hoàn nhập sau hai năm. Giá trị ghi sổ mới bị giới hạn bởi gì?
+ What it would have been, after depreciation, with no impairment | Giá trị đáng ra có sau khấu hao nếu không suy giảm
- Its original cost | Nguyên giá ban đầu
- Its current replacement cost | Giá thay thế hiện tại
- There is no limit | Không giới hạn
= A reversal cannot become an upward revaluation. | Hoàn nhập không được biến thành đánh giá tăng.
? A machine in a cash-generating unit has a fair value less costs to sell of $40,000 and a carrying amount of $42,000. The unit's loss would share $9,000 to it. How much can the machine bear? | Một máy trong CGU có giá trị hợp lý trừ chi phí bán $40.000, giá trị ghi sổ $42.000. Lỗ phân bổ cho máy là $9.000. Máy chịu tối đa bao nhiêu?
+ $2,000 | $2.000
- $9,000 | $9.000
- $7,000 | $7.000
- Nothing | Không chịu gì
= It cannot fall below $40,000. The other $7,000 goes to the other assets. | Không được thấp hơn $40.000. $7.000 còn lại phân bổ cho tài sản khác.
? Which are external signs of impairment? (Select all that apply) | Đâu là dấu hiệu suy giảm bên ngoài? (Chọn tất cả đáp án đúng)
+ A new law bans the product | Luật mới cấm sản phẩm
+ The company's shares are worth less than its net assets | Giá trị cổ phiếu thấp hơn tài sản thuần
- The machine was dropped and cracked | Máy bị rơi và nứt
- Staff plan to stop using the asset next year | Nhân viên dự định ngừng dùng tài sản năm sau
= The last two come from inside the company. | Hai điều cuối là từ bên trong công ty.
? After a flood, a warehouse is impaired. What else should the accountant look at again? | Sau lũ, kho hàng bị suy giảm. Kế toán cần xem lại thêm điều gì?
+ Its remaining useful life and residual value | Thời gian hữu ích còn lại và giá trị thanh lý
- The date it was bought | Ngày mua
- The names of its builders | Tên nhà thầu xây dựng
- The company's share price five years ago | Giá cổ phiếu năm năm trước
= The new carrying amount is depreciated using updated estimates. | Giá trị mới được khấu hao theo ước tính cập nhật.
# B4
? A magazine sells a two-year subscription for $120 on 1 July. How much revenue is recognised by 31 December of the same year? | Tạp chí bán gói đọc hai năm giá $120 ngày 1/7. Đến 31/12 cùng năm ghi nhận bao nhiêu doanh thu?
+ $30 | $30
- $60 | $60
- $120 | $120
- Nothing | Không ghi nhận
= Six of the 24 months have passed. | Đã qua 6 trong 24 tháng.
? A tailor makes a suit that no one else could wear, and the customer must pay for work done if they cancel. When is revenue recognised? | Thợ may làm bộ đồ không ai khác mặc được, khách phải trả cho phần việc đã làm nếu hủy. Doanh thu ghi khi nào?
+ Over time, as the suit is made | Theo thời gian, khi may
- When the customer first visits | Khi khách đến lần đầu
- One year after delivery | Một năm sau khi giao
- Only if the customer is happy | Chỉ khi khách hài lòng
= No alternative use and a right to payment mean over time. | Không có cách dùng khác và có quyền được trả tiền nên ghi theo thời gian.
? A company doubts that a new customer will ever pay. The goods have been delivered. What does IFRS 15 say first? | Công ty nghi khách mới sẽ không trả tiền. Hàng đã giao. IFRS 15 nói gì trước hết?
+ There may be no contract to recognise, because collection is not probable | Có thể chưa có hợp đồng để ghi nhận, vì khó thu được tiền
- Recognise revenue and hope | Ghi doanh thu và hy vọng
- Recognise revenue at half the price | Ghi doanh thu bằng nửa giá
- Record a gift | Ghi là quà tặng
= Probable collection is one of the tests in step 1. | Khả năng thu tiền là một điều kiện ở bước 1.
? A supermarket lets a brand pay for a better shelf. The brand is its supplier. How does the brand treat this payment to its customer? | Siêu thị nhận tiền của nhãn hàng để có vị trí kệ đẹp. Nhãn hàng là nhà cung cấp. Nhãn hàng xử lý khoản trả cho khách này thế nào?
+ Normally as a reduction of its revenue | Thường ghi giảm doanh thu
- As an intangible asset | Là tài sản vô hình
- As a loan | Là khoản cho vay
- As extra revenue | Là doanh thu thêm
= Payments to a customer reduce the price, unless a separate service is received. | Khoản trả cho khách làm giảm giá bán, trừ khi nhận được dịch vụ riêng.
? A contractor cannot yet estimate the outcome of a new contract but expects to recover its costs of $50,000. What is recognised? | Nhà thầu chưa ước tính được kết quả hợp đồng mới nhưng dự kiến thu hồi được chi phí $50.000. Ghi nhận gì?
+ Revenue of $50,000 and costs of $50,000 | Doanh thu $50.000 và chi phí $50.000
- No revenue and no costs | Không doanh thu, không chi phí
- The full contract price | Toàn bộ giá hợp đồng
- A provision for the price | Dự phòng bằng giá hợp đồng
= Revenue is limited to recoverable cost until progress can be measured. | Doanh thu giới hạn ở chi phí thu hồi được đến khi đo được tiến độ.
? Which signs show that a company is a principal? (Select all that apply) | Dấu hiệu nào cho thấy công ty là bên chính? (Chọn tất cả đáp án đúng)
+ It sets the selling price | Công ty quyết định giá bán
+ It bears the risk of unsold goods | Công ty chịu rủi ro hàng không bán được
- It earns a fixed commission | Công ty hưởng hoa hồng cố định
- Another company must fix any problem | Công ty khác phải xử lý mọi sự cố
= A principal controls the goods before the customer does. | Bên chính kiểm soát hàng trước khi giao khách.
? A shop sells a $50 gift card on 20 December. It is used in January. When is the revenue recognised? | Cửa hàng bán thẻ quà tặng $50 ngày 20/12. Thẻ được dùng trong tháng 1. Doanh thu ghi khi nào?
+ January | Tháng 1
- December | Tháng 12
- Half in each month | Mỗi tháng một nửa
- When the card is printed | Khi in thẻ
= Until it is used, the shop has a contract liability. | Trước khi dùng, cửa hàng có nợ phải trả theo hợp đồng.
? A software licence gives customers a fixed program that will never be updated. How is revenue recognised? | Giấy phép phần mềm cho khách dùng chương trình cố định, không bao giờ cập nhật. Ghi doanh thu thế nào?
+ At a point in time, when the customer can use it | Tại một thời điểm, khi khách dùng được
- Over ten years | Trong mười năm
- Only when the customer stops using it | Khi khách ngừng dùng
- It is never recognised | Không bao giờ ghi nhận
= It is a right to use the software as it stands. | Đó là quyền dùng phần mềm ở trạng thái hiện có.
# B5
? A town pays a theatre $60,000 to keep ticket prices low for the next three years. How is it recognised? | Thành phố trả nhà hát $60.000 để giữ giá vé thấp trong ba năm tới. Ghi nhận thế nào?
+ $20,000 of income each year | Mỗi năm $20.000 thu nhập
- $60,000 of income now | $60.000 thu nhập ngay
- $60,000 of share capital | $60.000 vốn cổ phần
- Nothing until year three | Không ghi gì đến năm thứ ba
= It is matched with the costs and lost income it covers. | Ghi phù hợp với chi phí và thu nhập mất đi mà nó bù đắp.
? Which two ways of showing an asset grant does IAS 20 allow? (Select all that apply) | IAS 20 cho phép hai cách trình bày trợ cấp tài sản nào? (Chọn tất cả đáp án đúng)
+ Deferred income | Thu nhập chưa thực hiện
+ Deduction from the cost of the asset | Trừ vào nguyên giá tài sản
- A credit straight to share premium | Ghi thẳng vào thặng dư vốn cổ phần
- A reduction of revenue | Ghi giảm doanh thu
= Both give the same total profit over the life of the asset. | Cả hai cho cùng tổng lợi nhuận trong đời tài sản.
? Company X uses deferred income and Company Y deducts grants from assets. They are otherwise equal. Which ratio looks better for Y? | Công ty X dùng thu nhập chưa thực hiện, công ty Y trừ trợ cấp vào tài sản. Mọi thứ khác như nhau. Tỷ số nào của Y trông đẹp hơn?
+ Total asset turnover | Vòng quay tổng tài sản
- Gross margin | Biên lợi nhuận gộp
- Earnings per share | EPS
- Dividend yield | Tỷ suất cổ tức
= Y shows lower assets for the same revenue. | Y có tài sản thấp hơn với cùng doanh thu.
? A company meets all the conditions of a grant, but the cash comes next month. What is recorded now? | Công ty đã đủ mọi điều kiện của trợ cấp nhưng tháng sau mới nhận tiền. Hiện tại ghi gì?
+ A receivable, with the grant recognised as usual | Khoản phải thu, trợ cấp ghi nhận như thường
- Nothing until the cash comes | Không ghi gì đến khi nhận tiền
- A provision | Dự phòng
- A contingent asset in the notes only | Chỉ thuyết minh tài sản tiềm tàng
= There is reasonable assurance of receipt. | Có đảm bảo hợp lý sẽ nhận được.
? A minister gives a company free advice on exporting. How is it treated? | Bộ thương mại tư vấn xuất khẩu miễn phí cho công ty. Xử lý thế nào?
+ It is not recorded, because its value cannot reasonably be measured | Không ghi sổ, vì không đo được giá trị một cách hợp lý
- Income at the price of a private adviser | Ghi thu nhập theo giá tư vấn tư nhân
- A deferred tax asset | Tài sản thuế hoãn lại
- A loan | Khoản vay
= IAS 20 leaves out help that has no reasonable value. | IAS 20 loại trừ hỗ trợ không định giá hợp lý được.
? A grant shown as deferred income must be repaid in full. In which order is the repayment recorded? | Trợ cấp ghi là thu nhập chưa thực hiện phải trả lại toàn bộ. Ghi nhận theo thứ tự nào?
+ First against the deferred income left, then to profit or loss | Trước hết giảm thu nhập chưa thực hiện còn lại, rồi ghi vào lãi lỗ
- First to retained earnings, then to revenue | Trước hết vào lợi nhuận giữ lại, rồi doanh thu
- All to the cost of the asset | Toàn bộ vào nguyên giá
- All to other comprehensive income | Toàn bộ vào OCI
= Only the part already taken to income is an expense. | Chỉ phần đã ghi thu nhập mới thành chi phí.
# B6
? A company buys a 10-year government bond to collect interest until the end. How is it measured? | Công ty mua trái phiếu chính phủ 10 năm để nhận lãi đến khi đáo hạn. Đo lường thế nào?
+ At amortised cost | Theo giá trị phân bổ
- At nominal value for ever | Theo mệnh giá mãi mãi
- At the lower of cost and market price | Theo số thấp hơn giữa giá gốc và giá thị trường
- It is not recorded | Không ghi sổ
= The aim is to collect, and the cash is only principal and interest. | Mục đích là thu tiền, và dòng tiền chỉ gồm gốc và lãi.
? Interest rates in the market rise after a convertible bond is issued. What happens to the liability part? | Lãi suất thị trường tăng sau khi phát hành trái phiếu chuyển đổi. Phần nợ thay đổi thế nào?
+ Nothing, because it uses the rate at issue | Không đổi, vì dùng lãi suất lúc phát hành
- It is measured again at the new rate | Đo lại theo lãi suất mới
- It becomes equity | Trở thành vốn chủ
- It is written off | Bị xóa sổ
= Amortised cost keeps the original effective rate. | Giá trị phân bổ giữ lãi suất hiệu quả ban đầu.
? A company factors receivables and the bank takes all the risk of non-payment. What happens to the receivables? | Công ty bán phải thu và ngân hàng chịu toàn bộ rủi ro không trả. Khoản phải thu xử lý thế nào?
+ They are derecognised, with the cost charged to profit or loss | Dừng ghi nhận, chi phí ghi vào lãi lỗ
- They stay, with a loan for the cash | Vẫn giữ, tiền nhận là khoản vay
- They are moved to inventory | Chuyển sang tồn kho
- They become equity | Trở thành vốn chủ
= Risks and rewards have gone to the bank. | Rủi ro và lợi ích đã chuyển cho ngân hàng.
? Which of these is an equity instrument of the issuer? | Đâu là công cụ vốn của bên phát hành?
+ An ordinary share with dividends decided by the company | Cổ phiếu phổ thông, cổ tức do công ty quyết định
- A bond with interest every year | Trái phiếu trả lãi hằng năm
- A bank loan | Khoản vay ngân hàng
- A share that the holder can force the company to buy back | Cổ phiếu mà người giữ có quyền buộc công ty mua lại
= Equity has no obligation to hand over cash. | Công cụ vốn không có nghĩa vụ trả tiền.
? Shares held at fair value through OCI are sold. What happens to gains built up in OCI? | Cổ phiếu FVOCI được bán. Lãi đã tích lũy trong OCI xử lý thế nào?
+ They never go to profit or loss | Không bao giờ chuyển vào lãi lỗ
- They are moved to profit or loss on the sale | Chuyển vào lãi lỗ khi bán
- They are paid to the buyer | Trả cho người mua
- They reduce share capital | Làm giảm vốn cổ phần
= They may be moved within equity only. | Chỉ có thể chuyển trong vốn chủ.
? A company issues a bond and pays lawyers for it. How do the lawyers' fees affect the accounts? | Công ty phát hành trái phiếu và trả phí luật sư. Phí này ảnh hưởng thế nào?
+ They reduce the opening liability and raise later finance costs | Giảm khoản nợ ban đầu và tăng chi phí tài chính về sau
- They are an asset for the life of the bond | Là tài sản trong thời hạn trái phiếu
- They increase the opening liability | Làm tăng khoản nợ ban đầu
- They are deducted from share premium | Trừ vào thặng dư vốn cổ phần
= They are spread through the effective interest rate. | Được phân bổ qua lãi suất hiệu quả.
? A big customer of a small company misses two payments. What should be done under IFRS 9? | Khách lớn của một công ty nhỏ trễ hai kỳ thanh toán. IFRS 9 yêu cầu gì?
+ Increase the allowance for expected credit losses | Tăng dự phòng tổn thất tín dụng dự kiến
- Wait until the customer is bankrupt | Đợi đến khi khách phá sản
- Cancel the original revenue | Hủy doanh thu ban đầu
- Move the balance to inventory | Chuyển số dư sang tồn kho
= Losses are recognised as they are expected. | Tổn thất được ghi nhận khi dự kiến xảy ra.
# B7
? A florist leases a van for 11 months with no option to buy. What may it do? | Tiệm hoa thuê xe 11 tháng, không có quyền mua. Tiệm có thể làm gì?
+ Expense the payments on a straight-line basis | Ghi chi phí theo đường thẳng
- Record revenue | Ghi doanh thu
- Leave the payments out of the accounts | Không ghi các khoản trả
- Show the van as inventory | Trình bày xe là tồn kho
= It qualifies as a short-term lease. | Đủ điều kiện thuê ngắn hạn.
? How does IFRS 16 change operating profit compared with simply charging rent? | IFRS 16 làm lợi nhuận hoạt động thay đổi thế nào so với chỉ ghi tiền thuê?
+ It is usually higher, because part of the cost is shown as interest | Thường cao hơn, vì một phần chi phí nằm ở lãi vay
- It is always zero | Luôn bằng không
- It is lower by the whole lease liability | Thấp hơn bằng toàn bộ nợ thuê
- It does not change | Không đổi
= Depreciation is above operating profit and interest is below. | Khấu hao nằm trên lợi nhuận hoạt động, lãi vay nằm dưới.
? A lease costs $10,000 a year, plus 2% of the shop's sales. What goes into the lease liability? | Tiền thuê $10.000 mỗi năm cộng 2% doanh thu cửa hàng. Đưa gì vào nợ thuê?
+ Only the fixed payments | Chỉ các khoản cố định
- Both parts | Cả hai phần
- Only the 2% | Chỉ phần 2%
- Neither part | Không phần nào
= Payments that depend on sales are expensed as they arise. | Khoản phụ thuộc doanh thu ghi vào chi phí khi phát sinh.
? A sale and leaseback is a true sale. The seller keeps 40% of the value through the lease. What gain can it recognise? | Giao dịch bán và thuê lại là bán thật. Bên bán giữ 40% giá trị qua việc thuê. Được ghi nhận lãi bao nhiêu?
+ 60% of the total gain | 60% tổng lãi
- 100% of the gain | 100% lãi
- 40% of the gain | 40% lãi
- None of it | Không ghi nhận
= Only the part transferred to the buyer counts. | Chỉ tính phần đã chuyển cho bên mua.
? Title to a leased machine passes to the lessee at the end of a 5-year lease. The machine lasts 9 years. What is the depreciation period? | Hết 5 năm thuê, máy thuộc về bên thuê. Máy dùng được 9 năm. Khấu hao trong bao lâu?
+ 9 years | 9 năm
- 5 years | 5 năm
- 4 years | 4 năm
- 14 years | 14 năm
= The lessee will use it for its whole life. | Bên thuê sẽ dùng máy đến hết đời.
? Which are in the first measurement of the lease liability? (Select all that apply) | Khoản nào nằm trong giá trị ban đầu của nợ thuê? (Chọn tất cả đáp án đúng)
+ Fixed payments still to be made | Khoản trả cố định còn phải trả
+ The price of a purchase option that will almost surely be used | Giá quyền mua gần như chắc chắn thực hiện
- A deposit already paid | Khoản đã trả trước
- Legal fees of the lessee | Phí luật sư của bên thuê
= Payments already made and direct costs go to the asset. | Khoản đã trả và chi phí trực tiếp ghi vào tài sản.
? A lease agreement for a laptop worth $700 when new. What choice does the lessee have? | Hợp đồng thuê laptop giá trị mới $700. Bên thuê có lựa chọn gì?
+ To expense the payments under the low-value exemption | Ghi chi phí theo miễn trừ giá trị thấp
- To record it as investment property | Ghi là bất động sản đầu tư
- To treat it as a grant | Xử lý như trợ cấp
- To ignore the payments | Bỏ qua các khoản trả
= Low-value assets can be exempted one by one. | Tài sản giá trị thấp có thể được miễn trừ từng cái.
# B8
? A company dug a mine and is legally bound to refill it. The mine opened this month. When is the provision made? | Công ty đào mỏ và có nghĩa vụ pháp lý phải lấp lại. Mỏ mở tháng này. Lập dự phòng khi nào?
+ Now, because the digging has already created the duty | Ngay bây giờ, vì việc đào đã tạo ra nghĩa vụ
- When the refilling begins | Khi bắt đầu lấp
- A little each year | Mỗi năm một ít
- When the mine is sold | Khi bán mỏ
= The past event is the damage already done. | Sự kiện quá khứ là thiệt hại đã gây ra.
? A shop expects to refund 3% of its sales. How is this obligation best measured? | Cửa hàng dự kiến hoàn tiền 3% doanh thu. Đo lường nghĩa vụ này thế nào là tốt nhất?
+ At the expected value over all the sales | Theo giá trị kỳ vọng trên toàn bộ doanh thu
- At nil, as most customers are happy | Bằng không, vì phần lớn khách hài lòng
- At the largest possible refund | Theo mức hoàn lớn nhất
- At the first refund made | Theo lần hoàn tiền đầu tiên
= Large numbers of similar items use weighted probabilities. | Nhiều khoản giống nhau thì dùng xác suất gia quyền.
? The board decides on 20 December to close a branch, but tells no one until January. The year ends 31 December. What is recorded? | Ngày 20/12 hội đồng quyết định đóng chi nhánh nhưng đến tháng 1 mới thông báo. Năm kết thúc 31/12. Ghi nhận gì?
+ No provision this year | Không lập dự phòng năm nay
- A full provision | Dự phòng toàn bộ
- Half of the cost | Một nửa chi phí
- A contingent asset | Tài sản tiềm tàng
= A private decision does not create a valid expectation in others. | Quyết định nội bộ chưa tạo kỳ vọng hợp lý cho người khác.
? Goods in inventory at the year end are sold two weeks later for less than cost. What does this mean for the year-end accounts? | Hàng tồn cuối năm được bán hai tuần sau với giá thấp hơn giá gốc. Ảnh hưởng gì đến BCTC cuối năm?
+ The inventory is written down | Ghi giảm tồn kho
- Nothing, because the sale was next year | Không ảnh hưởng, vì bán năm sau
- Only a note is needed | Chỉ cần thuyết minh
- Revenue is moved back | Chuyển doanh thu về năm trước
= It gives evidence of net realisable value at the year end. | Là bằng chứng về giá trị thuần có thể thực hiện tại cuối năm.
? Which costs may be included in a restructuring provision? (Select all that apply) | Chi phí nào được đưa vào dự phòng tái cơ cấu? (Chọn tất cả đáp án đúng)
+ Redundancy payments | Trợ cấp thôi việc
+ Fees to end a lease early | Phí chấm dứt thuê sớm
- Retraining staff who stay | Đào tạo lại nhân viên ở lại
- Marketing for the new structure | Marketing cho cơ cấu mới
= Only direct costs that are not linked to continuing work count. | Chỉ tính chi phí trực tiếp không gắn với hoạt động tiếp tục.
? A company guarantees the loan of another firm that is healthy. What does it do? | Công ty bảo lãnh khoản vay cho một công ty đang hoạt động tốt. Công ty làm gì theo IAS 37?
+ Discloses a contingent liability unless payment is remote | Thuyết minh nợ tiềm tàng, trừ khi khả năng chi trả rất thấp
- Records the full loan as a liability | Ghi toàn bộ khoản vay là nợ
- Records income | Ghi thu nhập
- Records an asset | Ghi tài sản
= Payment is not probable at the moment. | Hiện chưa có khả năng phải trả.
? After the year end, a big customer's bankruptcy and rising losses mean the company itself cannot continue. How are the accounts prepared? | Sau cuối năm, khách lớn phá sản và lỗ tăng khiến chính công ty không thể tiếp tục. BCTC lập thế nào?
+ Not on a going concern basis | Không theo giả định hoạt động liên tục
- As usual, with no changes | Như bình thường, không thay đổi
- As usual, with one line in a note | Như bình thường, thêm một dòng thuyết minh
- They are not prepared at all | Không lập BCTC
= IAS 10 makes this an exception: the basis itself changes. | IAS 10 coi đây là ngoại lệ: cơ sở lập thay đổi.
# B9
? A wine maker stores wine for three years before it can be sold. Are the storage costs part of inventory? | Nhà làm rượu ủ rượu ba năm mới bán được. Chi phí lưu kho có nằm trong giá gốc không?
+ Yes, because storage is a needed step in production | Có, vì ủ là công đoạn cần thiết của sản xuất
- No, storage is never included | Không, chi phí lưu kho không bao giờ được tính
- Only in the first year | Chỉ năm đầu
- Only if prices are rising | Chỉ khi giá tăng
= Storage between stages of production can be included. | Lưu kho giữa các công đoạn sản xuất được tính vào giá gốc.
? A batch of cakes was spoiled far beyond the normal level. How is the waste treated? | Một mẻ bánh hỏng nhiều hơn mức bình thường. Xử lý phần hỏng thế nào?
+ Expensed at once | Ghi vào chi phí ngay
- Added to the cost of the good cakes | Cộng vào giá gốc bánh đạt
- Kept as inventory | Giữ là tồn kho
- Shown as a provision | Trình bày là dự phòng
= Abnormal waste is never part of cost. | Hao hụt bất thường không nằm trong giá gốc.
? A written-down product becomes popular again before it is sold. What is allowed? | Sản phẩm đã ghi giảm trở nên được ưa chuộng trước khi bán. Được phép làm gì?
+ Reverse the write-down, but not above original cost | Hoàn nhập phần ghi giảm, không vượt giá gốc
- Raise it to the new selling price | Tăng lên bằng giá bán mới
- Nothing at all | Không được làm gì
- Move it to property, plant and equipment | Chuyển sang TSCĐ hữu hình
= Inventory stays at the lower of cost and net realisable value. | Tồn kho vẫn theo số thấp hơn giữa giá gốc và NRV.
? A company counts goods held for another trader on sale or return as its own. What is the effect? | Công ty đếm cả hàng nhận bán hộ của người khác là hàng của mình. Ảnh hưởng gì?
+ Inventory and profit are too high | Tồn kho và lợi nhuận bị cao
- Inventory and profit are too low | Tồn kho và lợi nhuận bị thấp
- Only cash is wrong | Chỉ tiền bị sai
- There is no effect | Không ảnh hưởng
= Higher closing inventory lowers cost of sales. | Tồn cuối kỳ cao làm giảm giá vốn.
? A fish farm's stock gains value as the fish grow. Where does the gain go? | Đàn cá của trại nuôi tăng giá trị khi cá lớn. Lãi ghi vào đâu?
+ Profit or loss | Lãi lỗ
- Other comprehensive income | OCI
- It waits until the fish are sold | Đợi đến khi bán cá
- Share premium | Thặng dư vốn cổ phần
= IAS 41 takes changes in fair value less costs to sell to profit or loss. | IAS 41 ghi thay đổi giá trị hợp lý trừ chi phí bán vào lãi lỗ.
? Which are covered by IAS 41? (Select all that apply) | Khoản nào thuộc IAS 41? (Chọn tất cả đáp án đúng)
+ Sheep kept for wool | Cừu nuôi lấy lông
+ Grapes growing on the vine | Nho đang trên cây
- Bottled wine | Rượu đóng chai
- The farm's tractor | Máy kéo của trang trại
= Wine follows IAS 2 and the tractor IAS 16. | Rượu theo IAS 2 và máy kéo theo IAS 16.
? A shop has two product lines. One would sell $5,000 above cost and the other $3,000 below. What write-down is needed? | Cửa hàng có hai dòng hàng. Một dòng bán cao hơn giá gốc $5.000, dòng kia thấp hơn $3.000. Cần ghi giảm bao nhiêu?
+ $3,000 | $3.000
- Nothing | Không ghi giảm
- $2,000 | $2.000
- $8,000 | $8.000
= Each line is compared on its own. | So sánh riêng từng dòng.
# B10
? A fine of $10,000 will never be allowed for tax. What deferred tax arises? | Khoản phạt $10.000 không bao giờ được trừ thuế. Phát sinh thuế hoãn lại nào?
+ None, because the difference is permanent | Không có, vì là chênh lệch vĩnh viễn
- A deferred tax asset | Tài sản thuế hoãn lại
- A deferred tax liability | Thuế hoãn lại phải trả
- Both an asset and a liability | Cả tài sản và nợ
= It will never reverse. | Nó không bao giờ đảo ngược.
? The company paid less tax this year than profit × tax rate suggests, because of large tax allowances. Why record deferred tax? | Năm nay công ty nộp ít thuế hơn lợi nhuận × thuế suất nhờ khoản khấu trừ lớn. Vì sao ghi thuế hoãn lại?
+ The low tax now will be followed by higher tax later | Thuế thấp hiện tại sẽ kéo theo thuế cao hơn sau này
- To hide profit from the tax office | Để giấu lợi nhuận với cơ quan thuế
- Because the tax office asks for it | Vì cơ quan thuế yêu cầu
- To raise cash | Để có thêm tiền
= It matches tax with the profit it belongs to. | Ghi thuế phù hợp với lợi nhuận liên quan.
? Tax payable in the trial balance shows a debit balance of $4,000 before this year's charge. What does it mean? | Tài khoản thuế phải nộp trên bảng cân đối thử có số dư Nợ $4.000 trước khi ghi thuế năm nay. Nghĩa là gì?
+ Last year's tax was under-provided by $4,000 | Năm trước trích thiếu $4.000
- Last year's tax was over-provided by $4,000 | Năm trước trích thừa $4.000
- The company is owed $4,000 for this year | Công ty được hoàn $4.000 của năm nay
- Deferred tax is $4,000 | Thuế hoãn lại là $4.000
= More was paid than had been accrued. | Đã nộp nhiều hơn số đã trích.
? A company has tax losses but expects only more losses. What about the possible deferred tax asset? | Công ty có lỗ tính thuế nhưng dự kiến còn lỗ tiếp. Tài sản thuế hoãn lại thì sao?
+ It is not recognised | Không ghi nhận
- It is recognised in full | Ghi nhận toàn bộ
- It is recognised at half | Ghi nhận một nửa
- It is shown as cash | Trình bày là tiền
= Probable future taxable profit is needed. | Cần có khả năng thu được lợi nhuận tính thuế.
? Is deferred tax discounted to present value? | Thuế hoãn lại có được chiết khấu về giá trị hiện tại không?
+ No, IAS 12 does not allow it | Không, IAS 12 không cho phép
- Yes, always at 10% | Có, luôn ở mức 10%
- Only when over $1 million | Chỉ khi trên $1 triệu
- Only for liabilities | Chỉ với nợ phải trả
= Timing of the reversal is too hard to predict reliably. | Thời điểm đảo ngược khó dự đoán một cách đáng tin cậy.
? Which items make up the tax expense in profit or loss? (Select all that apply) | Chi phí thuế trong lãi lỗ gồm những gì? (Chọn tất cả đáp án đúng)
+ Tax on this year's taxable profit | Thuế trên lợi nhuận tính thuế năm nay
+ The movement in deferred tax, other than for OCI items | Biến động thuế hoãn lại, trừ khoản OCI
- Tax collected from customers on sales | Thuế thu từ khách khi bán hàng
- Property taxes on the office | Thuế nhà đất của văn phòng
= Sales tax and property tax are not income taxes. | Thuế bán hàng và thuế nhà đất không phải thuế thu nhập.
# B11
? A company changes from weighted average cost to FIFO to give better information. What is it? | Công ty đổi từ bình quân gia quyền sang FIFO để cho thông tin tốt hơn. Đây là gì?
+ A change in accounting policy | Thay đổi chính sách kế toán
- A change in estimate | Thay đổi ước tính
- An error | Sai sót
- A discontinued operation | Hoạt động chấm dứt
= The basis of measurement itself changes, so it is applied to past periods too. | Bản thân cơ sở đo lường thay đổi nên áp dụng cả cho kỳ trước.
? A company decides to scrap a machine at the end of the year and stop using it. Is it held for sale? | Công ty quyết định bỏ máy vào cuối năm và ngừng dùng. Máy có phải giữ để bán không?
+ No, because its value will not be recovered through a sale | Không, vì giá trị không được thu hồi qua việc bán
- Yes, because it will no longer be used | Có, vì không còn dùng
- Yes, once it is unplugged | Có, khi rút điện
- Only if it is fully depreciated | Chỉ khi đã khấu hao hết
= Abandoned assets are not held for sale. | Tài sản bỏ đi không phải là giữ để bán.
? When may a company choose to change an accounting policy? | Khi nào công ty được tự thay đổi chính sách kế toán?
+ When the new policy gives reliable and more relevant information | Khi chính sách mới cho thông tin đáng tin cậy và thích hợp hơn
- Whenever profit looks low | Khi lợi nhuận trông thấp
- Every year | Mỗi năm
- When a new director arrives | Khi có giám đốc mới
= Otherwise a change is made only when an IFRS requires it. | Nếu không thì chỉ đổi khi IFRS yêu cầu.
? A chain closes 3 of its 200 similar shops. Is this a discontinued operation? | Chuỗi đóng 3 trong 200 cửa hàng giống nhau. Đây có phải hoạt động chấm dứt không?
+ No, the shops are not a separate major line of business | Không, các cửa hàng không phải mảng kinh doanh chính riêng biệt
- Yes, any closure counts | Có, mọi việc đóng cửa đều tính
- Yes, if they made losses | Có, nếu bị lỗ
- Only if the staff leave | Chỉ khi nhân viên nghỉ
= Size and separateness matter. | Quy mô và tính riêng biệt mới quan trọng.
? An asset held for sale is still unsold after 14 months because a storm delayed the buyer. What happens? | Tài sản giữ để bán vẫn chưa bán sau 14 tháng vì bão làm chậm bên mua. Xử lý thế nào?
+ It can stay as held for sale, if the company still intends to sell | Vẫn là giữ để bán nếu công ty còn cam kết bán
- It must be written off | Phải xóa sổ
- It must be recorded as sold | Phải ghi là đã bán
- It becomes inventory | Trở thành tồn kho
= Events outside the company's control can extend the 12 months. | Sự kiện ngoài tầm kiểm soát có thể kéo dài 12 tháng.
? Which would be corrected by restating last year? (Select all that apply) | Trường hợp nào phải trình bày lại năm trước? (Chọn tất cả đáp án đúng)
+ A large sale was recorded twice last year | Năm trước ghi trùng một khoản bán hàng lớn
+ A material fraud from last year is found | Phát hiện gian lận trọng yếu của năm trước
- Bad debts turned out higher than estimated | Nợ xấu cao hơn ước tính
- A machine will last longer than first thought | Máy dùng được lâu hơn dự kiến
= The last two are changes in estimates. | Hai trường hợp cuối là thay đổi ước tính.
? Where are assets held for sale shown? | Tài sản giữ để bán trình bày ở đâu?
+ Separately, normally with current assets | Riêng biệt, thường cùng tài sản ngắn hạn
- Within property, plant and equipment | Trong TSCĐ hữu hình
- In equity | Trong vốn chủ
- Only in the notes | Chỉ trong thuyết minh
= Users can see what will soon turn into cash. | Người dùng thấy được phần sắp chuyển thành tiền.
# B12
? A company issues shares at full market price at the end of June. The year ends 31 December. How do they affect EPS? | Công ty phát hành cổ phiếu theo giá thị trường cuối tháng 6. Năm kết thúc 31/12. Ảnh hưởng EPS thế nào?
+ They count for 6/12 of the year | Tính 6/12 năm
- They count for the full year | Tính cả năm
- They are ignored | Bỏ qua
- Last year's EPS is restated | Trình bày lại EPS năm trước
= The cash was available for half the year. | Tiền chỉ có trong nửa năm.
? A rights issue is made below market price. Why is a bonus fraction needed? | Phát hành quyền mua dưới giá thị trường. Vì sao cần hệ số thưởng?
+ Part of the issue is really free shares | Một phần đợt phát hành thực chất là cổ phiếu miễn phí
- The shares have no votes | Cổ phiếu không có quyền biểu quyết
- The cash arrives late | Tiền về muộn
- Tax must be removed | Phải loại thuế
= The free part is treated like a bonus issue. | Phần miễn phí xử lý như cổ phiếu thưởng.
? Directors hold options at $5. The average share price is $4. What is the effect on diluted EPS? | Giám đốc có quyền chọn giá $5. Giá cổ phiếu bình quân $4. Ảnh hưởng EPS pha loãng thế nào?
+ None, because the options would not be used | Không ảnh hưởng, vì sẽ không ai thực hiện
- All the options count as free shares | Toàn bộ là cổ phiếu miễn phí
- EPS rises | EPS tăng
- The options are deducted from profit | Trừ quyền chọn vào lợi nhuận
= They are out of the money, so not dilutive. | Giá thực hiện cao hơn thị trường nên không pha loãng.
? A convertible bond would add 10 cents of interest saving per new share. Basic EPS is 8 cents. How is it treated? | Trái phiếu chuyển đổi tiết kiệm 10 cent lãi cho mỗi cổ phiếu mới. EPS cơ bản 8 cent. Xử lý thế nào?
+ It is left out, because it would raise EPS | Loại ra, vì sẽ làm EPS tăng
- It is included, because it is convertible | Đưa vào, vì chuyển đổi được
- Half of it is included | Đưa vào một nửa
- It is added to basic EPS | Cộng vào EPS cơ bản
= It is antidilutive. | Đây là khoản chống pha loãng.
? Two companies have the same EPS of 50 cents. Why might this mislead an investor? | Hai công ty cùng EPS 50 cent. Vì sao điều này có thể gây hiểu nhầm?
+ Share prices and numbers of shares may be very different | Giá và số lượng cổ phiếu có thể rất khác
- EPS is never the same | EPS không bao giờ bằng nhau
- EPS includes dividends | EPS gồm cổ tức
- EPS is measured in units of goods | EPS đo bằng số hàng
= EPS needs to be set against the share price, as in the P/E ratio. | Cần đặt EPS bên cạnh giá cổ phiếu, như P/E.
? A bonus issue takes place in February, before the accounts for December are authorised. What should be done? | Phát hành cổ phiếu thưởng tháng 2, trước khi duyệt BCTC tháng 12. Phải làm gì?
+ Use the new number of shares for both years shown | Dùng số cổ phiếu mới cho cả hai năm trình bày
- Ignore it until next year | Bỏ qua đến năm sau
- Weight it by two months | Tính trọng số hai tháng
- Show it as income | Ghi là thu nhập
= Bonus issues before authorisation change every EPS presented. | Cổ phiếu thưởng trước ngày duyệt làm thay đổi mọi EPS trình bày.
? Which figure is the starting point for basic EPS in a group? | Con số nào là điểm xuất phát tính EPS cơ bản của tập đoàn?
+ Profit attributable to owners of the parent | Lợi nhuận thuộc chủ sở hữu công ty mẹ
- Total group profit | Tổng lợi nhuận tập đoàn
- Total comprehensive income | Tổng thu nhập toàn diện
- Operating profit | Lợi nhuận hoạt động
= The share of the non-controlling interest is left out. | Phần của NCI bị loại ra.
# B13
? A company pays a deposit in euros for a machine. The euro later rises. What happens to the deposit? | Công ty đặt cọc mua máy bằng euro. Sau đó euro tăng giá. Khoản đặt cọc thế nào?
+ It stays at the original rate | Giữ tỷ giá ban đầu
- It is retranslated at the closing rate | Quy đổi lại theo tỷ giá cuối kỳ
- It becomes a loan | Trở thành khoản vay
- It is written off | Bị xóa sổ
= It will be settled with a machine and not with cash, so it is non-monetary. | Sẽ được thanh toán bằng máy chứ không bằng tiền, nên là khoản phi tiền tệ.
? Which are monetary items? (Select all that apply) | Đâu là khoản mục tiền tệ? (Chọn tất cả đáp án đúng)
+ A bank loan in yen | Khoản vay bằng yên
+ Tax owed to a foreign government | Thuế nợ chính phủ nước ngoài
- A factory abroad | Nhà máy ở nước ngoài
- Goodwill | Goodwill
= Monetary items are settled in a fixed number of currency units. | Khoản mục tiền tệ được thanh toán bằng số tiền xác định.
? Where does the exchange difference on a revalued foreign building go, when the revaluation gain is in OCI? | Chênh lệch tỷ giá trên nhà ở nước ngoài được đánh giá lại ghi vào đâu, khi lãi đánh giá lại nằm trong OCI?
+ In OCI, with the revaluation gain | Vào OCI, cùng lãi đánh giá lại
- In revenue | Vào doanh thu
- In finance costs | Vào chi phí tài chính
- It is not recorded | Không ghi nhận
= The exchange part follows the item it belongs to. | Phần tỷ giá theo khoản mục liên quan.
? A company sells abroad on credit and is paid before the year end at a different rate. When is the exchange difference recognised? | Công ty bán chịu ra nước ngoài và được trả trước cuối năm theo tỷ giá khác. Chênh lệch ghi khi nào?
+ When the cash is received, in profit or loss | Khi nhận tiền, vào lãi lỗ
- At the next year end, in OCI | Cuối năm, vào OCI
- Never, because it was paid in the same year | Không bao giờ, vì trả cùng năm
- By changing the revenue | Bằng cách sửa doanh thu
= Settlement differences go to profit or loss. Revenue stays at the first rate. | Chênh lệch khi thanh toán vào lãi lỗ. Doanh thu giữ tỷ giá ban đầu.
? A company has hundreds of small sales in euros each month. Which rate may it use? | Công ty có hàng trăm giao dịch nhỏ bằng euro mỗi tháng. Có thể dùng tỷ giá nào?
+ An average rate, if rates do not move much | Tỷ giá bình quân, nếu tỷ giá không biến động mạnh
- The best rate of the year | Tỷ giá tốt nhất trong năm
- Any rate chosen by the directors | Tỷ giá do giám đốc chọn
- Next year's expected rate | Tỷ giá dự kiến năm sau
= An average is a practical estimate of the actual rates. | Bình quân là ước tính thực tế của tỷ giá thật.
? Why does an importer with large payables in a foreign currency worry about a rising foreign currency? | Vì sao nhà nhập khẩu nợ nhiều ngoại tệ lo ngại khi ngoại tệ tăng giá?
+ It will need more of its own currency to pay | Cần nhiều nội tệ hơn để trả nợ
- Its inventory loses value at once | Tồn kho mất giá ngay
- Its revenue in its own currency falls | Doanh thu nội tệ giảm
- Its tax rate rises | Thuế suất tăng
= That shows up as an exchange loss in profit or loss. | Điều đó thể hiện ở lỗ tỷ giá trong lãi lỗ.
# C1
? ROCE fell from 18% to 12%. Operating margin did not change. What must have fallen? | ROCE giảm từ 18% xuống 12%. Biên hoạt động không đổi. Vậy chỉ số nào đã giảm?
+ Asset turnover | Vòng quay tài sản
- Gross margin | Biên lợi nhuận gộp
- Interest cover | Khả năng trả lãi
- The tax rate | Thuế suất
= ROCE is margin × turnover. | ROCE bằng biên lợi nhuận × vòng quay.
? A company's gross margin rose after it moved delivery costs from cost of sales to distribution costs. What does this mean? | Biên gộp tăng sau khi công ty chuyển chi phí giao hàng từ giá vốn sang chi phí bán hàng. Điều này nghĩa là gì?
+ Nothing has really improved | Thực chất không có gì cải thiện
- The company buys more cheaply | Công ty mua rẻ hơn
- Customers pay faster | Khách trả nhanh hơn
- Sales volume has grown | Lượng bán tăng
= Only the classification changed. Operating margin is the same. | Chỉ thay đổi phân loại. Biên hoạt động như cũ.
? Payables days rose from 40 to 90 and suppliers have stopped giving discounts. What is the most likely reason? | Số ngày trả tiền tăng từ 40 lên 90 và nhà cung cấp ngừng chiết khấu. Lý do dễ xảy ra nhất?
+ The company is short of cash | Công ty thiếu tiền
- The company has too much cash | Công ty dư tiền
- Inventory was sold faster | Bán hàng nhanh hơn
- The company bought new machines with shares | Công ty mua máy bằng cổ phiếu
= Paying late can cost discounts and goodwill. | Trả chậm có thể mất chiết khấu và uy tín.
? A company has high margins and low asset turnover. Which business fits best? | Công ty có biên cao, vòng quay tài sản thấp. Ngành nào phù hợp nhất?
+ A maker of luxury watches | Hãng đồng hồ xa xỉ
- A discount supermarket | Siêu thị giá rẻ
- A petrol station | Trạm xăng
- A newspaper stand | Quầy báo
= Luxury firms earn much on few sales. | Hãng xa xỉ lãi nhiều trên ít sản phẩm bán ra.
? Profit is up, but only because a building was sold. How should an analyst treat this? | Lợi nhuận tăng chỉ vì bán một tòa nhà. Nhà phân tích nên xử lý thế nào?
+ Leave the gain out when comparing performance | Loại khoản lãi khi so sánh kết quả
- Count it twice | Tính hai lần
- Assume it will happen every year | Cho rằng năm nào cũng có
- Add it to revenue | Cộng vào doanh thu
= It will not be repeated. | Khoản này không lặp lại.
? A company borrowed to buy a factory that opened one week before the year end. Which ratio is most misleading? | Công ty vay để mua nhà máy khai trương một tuần trước cuối năm. Tỷ số nào dễ gây hiểu nhầm nhất?
+ ROCE, because the capital is counted but the profit has not come yet | ROCE, vì vốn đã tính nhưng lợi nhuận chưa có
- Gross margin | Biên lợi nhuận gộp
- Receivables days | Số ngày thu tiền
- Dividend cover | Hệ số chi trả cổ tức
= Next year will show a full year of profit. | Năm sau sẽ có lợi nhuận cả năm.
? Which would improve the current ratio when it is above 1? (Select all that apply) | Điều gì làm tăng hệ số thanh toán hiện hành khi đang trên 1? (Chọn tất cả đáp án đúng)
+ Issuing shares for cash | Phát hành cổ phiếu thu tiền
+ Selling an unused building for cash | Bán tòa nhà không dùng lấy tiền
- Buying inventory on credit | Mua hàng trả chậm
- Paying for a new machine from the bank account | Mua máy mới bằng tiền gửi
= The first two add cash without adding current liabilities. | Hai cách đầu tăng tiền mà không tăng nợ ngắn hạn.
? A lender wants to know if a company can meet its interest. Which measure is most direct? | Bên cho vay muốn biết công ty có trả được lãi không. Chỉ số nào trực tiếp nhất?
+ Interest cover | Khả năng trả lãi
- P/E ratio | P/E
- Inventory days | Số ngày tồn kho
- Dividend yield | Tỷ suất cổ tức
= It compares profit with the interest charge. | So sánh lợi nhuận với chi phí lãi vay.
# C2
? A company reports record profit but a shrinking share of its market. What do the accounts fail to show? | Công ty báo lãi kỷ lục nhưng thị phần giảm. BCTC không cho thấy điều gì?
+ Its position against competitors | Vị thế so với đối thủ
- Its profit for the year | Lợi nhuận năm
- Its loans | Các khoản vay
- Its cash balance | Số dư tiền
= Market data has to come from outside the accounts. | Dữ liệu thị trường phải lấy từ nguồn ngoài BCTC.
? The managing director's wife owns the firm that rents an office to the company. What must the company do? | Vợ của giám đốc điều hành sở hữu công ty cho thuê văn phòng. Công ty phải làm gì?
+ Disclose the relationship and the amounts | Thuyết minh mối quan hệ và số tiền
- Cancel the lease | Hủy hợp đồng thuê
- Record the rent at zero | Ghi tiền thuê bằng không
- Nothing, if the price is fair | Không làm gì nếu giá hợp lý
= IAS 24 needs disclosure even when the price is normal. | IAS 24 yêu cầu thuyết minh kể cả khi giá bình thường.
? Just before the year end a company sells its fleet and rents vans by the day. Which ratio improves without any real progress? | Ngay trước cuối năm công ty bán đội xe rồi thuê xe theo ngày. Tỷ số nào đẹp lên mà không có tiến bộ thật?
+ Asset turnover | Vòng quay tài sản
- Payables days | Số ngày trả tiền
- Gross margin on last year's sales | Biên gộp của năm trước
- Tax rate | Thuế suất
= Assets fall at once, but the business has not changed. | Tài sản giảm ngay, nhưng việc kinh doanh không đổi.
? Two firms report different gross margins. One puts factory rent in cost of sales and the other in administrative expenses. What should an analyst do? | Hai công ty có biên gộp khác nhau. Một bên ghi tiền thuê xưởng vào giá vốn, bên kia vào chi phí quản lý. Nhà phân tích nên làm gì?
+ Move the rent to the same place in both before comparing | Đưa tiền thuê về cùng một chỗ trước khi so sánh
- Say that the first firm is worse | Nói công ty đầu kém hơn
- Ignore gross margin for ever | Bỏ hẳn biên gộp
- Average the two margins | Lấy trung bình hai biên
= Differences in policy must be removed first. | Phải loại khác biệt chính sách trước.
? Which are signs of window dressing? (Select all that apply) | Đâu là dấu hiệu làm đẹp báo cáo? (Chọn tất cả đáp án đúng)
+ A loan repaid on 31 December and borrowed again on 2 January | Trả nợ ngày 31/12 và vay lại ngày 2/1
+ A big push to ship goods early in the last week | Dồn giao hàng sớm vào tuần cuối năm
- Regular monthly depreciation | Khấu hao đều hằng tháng
- An audit by an outside firm | Kiểm toán bởi công ty bên ngoài
= They change the picture on one day only. | Chúng chỉ thay đổi hình ảnh trong một ngày.
? The accounts are signed four months after the year end. Why may a supplier need more information? | BCTC được ký bốn tháng sau cuối năm. Vì sao nhà cung cấp có thể cần thêm thông tin?
+ The position may have changed since then | Tình hình có thể đã thay đổi
- The accounts are secret | BCTC là bí mật
- Suppliers may not read accounts | Nhà cung cấp không được đọc BCTC
- Audited accounts are always wrong | BCTC đã kiểm toán luôn sai
= Accounts look back. | BCTC phản ánh quá khứ.
? A company revalues property but its rival does not. How can an analyst compare ROCE fairly? | Công ty đánh giá lại nhà đất còn đối thủ thì không. So sánh ROCE thế nào cho công bằng?
+ Remove the surplus and the extra depreciation from the first company | Loại thặng dư và khấu hao thêm của công ty đầu
- Add the surplus to profit | Cộng thặng dư vào lợi nhuận
- Compare only the revenue | Chỉ so sánh doanh thu
- Double the rival's assets | Nhân đôi tài sản của đối thủ
= Both are then on the cost basis. | Khi đó cả hai cùng theo giá gốc.
# C3
? A city spends less on road repairs by using cheaper material that breaks within a year. Which of the 3Es failed? | Thành phố tiết kiệm sửa đường bằng vật liệu rẻ, hỏng trong một năm. Chữ E nào không đạt?
+ Effectiveness | Hiệu lực
- Economy | Tiết kiệm
- Earnings | Lợi nhuận
- Equity | Vốn chủ
= Money was saved, but the aim of good roads was not met. | Có tiết kiệm nhưng không đạt mục tiêu đường tốt.
? A hospital treats 20% more patients with the same staff and quality. Which E has improved? | Bệnh viện chữa thêm 20% bệnh nhân với cùng nhân sự và chất lượng. Chữ E nào cải thiện?
+ Efficiency | Hiệu suất
- Economy only | Chỉ tiết kiệm
- Exchange | Tỷ giá
- Equity | Vốn chủ
= More output from the same input. | Nhiều đầu ra hơn với cùng đầu vào.
? A donor gives a charity $1 million that must be used only for a new clinic. What should readers of its accounts know? | Nhà tài trợ cho $1 triệu chỉ để xây phòng khám mới. Người đọc BCTC cần biết gì?
+ This money cannot pay for general costs | Tiền này không được dùng cho chi phí chung
- The charity made a trading profit | Tổ chức có lãi kinh doanh
- The donor owns the charity | Nhà tài trợ sở hữu tổ chức
- The money is a loan | Tiền này là khoản vay
= Restricted funds are not free to use. | Quỹ có hạn chế không được tự do sử dụng.
? Why may ROCE be of little use for a public library? | Vì sao ROCE ít hữu ích với thư viện công?
+ It does not aim to earn a return on capital | Thư viện không nhằm tạo lợi nhuận trên vốn
- It has no assets | Không có tài sản
- It has no staff | Không có nhân viên
- Its books are inventory | Sách là hàng tồn kho
= Service and cost measures are better. | Thước đo về dịch vụ và chi phí phù hợp hơn.
? Which are useful measures for a fire service? (Select all that apply) | Đâu là thước đo hữu ích cho đội cứu hỏa? (Chọn tất cả đáp án đúng)
+ Average time to reach a fire | Thời gian trung bình đến đám cháy
+ Cost per person protected | Chi phí trên mỗi người được bảo vệ
- Earnings per share | EPS
- Dividend cover | Hệ số chi trả cổ tức
= It has no shareholders. | Đội không có cổ đông.
? A charity spends 40% of its income on fundraising and similar charities spend 15%. What is the best next step? | Tổ chức từ thiện chi 40% thu nhập cho gây quỹ, tổ chức tương tự chi 15%. Bước tiếp theo tốt nhất?
+ Ask why, as it may be new or running a one-off campaign | Hỏi lý do, vì có thể tổ chức mới hoặc đang có chiến dịch đặc biệt
- Report it for fraud at once | Báo gian lận ngay
- Ignore the ratio | Bỏ qua tỷ lệ
- Assume the other charities are wrong | Cho rằng tổ chức khác sai
= A ratio raises a question. It does not give the answer. | Tỷ số đặt ra câu hỏi chứ không trả lời.
# D1
? A parent pays for a subsidiary by issuing new shares. How are the costs of issuing those shares treated? | Công ty mẹ mua công ty con bằng cách phát hành cổ phiếu mới. Chi phí phát hành xử lý thế nào?
+ Deducted from share premium | Trừ vào thặng dư vốn cổ phần
- Added to goodwill | Cộng vào goodwill
- Shown as an intangible asset | Ghi là tài sản vô hình
- Added to the subsidiary's net assets | Cộng vào tài sản thuần công ty con
= They belong to the share issue, not to the purchase. | Chúng thuộc đợt phát hành, không thuộc giao dịch mua.
? At acquisition the subsidiary has a contingent liability from a lawsuit with a fair value of $50,000. What is the effect on goodwill? | Khi mua, công ty con có nợ tiềm tàng từ vụ kiện, giá trị hợp lý $50.000. Ảnh hưởng goodwill thế nào?
+ It is included as a liability, so goodwill is higher | Ghi là nợ phải trả nên goodwill cao hơn
- It is ignored, as in the subsidiary's own accounts | Bỏ qua, như trên BCTC của công ty con
- It lowers goodwill | Làm giảm goodwill
- It is added to the non-controlling interest | Cộng vào NCI
= IFRS 3 recognises it at fair value even if payment is not probable. | IFRS 3 ghi nhận theo giá trị hợp lý kể cả khi chưa chắc phải trả.
? The subsidiary uses the cost model for property and the parent uses revaluation. What is needed on consolidation? | Công ty con dùng mô hình giá gốc, công ty mẹ dùng đánh giá lại cho nhà đất. Khi hợp nhất cần gì?
+ The subsidiary's figures are adjusted to the group's policy | Điều chỉnh số liệu công ty con theo chính sách tập đoàn
- The subsidiary is left out | Loại công ty con ra
- Both policies are kept | Giữ cả hai chính sách
- The parent changes its own accounts to cost | Công ty mẹ đổi BCTC riêng sang giá gốc
= Like items need uniform policies in a group. | Khoản mục giống nhau cần chính sách thống nhất.
? Which items are cancelled on consolidation? (Select all that apply) | Khoản nào được loại trừ khi hợp nhất? (Chọn tất cả đáp án đúng)
+ A loan from the parent to the subsidiary | Khoản công ty mẹ cho công ty con vay
+ The parent's investment against the share capital acquired | Khoản đầu tư của công ty mẹ với vốn cổ phần đã mua
- Money owed by outside customers | Tiền khách bên ngoài nợ
- The subsidiary's bank loan | Khoản vay ngân hàng của công ty con
= The group is shown as one company dealing with outsiders. | Tập đoàn được trình bày như một công ty giao dịch với bên ngoài.
? A parent owns 80% of S. Why does it add in 100% of S's inventory? | Công ty mẹ sở hữu 80% S. Vì sao cộng 100% tồn kho của S?
+ It controls all of the inventory | Công ty mẹ kiểm soát toàn bộ tồn kho
- It paid for all of it | Đã trả tiền cho toàn bộ
- The other 20% is worthless | 20% còn lại vô giá trị
- To make the figures round | Để làm tròn số
= Control brings in everything. The other 20% is shown as non-controlling interest. | Kiểm soát thì cộng toàn bộ. 20% còn lại thể hiện ở NCI.
? The parent sold goods to its subsidiary at a loss because their market value had fallen. What does the group do? | Công ty mẹ bán lỗ hàng cho công ty con vì giá thị trường giảm. Tập đoàn làm gì?
+ Keeps the write-down, as the goods really are worth less | Giữ phần ghi giảm, vì hàng thật sự giảm giá trị
- Reverses the loss and shows a profit | Đảo lỗ và ghi lãi
- Adds the loss to goodwill | Cộng lỗ vào goodwill
- Charges the loss to the bank | Tính lỗ cho ngân hàng
= A real fall in value must stay under IAS 2. | Giá trị giảm thật phải giữ lại theo IAS 2.
? One year after acquisition the group finds that the fair value of a building at acquisition was wrong. The facts existed on that date. What is adjusted? | Trong vòng một năm sau ngày mua, tập đoàn phát hiện giá trị hợp lý của nhà lúc mua bị sai do thông tin đã có từ ngày đó. Điều chỉnh gì?
+ The building and goodwill | Nhà và goodwill
- Only this year's profit | Chỉ lợi nhuận năm nay
- Only the parent's share capital | Chỉ vốn cổ phần công ty mẹ
- Nothing can be changed | Không được thay đổi gì
= Within the 12-month measurement period, new facts about that date adjust goodwill. | Trong 12 tháng đo lường, thông tin mới về ngày mua được điều chỉnh vào goodwill.
? Why does full goodwill (non-controlling interest at fair value) usually exceed partial goodwill? | Vì sao goodwill toàn bộ (NCI theo giá trị hợp lý) thường cao hơn goodwill từng phần?
+ It also includes the goodwill of the non-controlling interest | Gồm cả goodwill của NCI
- It leaves out liabilities | Bỏ qua nợ phải trả
- It uses older prices | Dùng giá cũ hơn
- It includes the parent's own goodwill | Gồm goodwill của chính công ty mẹ
= The proportionate method shows only the parent's part. | Phương pháp tỷ lệ chỉ thể hiện phần công ty mẹ.
# D2
? A subsidiary was bought four months before the year end. Its revenue for the year is $12 million, earned evenly. How much is included? | Công ty con được mua bốn tháng trước cuối năm. Doanh thu cả năm $12 triệu, đều trong năm. Cộng bao nhiêu?
+ $4 million | $4 triệu
- $12 million | $12 triệu
- $8 million | $8 triệu
- Nothing until next year | Không cộng gì đến năm sau
= Only four of the 12 months are after acquisition. | Chỉ có bốn trong 12 tháng là sau ngày mua.
? The parent lends money to its subsidiary. What happens to the interest on consolidation? | Công ty mẹ cho công ty con vay. Tiền lãi xử lý thế nào khi hợp nhất?
+ Finance income and finance cost are both removed | Loại cả thu nhập và chi phí tài chính
- Only the income is removed | Chỉ loại thu nhập
- It is shown as revenue | Trình bày là doanh thu
- It is given to the non-controlling interest | Chuyển cho NCI
= The group cannot pay interest to itself. | Tập đoàn không thể trả lãi cho chính mình.
? The subsidiary sold goods to the parent, and some are left in inventory at the year end. Whose profit falls? | Công ty con bán hàng cho công ty mẹ, cuối năm còn tồn. Lợi nhuận của ai giảm?
+ Both the parent's owners and the non-controlling interest, by their shares | Cả chủ sở hữu công ty mẹ và NCI, theo tỷ lệ
- Only the non-controlling interest | Chỉ NCI
- Only the parent's owners | Chỉ chủ sở hữu công ty mẹ
- Nobody's | Không ai
= The seller's profit is shared, so the adjustment is shared. | Lợi nhuận bên bán được chia nên điều chỉnh cũng được chia.
? Which figures are reported only down to one line split between owners and the non-controlling interest? | Chỉ tiêu nào được chia giữa chủ sở hữu công ty mẹ và NCI?
+ Profit for the year and total comprehensive income | Lợi nhuận năm và tổng thu nhập toàn diện
- Revenue and cost of sales | Doanh thu và giá vốn
- Depreciation and tax | Khấu hao và thuế
- Dividends and share premium | Cổ tức và thặng dư vốn cổ phần
= Lines above are added in full. | Các dòng phía trên được cộng toàn bộ.
? A machine was sold inside the group at a profit on the first day of the year. What happens to consolidated depreciation? | Máy được bán nội bộ có lãi vào ngày đầu năm. Khấu hao hợp nhất thay đổi thế nào?
+ It is reduced, because the machine is worth less to the group | Giảm, vì giá trị máy với tập đoàn thấp hơn
- It is increased by the whole profit | Tăng bằng toàn bộ lãi
- It is removed completely | Loại bỏ toàn bộ
- It does not change | Không đổi
= Depreciation goes back to the original cost to the group. | Khấu hao quay về theo giá gốc của tập đoàn.
? Which would raise consolidated profit? | Điều gì làm tăng lợi nhuận hợp nhất?
+ Goods bought from a group company last year are now sold outside | Hàng mua nội bộ năm trước nay đã bán ra ngoài
- A dividend from the subsidiary to the parent | Cổ tức công ty con trả công ty mẹ
- A sale from parent to subsidiary that is still in inventory | Công ty mẹ bán cho công ty con, hàng còn tồn
- An extra management fee inside the group | Thêm phí quản lý nội bộ
= Profit held back last year is now earned from outsiders. | Lãi bị giữ lại năm trước nay đã thực hiện với bên ngoài.
# D3
? A parent sells shares in S and goes from 80% to 30%. It keeps significant influence. What happens to the 30%? | Công ty mẹ bán cổ phần S, từ 80% còn 30%, vẫn có ảnh hưởng đáng kể. Phần 30% xử lý thế nào?
+ It is measured at fair value and then treated as an associate | Đo theo giá trị hợp lý rồi xử lý như công ty liên kết
- It stays fully consolidated | Vẫn hợp nhất toàn bộ
- It is written off | Xóa sổ
- It is shown at nominal value | Trình bày theo mệnh giá
= Losing control ends consolidation. The part kept starts again at fair value. | Mất kiểm soát thì ngừng hợp nhất. Phần giữ lại bắt đầu từ giá trị hợp lý.
? Why is the group gain on selling a profitable subsidiary usually smaller than the parent's own gain? | Vì sao lãi bán công ty con có lãi trên BCTC hợp nhất thường nhỏ hơn trên BCTC riêng?
+ The group has already counted the profits made since acquisition | Tập đoàn đã ghi nhận lãi từ sau ngày mua
- The group pays more tax | Tập đoàn nộp nhiều thuế hơn
- The group sells at a lower price | Tập đoàn bán giá thấp hơn
- The parent ignores the proceeds | Công ty mẹ bỏ qua tiền bán
= Those profits raised the net assets given up. | Lãi đó đã làm tăng tài sản thuần chuyển đi.
? A subsidiary meets the held for sale rules at the year end. How is it shown? | Công ty con đủ điều kiện giữ để bán vào cuối năm. Trình bày thế nào?
+ Its assets and its liabilities are each shown separately as held for sale | Tài sản và nợ được trình bày riêng trong mục giữ để bán
- It is no longer consolidated | Không còn hợp nhất
- It becomes an associate | Trở thành công ty liên kết
- Only a note is given | Chỉ thuyết minh
= Control still exists until the sale. | Vẫn còn kiểm soát đến khi bán.
? Which are needed to work out the group gain on disposal? (Select all that apply) | Cần gì để tính lãi thanh lý trên BCTC hợp nhất? (Chọn tất cả đáp án đúng)
+ Goodwill left at the date of sale | Goodwill còn lại tại ngày bán
+ The non-controlling interest at that date | NCI tại ngày đó
- The nominal value of the parent's shares | Mệnh giá cổ phiếu công ty mẹ
- The parent's revenue | Doanh thu công ty mẹ
= Proceeds are compared with net assets, goodwill and the non-controlling interest. | So tiền bán với tài sản thuần, goodwill và NCI.
? Tax on the gain when a parent sells a subsidiary is normally based on which figure? | Thuế trên lãi khi công ty mẹ bán công ty con thường dựa trên con số nào?
+ The gain in the parent's own accounts | Lãi trên BCTC riêng của công ty mẹ
- The group gain | Lãi của tập đoàn
- The subsidiary's profit | Lợi nhuận công ty con
- Goodwill | Goodwill
= The parent is the company that made the sale. | Công ty mẹ là bên thực hiện việc bán.
? Consolidated retained earnings after a full disposal include what from the subsidiary? | Sau khi bán toàn bộ, lợi nhuận giữ lại hợp nhất gồm gì từ công ty con?
+ The group's share of its past profits, through the results already reported | Phần của tập đoàn trong lãi quá khứ, qua kết quả đã báo cáo
- All its future profits | Toàn bộ lãi tương lai
- Its share capital | Vốn cổ phần của nó
- Nothing at all, past results are deleted | Không gồm gì, kết quả quá khứ bị xóa
= Earlier results stay, and the gain on disposal is added. | Kết quả trước vẫn giữ, cộng thêm lãi thanh lý.
# D4
? The group buys 25% of a rival and places one of its directors on the board. What does this suggest? | Tập đoàn mua 25% đối thủ và cử một người vào hội đồng quản trị. Điều này cho thấy gì?
+ Significant influence | Có ảnh hưởng đáng kể
- Control | Có quyền kiểm soát
- No influence | Không có ảnh hưởng
- A joint operation | Hoạt động đồng kiểm soát
= Board seats support the 20% presumption. | Ghế trong hội đồng củng cố giả định 20%.
? An associate is worth less than its carrying amount. What is done? | Khoản đầu tư công ty liên kết có giá trị thấp hơn giá trị ghi sổ. Làm gì?
+ The whole investment is tested as one asset and written down | Kiểm tra cả khoản đầu tư như một tài sản và ghi giảm
- Only its goodwill is written down | Chỉ ghi giảm goodwill
- It is moved to inventory | Chuyển sang tồn kho
- Nothing until it is sold | Không làm gì đến khi bán
= Goodwill in an associate is not shown or tested separately. | Goodwill trong công ty liên kết không trình bày hay kiểm tra riêng.
? Where is the investment in an associate shown? | Khoản đầu tư vào công ty liên kết trình bày ở đâu?
+ As one line in non-current assets | Một dòng trong tài sản dài hạn
- Added line by line to group assets | Cộng từng dòng vào tài sản tập đoàn
- In equity | Trong vốn chủ
- In current liabilities | Trong nợ ngắn hạn
= The equity method is a one-line method. | Phương pháp vốn chủ chỉ trình bày một dòng.
? The associate has a revaluation gain in OCI. How does the group show it? | Công ty liên kết có lãi đánh giá lại trong OCI. Tập đoàn trình bày thế nào?
+ Its share is included in group OCI | Phần của tập đoàn nằm trong OCI hợp nhất
- It is added to revenue | Cộng vào doanh thu
- It is ignored | Bỏ qua
- The full gain is included | Cộng toàn bộ lãi
= The share of OCI also raises the investment. | Phần OCI cũng làm tăng khoản đầu tư.
? A company with an associate has no subsidiaries. How does the associate appear in its main accounts under IFRS? | Công ty có công ty liên kết nhưng không có công ty con. Công ty liên kết trình bày thế nào trong BCTC chính theo IFRS?
+ Still by the equity method | Vẫn theo phương pháp vốn chủ
- It is not shown | Không trình bày
- As goodwill | Là goodwill
- By full consolidation | Hợp nhất toàn bộ
= IAS 28 asks for the equity method unless an exemption applies. | IAS 28 yêu cầu phương pháp vốn chủ trừ khi được miễn.
? The group sells goods to an associate and some remain in the associate's inventory. Which is true? | Tập đoàn bán hàng cho công ty liên kết và còn tồn trong kho công ty liên kết. Điều nào đúng?
+ The group's share of the unrealised profit is removed | Loại phần của tập đoàn trong lãi chưa thực hiện
- All of the profit is removed | Loại toàn bộ lãi
- The sale is cancelled in full | Hủy toàn bộ doanh thu
- Nothing is removed | Không loại gì
= The part sold to the other owners is realised. | Phần bán cho chủ sở hữu khác đã thực hiện.
# D5
? A company makes a loan covenant breach on 20 December, and the bank can now demand repayment. No waiver was given by 31 December. How is the loan shown? | Ngày 20/12 công ty vi phạm điều khoản vay, ngân hàng được đòi trả ngay. Đến 31/12 chưa được miễn. Khoản vay trình bày thế nào?
+ As a current liability | Nợ ngắn hạn
- As a non-current liability | Nợ dài hạn
- As equity | Vốn chủ
- Off the statement | Không trình bày
= At the reporting date there is no right to delay payment. | Tại ngày báo cáo công ty không có quyền hoãn trả.
? Under IFRS 18, in which category does a manufacturer put dividends received from shares it holds? | Theo IFRS 18, công ty sản xuất xếp cổ tức nhận từ cổ phiếu vào nhóm nào?
+ Investing | Đầu tư
- Operating | Hoạt động
- Financing | Tài chính
- Income taxes | Thuế thu nhập
= The return comes from assets that work apart from the main business. | Lợi ích đến từ tài sản sinh lợi tách biệt với hoạt động chính.
? A gain on selling a delivery van goes in which IFRS 18 category for a retailer? | Lãi bán xe giao hàng của nhà bán lẻ thuộc nhóm nào theo IFRS 18?
+ Operating | Hoạt động
- Investing | Đầu tư
- Financing | Tài chính
- Other comprehensive income | OCI
= The van was used in the main business. | Xe được dùng trong hoạt động kinh doanh chính.
? Which are shown in the statement of changes in equity? (Select all that apply) | Khoản nào nằm trong báo cáo thay đổi vốn chủ? (Chọn tất cả đáp án đúng)
+ A share issue | Phát hành cổ phiếu
+ The effect of correcting a prior period error | Ảnh hưởng của việc sửa sai sót kỳ trước
- The purchase of a van | Mua xe tải
- Trade payables | Phải trả người bán
= It covers everything that changes equity in the year. | Báo cáo gồm mọi thứ làm thay đổi vốn chủ trong năm.
? A trial balance has a suspense account holding cash from a share issue. What is the correcting entry? | Bảng cân đối thử có tài khoản treo chứa tiền phát hành cổ phiếu. Bút toán sửa là gì?
+ Move it to share capital and share premium | Chuyển sang vốn cổ phần và thặng dư
- Move it to revenue | Chuyển sang doanh thu
- Move it to finance income | Chuyển sang thu nhập tài chính
- Leave it in the statement | Để nguyên trong báo cáo
= Money from owners is never income. | Tiền từ chủ sở hữu không bao giờ là thu nhập.
? A company lumps 30% of its costs into one line called "other". What would IFRS 18 say? | Công ty gộp 30% chi phí vào một dòng "khác". IFRS 18 nói gì?
+ Large different items should be split and given clear names | Khoản lớn khác nhau phải tách và đặt tên rõ
- "Other" is the best label | "Khác" là tên tốt nhất
- All costs should be in one line | Mọi chi phí nên gộp một dòng
- Costs may be left out | Có thể bỏ chi phí
= Items are grouped by shared characteristics, and material information is not hidden. | Khoản mục được gộp theo đặc điểm chung, không che giấu thông tin trọng yếu.
? The trial balance shows a 5% loan of $400,000 taken out on 1 October. The year ends 31 December. What interest is accrued if none was paid? | Bảng cân đối thử có khoản vay 5% $400.000 từ ngày 1/10. Năm kết thúc 31/12. Trích trước lãi bao nhiêu nếu chưa trả?
+ $5,000 | $5.000
- $20,000 | $20.000
- $15,000 | $15.000
- Nothing | Không trích
= $400,000 × 5% × 3/12. | $400.000 × 5% × 3/12.
# D6
? A company says cash flow is "harder to fake" than profit. Why? | Có người nói dòng tiền "khó làm giả" hơn lợi nhuận. Vì sao?
+ It involves fewer estimates | Ít phụ thuộc ước tính hơn
- It is not audited | Không được kiểm toán
- It includes depreciation | Có khấu hao
- It is always positive | Luôn dương
= Profit depends on judgements such as useful lives and provisions. | Lợi nhuận phụ thuộc xét đoán như thời gian hữu ích, dự phòng.
? Provisions rose by $15,000 with no cash paid. How is this shown under the indirect method? | Dự phòng tăng $15.000, chưa chi tiền. Trình bày thế nào theo phương pháp gián tiếp?
+ Added to operating profit | Cộng vào lợi nhuận hoạt động
- Deducted from operating profit | Trừ khỏi lợi nhuận hoạt động
- An investing inflow | Dòng tiền vào đầu tư
- It is not shown | Không trình bày
= The expense reduced profit without using cash. | Chi phí làm giảm lợi nhuận nhưng không tốn tiền.
? Operating profit includes $6,000 of government grant released from deferred income. What adjustment is needed? | Lợi nhuận hoạt động gồm $6.000 trợ cấp phân bổ từ thu nhập chưa thực hiện. Điều chỉnh thế nào?
+ Deduct $6,000 | Trừ $6.000
- Add $6,000 | Cộng $6.000
- Show $6,000 as financing | Ghi $6.000 vào tài chính
- No adjustment | Không điều chỉnh
= It is income with no cash this year. | Đây là thu nhập không bằng tiền trong năm nay.
? A property is revalued upwards by $70,000. How does this affect the statement of cash flows? | Nhà được đánh giá tăng $70.000. Ảnh hưởng báo cáo lưu chuyển tiền tệ thế nào?
+ It is only used in the working for the purchase of assets | Chỉ dùng trong phần tính tiền mua tài sản
- It is an investing inflow | Là dòng tiền vào đầu tư
- It is added to profit | Cộng vào lợi nhuận
- It is a financing inflow | Là dòng tiền vào tài chính
= It is not cash, but it explains part of the change in carrying amount. | Không phải tiền, nhưng giải thích một phần thay đổi giá trị ghi sổ.
? Which are financing cash flows? (Select all that apply) | Đâu là dòng tiền tài chính? (Chọn tất cả đáp án đúng)
+ Dividends paid to shareholders | Cổ tức trả cổ đông
+ Money from a new loan | Tiền từ khoản vay mới
- Cash received from customers | Tiền thu từ khách
- Proceeds of selling a machine | Tiền bán máy
= Financing deals with those who provide capital. | Hoạt động tài chính liên quan bên cung cấp vốn.
? Cash fell by $50,000 in a year with a profit of $80,000. Which could explain it? | Tiền giảm $50.000 trong năm có lãi $80.000. Điều gì có thể giải thích?
+ Inventory and receivables grew strongly | Tồn kho và phải thu tăng mạnh
- Depreciation was high | Khấu hao cao
- Suppliers gave longer credit | Nhà cung cấp cho nợ lâu hơn
- New shares were issued for cash | Phát hành cổ phiếu thu tiền
= Working capital used up the cash. | Vốn lưu động đã dùng hết tiền.
? A three-month treasury bill bought to use spare cash for a few weeks is what? | Tín phiếu kho bạc ba tháng mua để dùng tiền nhàn rỗi vài tuần là gì?
+ A cash equivalent | Tương đương tiền
- An investing outflow that must be shown | Dòng tiền đầu tư phải trình bày
- Inventory | Hàng tồn kho
- A financing inflow | Dòng tiền vào tài chính
= It is short-term, liquid and has very little risk. | Ngắn hạn, thanh khoản cao và rất ít rủi ro.
`);

  /* journal entries: chapter > debit > credit > question > why */
  const JE = `
B1 > Property, plant and equipment > Provision > A quarry must be cleaned up in ten years. Record the present value of that duty when the quarry opens. | Mỏ đá phải được hoàn trả sau mười năm. Ghi giá trị hiện tại của nghĩa vụ khi mở mỏ. > The duty is part of the cost of the asset. | Nghĩa vụ nằm trong nguyên giá tài sản.
B1 > Impairment loss > Property, plant and equipment > A building was never revalued upwards and its value has now fallen. Record the fall. | Tòa nhà chưa từng đánh giá tăng và nay giảm giá trị. Ghi bút toán. > With no surplus, the whole fall is an expense. | Không có thặng dư nên toàn bộ là chi phí.
B1 > Revaluation surplus > Property, plant and equipment > Land revalued up last year falls in value by less than its surplus. Record the fall. | Đất đánh giá tăng năm trước nay giảm ít hơn thặng dư. Ghi bút toán. > The fall uses up the earlier surplus. | Phần giảm trừ vào thặng dư trước đó.
B2 > Impairment loss > Intangible asset > A capitalised project is abandoned. Record the write-off. | Dự án đã vốn hóa bị bỏ. Ghi bút toán xóa sổ. > It will bring no future benefits. | Không còn lợi ích tương lai.
B2 > Intangible asset > Trade payables > A licence is bought on credit. Record it. | Mua giấy phép trả chậm. Ghi bút toán. > It is recognised at cost whether paid or not. | Ghi theo giá gốc dù đã trả hay chưa.
B2 > Research expense > Trade payables > A laboratory sends its invoice for early tests of a new idea. Record it. | Phòng thí nghiệm gửi hóa đơn thử nghiệm ban đầu cho ý tưởng mới. Ghi bút toán. > Research is always an expense. | Nghiên cứu luôn là chi phí.
B4 > Trade receivables > Contract liability > An invoice for next year's service became due today, and the customer cannot cancel. Record it. | Hóa đơn dịch vụ năm sau đến hạn hôm nay, khách không được hủy. Ghi bút toán. > The right to payment exists, but the service has not been given. | Đã có quyền thu tiền nhưng chưa cung cấp dịch vụ.
B4 > Revenue > Refund liability > Recorded sales include goods that customers are expected to return. Record the adjustment. | Doanh thu đã ghi gồm hàng dự kiến bị trả lại. Ghi điều chỉnh. > The company does not expect to keep that money. | Công ty không kỳ vọng giữ số tiền này.
B4 > Contract liability > Revenue > Six months of a prepaid support contract have passed. Record the entry. | Đã qua sáu tháng của hợp đồng hỗ trợ trả trước. Ghi bút toán. > Revenue follows the service given. | Doanh thu theo dịch vụ đã cung cấp.
B4 > Trade receivables > Finance income > Interest is built up on a sale with two years of credit. Record it. | Ghi lãi tích lũy của khoản bán chịu hai năm. > The financing part is earned over time. | Phần tài chính được hưởng theo thời gian.
B5 > Other income > Deferred income > A whole equipment grant was wrongly credited to income on receipt. Correct the unearned part. | Toàn bộ trợ cấp thiết bị bị ghi nhầm vào thu nhập khi nhận. Sửa phần chưa được hưởng. > It belongs to later years. | Phần này thuộc các năm sau.
B5 > Cash > Property, plant and equipment > An equipment grant is received and the company uses the netting method. Record it. | Nhận trợ cấp thiết bị và công ty dùng phương pháp ghi giảm tài sản. Ghi bút toán. > The grant lowers the cost and later depreciation. | Trợ cấp làm giảm nguyên giá và khấu hao về sau.
B6 > Cash > Loan > The company issues loan notes for cash. Record it. | Công ty phát hành trái phiếu thu tiền. Ghi bút toán. > It is a financial liability. | Đây là nợ tài chính.
B6 > Administrative expenses > Trade receivables > A customer's debt is found to be worthless and no allowance had been made. Record the write-off. | Khoản nợ của khách không thu được và chưa lập dự phòng. Ghi bút toán xóa sổ. > The loss is an expense. | Khoản lỗ là chi phí.
B6 > Financial asset > Cash > The company buys listed shares for quick resale. Record the purchase, without fees. | Công ty mua cổ phiếu niêm yết để bán nhanh. Ghi bút toán mua, chưa tính phí. > It is measured at fair value on day one. | Đo theo giá trị hợp lý ngày đầu.
B7 > Right-of-use asset > Cash > The lessee pays its lawyers for arranging a lease. Record the cost. | Bên thuê trả phí luật sư để thu xếp hợp đồng thuê. Ghi bút toán. > Direct costs are part of the asset. | Chi phí trực tiếp nằm trong tài sản.
B7 > Administrative expenses > Cash > An exempt short-term lease of an office copier is paid. Record it. | Trả tiền thuê ngắn hạn được miễn trừ cho máy photocopy văn phòng. Ghi bút toán. > Exempt leases are simply expensed. | Thuê được miễn trừ ghi thẳng vào chi phí.
B8 > Provision > Cash > A claim that was fully provided for is settled at the same amount. Record the payment. | Vụ kiện đã lập đủ dự phòng được thanh toán đúng số tiền đó. Ghi bút toán. > The expense was recorded earlier. | Chi phí đã ghi trước đó.
B8 > Administrative expenses > Provision > The company will probably lose a court case about poor service. Record the expected cost. | Công ty nhiều khả năng thua kiện về dịch vụ kém. Ghi chi phí dự kiến. > It is a probable outflow from a past event. | Dòng tiền ra có khả năng xảy ra từ sự kiện quá khứ.
B9 > Inventory > Cost of sales > Closing inventory was left out of the draft accounts. Record it. | Tồn kho cuối kỳ bị bỏ sót khỏi BCTC tạm tính. Ghi bút toán. > It reduces cost of sales and appears as an asset. | Làm giảm giá vốn và là tài sản.
B9 > Inventory > Biological assets > Milk is taken from a herd recorded at a value that includes the milk. Record the harvest. | Lấy sữa từ đàn bò có giá trị ghi sổ gồm cả sữa. Ghi bút toán thu hoạch. > Produce moves to inventory at fair value less costs to sell. | Sản phẩm chuyển sang tồn kho theo giá trị hợp lý trừ chi phí bán.
B10 > Current tax payable > Cash > Last year's tax bill is paid. Record it. | Nộp thuế năm trước. Ghi bút toán. > It settles a liability. | Thanh toán khoản nợ.
B10 > Tax expense > Current tax payable > Last year's tax was under-provided. Record the extra amount found this year. | Thuế năm trước trích thiếu. Ghi phần thiếu phát hiện năm nay. > It is added to this year's charge. | Cộng vào chi phí thuế năm nay.
B10 > Deferred tax liability > Tax expense > Temporary differences on plant have become smaller. Record the fall in deferred tax. | Chênh lệch tạm thời của máy đã giảm. Ghi phần giảm thuế hoãn lại. > A smaller liability is a credit to profit or loss. | Nợ giảm thì ghi có vào lãi lỗ.
B11 > Retained earnings > Trade payables > A material supplier invoice from last year was never recorded. Correct it this year. | Hóa đơn nhà cung cấp trọng yếu của năm trước chưa ghi sổ. Sửa trong năm nay. > Prior period errors go to opening retained earnings. | Sai sót kỳ trước điều chỉnh vào lợi nhuận giữ lại đầu kỳ.
B11 > Trade receivables > Retained earnings > A material sale on credit made last year was never recorded. Correct it this year. | Khoản bán chịu trọng yếu năm trước chưa ghi sổ. Sửa trong năm nay. > The income belongs to last year. | Thu nhập thuộc năm trước.
B12 > Retained earnings > Share capital > A bonus issue is made out of retained earnings. Record it. | Phát hành cổ phiếu thưởng từ lợi nhuận giữ lại. Ghi bút toán. > Reserves turn into share capital. | Quỹ chuyển thành vốn cổ phần.
B12 > Share premium > Cash > The company pays the costs of a rights issue. Record it. | Công ty trả chi phí phát hành quyền mua. Ghi bút toán. > Issue costs reduce share premium. | Chi phí phát hành trừ vào thặng dư.
B13 > Foreign exchange loss > Trade receivables > A foreign customer still owes money and its currency has weakened. Record the change. | Khách nước ngoài còn nợ và đồng tiền của họ yếu đi. Ghi bút toán. > The receivable is now worth less. | Khoản phải thu nay ít giá trị hơn.
B13 > Foreign exchange loss > Loan > A loan in euros is retranslated after the euro gets stronger. Record the change. | Khoản vay euro được quy đổi lại sau khi euro mạnh lên. Ghi bút toán. > The loan now costs more to repay. | Nay tốn nhiều hơn để trả nợ.
D1 > Impairment loss > Goodwill > Goodwill in the consolidated accounts is impaired. Record the loss. | Goodwill trên BCTC hợp nhất bị suy giảm. Ghi bút toán. > Goodwill is written down through profit or loss. | Goodwill được ghi giảm qua lãi lỗ.
D1 > Administrative expenses > Cash > The parent pays lawyers for help in buying a subsidiary. Record it in the group accounts. | Công ty mẹ trả phí luật sư khi mua công ty con. Ghi trên BCTC hợp nhất. > Acquisition costs are expensed. | Chi phí mua ghi vào lãi lỗ.
D1 > Trade payables > Trade receivables > One group company owes another for goods. Record the consolidation adjustment. | Một công ty trong tập đoàn nợ công ty kia tiền hàng. Ghi bút toán hợp nhất. > The group cannot owe itself money. | Tập đoàn không thể nợ chính mình.
D2 > Finance income > Finance costs > The parent earned interest from its subsidiary. Record the consolidation adjustment. | Công ty mẹ có tiền lãi từ công ty con. Ghi bút toán hợp nhất. > Both sides are removed. | Loại cả hai phía.
D2 > Cost of sales > Inventory > Goods sold within the group are still unsold to outsiders. Record the unrealised profit. | Hàng bán nội bộ chưa bán ra ngoài. Ghi lãi chưa thực hiện. > Inventory goes back to its cost to the group. | Tồn kho trở về giá gốc của tập đoàn.
D4 > Investment in associate > Cash > The group buys 30% of a company and gains significant influence. Record the purchase. | Tập đoàn mua 30% một công ty và có ảnh hưởng đáng kể. Ghi bút toán. > The equity method starts at cost. | Phương pháp vốn chủ bắt đầu từ giá gốc.
D4 > Impairment loss > Investment in associate > The recoverable amount of an associate is below its carrying amount. Record the loss. | Giá trị có thể thu hồi của công ty liên kết thấp hơn giá trị ghi sổ. Ghi bút toán. > The investment is written down as one asset. | Ghi giảm cả khoản đầu tư như một tài sản.
D5 > Finance costs > Trade payables > Loan interest for the last quarter has not been paid. Record the accrual (use trade payables for accruals). | Lãi vay quý cuối chưa trả. Ghi trích trước (dùng tài khoản phải trả). > The cost belongs to this year. | Chi phí thuộc năm nay.
D5 > Depreciation expense > Accumulated depreciation > The trial balance shows no depreciation for this year. Record it. | Bảng cân đối thử chưa có khấu hao năm nay. Ghi bút toán. > The charge is a year-end adjustment. | Đây là bút toán cuối năm.
D5 > Cash > Share capital > Shares are issued at their nominal value for cash. Record it. | Phát hành cổ phiếu theo mệnh giá thu tiền. Ghi bút toán. > At nominal value there is no premium. | Phát hành theo mệnh giá nên không có thặng dư.`;
  JE.trim().split('\n').forEach(l => { const [topic, dr, cr, q, why] = l.split(' > '); FR.addQ(topic, [FR.J(two(q), dr, cr, two(why))]); });
})();
