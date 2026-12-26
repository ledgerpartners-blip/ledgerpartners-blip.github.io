/* Auto-generator: exam papers, topic tests, section drills and new client engagements.
   Every paper has a code. The same code always rebuilds the same paper, so it can be
   retaken or passed on. To add content, add questions or generators to the content files;
   the generator picks them up by topic with no change here. */
(function () {
  const FR = window.FR, U = FR.U;
  const T = (en, vi) => ({ en, vi });
  const GEN = (FR.gen = {});

  /* ---------- Repeatable randomness ---------- */
  const rng = seed => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  GEN.seeded = function (seed, fn) {
    const real = Math.random;
    Math.random = rng(seed);
    try { return fn(); } finally { Math.random = real; }
  };
  const newSeed = () => 1 + Math.floor(Math.random() * 2000000000);

  /* ---------- What belongs together ---------- */
  GEN.groups = [
    { id: 'A', name: T('A · Framework', 'A · Khuôn khổ'), topics: ['A1', 'A2'], case: 'CA' },
    { id: 'B1', name: T('B · Non-current assets', 'B · Tài sản dài hạn'), topics: ['B1', 'B2', 'B3'], case: 'CB1' },
    { id: 'B2', name: T('B · Transactions', 'B · Giao dịch'), topics: ['B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10'], case: 'CB2' },
    { id: 'B3', name: T('B · Performance', 'B · Hiệu suất'), topics: ['B11', 'B12', 'B13'], case: 'CB3' },
    { id: 'C', name: T('C · Analysis', 'C · Phân tích'), topics: ['C1', 'C2', 'C3'], case: 'CC' },
    { id: 'D', name: T('D · Group accounts', 'D · BCTC hợp nhất'), topics: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'], case: 'CD' }
  ];
  /* which topics each long (Section C) question tests */
  GEN.longTopics = { L1: ['B1', 'B6', 'B10', 'D5'], L2: ['B4', 'B5', 'B7', 'D5'], L3: ['D1', 'D4'], L4: ['D2', 'D4'], L5: ['D6'], L6: ['C1'], L7: ['C1', 'C2'] };
  const overlap = (a, b) => a.some(x => b.includes(x));
  GEN.casesFor = topics => Object.values(FR.cases).filter(c => topics.includes(c.topic)).map(c => c.id);
  GEN.maxCases = 10;
  /* n cases, from different parts of the syllabus while there are any */
  const pickCases = (topics, n) => {
    const left = U.shuffle(GEN.casesFor(topics)), out = [], part = id => GEN.groups.findIndex(g => g.topics.includes(FR.cases[id].topic));
    while (out.length < n && left.length) {
      const count = id => out.filter(x => part(x) === part(id)).length, low = Math.min(...left.map(count));
      out.push(left.splice(left.findIndex(id => count(id) === low), 1)[0]);
    }
    return out;
  };
  GEN.longFor = topics => FR.long.filter(d => overlap(GEN.longTopics[d.id], topics)).map(d => d.id);
  GEN.allTopics = () => FR.topicOrder.slice();

  /* Cut a request down to what the chosen topics can actually supply */
  GEN.clean = function (spec) {
    const topics = GEN.allTopics().filter(id => spec.topics.includes(id));
    const int = (v, max) => Math.max(0, Math.min(max, Math.floor(+v || 0)));
    return { topics, a: topics.length ? int(spec.a, 60) : 0, b: int(spec.b, Math.min(GEN.maxCases, GEN.casesFor(topics).length)), c: int(spec.c, Math.min(4, GEN.longFor(topics).length)), timed: !!spec.timed };
  };
  GEN.marks = s => s.a * 2 + s.b * 10 + s.c * 20;
  GEN.minutes = s => Math.round(GEN.marks(s) * 1.8);

  /* ---------- Paper codes: FR-<topics>-<A>.<B>.<C>.<timed>-<seed> ---------- */
  GEN.encode = (s, seed) => {
    const mask = GEN.allTopics().reduce((m, id, i) => (s.topics.includes(id) ? m + Math.pow(2, i) : m), 0);
    return ['FR', mask.toString(36), [s.a, s.b, s.c, s.timed ? 1 : 0].join('.'), seed.toString(36)].join('-').toUpperCase();
  };
  GEN.decode = code => {
    const m = /^FR-([0-9A-Z]+)-(\d+)\.(\d+)\.(\d+)\.([01])-([0-9A-Z]+)$/.exec(String(code || '').trim().toUpperCase());
    if (!m) return null;
    let mask = parseInt(m[1], 36);
    const topics = [];
    GEN.allTopics().forEach(id => { if (mask % 2) topics.push(id); mask = Math.floor(mask / 2); });
    const spec = GEN.clean({ topics, a: m[2], b: m[3], c: m[4], timed: m[5] === '1' });
    const seed = parseInt(m[6], 36);
    return GEN.marks(spec) && seed > 0 ? { spec, seed } : null;
  };

  /* ---------- Build a paper ---------- */
  GEN.paper = function (request, seed = newSeed()) {
    const spec = GEN.clean(request);
    if (!GEN.marks(spec)) return null;
    return GEN.seeded(seed, () => {
      const items = FR.pool(spec.topics, spec.a, { genShare: 0.4 }).map(raw => ({ sec: 'A', raw, inst: FR.instantiate(raw, {}) }));
      pickCases(spec.topics, spec.b).forEach((id, n) => {
        const kase = FR.makeCase(id);
        kase.qs.forEach(raw => items.push({ sec: 'B', raw, kase: { title: kase.title, scenario: kase.scenario }, n: n + 1, inst: FR.instantiate(raw, {}) }));
      });
      /* mix preparation and interpretation questions when there are both */
      const longs = U.shuffle(GEN.longFor(spec.topics)), kind = id => FR.long.find(d => d.id === id).kind;
      const chosen = [];
      while (chosen.length < spec.c && longs.length) {
        const i = longs.findIndex(id => !chosen.some(x => kind(x) === kind(id)));
        chosen.push(longs.splice(i < 0 ? 0 : i, 1)[0]);
      }
      chosen.sort((a, b) => (kind(a) === kind(b) ? 0 : kind(a) === 'prep' ? -1 : 1)).forEach((id, n) => items.push({ sec: 'C', long: true, n: n + 1, q: FR.makeLong(id), typed: {} }));
      return { code: GEN.encode(spec, seed), spec, items, max: items.reduce((x, it) => x + (it.long ? 20 : 2), 0), minutes: spec.timed ? GEN.minutes(spec) : 0 };
    });
  };

  /* ---------- Ready-made requests ---------- */
  const all = () => GEN.allTopics();
  const part = letter => all().filter(id => id[0] === letter);
  GEN.presets = [
    { id: 'quick', name: T('Quick quiz', 'Kiểm tra nhanh'), note: T('10 questions, no clock', '10 câu, không tính giờ'), spec: () => ({ topics: all(), a: 10, b: 0, c: 0, timed: false }) },
    { id: 'secA', name: T('Section A', 'Section A'), note: T('15 single questions', '15 câu đơn'), spec: () => ({ topics: all(), a: 15, b: 0, c: 0, timed: true }) },
    { id: 'secB', name: T('Section B', 'Section B'), note: T('3 cases of 5', '3 tình huống × 5 câu'), spec: () => ({ topics: all(), a: 0, b: 3, c: 0, timed: true }) },
    { id: 'secC', name: T('Section C', 'Section C'), note: T('2 long questions', '2 câu dài'), spec: () => ({ topics: all(), a: 0, b: 0, c: 2, timed: true }) },
    { id: 'mid', name: T('Mid-course test', 'Kiểm tra giữa khóa'), note: T('Parts A and B', 'Phần A và B'), spec: () => ({ topics: part('A').concat(part('B')), a: 15, b: 2, c: 1, timed: true }) },
    { id: 'mock', name: T('Full mock exam', 'Đề thi thử đầy đủ'), note: T('A, B and C · 100 marks · 3 hours', 'A, B, C · 100 điểm · 3 giờ'), spec: () => ({ topics: all(), a: 15, b: 3, c: 2, timed: true }) }
  ];

  /* ---------- New client engagements (a week of tasks and a committee meeting) ---------- */
  const FIRST = ['Blue Harbor', 'Golden Rice', 'North Peak', 'Lotus Field', 'Silver Crane', 'Green Valley', 'Amber Coast', 'Iron Bridge', 'White Cloud', 'Cedar Hill', 'Coral Bay', 'Morning Star', 'Bamboo Grove', 'Stone River'];
  const LINES = [['Foods', 'Food processing', 'Chế biến thực phẩm'], ['Logistics', 'Freight and warehousing', 'Vận tải và kho bãi'], ['Textiles', 'Garment maker', 'May mặc'], ['Energy', 'Renewable energy', 'Năng lượng tái tạo'], ['Pharma', 'Pharmaceuticals', 'Dược phẩm'], ['Homes', 'Property developer', 'Phát triển bất động sản'], ['Digital', 'Software services', 'Dịch vụ phần mềm'], ['Motors', 'Vehicle dealer', 'Đại lý xe'], ['Hotels', 'Hotel operator', 'Vận hành khách sạn'], ['Farms', 'Agriculture', 'Nông nghiệp']];
  const COLORS = ['#b4552d', '#2d6a8f', '#4f7a3a', '#7a4c8f', '#8f6b1f', '#1f7a72', '#8f2f55'];
  GEN.client = function (groupId, contacts, taken = [], seed = newSeed()) {
    return GEN.seeded(seed, () => {
      const g = GEN.groups.find(x => x.id === groupId) || U.pick(GEN.groups);
      const free = FIRST.filter(n => !taken.some(t => t.startsWith(n)));
      const first = U.pick(free.length ? free : FIRST), line = U.pick(LINES);
      const topics = U.shuffle(g.topics).slice(0, 3).sort((a, b) => g.topics.indexOf(a) - g.topics.indexOf(b));
      const names = f => topics.map(id => f(FR.topics[id].name)).join(', ');
      return {
        id: 'gen' + seed.toString(36), gen: true, ready: true, group: g.id, name: `${first} ${line[0]} Co`, short: first, color: U.pick(COLORS),
        mark: first.split(' ').map(w => w[0]).join(''), contact: U.pick(contacts), topics, case: g.case,
        part: g.name, industry: T(line[1], line[2]),
        brief: T(`A new engagement. Focus this week: ${names(FR.en)}.`, `Khách hàng mới. Trọng tâm tuần này: ${names(FR.vi)}.`)
      };
    });
  };
})();
