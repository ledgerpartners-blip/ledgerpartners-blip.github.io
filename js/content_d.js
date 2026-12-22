/* Ledger & Partners — Section D: group accounts and cash flows (Dragon Group) (original content; English first, Vietnamese second). */
(function () {
  const { S, M, N, U } = FR;
  const $ = U.money;

  /* ---------- Bộ số liệu tập đoàn dùng chung ---------- */
  function makeGroup(opts = {}) {
    const pct = U.pick([0.6, 0.7, 0.75, 0.8, 0.9]);
    const q = U.pick([2, 4, 5]);
    const Ssh = U.ri(4, 16) * q * 25000;              // số cổ phiếu $1 của S (chia hết cho q và tạo số chẵn)
    const yrs = U.ri(1, 4);
    const REacq = U.ri(5, 40) * 10000;
    const FVA = U.ri(2, 12) * 10000, Lf = U.pick([5, 8, 10]);
    const NAacq = Ssh + REacq + FVA;
    const issued = Math.round(pct * Ssh / q);
    const pp = U.ri(20, 60) / 10;
    const shareVal = U.round(issued * pp);
    const target = U.nice(pct * NAacq * (1.2 + Math.random() * 0.3), 1000);
    const cash = Math.max(10000, U.nice(target - shareVal, 1000));
    const cons = cash + shareVal;
    const fvMethod = opts.fvMethod != null ? opts.fvMethod : Math.random() < 0.6;
    const nciShares = Math.round((1 - pct) * Ssh);
    const sp = U.round((1 - pct) * NAacq * (1.05 + Math.random() * 0.25) / nciShares, 2);
    const NCIacq = fvMethod ? U.round(nciShares * sp) : U.round((1 - pct) * NAacq);
    const GW = cons + NCIacq - NAacq;
    const Gi = U.nice(GW * U.pick([0.1, 0.15, 0.2, 0.25]), 1000);
    const post = U.ri(5, 30) * 10000;                 // lợi nhuận giữ lại tăng sau ngày mua (chưa điều chỉnh)
    const REnow = REacq + post;
    const accDep = U.round(FVA / Lf * yrs);
    const sSeller = Math.random() < 0.5, mk = U.pick([20, 25, 33.33, 50]);
    const Gs = U.ri(2, 12) * 6000;                    // giá bán nội bộ của hàng còn tồn
    const URP = U.round(mk === 33.33 ? Gs / 4 : Gs * mk / (100 + mk));
    const Ib = U.ri(1, 6) * 5000;
    const Sadj = post - accDep - (sSeller ? URP : 0);
    const NCInow = U.round(NCIacq + (1 - pct) * Sadj - (fvMethod ? (1 - pct) * Gi : 0));
    const PRE = U.ri(30, 120) * 10000;
    const groupRE = U.round(PRE + pct * Sadj - (sSeller ? 0 : URP) - (fvMethod ? pct * Gi : Gi));
    const P = { ppe: U.ri(60, 200) * 10000, inv: U.ri(5, 30) * 10000, rec: U.ri(5, 25) * 10000 };
    const Sx = { ppe: U.ri(30, 100) * 10000, inv: U.ri(3, 20) * 10000, rec: U.ri(3, 15) * 10000 };
    return { pct, q, Ssh, yrs, REacq, FVA, Lf, NAacq, issued, pp, shareVal, cash, cons, fvMethod, nciShares, sp, NCIacq, GW, Gi, post, REnow, accDep, sSeller, mk, Gs, URP, Ib, Sadj, NCInow, PRE, groupRE, P, S: Sx,
      ppe: P.ppe + Sx.ppe + FVA - accDep, inv: P.inv + Sx.inv - URP, rec: P.rec + Sx.rec - Ib };
  }
  const pc = x => U.round(x * 100) + '%';
  function groupText(g, extra = ['', '']) {
    const mkTxt = g.mk === 33.33 ? '33⅓%' : g.mk + '%';
    return [`<p>On 1 January 20X${6 - g.yrs}, <b>Dragon Co (P)</b> bought ${U.fmt(Math.round(g.pct * g.Ssh))} of the ${U.fmt(g.Ssh)} $1 shares of <b>Sao Mai Co (S)</b> (${pc(g.pct)}). Consideration: cash of ${$(g.cash)} plus 1 P share for every ${g.q} S shares acquired; P's share price at acquisition was $${g.pp.toFixed(2)}.</p>
      <ul><li>S's retained earnings at acquisition: ${$(g.REacq)}; at 31 December 20X5: ${$(g.REnow)}. P's retained earnings at 31 December 20X5: ${$(g.PRE)}.</li>
      <li>At acquisition the fair value of S's machinery exceeded its carrying amount by ${$(g.FVA)}; remaining useful life ${g.Lf} years.</li>
      <li>NCI is measured at ${g.fvMethod ? `fair value; S's share price at acquisition was $${g.sp.toFixed(2)}` : 'its proportionate share of identifiable net assets'}.</li>
      <li>Goodwill impairment up to 31 December 20X5 is ${$(g.Gi)}.</li>
      <li>During 20X5, ${g.sSeller ? 'S sold goods to P' : 'P sold goods to S'} at a mark-up of ${mkTxt} on cost. At the year end the buyer still held goods priced at ${$(g.Gs)}.</li>
      <li>P owes S ${$(g.Ib)} for goods at the year end (the two balances agree).</li></ul>${extra[0]}`, `<p>Ngày 1/1/20X${6 - g.yrs}, <b>Dragon Co (P)</b> mua ${U.fmt(Math.round(g.pct * g.Ssh))} trong số ${U.fmt(g.Ssh)} cổ phiếu $1 của <b>Sao Mai Co (S)</b> (${pc(g.pct)}). Giá phí: tiền ${$(g.cash)} và phát hành 1 cổ phiếu P cho mỗi ${g.q} cổ phiếu S mua được; giá cổ phiếu P tại ngày mua là $${g.pp.toFixed(2)}.</p>
      <ul><li>Lợi nhuận giữ lại của S tại ngày mua: ${$(g.REacq)}; tại 31/12/20X5: ${$(g.REnow)}. Lợi nhuận giữ lại của P tại 31/12/20X5: ${$(g.PRE)}.</li>
      <li>Tại ngày mua, giá trị hợp lý của máy móc của S cao hơn giá trị ghi sổ ${$(g.FVA)}; thời gian hữu ích còn lại ${g.Lf} năm.</li>
      <li>NCI được đo lường theo ${g.fvMethod ? `giá trị hợp lý; giá cổ phiếu S tại ngày mua là $${g.sp.toFixed(2)}` : 'tỷ lệ sở hữu trên tài sản thuần có thể xác định'}.</li>
      <li>Goodwill bị suy giảm ${$(g.Gi)} tính đến 31/12/20X5.</li>
      <li>Trong năm 20X5, ${g.sSeller ? 'S bán hàng cho P' : 'P bán hàng cho S'} với mức lãi ${mkTxt} trên giá vốn. Cuối năm, bên mua còn tồn số hàng này với giá ${$(g.Gs)}.</li>
      <li>P còn nợ S ${$(g.Ib)} tiền hàng tại cuối năm (số dư hai bên khớp nhau).</li></ul>${extra[1]}`];
  }
  const gwExplain = g => [`Consideration = cash ${$(g.cash)} + ${U.fmt(g.issued)} shares × $${g.pp.toFixed(2)} = ${$(g.cons)}. NCI at acquisition = ${g.fvMethod ? `${U.fmt(g.nciShares)} × $${g.sp.toFixed(2)}` : `${pc(1 - g.pct)} × ${$(g.NAacq)}`} = ${$(g.NCIacq)}. Net assets = ${$(g.Ssh)} + ${$(g.REacq)} + ${$(g.FVA)} = ${$(g.NAacq)}. Goodwill = ${$(g.cons)} + ${$(g.NCIacq)} − ${$(g.NAacq)} = <b>${$(g.GW)}</b>.`, `Giá phí = tiền ${$(g.cash)} + ${U.fmt(g.issued)} cổ phiếu × $${g.pp.toFixed(2)} = ${$(g.cons)}. NCI tại ngày mua = ${g.fvMethod ? `${U.fmt(g.nciShares)} × $${g.sp.toFixed(2)}` : `${pc(1 - g.pct)} × ${$(g.NAacq)}`} = ${$(g.NCIacq)}. Tài sản thuần = ${$(g.Ssh)} + ${$(g.REacq)} + ${$(g.FVA)} = ${$(g.NAacq)}. Goodwill = ${$(g.cons)} + ${$(g.NCIacq)} − ${$(g.NAacq)} = <b>${$(g.GW)}</b>.`];
  const postExplain = g => [`S's adjusted post-acquisition profit = ${$(g.post)} − extra depreciation ${$(g.accDep)} (${$(g.FVA)}/${g.Lf} × ${g.yrs} year(s))${g.sSeller ? ` − URP ${$(g.URP)}` : ''} = ${$(g.Sadj)}.`, `Lợi nhuận sau ngày mua của S đã điều chỉnh = ${$(g.post)} − khấu hao bổ sung ${$(g.accDep)} (${$(g.FVA)}/${g.Lf} × ${g.yrs} năm)${g.sSeller ? ` − URP ${$(g.URP)}` : ''} = ${$(g.Sadj)}.`];
  

  /* ================= D1: SOFP hợp nhất ================= */
  FR.topic({
    id: 'D1', region: 'R6', name: ["Consolidated statement of financial position", 'SOFP hợp nhất'], std: 'IFRS 10 · IFRS 3',
    q: [
      M(["Under IFRS 10, an investor <b>controls</b> an investee when which elements are present? (Select all that apply)", 'Theo IFRS 10, nhà đầu tư <b>kiểm soát</b> bên nhận đầu tư khi có đủ các yếu tố nào? (Chọn tất cả đáp án đúng)'],
        [["Power over the investee", 'Quyền lực đối với bên nhận đầu tư'], ["Exposure or rights to variable returns", 'Chịu rủi ro hoặc có quyền đối với lợi ích biến đổi'], ["The ability to use its power to affect those returns", 'Khả năng dùng quyền lực để ảnh hưởng đến lợi ích đó']],
        [["Holding more than 20% of the shares", 'Sở hữu trên 20% cổ phần'], ["Regular trading between the two", 'Có giao dịch mua bán thường xuyên']],
        ["Holding over 50% of the voting rights usually gives control, but control can exist with less.", 'Thường sở hữu trên 50% quyền biểu quyết là kiểm soát, nhưng cũng có thể kiểm soát với tỷ lệ thấp hơn.']),
      S(["What is the formula for <b>goodwill</b> under IFRS 3?", 'Công thức tính <b>goodwill</b> theo IFRS 3 là gì?'],
        [["Consideration + NCI − fair value of identifiable net assets at acquisition", 'Giá phí hợp nhất + NCI − giá trị hợp lý tài sản thuần có thể xác định tại ngày mua'], ["Consideration − the subsidiary's share capital", 'Giá phí − vốn điều lệ của công ty con'], ["Consideration − carrying amount of net assets", 'Giá phí − giá trị ghi sổ tài sản thuần'], ["NCI − net assets", 'NCI − tài sản thuần']],
        ["Net assets are measured at fair value at the acquisition date.", 'Tài sản thuần được đo theo giá trị hợp lý tại ngày mua.']),
      S(["How are legal and advisory fees directly related to buying a subsidiary treated?", 'Chi phí pháp lý, tư vấn liên quan trực tiếp đến việc mua công ty con được xử lý thế nào?'],
        [["Expensed in profit or loss", 'Ghi vào chi phí trong lãi lỗ'], ["Added to the consideration", 'Cộng vào giá phí hợp nhất'], ["Added to goodwill", 'Cộng vào goodwill'], ["Deducted from equity", 'Ghi giảm vốn']],
        ["Costs of issuing shares as consideration are deducted from share premium.", 'Chi phí phát hành cổ phiếu để trả giá phí thì ghi giảm thặng dư vốn cổ phần.']),
      S(["How is <b>contingent consideration</b> measured at acquisition?", '<b>Giá phí tiềm tàng (contingent consideration)</b> được đo lường thế nào tại ngày mua?'],
        [["At its acquisition-date fair value, even if payment is not certain", 'Theo giá trị hợp lý tại ngày mua, kể cả khi chưa chắc chắn phải trả'], ["Not recognised until paid", 'Không ghi nhận cho đến khi trả'], ["At the maximum amount", 'Theo số tiền tối đa'], ["Disclosed only", 'Chỉ thuyết minh']],
        ["Later changes (from post-acquisition events) usually go to profit or loss.", 'Thay đổi sau đó (do sự kiện sau ngày mua) thường ghi vào lãi lỗ.']),
      S(["How is <b>deferred consideration</b> recognised?", '<b>Giá phí trả chậm</b> (deferred consideration) được ghi nhận thế nào?'],
        [["At present value; the unwinding interest is an annual finance cost", 'Theo giá trị hiện tại; phần lãi cộng dồn là chi phí tài chính hằng năm'], ["At its nominal amount", 'Theo số tiền danh nghĩa'], ["It is not recognised", 'Không ghi nhận'], ["Credited to equity", 'Ghi vào vốn']],
        ["The unwinding goes to finance costs and reduces the parent's retained earnings.", 'Lãi cộng dồn (unwinding) ghi vào chi phí tài chính và giảm lợi nhuận giữ lại của công ty mẹ.']),
      S(["Where is unrealised profit (URP) adjusted when the <b>subsidiary sells to the parent</b>?", 'Lợi nhuận chưa thực hiện (URP) khi <b>công ty con bán hàng cho công ty mẹ</b> được điều chỉnh vào đâu?'],
        [["Reduce the subsidiary's post-acquisition profit (shared by parent and NCI) and reduce inventory", 'Giảm lợi nhuận sau ngày mua của công ty con (chia cho cả mẹ và NCI) và giảm hàng tồn kho'], ["Reduce only the parent's retained earnings", 'Chỉ giảm lợi nhuận giữ lại của công ty mẹ'], ["Increase NCI", 'Tăng NCI'], ["No adjustment", 'Không điều chỉnh']],
        ["If the parent is the seller, URP reduces only the parent's retained earnings.", 'Nếu công ty mẹ là bên bán, URP chỉ giảm lợi nhuận giữ lại của mẹ.']),
      S(["If NCI is measured at <b>fair value</b>, how is a goodwill impairment allocated?", 'Nếu tổn thất goodwill và NCI được đo theo <b>giá trị hợp lý</b>, tổn thất được phân bổ thế nào?'],
        [["Between the parent's shareholders and NCI in proportion to ownership", 'Phân bổ cho cổ đông mẹ và NCI theo tỷ lệ sở hữu'], ["All to the parent's shareholders", 'Toàn bộ cho cổ đông mẹ'], ["All to NCI", 'Toàn bộ cho NCI'], ["It is not allocated", 'Không phân bổ']],
        ["Under the proportionate method goodwill belongs to the parent only, so the parent bears all of the loss.", 'Theo phương pháp tỷ lệ sở hữu, goodwill chỉ là của công ty mẹ nên tổn thất ghi toàn bộ cho mẹ.']),
      S(["How is <b>negative goodwill (a bargain purchase)</b> treated?", '<b>Goodwill âm (mua giá rẻ)</b> được xử lý thế nào?'],
        [["Reassess the values; if still negative, take the gain to profit or loss at once", 'Rà soát lại các giá trị, nếu vẫn âm thì ghi lãi ngay vào lãi lỗ'], ["Write down the assets", 'Ghi giảm tài sản'], ["Release it to income over time", 'Phân bổ dần vào thu nhập'], ["Credit it to equity", 'Ghi vào vốn']],
        ["This is rare. IFRS 3 requires careful checking before a gain is recognised.", 'Trường hợp này hiếm. IFRS 3 yêu cầu kiểm tra kỹ trước khi ghi nhận lãi.']),
      S(["How is cash in transit from a subsidiary to the parent at the year end treated on consolidation?", 'Tiền đang chuyển (cash in transit) từ công ty con cho công ty mẹ tại cuối năm được xử lý thế nào khi hợp nhất?'],
        [["Add it to group cash and reduce the intra-group receivable so the balances agree, then eliminate them", 'Ghi tăng tiền của nhóm, giảm khoản phải thu nội bộ để hai số dư khớp nhau rồi loại trừ'], ["Ignore it", 'Bỏ qua'], ["Expense it", 'Ghi vào chi phí'], ["Add it to liabilities", 'Ghi tăng nợ phải trả']],
        ["Adjust the receiving entity as if the cash had arrived.", 'Điều chỉnh bên nhận như thể đã nhận được tiền.'])
    ],
    gens: [
      function gw() { const g = makeGroup(); return N({ q: FR.pair(groupText(g), ["What is the <b>goodwill</b> at acquisition?", '<b>Goodwill</b> tại ngày mua là bao nhiêu?']), answer: g.GW, distract: [g.cons - g.pct * g.NAacq, g.GW - g.FVA, g.cash + g.NCIacq - g.NAacq], explain: gwExplain(g), hint: ["Consideration + NCI − net assets at fair value.", 'Giá phí + NCI − tài sản thuần theo FV.'] }); },
      function nci() { const g = makeGroup(); return N({ q: FR.pair(groupText(g), ["What is the <b>NCI</b> in the consolidated statement of financial position at 31 December 20X5?", '<b>NCI</b> trên SOFP hợp nhất ngày 31/12/20X5 là bao nhiêu?']), answer: g.NCInow, distract: [g.NCIacq, U.round(g.NCIacq + (1 - g.pct) * g.post), U.round((1 - g.pct) * (g.Ssh + g.REnow))], explain: [`NCI at acquisition ${$(g.NCIacq)}. ${postExplain(g)[0]} NCI = ${$(g.NCIacq)} + ${pc(1 - g.pct)} × ${$(g.Sadj)}${g.fvMethod ? ` − ${pc(1 - g.pct)} × goodwill impairment ${$(g.Gi)}` : ''} = <b>${$(g.NCInow)}</b>.`, `NCI ban đầu ${$(g.NCIacq)}. ${postExplain(g)[1]} NCI = ${$(g.NCIacq)} + ${pc(1 - g.pct)} × ${$(g.Sadj)}${g.fvMethod ? ` − ${pc(1 - g.pct)} × tổn thất goodwill ${$(g.Gi)}` : ''} = <b>${$(g.NCInow)}</b>.`], hint: ["Opening NCI + NCI % × adjusted post-acquisition profit (− share of goodwill impairment if fair value).", 'NCI đầu + % NCI × lợi nhuận sau mua đã điều chỉnh (− phần tổn thất GW nếu FV).'] }); },
      function re() { const g = makeGroup(); return N({ q: FR.pair(groupText(g), ["What are <b>consolidated retained earnings</b> at 31 December 20X5?", '<b>Lợi nhuận giữ lại hợp nhất</b> ngày 31/12/20X5 là bao nhiêu?']), answer: g.groupRE, distract: [U.round(g.PRE + g.pct * g.post), U.round(g.PRE + g.pct * g.Sadj), g.PRE + g.REnow], explain: [`${postExplain(g)[0]} Consolidated retained earnings = ${$(g.PRE)} + ${pc(g.pct)} × ${$(g.Sadj)}${g.sSeller ? '' : ` − URP ${$(g.URP)}`} − goodwill impairment ${g.fvMethod ? `${pc(g.pct)} × ${$(g.Gi)}` : $(g.Gi)} = <b>${$(g.groupRE)}</b>.`, `${postExplain(g)[1]} LNGL hợp nhất = ${$(g.PRE)} + ${pc(g.pct)} × ${$(g.Sadj)}${g.sSeller ? '' : ` − URP ${$(g.URP)}`} − tổn thất GW ${g.fvMethod ? `${pc(g.pct)} × ${$(g.Gi)}` : $(g.Gi)} = <b>${$(g.groupRE)}</b>.`], hint: ["Parent's RE + parent % × adjusted post-acquisition profit − URP (if parent sold) − share of goodwill impairment.", 'LNGL mẹ + % mẹ × LN sau mua đã điều chỉnh − URP (nếu mẹ bán) − phần tổn thất GW.'] }); },
      function ppe() { const g = makeGroup(); return N({ q: FR.pair(groupText(g, [`<p>Property, plant and equipment at 31 December 20X5: P ${$(g.P.ppe)}, S ${$(g.S.ppe)}.</p>`, `<p>Máy móc, nhà xưởng (PPE) tại 31/12/20X5: P ${$(g.P.ppe)}, S ${$(g.S.ppe)}.</p>`]), ["What is <b>consolidated property, plant and equipment</b>?", '<b>PPE hợp nhất</b> là bao nhiêu?']), answer: g.ppe, distract: [g.P.ppe + g.S.ppe, g.P.ppe + g.S.ppe + g.FVA, g.P.ppe + g.S.ppe + g.FVA - U.round(g.FVA / g.Lf)], explain: [`${$(g.P.ppe)} + ${$(g.S.ppe)} + fair value adjustment ${$(g.FVA)} − accumulated extra depreciation ${$(g.accDep)} = <b>${$(g.ppe)}</b>.`, `${$(g.P.ppe)} + ${$(g.S.ppe)} + FVA ${$(g.FVA)} − khấu hao bổ sung lũy kế ${$(g.accDep)} = <b>${$(g.ppe)}</b>.`], hint: ["Add 100% + fair value uplift − accumulated extra depreciation.", 'Cộng 100% + chênh lệch FV − khấu hao bổ sung lũy kế.'] }); },
      function urp() {
        const mk = U.pick([20, 25, 50]), Gs = U.ri(2, 12) * 6000, frac = U.pick([1, 0.5, 0.25]); const sold = Gs / frac;
        const isMargin = Math.random() < 0.4; const urp = U.round(isMargin ? Gs * mk / 100 : Gs * mk / (100 + mk));
        return N({ q: [`During the year a subsidiary sold goods to its parent for ${$(sold)} at ${isMargin ? `a gross margin of ${mk}% on selling price` : `a mark-up of ${mk}% on cost`}. At the year end the parent still held ${frac === 1 ? 'all' : frac === 0.5 ? 'half' : 'a quarter'} of the goods. What is the unrealised profit (URP)?`, `Trong năm, công ty con bán hàng cho công ty mẹ với tổng giá ${$(sold)}, ${isMargin ? `biên lợi nhuận gộp ${mk}% trên giá bán` : `lãi ${mk}% trên giá vốn`}. Cuối năm, công ty mẹ còn tồn ${frac === 1 ? 'toàn bộ' : frac === 0.5 ? 'một nửa' : 'một phần tư'} số hàng này. Lợi nhuận chưa thực hiện (URP) là bao nhiêu?`],
          answer: urp, distract: [U.round(isMargin ? Gs * mk / (100 + mk) : Gs * mk / 100), U.round(sold * mk / 100), U.round(urp / frac)].filter(x => x !== urp),
          explain: [`Goods still held = ${$(Gs)}. URP = ${$(Gs)} × ${isMargin ? `${mk}%` : `${mk}/${100 + mk}`} = <b>${$(urp)}</b>.`, `Hàng còn tồn = ${$(Gs)}. URP = ${$(Gs)} × ${isMargin ? `${mk}%` : `${mk}/${100 + mk}`} = <b>${$(urp)}</b>.`], hint: isMargin ? ["Margin on selling price: URP = selling price × %.", 'Biên trên giá bán: URP = giá bán × %.'] : ["Mark-up on cost: URP = selling price × m/(100+m).", 'Lãi trên giá vốn: URP = giá bán × m/(100+m).'] });
      }
    ]
  });

  /* ================= D2: SOPL hợp nhất ================= */
  FR.topic({
    id: 'D2', region: 'R6', name: ["Consolidated statement of profit or loss", 'SOPL hợp nhất'], std: 'IFRS 10',
    q: [
      S(["A subsidiary is bought on 1 July. How are its results consolidated in the year of purchase?", 'Công ty con được mua ngày 1/7. Kết quả của công ty con được hợp nhất thế nào trong năm mua?'],
        [["Only from the acquisition date (6 months)", 'Chỉ hợp nhất kết quả từ ngày mua (6 tháng)'], ["For the whole year", 'Hợp nhất cả năm'], ["Not at all in the first year", 'Không hợp nhất năm đầu'], ["50% of the whole year", 'Hợp nhất 50% cả năm']],
        ["Profit earned before acquisition is pre-acquisition and sits in the net assets acquired.", 'Lợi nhuận trước ngày mua là lợi nhuận trước hợp nhất, nằm trong tài sản thuần tại ngày mua.']),
      S(["How are intra-group sales treated in the consolidated statement of profit or loss?", 'Doanh thu bán hàng nội bộ trong tập đoàn được xử lý thế nào trên SOPL hợp nhất?'],
        [["Removed from both revenue and cost of sales", 'Loại trừ khỏi cả doanh thu và giá vốn'], ["Removed from revenue only", 'Chỉ loại trừ khỏi doanh thu'], ["Left as they are", 'Giữ nguyên'], ["Removed from cost of sales only", 'Chỉ loại trừ khỏi giá vốn']],
        ["A group cannot sell to itself.", 'Tập đoàn không thể bán hàng cho chính mình.']),
      S(["How does URP on closing inventory affect the consolidated statement of profit or loss?", 'URP trên hàng tồn kho cuối kỳ ảnh hưởng thế nào đến SOPL hợp nhất?'],
        [["It increases cost of sales", 'Tăng giá vốn hàng bán'], ["It reduces cost of sales", 'Giảm giá vốn hàng bán'], ["It increases revenue", 'Tăng doanh thu'], ["No effect", 'Không ảnh hưởng']],
        ["Reducing closing inventory increases cost of sales.", 'Giảm hàng tồn kho cuối kỳ làm tăng giá vốn.']),
      S(["How is a dividend paid by a subsidiary to its parent treated in the consolidated statement of profit or loss?", 'Cổ tức công ty con trả cho công ty mẹ được xử lý thế nào trên SOPL hợp nhất?'],
        [["Eliminated from the parent's investment income", 'Loại trừ khỏi thu nhập đầu tư của công ty mẹ'], ["Recognised as income", 'Ghi nhận là thu nhập'], ["Recognised as revenue", 'Ghi nhận là doanh thu'], ["Deducted from NCI in profit or loss", 'Ghi giảm NCI trong SOPL']],
        ["Dividends paid to NCI are shown in the statement of changes in equity as a reduction of NCI.", 'Cổ tức trả cho NCI được trình bày trong SOCIE như một khoản giảm NCI.']),
      S(["How is a management fee the parent charges its subsidiary treated?", 'Phí quản lý công ty mẹ thu từ công ty con được xử lý thế nào?'],
        [["Removed from both the parent's income and the subsidiary's expenses", 'Loại trừ khỏi thu nhập của mẹ và chi phí của con'], ["Left as it is", 'Giữ nguyên'], ["Only the income is removed", 'Chỉ loại trừ thu nhập'], ["Taken to OCI", 'Ghi vào OCI']],
        ["All intra-group transactions are eliminated.", 'Mọi giao dịch nội bộ đều được loại trừ.']),
      S(["How is the share of the year's profit attributable to NCI calculated?", 'Phần lợi nhuận trong năm phân bổ cho NCI được tính thế nào?'],
        [["NCI % × the subsidiary's post-acquisition profit after tax, adjusted for extra depreciation, URP (if it is the seller) and goodwill impairment (if fair value)", '% NCI × lợi nhuận sau thuế của công ty con (sau ngày mua) đã điều chỉnh khấu hao bổ sung, URP (nếu con bán), tổn thất GW (nếu FV)'], ["NCI % × group profit", '% NCI × lợi nhuận tập đoàn'], ["NCI % × subsidiary revenue", '% NCI × doanh thu công ty con'], ["It equals the dividends paid to NCI", 'Bằng cổ tức trả cho NCI']],
        ["Adjustments relating to the subsidiary are shared with NCI.", 'Các điều chỉnh liên quan đến công ty con được chia cho NCI.'])
    ],
    gens: [
      function rev() {
        const Rp = U.ri(50, 200) * 10000, Rs = U.ri(20, 100) * 12000, m = U.ri(2, 10), I = U.ri(1, 6) * 10000;
        const ans = U.round(Rp + Rs * (13 - m) / 12 - I);
        return N({ q: [`For 20X5, P's revenue is ${$(Rp)} and S's is ${$(Rs)} (earned evenly). P bought 80% of S on ${U.mEn(m)} 20X5. After acquisition, S sold goods to P for ${$(I)}. What is <b>consolidated revenue</b>?`, `Năm 20X5: doanh thu của P ${$(Rp)}, của S ${$(Rs)} (phát sinh đều trong năm). P mua 80% S ngày ${U.mVi(m)} 20X5. Sau ngày mua, S bán hàng cho P ${$(I)}. <b>Doanh thu hợp nhất</b> là bao nhiêu?`],
          answer: ans, distract: [Rp + Rs - I, U.round(Rp + Rs * (13 - m) / 12), U.round(Rp + 0.8 * Rs * (13 - m) / 12 - I)],
          explain: [`${$(Rp)} + ${$(Rs)} × ${13 - m}/12 − ${$(I)} = <b>${$(ans)}</b>. Consolidate 100% (not multiplied by the %), post-acquisition only.`, `${$(Rp)} + ${$(Rs)} × ${13 - m}/12 − ${$(I)} = <b>${$(ans)}</b>. Hợp nhất 100% (không nhân %), chỉ phần sau ngày mua.`], hint: ["Parent revenue + subsidiary revenue (post-acquisition months) − intra-group sales.", 'Doanh thu mẹ + doanh thu con (theo tháng sau mua) − bán nội bộ.'] });
      },
      function cos() {
        const Cp = U.ri(30, 120) * 10000, Cs = U.ri(10, 60) * 12000, m = U.ri(2, 10), I = U.ri(1, 6) * 10000, mk = U.pick([20, 25, 50]), frac = U.pick([0.25, 0.5]);
        const urp = U.round(I * frac * mk / (100 + mk)), extra = U.ri(1, 4) * 1200;
        const ans = U.round(Cp + Cs * (13 - m) / 12 - I + urp + extra * (13 - m) / 12);
        return N({ q: [`For 20X5, P's cost of sales is ${$(Cp)} and S's is ${$(Cs)}. P bought S on ${U.mEn(m)} 20X5. After acquisition, P sold goods to S for ${$(I)} at a ${mk}% mark-up on cost; S still holds ${frac * 100}% of them. Extra depreciation from the fair value uplift is ${$(extra)} a year, charged to cost of sales. What is <b>consolidated cost of sales</b>?`, `Năm 20X5: giá vốn của P ${$(Cp)}, của S ${$(Cs)}. P mua S ngày ${U.mVi(m)} 20X5. Sau ngày mua, P bán hàng cho S ${$(I)} với lãi ${mk}% trên giá vốn; S còn tồn ${frac * 100}% số hàng. Khấu hao bổ sung do chênh lệch giá trị hợp lý là ${$(extra)}/năm, ghi vào giá vốn. <b>Giá vốn hợp nhất</b> là bao nhiêu?`],
          answer: ans, distract: [U.round(Cp + Cs * (13 - m) / 12 - I), U.round(Cp + Cs - I + urp + extra), U.round(Cp + Cs * (13 - m) / 12 + urp)],
          explain: [`${$(Cp)} + ${$(Cs)} × ${13 - m}/12 − ${$(I)} + URP ${$(urp)} + extra depreciation ${$(extra)} × ${13 - m}/12 = <b>${$(ans)}</b>.`, `${$(Cp)} + ${$(Cs)} × ${13 - m}/12 − ${$(I)} + URP ${$(urp)} + khấu hao bổ sung ${$(extra)} × ${13 - m}/12 = <b>${$(ans)}</b>.`], hint: ["Time-apportion, remove intra-group sales, add URP and extra depreciation.", 'Cộng theo thời gian, trừ bán nội bộ, cộng URP và khấu hao bổ sung.'] });
      },
      function nciProfit() {
        const pat = U.ri(10, 60) * 12000, pct = U.pick([0.6, 0.75, 0.8]), m = U.ri(1, 7), extra = U.ri(1, 5) * 1200, urp = U.ri(1, 5) * 1000, sSeller = Math.random() < 0.6, gi = U.ri(1, 5) * 2000, fv = Math.random() < 0.5;
        const months = 13 - m, adj = pat * months / 12 - extra * months / 12 - (sSeller ? urp : 0) - (fv ? gi : 0);
        const ans = U.round((1 - pct) * adj);
        return N({ q: [`P bought ${pct * 100}% of S on ${U.mEn(m)} 20X5. S's profit after tax for the whole year is ${$(pat)} (earned evenly). Extra depreciation on fair value: ${$(extra)} a year. Year-end URP ${$(urp)} (${sSeller ? 'S is the seller' : 'P is the seller'}). Goodwill impairment in 20X5: ${$(gi)}; NCI is measured at ${fv ? 'fair value' : 'its share of net assets'}. What is the <b>profit attributable to NCI</b> for 20X5?`, `P mua ${pct * 100}% S ngày ${U.mVi(m)} 20X5. Lợi nhuận sau thuế cả năm của S: ${$(pat)} (đều trong năm). Khấu hao bổ sung do FV: ${$(extra)}/năm. URP cuối năm ${$(urp)} (${sSeller ? 'S là bên bán' : 'P là bên bán'}). Tổn thất goodwill năm 20X5: ${$(gi)}; NCI đo theo ${fv ? 'giá trị hợp lý' : 'tỷ lệ tài sản thuần'}. <b>Lợi nhuận phân bổ cho NCI</b> năm 20X5 là bao nhiêu?`],
          answer: ans, distract: [U.round((1 - pct) * pat), U.round((1 - pct) * pat * months / 12), U.round((1 - pct) * (pat * months / 12 - extra * months / 12 - urp - gi))].filter(x => x !== ans),
          explain: [`Post-acquisition profit = ${$(pat)} × ${months}/12 = ${$(U.round(pat * months / 12))}; − extra depreciation ${$(U.round(extra * months / 12))}${sSeller ? ` − URP ${$(urp)}` : ''}${fv ? ` − goodwill impairment ${$(gi)}` : ''} = ${$(U.round(adj))}. NCI = ${pc(1 - pct)} × ${$(U.round(adj))} = <b>${$(ans)}</b>.`, `LN sau mua = ${$(pat)} × ${months}/12 = ${$(U.round(pat * months / 12))}; − khấu hao bổ sung ${$(U.round(extra * months / 12))}${sSeller ? ` − URP ${$(urp)}` : ''}${fv ? ` − tổn thất GW ${$(gi)}` : ''} = ${$(U.round(adj))}. NCI = ${pc(1 - pct)} × ${$(U.round(adj))} = <b>${$(ans)}</b>.`], hint: ["Deduct URP only if S is the seller; deduct goodwill impairment only if NCI is at fair value.", 'Chỉ trừ URP nếu S bán; chỉ trừ tổn thất GW nếu NCI theo FV.'] });
      }
    ]
  });

  /* ================= D3: Thanh lý công ty con ================= */
  FR.topic({
    id: 'D3', region: 'R6', name: ["Disposal of a subsidiary", 'Thanh lý công ty con'], std: 'IFRS 10',
    q: [
      S(["A parent sells all its shares and <b>loses control</b>. What happens in the consolidated statements?", 'Khi công ty mẹ bán toàn bộ cổ phần và <b>mất quyền kiểm soát</b>, BCTC hợp nhất xử lý thế nào?'],
        [["Derecognise the subsidiary's assets, liabilities, goodwill and NCI; recognise the gain or loss in consolidated profit or loss", 'Dừng ghi nhận tài sản, nợ, goodwill, NCI của công ty con; ghi nhận lãi/lỗ thanh lý trong lãi lỗ hợp nhất'], ["Only remove the investment", 'Chỉ ghi giảm khoản đầu tư'], ["Take the gain to OCI", 'Ghi lãi vào OCI'], ["Nothing changes until the year end", 'Không thay đổi đến cuối năm']],
        ["The subsidiary's results are consolidated up to the date of disposal.", 'Kết quả của công ty con được hợp nhất đến ngày thanh lý.']),
      S(["How is the gain on disposal in the <b>parent's separate statements</b> calculated?", 'Lãi thanh lý trên <b>BCTC riêng của công ty mẹ</b> được tính thế nào?'],
        [["Proceeds − cost of the investment", 'Tiền bán − giá gốc khoản đầu tư'], ["Proceeds − the subsidiary's net assets", 'Tiền bán − tài sản thuần của con'], ["Proceeds − goodwill", 'Tiền bán − goodwill'], ["Proceeds − NCI", 'Tiền bán − NCI']],
        ["The separate statements carry the investment at cost.", 'BCTC riêng ghi khoản đầu tư theo giá gốc.']),
      S(["A subsidiary that is a major line of business is sold mid-year. How is it presented?", 'Công ty con bị bán giữa năm và là một mảng kinh doanh chính. Trình bày thế nào?'],
        [["As a discontinued operation under IFRS 5: a single line in profit or loss", 'Hoạt động bị ngừng theo IFRS 5: một dòng trên SOPL'], ["Within revenue and expenses", 'Gộp vào doanh thu và chi phí'], ["By disclosure only", 'Chỉ thuyết minh'], ["Not at all", 'Không trình bày']],
        ["The line includes results to the date of sale and the gain or loss on disposal.", 'Dòng này gồm kết quả đến ngày bán và lãi/lỗ thanh lý.']),
      S(["How is selling some shares while <b>keeping control</b> (for example 80% down to 60%) accounted for?", 'Bán bớt cổ phần nhưng <b>vẫn giữ quyền kiểm soát</b> (ví dụ 80% xuống 60%) được xử lý thế nào?'],
        [["As a transaction between owners: adjust equity, with no gain or loss in profit or loss", 'Giao dịch với chủ sở hữu: điều chỉnh vốn chủ sở hữu, không ghi lãi lỗ'], ["Gain in profit or loss", 'Ghi lãi vào lãi lỗ'], ["Stop consolidating", 'Dừng hợp nhất'], ["Gain in OCI", 'Ghi lãi vào OCI']],
        ["NCI increases; the difference between the proceeds and that increase goes to the parent's equity.", 'NCI tăng; chênh lệch giữa tiền nhận và mức tăng NCI ghi vào vốn của cổ đông mẹ.'])
    ],
    gens: [
      function groupGain() {
        const NA = U.ri(30, 100) * 10000, G = U.ri(3, 20) * 10000, pct = U.pick([0.7, 0.75, 0.8]), NCI = U.nice((1 - pct) * NA * 1.1, 1000);
        const S0 = U.nice((NA + G - NCI) * (0.9 + Math.random() * 0.4), 10000), cost = U.nice(S0 * (0.6 + Math.random() * 0.3), 10000);
        const askParent = Math.random() < 0.3;
        const gain = askParent ? S0 - cost : S0 - (NA + G - NCI);
        return N({ q: [`On 31 December 20X5 P sold its entire ${pct * 100}% holding in S for ${$(S0)}. The investment cost ${$(cost)}. At the disposal date: S's net assets ${$(NA)}, remaining goodwill ${$(G)}, NCI ${$(NCI)}. What is the gain (loss) on disposal in <b>${askParent ? "P's separate statements" : 'the consolidated statements'}</b>? <i>(Enter a negative number for a loss)</i>`, `Ngày 31/12/20X5, P bán toàn bộ ${pct * 100}% cổ phần trong S với giá ${$(S0)}. Giá gốc khoản đầu tư ${$(cost)}. Tại ngày bán: tài sản thuần của S ${$(NA)}, goodwill còn lại ${$(G)}, NCI ${$(NCI)}. Lãi (lỗ) thanh lý trên <b>${askParent ? 'BCTC riêng của P' : 'BCTC hợp nhất'}</b> là bao nhiêu? <i>(Nhập số âm nếu lỗ)</i>`],
          answer: gain, distract: askParent ? [S0 - (NA + G - NCI), S0 - NA, S0 - pct * NA] : [S0 - pct * NA - G, S0 - NA, S0 - cost].filter(x => x !== gain),
          explain: askParent ? [`Separate statements: ${$(S0)} − ${$(cost)} = <b>${$(gain)}</b>.`, `BCTC riêng: ${$(S0)} − ${$(cost)} = <b>${$(gain)}</b>.`] : [`Group: proceeds ${$(S0)} − (net assets ${$(NA)} + goodwill ${$(G)} − NCI ${$(NCI)}) = <b>${$(gain)}</b>.`, `Hợp nhất: tiền bán ${$(S0)} − (tài sản thuần ${$(NA)} + goodwill ${$(G)} − NCI ${$(NCI)}) = <b>${$(gain)}</b>.`], hint: askParent ? ["Proceeds − cost.", 'Tiền bán − giá gốc.'] : ["Proceeds − (net assets + goodwill − NCI).", 'Tiền bán − (NA + GW − NCI).'] });
      }
    ]
  });

  /* ================= D4: Công ty liên kết ================= */
  FR.topic({
    id: 'D4', region: 'R6', name: ["Associates", 'Công ty liên kết'], std: 'IAS 28 · IFRS 11',
    q: [
      S(["When is significant influence usually presumed?", 'Ảnh hưởng đáng kể (significant influence) thường được giả định khi nào?'],
        [["Holding between 20% and 50% of the voting rights", 'Nắm từ 20% đến 50% quyền biểu quyết'], ["Holding more than 50%", 'Nắm trên 50%'], ["Holding less than 10%", 'Nắm dưới 10%'], ["Only when there is a contract", 'Chỉ khi có hợp đồng']],
        ["A seat on the board is strong evidence of significant influence.", 'Có người trong hội đồng quản trị là bằng chứng mạnh về ảnh hưởng đáng kể.']),
      S(["How is an investment in an associate accounted for in the group statements?", 'Khoản đầu tư vào công ty liên kết được hạch toán thế nào trên BCTC hợp nhất?'],
        [["The equity method", 'Phương pháp vốn chủ sở hữu (equity method)'], ["Full consolidation", 'Hợp nhất toàn bộ'], ["Fair value through profit or loss", 'Theo giá trị hợp lý qua lãi lỗ'], ["At cost", 'Theo giá gốc']],
        ["The associate's assets and liabilities are not added line by line.", 'Không cộng từng dòng tài sản, nợ của công ty liên kết.']),
      S(["Under the equity method, how is a dividend received from an associate treated?", 'Cổ tức nhận từ công ty liên kết được xử lý thế nào theo phương pháp vốn chủ sở hữu?'],
        [["Deducted from the carrying amount of the investment", 'Ghi giảm giá trị khoản đầu tư'], ["Recognised as income in group profit or loss", 'Ghi nhận thu nhập trong lãi lỗ hợp nhất'], ["Taken to OCI", 'Ghi vào OCI'], ["Added to the investment", 'Ghi tăng khoản đầu tư']],
        ["The income is already recognised through the share of profit; the dividend is just a transfer of cash.", 'Thu nhập đã được ghi nhận qua phần lợi nhuận được chia; cổ tức chỉ là chuyển tiền.']),
      S(["How much URP on trading between a parent and its associate is eliminated?", 'URP trên giao dịch giữa công ty mẹ và công ty liên kết được loại trừ bao nhiêu?'],
        [["Only the investor's share", 'Chỉ phần tương ứng với tỷ lệ sở hữu của nhà đầu tư'], ["All of it", 'Toàn bộ'], ["None", 'Không loại trừ'], '50%'],
        ["The associate is not part of the group; only the group's share of the profit is removed.", 'Công ty liên kết không thuộc tập đoàn; chỉ loại phần lợi nhuận "của tập đoàn".']),
      S(["How is a joint venture under IFRS 11 accounted for in group statements?", 'Liên doanh (joint venture) theo IFRS 11 được hạch toán thế nào trên BCTC hợp nhất?'],
        [["The equity method", 'Phương pháp vốn chủ sở hữu'], ["Proportionate consolidation", 'Hợp nhất theo tỷ lệ'], ["Full consolidation", 'Hợp nhất toàn bộ'], ["Cost", 'Giá gốc']],
        ["For a joint operation, the investor records its own share of assets, liabilities, revenue and expenses.", 'Hoạt động kinh doanh đồng kiểm soát (joint operation) thì ghi phần tài sản, nợ, doanh thu, chi phí của mình.']),
      S(["Are the parent's sales to an associate removed from consolidated revenue?", 'Doanh thu bán hàng của công ty mẹ cho công ty liên kết có bị loại trừ khỏi doanh thu hợp nhất không?'],
        [["No, only the URP is adjusted", 'Không, chỉ điều chỉnh URP'], ["Yes, in full", 'Có, loại trừ toàn bộ'], ["Yes, in proportion", 'Có, loại trừ theo tỷ lệ'], ["Only if material", 'Chỉ loại trừ nếu trọng yếu']],
        ["The associate is outside the group.", 'Công ty liên kết là bên ngoài tập đoàn.'])
    ],
    gens: [
      function invAssoc() {
        const C = U.ri(20, 80) * 10000, x = U.pick([25, 30, 35, 40]), Pp = U.ri(5, 30) * 10000, I = U.ri(0, 5) * 5000, urp = U.ri(0, 4) * 5000;
        const ans = U.round(C + x / 100 * Pp - I - x / 100 * urp);
        return N({ q: [`P bought ${x}% of A (an associate) for ${$(C)}. From acquisition to 31 December 20X5 A's retained earnings rose by ${$(Pp)}. The investment has been impaired by ${$(I)}. At the year end A holds goods bought from P with URP of ${$(urp)}. What is the <b>investment in associate</b> in the consolidated statement of financial position?`, `P mua ${x}% cổ phần A (công ty liên kết) với giá ${$(C)}. Từ ngày mua đến 31/12/20X5, lợi nhuận giữ lại của A tăng ${$(Pp)}. Khoản đầu tư đã bị suy giảm ${$(I)}. Cuối năm A còn tồn hàng mua từ P có URP ${$(urp)}. <b>Khoản đầu tư vào công ty liên kết</b> trên SOFP hợp nhất là bao nhiêu?`],
          answer: ans, distract: [U.round(C + x / 100 * Pp), U.round(C + x / 100 * Pp - I - urp), C + Pp - I],
          explain: `${$(C)} + ${x}% × ${$(Pp)} − ${$(I)} − ${x}% × URP ${$(urp)} = <b>${$(ans)}</b>.`, hint: ["Cost + share of post-acquisition profit − impairment − share of URP.", 'Giá gốc + % lợi nhuận sau mua − tổn thất − % URP.'] });
      },
      function shareProfit() {
        const Py = U.ri(10, 50) * 12000, x = U.pick([25, 30, 40]), m = U.pick([1, 4, 7, 10]), I = U.ri(0, 4) * 2000;
        const ans = U.round(x / 100 * Py * (13 - m) / 12 - I);
        return N({ q: [`On ${U.mEn(m)} 20X5 P bought ${x}% of A. A's profit after tax for the whole of 20X5 is ${$(Py)} (earned evenly). Impairment of the investment in the year: ${$(I)}. What is the <b>share of profit of associate</b> in consolidated profit or loss for 20X5?`, `Ngày ${U.mVi(m)}/20X5, P mua ${x}% cổ phần A. Lợi nhuận sau thuế cả năm 20X5 của A là ${$(Py)} (đều trong năm). Tổn thất suy giảm khoản đầu tư trong năm: ${$(I)}. <b>Phần lãi từ công ty liên kết</b> trên SOPL hợp nhất năm 20X5 là bao nhiêu?`],
          answer: ans, distract: [U.round(x / 100 * Py - I), U.round(x / 100 * Py * (13 - m) / 12), U.round(Py * (13 - m) / 12 - I)].filter(v => v !== ans),
          explain: `${x}% × ${$(Py)} × ${13 - m}/12 − ${$(I)} = <b>${$(ans)}</b>.`, hint: ["Holding % × post-acquisition profit − impairment.", '% sở hữu × lợi nhuận sau ngày mua − tổn thất.'] });
      }
    ]
  });

  /* ================= D5: Trình bày BCTC ================= */
  FR.topic({
    id: 'D5', region: 'R6', name: ["Presentation of financial statements", 'Trình bày BCTC'], std: 'IAS 1',
    q: [
      M(["What makes up a complete set of financial statements under IAS 1? (Select all that apply)", 'Bộ BCTC đầy đủ theo IAS 1 gồm những gì? (Chọn tất cả đáp án đúng)'],
        [["Statement of financial position", 'Báo cáo tình hình tài chính (SOFP)'], ["Statement of profit or loss and other comprehensive income", 'Báo cáo lãi lỗ và thu nhập toàn diện khác'], ["Statement of cash flows", 'Báo cáo lưu chuyển tiền tệ'], ["Statement of changes in equity", 'Báo cáo thay đổi vốn chủ sở hữu'], ["Notes", 'Thuyết minh']],
        [["The directors' strategic report", 'Báo cáo của ban giám đốc về chiến lược']],
        ["The directors' report sits outside the financial statements.", 'Báo cáo của ban giám đốc nằm ngoài BCTC.']),
      S(["When is a liability classified as <b>current</b>?", 'Nợ phải trả được phân loại là <b>ngắn hạn</b> khi nào?'],
        [["When it is expected to be settled in the normal operating cycle or within 12 months of the reporting date", 'Dự kiến thanh toán trong chu kỳ kinh doanh thông thường hoặc trong vòng 12 tháng sau ngày kết thúc kỳ'], ["When it carries low interest", 'Khi có lãi suất thấp'], ["When the amount is small", 'Khi số tiền nhỏ'], ["When it is owed to a bank", 'Khi là nợ ngân hàng']],
        ["It is also current if the entity has no right to defer payment beyond 12 months.", 'Cũng là ngắn hạn nếu doanh nghiệp không có quyền hoãn thanh toán quá 12 tháng.']),
      S(["Does IAS 1 allow assets and liabilities to be <b>offset</b>?", 'IAS 1 có cho phép <b>bù trừ</b> tài sản và nợ phải trả không?'],
        [["No, unless a standard requires or permits it", 'Không, trừ khi chuẩn mực yêu cầu hoặc cho phép'], ["Always", 'Luôn được phép'], ["Yes, if with the same counterparty", 'Được nếu cùng đối tác'], ["Yes, if the amounts are small", 'Được nếu số tiền nhỏ']],
        ["Offsetting makes it harder for users to understand transactions.", 'Bù trừ làm giảm khả năng người dùng hiểu giao dịch.']),
      S(["Where are dividends paid to shareholders shown?", 'Cổ tức đã trả cho cổ đông được trình bày ở đâu?'],
        [["In the statement of changes in equity", 'Báo cáo thay đổi vốn chủ sở hữu (SOCIE)'], ["As an expense in profit or loss", 'Chi phí trong lãi lỗ'], 'OCI', ["In the notes only", 'Thuyết minh, không trình bày trên báo cáo']],
        ["A dividend is a distribution to owners, not an expense.", 'Cổ tức là phân phối cho chủ sở hữu, không phải chi phí.']),
      S(["Which OCI item <b>may later be reclassified</b> to profit or loss?", 'Khoản OCI nào <b>có thể được chuyển sang lãi lỗ</b> sau này (reclassified)?'],
        [["Exchange differences on translating a foreign operation", 'Chênh lệch tỷ giá khi chuyển đổi BCTC hoạt động nước ngoài'], ["A revaluation surplus on property", 'Thặng dư đánh giá lại TSCĐ'], ["Gains and losses on FVOCI equity investments", 'Lãi lỗ đầu tư cổ phiếu FVOCI'], ["Remeasurements of a defined benefit plan", 'Lãi lỗ định giá lại kế hoạch phúc lợi']],
        ["IAS 1 requires OCI to be split into items that will and will not be reclassified.", 'IAS 1 yêu cầu trình bày riêng hai nhóm OCI: được chuyển và không được chuyển sang lãi lỗ.'])
    ],
    gens: [
      function tci() {
        const pat = U.ri(20, 90) * 10000, rv = U.ri(1, 10) * 10000, fvoci = U.ri(-5, 5) * 5000, dt = U.round(rv * 0.25);
        const ans = pat + rv - dt + fvoci;
        return N({ q: [`For 20X5: profit after tax ${$(pat)}; revaluation surplus on property ${$(rv)} (related deferred tax 25%); gain (loss) on FVOCI shares ${$(fvoci)}; dividends paid ${$(U.ri(1, 5) * 10000)}. What is <b>total comprehensive income</b> for 20X5?`, `Năm 20X5: lợi nhuận sau thuế ${$(pat)}; thặng dư đánh giá lại TSCĐ ${$(rv)} (thuế hoãn lại liên quan 25%); lãi (lỗ) đầu tư cổ phiếu FVOCI ${$(fvoci)}; cổ tức đã trả ${$(U.ri(1, 5) * 10000)}. <b>Tổng thu nhập toàn diện</b> năm 20X5 là bao nhiêu?`],
          answer: ans, distract: [pat + rv + fvoci, pat, pat + rv - dt],
          explain: [`${$(pat)} + ${$(rv)} − tax ${$(dt)} + ${$(fvoci)} = <b>${$(ans)}</b>. Dividends do not affect comprehensive income.`, `${$(pat)} + ${$(rv)} − thuế ${$(dt)} + ${$(fvoci)} = <b>${$(ans)}</b>. Cổ tức không ảnh hưởng đến thu nhập toàn diện.`], hint: ["Profit + OCI (net of tax). Dividends are excluded.", 'Lợi nhuận + OCI (sau thuế). Cổ tức không tính.'] });
      },
      function reClose() {
        const o = U.ri(50, 200) * 10000, pat = U.ri(10, 60) * 10000, div = U.ri(1, 8) * 10000, ex = U.ri(1, 5) * 2000;
        const ans = o + pat - div + ex;
        return N({ q: [`Retained earnings at the start of the year: ${$(o)}. This year: profit after tax ${$(pat)}, dividends paid ${$(div)}, excess depreciation transferred from revaluation surplus ${$(ex)}. What are <b>closing retained earnings</b>?`, `Lợi nhuận giữ lại đầu năm ${$(o)}. Năm nay: lợi nhuận sau thuế ${$(pat)}, cổ tức đã trả ${$(div)}, chuyển khấu hao vượt từ thặng dư đánh giá lại ${$(ex)}. <b>Lợi nhuận giữ lại cuối năm</b> là bao nhiêu?`],
          answer: ans, distract: [o + pat - div, o + pat - div - ex, o + pat + ex],
          explain: `${$(o)} + ${$(pat)} − ${$(div)} + ${$(ex)} = <b>${$(ans)}</b>.`, hint: ["Opening + profit − dividends + transfer from the surplus.", 'Đầu kỳ + lợi nhuận − cổ tức + khoản chuyển từ thặng dư.'] });
      }
    ]
  });

  /* ================= D6: Lưu chuyển tiền tệ ================= */
  function makeCF() {
    const r = () => U.ri(1, 9);
    const D = r() * 10000, d = r() * 5000, g = U.ri(-3, 5) * 1000, f = U.ri(1, 6) * 2000;
    const OP = U.ri(10, 40) * 10000, PBT = OP - f, TE = U.nice(PBT * 0.25, 1000), PAT = PBT - TE;
    const o = {
      ppe: [U.ri(40, 120) * 10000, 0], inv: [U.ri(5, 20) * 10000, 0], rec: [U.ri(5, 20) * 10000, 0], cash: [U.ri(1, 10) * 5000, 0],
      sc: [U.ri(10, 40) * 10000, 0], loan: [U.ri(5, 30) * 10000, 0], pay: [U.ri(4, 15) * 10000, 0], ip: [U.ri(0, 3) * 1000, 0], tax: [U.ri(1, 6) * 5000, 0], dt: [U.ri(1, 6) * 5000, 0]
    };
    const purch = U.ri(5, 20) * 10000;
    o.ppe[1] = o.ppe[0] + purch - D - d;
    o.inv[1] = o.inv[0] + U.ri(-4, 6) * 5000; o.rec[1] = o.rec[0] + U.ri(-4, 6) * 5000; o.pay[1] = o.pay[0] + U.ri(-3, 5) * 5000;
    o.ip[1] = Math.min(U.ri(0, 3) * 1000, o.ip[0] + f); o.tax[1] = U.nice(TE * 0.8, 1000); o.dt[1] = o.dt[0] + U.ri(-1, 2) * 2000;
    o.sc[1] = o.sc[0] + U.pick([0, U.ri(1, 6) * 10000]);
    o.loan[1] = Math.max(0, o.loan[0] + U.ri(-3, 6) * 10000);
    const div = U.nice(PAT * U.ri(20, 50) / 100, 1000);
    const intPaid = o.ip[0] + f - o.ip[1];
    const taxPaid = o.tax[0] + o.dt[0] + TE - o.tax[1] - o.dt[1];
    const CFO = PBT + D - g + f - (o.inv[1] - o.inv[0]) - (o.rec[1] - o.rec[0]) + (o.pay[1] - o.pay[0]) - intPaid - taxPaid;
    const CFI = -purch + (d + g);
    let CFF = (o.sc[1] - o.sc[0]) + (o.loan[1] - o.loan[0]) - div;
    let net = CFO + CFI + CFF;
    if (o.cash[0] + net < 5000) { const add = U.nice(5000 - (o.cash[0] + net) + U.ri(1, 5) * 10000, 10000); o.loan[1] += add; CFF += add; net += add; }
    o.cash[1] = o.cash[0] + net;
    const re0 = (o.ppe[0] + o.inv[0] + o.rec[0] + o.cash[0]) - (o.sc[0] + o.loan[0] + o.pay[0] + o.ip[0] + o.tax[0] + o.dt[0]);
    if (re0 < 10000) { const add = U.nice(10000 - re0, 10000) + 50000; o.ppe[0] += add; o.ppe[1] += add; }
    const RE0 = (o.ppe[0] + o.inv[0] + o.rec[0] + o.cash[0]) - (o.sc[0] + o.loan[0] + o.pay[0] + o.ip[0] + o.tax[0] + o.dt[0]);
    const RE1 = RE0 + PAT - div;
    return { D, d, g, f, OP, PBT, TE, PAT, o, purch, div, intPaid, taxPaid, CFO, CFI, CFF, net, RE0, RE1 };
  }
  function cfTables(c) {
    const o = c.o;
    const sopl = U.table([["Statement of profit or loss 20X5", 'SOPL năm 20X5'], '$'], [[["Operating profit", 'Lợi nhuận hoạt động'], c.OP], [["Finance costs", 'Chi phí tài chính'], -c.f], { bold: true, cells: [["Profit before tax", 'Lợi nhuận trước thuế'], c.PBT] }, [["Tax expense", 'Chi phí thuế'], -c.TE], { bold: true, cells: [["Profit after tax", 'Lợi nhuận sau thuế'], c.PAT] }]);
    const row = (n, k) => [n, o[k][1], o[k][0]];
    const sofp = U.table(['SOFP', '31/12/20X5', '31/12/20X4'], [row(["Property, plant and equipment", 'TSCĐ hữu hình'], 'ppe'), row(["Inventory", 'Hàng tồn kho'], 'inv'), row(["Receivables", 'Phải thu'], 'rec'), row(["Cash", 'Tiền'], 'cash'),
      { bold: true, cells: [["Total assets", 'Tổng tài sản'], o.ppe[1] + o.inv[1] + o.rec[1] + o.cash[1], o.ppe[0] + o.inv[0] + o.rec[0] + o.cash[0]] },
      row(["Share capital", 'Vốn cổ phần'], 'sc'), [["Retained earnings", 'Lợi nhuận giữ lại'], c.RE1, c.RE0], row(["Long-term loans", 'Vay dài hạn'], 'loan'), row(["Deferred tax", 'Thuế hoãn lại'], 'dt'), row(["Trade payables", 'Phải trả người bán'], 'pay'), row(["Interest payable", 'Lãi vay phải trả'], 'ip'), row(["Tax payable", 'Thuế phải nộp'], 'tax'),
      { bold: true, cells: [["Total equity and liabilities", 'Tổng nguồn vốn'], o.sc[1] + c.RE1 + o.loan[1] + o.dt[1] + o.pay[1] + o.ip[1] + o.tax[1], o.sc[0] + c.RE0 + o.loan[0] + o.dt[0] + o.pay[0] + o.ip[0] + o.tax[0]] }]);
    const notes = [`<p>Notes: depreciation for the year was ${$(c.D)} (already charged in operating profit). Plant with a carrying amount of ${$(c.d)} was sold for ${$(c.d + c.g)}. There were no revaluations. Apart from the year's profit, the only movement in retained earnings is dividends paid.</p>`, `<p>Ghi chú: khấu hao năm ${$(c.D)} (đã tính trong lợi nhuận hoạt động). Trong năm bán một TSCĐ có giá trị ghi sổ ${$(c.d)} với giá ${$(c.d + c.g)}. Không có đánh giá lại TSCĐ. Mọi thay đổi lợi nhuận giữ lại ngoài lợi nhuận năm là cổ tức đã trả.</p>`];
    return FR.pair(sopl, sofp, notes);
  }
  

  FR.topic({
    id: 'D6', region: 'R6', name: ["Statement of cash flows", 'Lưu chuyển tiền tệ'], std: 'IAS 7',
    q: [
      S(["Under the indirect method, how is an <b>increase in receivables</b> adjusted?", 'Theo phương pháp gián tiếp, <b>tăng khoản phải thu</b> được điều chỉnh thế nào?'],
        [["Deducted in arriving at operating cash flow", 'Trừ đi khi tính dòng tiền từ hoạt động kinh doanh'], ["Added", 'Cộng vào'], ["Shown under investing activities", 'Đưa vào hoạt động đầu tư'], ["No adjustment", 'Không điều chỉnh']],
        ["The revenue has been recorded but the cash not yet collected.", 'Doanh thu đã ghi nhận nhưng chưa thu tiền.']),
      S(["How is a <b>gain on disposal of plant</b> treated under the indirect method?", '<b>Lãi từ thanh lý TSCĐ</b> được xử lý thế nào theo phương pháp gián tiếp?'],
        [["Deducted from profit within operating activities; the proceeds go to investing activities", 'Trừ khỏi lợi nhuận trong phần kinh doanh; tiền bán ghi vào hoạt động đầu tư'], ["Added to operating activities", 'Cộng vào hoạt động kinh doanh'], ["Shown under financing activities", 'Ghi vào hoạt động tài chính'], ["No adjustment", 'Không điều chỉnh']],
        ["This avoids double counting: all the proceeds are already in investing activities.", 'Tránh tính trùng: toàn bộ tiền bán đã nằm trong hoạt động đầu tư.']),
      S(["Where is interest paid classified under IAS 7?", 'Lãi vay đã trả được phân loại ở đâu theo IAS 7?'],
        [["Operating or financing activities (a choice, applied consistently)", 'Hoạt động kinh doanh hoặc tài chính (doanh nghiệp chọn và áp dụng nhất quán)'], ["Investing activities only", 'Chỉ hoạt động đầu tư'], ["Operating activities only", 'Chỉ hoạt động kinh doanh'], ["Not shown", 'Không trình bày']],
        ["Dividends paid may likewise be shown in operating or financing activities.", 'Cổ tức đã trả cũng có thể ở hoạt động kinh doanh hoặc tài chính.']),
      S(["Which activity is the purchase of property, plant and equipment?", 'Mua TSCĐ thuộc loại hoạt động nào?'],
        [["Investing activities", 'Hoạt động đầu tư'], ["Operating activities", 'Hoạt động kinh doanh'], ["Financing activities", 'Hoạt động tài chính'], ["It is not a cash flow", 'Không phải dòng tiền']],
        ["A right-of-use asset under IFRS 16 involves no cash at commencement; repayments of lease principal are financing flows.", 'TSCĐ thuê theo IFRS 16 không phát sinh tiền khi bắt đầu thuê; tiền trả gốc thuê là hoạt động tài chính.']),
      S(["What are <b>cash equivalents</b>?", '<b>Tương đương tiền</b> là gì?'],
        [["Short-term, highly liquid investments readily convertible to cash with little risk (usually maturing within 3 months)", 'Khoản đầu tư ngắn hạn, thanh khoản cao, dễ chuyển thành tiền, ít rủi ro (thường đáo hạn trong 3 tháng)'], ["Any investment in securities", 'Mọi khoản đầu tư chứng khoán'], ["Receivables", 'Khoản phải thu'], ["Inventory that sells quickly", 'Hàng tồn kho dễ bán']],
        ["A bank overdraft repayable on demand may be deducted from cash and cash equivalents.", 'Thấu chi ngân hàng trả theo yêu cầu có thể được trừ vào tiền và tương đương tiền.']),
      S(["How is depreciation treated under the indirect method?", 'Khấu hao được xử lý thế nào trong phương pháp gián tiếp?'],
        [["Added back to profit because it is a non-cash expense", 'Cộng lại vào lợi nhuận vì là chi phí không bằng tiền'], ["Deducted", 'Trừ đi'], ["Shown under investing activities", 'Đưa vào hoạt động đầu tư'], ["No adjustment", 'Không điều chỉnh']],
        ["The same applies to impairment losses and provisions.", 'Tương tự với tổn thất suy giảm giá trị và các khoản dự phòng.'])
    ],
    gens: [
      function cfo() { const c = makeCF(); return N({ q: FR.pair(["From the figures below, calculate the <b>net cash from operating activities</b> (interest paid and tax paid are shown in operating activities).", 'Từ số liệu dưới đây, tính <b>dòng tiền thuần từ hoạt động kinh doanh</b> (lãi vay đã trả và thuế đã nộp trình bày trong hoạt động kinh doanh).'], cfTables(c)), answer: c.CFO, distract: [c.CFO + c.intPaid + c.taxPaid, c.CFO + 2 * c.g, c.CFO - 2 * (c.o.inv[1] - c.o.inv[0]) || c.CFO + 7000], explain: cfoExplain(c), hint: ["Profit before tax + depreciation − gain on disposal + finance costs ± working capital − interest paid − tax paid.", 'PBT + khấu hao − lãi thanh lý + chi phí tài chính ± vốn lưu động − lãi đã trả − thuế đã nộp.'] }); },
      function ppe() { const c = makeCF(); return N({ q: FR.pair(["Calculate the <b>cash paid for property, plant and equipment</b> in the year.", 'Tính <b>tiền mua TSCĐ</b> trong năm.'], cfTables(c)), answer: c.purch, distract: [c.o.ppe[1] - c.o.ppe[0] + c.D, c.o.ppe[1] - c.o.ppe[0], c.purch + c.g], explain: [`Additions = closing ${$(c.o.ppe[1])} − opening ${$(c.o.ppe[0])} + depreciation ${$(c.D)} + carrying amount sold ${$(c.d)} = <b>${$(c.purch)}</b>.`, `Mua = cuối kỳ ${$(c.o.ppe[1])} − đầu kỳ ${$(c.o.ppe[0])} + khấu hao ${$(c.D)} + giá trị ghi sổ đã bán ${$(c.d)} = <b>${$(c.purch)}</b>.`], hint: ["Draw up a T-account for property, plant and equipment.", 'Lập tài khoản chữ T cho TSCĐ.'] }); },
      function tax() { const c = makeCF(); return N({ q: FR.pair(["Calculate the <b>income tax paid</b> in the year.", 'Tính <b>thuế thu nhập đã nộp</b> trong năm.'], cfTables(c)), answer: c.taxPaid, distract: [c.TE, c.o.tax[0] + c.TE - c.o.tax[1], c.TE - (c.o.tax[1] - c.o.tax[0])], explain: [`Tax paid = opening (tax payable + deferred tax) ${$(c.o.tax[0] + c.o.dt[0])} + tax expense ${$(c.TE)} − closing ${$(c.o.tax[1] + c.o.dt[1])} = <b>${$(c.taxPaid)}</b>.`, `Thuế đã nộp = (thuế phải nộp + thuế hoãn lại) đầu kỳ ${$(c.o.tax[0] + c.o.dt[0])} + chi phí thuế ${$(c.TE)} − cuối kỳ ${$(c.o.tax[1] + c.o.dt[1])} = <b>${$(c.taxPaid)}</b>.`], hint: ["Combine current and deferred tax: opening + expense − closing.", 'Gộp thuế hiện hành và hoãn lại: đầu kỳ + chi phí − cuối kỳ.'] }); },
      function div() { const c = makeCF(); return N({ q: FR.pair(["Calculate the <b>dividends paid</b> in the year.", 'Tính <b>cổ tức đã trả</b> trong năm.'], cfTables(c)), answer: c.div, distract: [c.PAT, c.RE1 - c.RE0, c.PAT - c.TE], explain: [`Dividends = opening retained earnings ${$(c.RE0)} + profit ${$(c.PAT)} − closing retained earnings ${$(c.RE1)} = <b>${$(c.div)}</b>.`, `Cổ tức = LNGL đầu kỳ ${$(c.RE0)} + lợi nhuận ${$(c.PAT)} − LNGL cuối kỳ ${$(c.RE1)} = <b>${$(c.div)}</b>.`], hint: ["T-account for retained earnings.", 'Tài khoản chữ T lợi nhuận giữ lại.'] }); }
    ]
  });
  function cfoExplain(c) {
    const o = c.o, dI = o.inv[1] - o.inv[0], dR = o.rec[1] - o.rec[0], dP = o.pay[1] - o.pay[0];
    return [`Profit before tax ${$(c.PBT)} + depreciation ${$(c.D)} ${c.g >= 0 ? '− gain' : '+ loss'} on disposal ${$(Math.abs(c.g))} + finance costs ${$(c.f)} ${dI >= 0 ? '− increase' : '+ decrease'} in inventory ${$(Math.abs(dI))} ${dR >= 0 ? '− increase' : '+ decrease'} in receivables ${$(Math.abs(dR))} ${dP >= 0 ? '+ increase' : '− decrease'} in payables ${$(Math.abs(dP))} − interest paid ${$(c.intPaid)} (= ${$(o.ip[0])} + ${$(c.f)} − ${$(o.ip[1])}) − tax paid ${$(c.taxPaid)} = <b>${$(c.CFO)}</b>.`, `PBT ${$(c.PBT)} + khấu hao ${$(c.D)} ${c.g >= 0 ? '− lãi' : '+ lỗ'} thanh lý ${$(Math.abs(c.g))} + chi phí tài chính ${$(c.f)} ${dI >= 0 ? '− tăng' : '+ giảm'} tồn kho ${$(Math.abs(dI))} ${dR >= 0 ? '− tăng' : '+ giảm'} phải thu ${$(Math.abs(dR))} ${dP >= 0 ? '+ tăng' : '− giảm'} phải trả ${$(Math.abs(dP))} − lãi đã trả ${$(c.intPaid)} (= ${$(o.ip[0])} + ${$(c.f)} − ${$(o.ip[1])}) − thuế đã nộp ${$(c.taxPaid)} = <b>${$(c.CFO)}</b>.`];
  }

  /* ================= Tình huống vùng 6 ================= */
  FR.addCase({
    id: 'CD', region: 'R6', topic: 'D1', title: ["Case: Dragon Group", 'Tình huống: Dragon Group'],
    gen() {
      const g = makeGroup();
      const x = 30, C = U.ri(20, 50) * 10000, Pp = U.ri(5, 20) * 10000;
      return {
        title: ["Case: Dragon Group", 'Tình huống: Dragon Group'], scenario: groupText(g, [`<p>P also owns ${x}% of Hai Au Co (an associate), bought for ${$(C)}; Hai Au's retained earnings have risen by ${$(Pp)} since then.</p>`, `<p>Ngoài ra, P sở hữu ${x}% cổ phần Hải Âu Co (công ty liên kết), mua với giá ${$(C)}; lợi nhuận giữ lại của Hải Âu tăng ${$(Pp)} kể từ ngày mua.</p>`]),
        qs: [
          N({ q: ["What is the <b>goodwill</b> on the acquisition of S?", '<b>Goodwill</b> tại ngày mua S là bao nhiêu?'], answer: g.GW, distract: [g.cons - g.pct * g.NAacq, g.GW - g.FVA, g.cash + g.NCIacq - g.NAacq], explain: gwExplain(g), topic: 'D1' }),
          N({ q: ["What URP must be eliminated?", 'URP cần loại trừ là bao nhiêu?'], answer: g.URP, distract: [U.round(g.Gs * g.mk / 100), U.round(g.URP * g.pct), g.Gs], explain: `URP = ${$(g.Gs)} × ${g.mk === 33.33 ? '1/4' : `${g.mk}/${100 + g.mk}`} = ${$(g.URP)}.`, topic: 'D1' }),
          N({ q: ["What is the <b>NCI</b> at 31 December 20X5?", '<b>NCI</b> tại 31/12/20X5 là bao nhiêu?'], answer: g.NCInow, distract: [g.NCIacq, U.round(g.NCIacq + (1 - g.pct) * g.post), U.round((1 - g.pct) * (g.Ssh + g.REnow))], explain: FR.pair(postExplain(g), ` NCI = ${$(g.NCIacq)} + ${pc(1 - g.pct)} × ${$(g.Sadj)}${g.fvMethod ? ` − ${pc(1 - g.pct)} × ${$(g.Gi)}` : ''} = ${$(g.NCInow)}.`), topic: 'D1' }),
          N({ q: ["What are <b>consolidated retained earnings</b> at 31 December 20X5 (before the associate)?", '<b>Lợi nhuận giữ lại hợp nhất</b> tại 31/12/20X5 (chưa tính phần của công ty liên kết) là bao nhiêu?'], answer: g.groupRE, distract: [U.round(g.PRE + g.pct * g.post), U.round(g.PRE + g.pct * g.Sadj), g.PRE + g.REnow], explain: FR.pair(postExplain(g), ` = ${$(g.PRE)} + ${pc(g.pct)} × ${$(g.Sadj)}${g.sSeller ? '' : ` − ${$(g.URP)}`} − ${g.fvMethod ? `${pc(g.pct)} × ` : ''}${$(g.Gi)} = ${$(g.groupRE)}.`), topic: 'D1' }),
          N({ q: ["What is the <b>investment in Hai Au Co</b> in the consolidated statement of financial position?", '<b>Khoản đầu tư vào Hải Âu Co</b> trên SOFP hợp nhất là bao nhiêu?'], answer: C + Pp * x / 100, distract: [C, C + Pp, U.round(C * 1.3)], explain: `${$(C)} + 30% × ${$(Pp)} = ${$(C + Pp * x / 100)}.`, topic: 'D4' })
        ]
      };
    }
  });

  /* ================= Thử thách Section C ================= */

})();
