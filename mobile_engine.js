(function () {
  'use strict';

  const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
  const JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const CHO_I = Object.fromEntries(CHO.map((c, i) => [c, i]));
  const JUNG_I = Object.fromEntries(JUNG.map((v, i) => [v, i]));
  const JONG_I = Object.fromEntries(JONG.map((j, i) => [j, i]));

  const DOUBLE_JONG = {
    'ㄳ':['ㄱ','ㅆ'],'ㄵ':['ㄴ','ㅈ'],'ㄶ':['ㄴ','ㅎ'],'ㄺ':['ㄹ','ㄱ'],'ㄻ':['ㄹ','ㅁ'],
    'ㄼ':['ㄹ','ㅂ'],'ㄽ':['ㄹ','ㅆ'],'ㄾ':['ㄹ','ㅌ'],'ㄿ':['ㄹ','ㅍ'],'ㅀ':['ㄹ','ㅎ'],'ㅄ':['ㅂ','ㅆ']
  };
  const CODA_REP = {
    '':'','ㄱ':'ㄱ','ㄲ':'ㄱ','ㅋ':'ㄱ','ㄳ':'ㄱ','ㄺ':'ㄱ','ㄴ':'ㄴ','ㄵ':'ㄴ','ㄶ':'ㄴ',
    'ㄷ':'ㄷ','ㅅ':'ㄷ','ㅆ':'ㄷ','ㅈ':'ㄷ','ㅊ':'ㄷ','ㅌ':'ㄷ','ㅎ':'ㄷ',
    'ㄹ':'ㄹ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㅀ':'ㄹ','ㅁ':'ㅁ','ㄻ':'ㅁ',
    'ㅂ':'ㅂ','ㅍ':'ㅂ','ㅄ':'ㅂ','ㄿ':'ㅂ','ㅇ':'ㅇ'
  };
  const ASPIRATE = { 'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅂ':'ㅍ','ㅈ':'ㅊ' };
  const TENSE = { 'ㄱ':'ㄲ','ㄷ':'ㄸ','ㅂ':'ㅃ','ㅅ':'ㅆ','ㅈ':'ㅉ' };

  const VOWEL_SIM = {
    'ㅐ|ㅔ':0.99,'ㅒ|ㅖ':0.99,'ㅙ|ㅚ':0.97,'ㅙ|ㅞ':0.97,'ㅚ|ㅞ':0.97,
    'ㅔ|ㅢ':0.86,'ㅐ|ㅢ':0.84,'ㅡ|ㅢ':0.68,'ㅣ|ㅢ':0.62,
    'ㅏ|ㅑ':0.80,'ㅓ|ㅕ':0.80,'ㅗ|ㅛ':0.80,'ㅜ|ㅠ':0.80,'ㅐ|ㅒ':0.82,'ㅔ|ㅖ':0.82,
    'ㅏ|ㅘ':0.84,'ㅓ|ㅝ':0.84,'ㅕ|ㅝ':0.76,'ㅣ|ㅟ':0.82,
    'ㅏ|ㅓ':0.72,'ㅑ|ㅕ':0.70,'ㅘ|ㅝ':0.72,'ㅣ|ㅕ':0.56,'ㅣ|ㅑ':0.54,
    'ㅡ|ㅓ':0.68,'ㅡ|ㅜ':0.68,'ㅗ|ㅜ':0.66,'ㅐ|ㅏ':0.68,'ㅔ|ㅓ':0.68
  };
  const CODA_GRP = { '':'open','ㄴ':'nasal','ㅁ':'nasal','ㅇ':'nasal','ㄹ':'liquid','ㄱ':'stop','ㄷ':'stop','ㅂ':'stop' };
  const CHO_GRP = {
    'ㄱ':'velar','ㄲ':'velar','ㅋ':'velar','ㄷ':'alveolar','ㄸ':'alveolar','ㅌ':'alveolar',
    'ㅂ':'labial','ㅃ':'labial','ㅍ':'labial','ㅅ':'fricative','ㅆ':'fricative',
    'ㅈ':'affricate','ㅉ':'affricate','ㅊ':'affricate','ㄴ':'nasal','ㅁ':'nasal','ㄹ':'liquid','ㅇ':'glottal','ㅎ':'glottal'
  };
  const B_IRREG = new Set('그립다 외롭다 무섭다 두렵다 어렵다 쉽다 가깝다 가볍다 무겁다 차갑다 뜨겁다 반갑다 고맙다 아쉽다 부럽다 괴롭다 즐겁다 귀엽다 아름답다 곱다 춥다 덥다 눕다 돕다 굽다 줍다 어둡다 서럽다 자유롭다 향기롭다 부드럽다 자연스럽다 눈부시다'.split(' '));
  const D_IRREG = new Set('걷다 듣다 묻다 깨닫다 싣다 붇다'.split(' '));
  const S_IRREG = new Set('잇다 짓다 붓다 긋다 낫다 젓다'.split(' '));
  const REU_IRREG = new Set('모르다 부르다 흐르다 오르다 고르다 다르다 빠르다 마르다 자르다 누르다 기르다 이르다 서두르다 머무르다'.split(' '));
  const BAN_WORDS = new Set(['팔팔']);
  const NICHE_RARE_V39 = new Set('매너티 해넘이 바지걸이 우파루파 개복치 상괭이 후투티 오리너구리 프레리독 만타가오리 말미잘 불가사리 알바트로스 스라소니 왈라비 웜뱃 도롱뇽 두더지 버팔로 가젤 펠리컨 모란앵무 왕관앵무 범고래 혹등고래 벨루가 백상아리 고래상어 흰동가리 장수하늘소 게코 이구아나 성게 해삼 카피바라 친칠라 기니피그 페럿 족제비 오소리 뱁새 딱따구리'.split(' '));
  const EXTRA_CURATED_SIMILAR_V39 = {
    '배터리': { '갤러리':95,'대머리':93,'테라피':91,'메모리':89,'패밀리':88,'메아리':87,'제자리':86,'에너지':85,'개나리':84,'개구리':83,'멜로디':82,'레시피':82,'캐리어':81,'캐릭터':80 },
    '대머리': { '배터리':93,'갤러리':92,'메아리':90,'제자리':89,'개나리':88,'개구리':87,'테라피':86,'메모리':85,'패밀리':84,'목소리':83,'잔소리':82,'세월이':81 },
    '체리': { '젤리':95,'베리':94,'케미':91,'데뷔':90,'제비':90,'예비':89,'대비':88,'페리':86,'헤매':82,'설레':81,'매력':80 }
  };
  const AWKWARD_GEN_ENDINGS = ['나', '까', '라', '마'];

  const PARTICLE_SPECS = [
    ['만의','adnominal','관형격 (-만의)'],['안의','adnominal','관형격 (-안의)'],['속의','adnominal','관형격 (-속의)'],
    ['밖의','adnominal','관형격 (-밖의)'],['위의','adnominal','관형격 (-위의)'],['앞의','adnominal','관형격 (-앞의)'],
    ['뒤의','adnominal','관형격 (-뒤의)'],['곁의','adnominal','관형격 (-곁의)'],['끝의','adnominal','관형격 (-끝의)'],
    ['밤의','adnominal','관형격 (-밤의)'],['날의','adnominal','관형격 (-날의)'],['말의','adnominal','관형격 (-말의)'],
    ['맘의','adnominal','관형격 (-맘의)'],['처럼','adverbial','부사격 (-처럼)'],['만큼','adverbial','부사격 (-만큼)'],
    ['까지','adverbial','보조사 (-까지)'],['부터','adverbial','보조사 (-부터)'],['에서','adverbial','부사격 (-에서)'],
    ['으로','adverbial','부사격 (-으로)'],['에게','adverbial','부사격 (-에게)'],['없이','adverbial','부사형 (-없이)'],
    ['대로','adverbial','보조사 (-대로)'],['마다','adverbial','보조사 (-마다)'],['조차','adverbial','보조사 (-조차)'],
    ['마저','adverbial','보조사 (-마저)'],['의','adnominal','관형격 (-의)']
  ];
  const ADNOM_TAILS = ['만의','안의','맘의','말의','밤의','밖의','앞의','날의','방의','속의','곁의','끝의','위의','삶의','낮의','달의'];
  const ADVERB_TAILS = ['처럼','만큼','까지','부터','에서','으로','에게','없이','대로','마다','조차','마저'];
  const ADNOM_VERBS = '우려하 그리하 이해하 기억하 사랑하 유지하 유리하 무리하 수리하 정리하 바라보 기다리 어울리 머무르 서두르 돌아보 지나가 다가오 밀려오 스며들 비워내 지워내 피워내 이겨내 지켜내 누려가 오래가 흘러가 살아가 걸어가'.split(' ');
  const DOMAIN_COMPAT = {
    '자연·계절':'nature','빛·색·소리':'nature','감정·내면':'lyric','추상·사고':'lyric',
    '시간·공간':'timespace','발화·관계':'human','신체·감각':'sensory','음식·미각':'food',
    '일상·사물':'daily','도시·생활':'daily'
  };

  const extractPure = (t) => String(t || '').replace(/[^가-힣]/g, '');
  const cleanSpaces = (t) => String(t || '').replace(/[^가-힣\s]/g, '').replace(/\s+/g, ' ').trim();

  function decomposeChar(ch) {
    if (!ch) return null;
    const code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return null;
    const o = code - 0xAC00;
    return { cho: CHO[Math.floor(o / 588)], jung: JUNG[Math.floor((o % 588) / 28)], jong: JONG[o % 28] };
  }
  function composeChar(cho, jung, jong) {
    const ci = CHO_I[cho], ji = JUNG_I[jung], ki = JONG_I[jong || ''] ?? 0;
    if (ci === undefined || ji === undefined) return '';
    return String.fromCharCode(0xAC00 + ci * 588 + ji * 28 + ki);
  }
  function decomposeWord(w) {
    const p = extractPure(w), out = [];
    for (let i = 0; i < p.length; i++) { const d = decomposeChar(p[i]); if (d) out.push(d); }
    return out;
  }
  function toPron(word) {
    const syls = decomposeWord(word);
    if (!syls.length) return '';
    for (let i = 0; i < syls.length - 1; i++) {
      const cur = syls[i], nxt = syls[i + 1];
      if (!cur.jong) continue;
      if ((cur.jong === 'ㅎ' || cur.jong === 'ㄶ' || cur.jong === 'ㅀ') && nxt.cho === 'ㅇ') {
        cur.jong = cur.jong === 'ㅎ' ? '' : (cur.jong === 'ㄶ' ? 'ㄴ' : 'ㄹ'); continue;
      }
      if ((cur.jong === 'ㅎ' || cur.jong === 'ㄶ' || cur.jong === 'ㅀ') && ASPIRATE[nxt.cho]) {
        nxt.cho = ASPIRATE[nxt.cho];
        cur.jong = cur.jong === 'ㅎ' ? '' : (cur.jong === 'ㄶ' ? 'ㄴ' : 'ㄹ'); continue;
      }
      if (nxt.cho === 'ㅎ' && ASPIRATE[CODA_REP[cur.jong]]) {
        nxt.cho = ASPIRATE[CODA_REP[cur.jong]];
        cur.jong = (cur.jong === 'ㄺ' || cur.jong === 'ㄼ') ? 'ㄹ' : ''; continue;
      }
      if ((cur.jong === 'ㄷ' || cur.jong === 'ㅌ') && nxt.cho === 'ㅇ' && (nxt.jung === 'ㅣ' || nxt.jung === 'ㅕ')) {
        nxt.cho = cur.jong === 'ㄷ' ? 'ㅈ' : 'ㅊ'; cur.jong = ''; continue;
      }
      if (nxt.cho === 'ㅇ' && cur.jong !== 'ㅇ') {
        if (DOUBLE_JONG[cur.jong]) { const [s, m] = DOUBLE_JONG[cur.jong]; cur.jong = s; nxt.cho = m; }
        else { nxt.cho = cur.jong; cur.jong = ''; }
        continue;
      }
      if (cur.jong === 'ㄴ' && nxt.cho === 'ㄹ') { cur.jong = 'ㄹ'; continue; }
      if ((cur.jong === 'ㄹ' || cur.jong === 'ㅀ' || cur.jong === 'ㄾ') && nxt.cho === 'ㄴ') { cur.jong = 'ㄹ'; nxt.cho = 'ㄹ'; continue; }
      const rep = CODA_REP[cur.jong];
      if ((nxt.cho === 'ㄴ' || nxt.cho === 'ㅁ') && (rep === 'ㄱ' || rep === 'ㄷ' || rep === 'ㅂ')) {
        cur.jong = rep === 'ㄱ' ? 'ㅇ' : (rep === 'ㄷ' ? 'ㄴ' : 'ㅁ'); continue;
      }
      if ((rep === 'ㅁ' || rep === 'ㅇ') && nxt.cho === 'ㄹ') { nxt.cho = 'ㄴ'; continue; }
      if ((rep === 'ㄱ' || rep === 'ㄷ' || rep === 'ㅂ') && TENSE[nxt.cho]) { cur.jong = rep; nxt.cho = TENSE[nxt.cho]; continue; }
    }
    for (let i = 0; i < syls.length; i++) {
      if (syls[i].jong && CODA_REP[syls[i].jong] !== syls[i].jong) syls[i].jong = CODA_REP[syls[i].jong];
    }
    return syls.map((s) => composeChar(s.cho, s.jung, s.jong)).join('');
  }

  function getVowels(p) { return decomposeWord(p).map((s) => s.jung).join(''); }
  function getCho(w) { return decomposeWord(w).map((s) => s.cho).join(''); }
  function hasBatchim(w) { const s = decomposeWord(w); return s.length ? s[s.length - 1].jong !== '' : false; }
  function hasRieul(w) { const s = decomposeWord(w); return s.length ? s[s.length - 1].jong === 'ㄹ' : false; }
  function attachP(w, pair) {
    const b = hasBatchim(w);
    const m = { '이/가': b?'이':'가', '을/를': b?'을':'를', '은/는': b?'은':'는', '과/와': b?'과':'와', '으로/로': (!b||hasRieul(w))?'로':'으로' };
    return w + (m[pair] || '');
  }

  function vSim(a, b) { return a === b ? 1.0 : (VOWEL_SIM[a+'|'+b] ?? VOWEL_SIM[b+'|'+a] ?? 0.25); }
  function jSim(a, b) {
    if (a === b) return 1.0;
    const g1 = CODA_GRP[a] || 'o', g2 = CODA_GRP[b] || 'o';
    if (g1 === g2) return 0.82;
    if ((g1==='nasal'&&g2==='liquid')||(g1==='liquid'&&g2==='nasal')) return 0.72;
    if ((g1==='open'&&(g2==='nasal'||g2==='liquid'))||(g2==='open'&&(g1==='nasal'||g1==='liquid'))) return 0.58;
    if (g1==='open'||g2==='open') return 0.40;
    return 0.48;
  }
  function cSim(a, b) {
    if (a === b) return 1.0;
    const g1 = CHO_GRP[a] || 'o', g2 = CHO_GRP[b] || 'o';
    if (g1 === g2) return 0.78;
    if ((g1==='nasal'&&g2==='liquid')||(g1==='liquid'&&g2==='nasal')) return 0.68;
    if ((g1==='fricative'&&g2==='affricate')||(g1==='affricate'&&g2==='fricative')) return 0.65;
    if (g1==='glottal'||g2==='glottal') return 0.52;
    return 0.36;
  }
  function sylSim(a, b) { return vSim(a.jung, b.jung)*0.52 + jSim(a.jong, b.jong)*0.24 + cSim(a.cho, b.cho)*0.24; }
  function compatVowels(v) { return JUNG.filter((x) => vSim(v, x) >= 0.62); }

  function calcPronSim(sylsA, sylsB) {
    if (!sylsA.length || !sylsB.length) return 0;
    const diff = Math.abs(sylsA.length - sylsB.length);
    if (diff > 1) return 0;
    if (diff === 0) {
      const n = sylsA.length;
      let tot = 0, wSum = 0, choMis = 0, exactCho = 0, closeCho = 0, closeCoda = 0, exactV = 0, vSum = 0;
      for (let i = 0; i < n; i++) {
        const sa = sylsA[i], sb = sylsB[i];
        const w = i === n - 1 ? 1.40 : 1.0;
        tot += sylSim(sa, sb) * w; wSum += w;
        const cs = cSim(sa.cho, sb.cho), vs = vSim(sa.jung, sb.jung), js = jSim(sa.jong, sb.jong);
        vSum += vs;
        if (sa.jung === sb.jung) exactV++;
        if (sa.cho === sb.cho) exactCho++;
        if (cs >= 0.78) closeCho++;
        if (cs < 0.65) choMis++;
        if (js >= 0.80) closeCoda++;
      }
      let score = (tot / wSum) * 100.0;
      const avgV = vSum / n;
      const lastV = vSim(sylsA[n-1].jung, sylsB[n-1].jung);
      const lastC = cSim(sylsA[n-1].cho, sylsB[n-1].cho);
      const lastJ = jSim(sylsA[n-1].jong, sylsB[n-1].jong);
      const firstC = cSim(sylsA[0].cho, sylsB[0].cho);

      if (n >= 2 && avgV >= 0.66) {
        if (exactCho === n && closeCoda === n) score += 7.5;
        else if (closeCho === n && closeCoda === n) score += 5.0;
        else if (exactCho >= n - 1 && closeCoda >= n - 1 && n >= 3 && avgV >= 0.72) score += 3.0;
      }
      if (n >= 3 && exactV === n && lastJ >= 0.80) {
        if (firstC >= 0.78) score += 5.5;
        else if (choMis < n) score += 2.5;
        else score -= 3.5;
      }
      if (lastV < 0.65) {
        let pen = (0.65 - lastV) * 32.0 + 3.0;
        if (lastC === 1.0 && lastV >= 0.58) pen *= 0.6;
        score -= pen;
      }
      if (n >= 3 && choMis >= n - 1 && exactV < n) score -= 6.5;
      return Math.max(0, Math.min(99, Math.round(score)));
    }
    const shorter = sylsA.length < sylsB.length ? sylsA : sylsB;
    const longer = sylsA.length < sylsB.length ? sylsB : sylsA;
    let rTot = 0;
    for (let i = 0; i < shorter.length; i++) rTot += sylSim(shorter[i], longer[i + 1]);
    const rScore = (rTot / shorter.length) * 90.0;
    let eScore = 0;
    if (shorter.length >= 2) {
      let eTot = sylSim(shorter[0], longer[0]) * 1.05, eW = 1.05;
      for (let i = 1; i < shorter.length; i++) {
        const w = i === shorter.length - 1 ? 1.35 : 1.0;
        eTot += sylSim(shorter[i], longer[i + 1]) * w; eW += w;
      }
      eScore = (eTot / eW) * 81.0;
    }
    let best = Math.max(rScore, eScore);
    const lv = vSim(shorter[shorter.length-1].jung, longer[longer.length-1].jung);
    if (lv < 0.65) best -= (0.65 - lv) * 28.0;
    return Math.max(0, Math.min(99, Math.round(best)));
  }

  function isCompound(tw, tp, cw, cp) {
    if (!tw || !cw || tw === cw) return false;
    if (cw.includes(tw) || tw.includes(cw)) return true;
    if (tw.length >= 2 && cw.length >= 2 && (cp.includes(tp) || tp.includes(cp))) return true;
    return false;
  }

  /* =========================================================================
   * 대용량 69,000+ 모바일 사전 인덱스 로딩 & v3.7 검색 엔진
   * ========================================================================= */
  const DB = {
    ready: false,
    loading: true,
    wordCount: 0,
    domains: [],
    roles: [],
    curatedSimilar: {},
    curatedLyrics: {},
    inflectionCurated: {},
    coreLemmas: [],
    phraseModHeads: new Set(),
    nonLyricProper: new Set(),
    wordMap: new Map(),
    byVowels: new Map(),
    byCho: new Map(),
    byEndPron: new Map(),
    byLenLastV: new Map(),
    inflectionMap: new Map()
  };

  function addEntryToIndex(obj) {
    if (DB.wordMap.has(obj.word)) return;
    DB.wordMap.set(obj.word, obj);
    const pushMap = (m, k) => {
      let arr = m.get(k);
      if (!arr) { arr = []; m.set(k, arr); }
      arr.push(obj);
    };
    pushMap(DB.byVowels, obj.vowels);
    pushMap(DB.byCho, obj.cho);
    pushMap(DB.byEndPron, obj.endPron);
    pushMap(DB.byLenLastV, obj.len + '|' + obj.lastV);
  }

  function makeAeo(lemma) {
    if (!lemma.endsWith('다') || lemma.length < 2) return '';
    const stem = lemma.slice(0, -1), lastCh = stem[stem.length - 1], pre = stem.slice(0, -1);
    const d = decomposeChar(lastCh);
    if (!d) return '';
    if (lastCh === '하') return pre + '해';
    if (REU_IRREG.has(lemma) && lastCh === '르' && pre) {
      const pd = decomposeChar(pre[pre.length - 1]);
      if (pd) return pre.slice(0, -1) + composeChar(pd.cho, pd.jung, 'ㄹ') + ((pd.jung === 'ㅏ' || pd.jung === 'ㅗ') ? '라' : '러');
    }
    if (B_IRREG.has(lemma) && d.jong === 'ㅂ') return pre + composeChar(d.cho, d.jung, '') + ((lemma === '돕다' || lemma === '곱다') ? '와' : '워');
    if (D_IRREG.has(lemma) && d.jong === 'ㄷ') return pre + composeChar(d.cho, d.jung, 'ㄹ') + ((d.jung === 'ㅏ' || d.jung === 'ㅗ') ? '아' : '어');
    if (S_IRREG.has(lemma) && d.jong === 'ㅅ') return pre + composeChar(d.cho, d.jung, '') + ((d.jung === 'ㅏ' || d.jung === 'ㅗ') ? '아' : '어');
    if (!d.jong) {
      if ('ㅏㅓㅐㅔ'.includes(d.jung)) return stem;
      if (d.jung === 'ㅗ') return pre + composeChar(d.cho, 'ㅘ', '');
      if (d.jung === 'ㅜ') return pre + composeChar(d.cho, 'ㅝ', '');
      if (d.jung === 'ㅣ') return pre + composeChar(d.cho, 'ㅕ', '');
      if (d.jung === 'ㅡ') {
        let br = false;
        if (pre) { const pd = decomposeChar(pre[pre.length - 1]); if (pd && (pd.jung === 'ㅏ' || pd.jung === 'ㅗ')) br = true; }
        return pre + composeChar(d.cho, br ? 'ㅏ' : 'ㅓ', '');
      }
      if (d.jung === 'ㅚ') return pre + composeChar(d.cho, 'ㅙ', '');
    }
    return stem + ((d.jung === 'ㅏ' || d.jung === 'ㅗ') ? '아' : '어');
  }
  function pastSs(aeo) {
    if (!aeo) return '';
    const d = decomposeChar(aeo[aeo.length - 1]);
    return (d && !d.jong) ? aeo.slice(0, -1) + composeChar(d.cho, d.jung, 'ㅆ') : '';
  }
  function adnom(lemma, j) {
    const stem = lemma.slice(0, -1), d = decomposeChar(stem[stem.length - 1]);
    if (!d) return '';
    if (B_IRREG.has(lemma) && d.jong === 'ㅂ') return stem.slice(0, -1) + composeChar(d.cho, d.jung, '') + composeChar('ㅇ', 'ㅜ', j);
    if (d.jong === 'ㄹ' || !d.jong) return stem.slice(0, -1) + composeChar(d.cho, d.jung, j);
    return stem + composeChar('ㅇ', 'ㅡ', j);
  }
  function conj(lemma, ek) {
    const stem = lemma.slice(0, -1), aeo = makeAeo(lemma), past = pastSs(aeo);
    switch (ek) {
      case 'past_deon': return past ? past + '던' : '';
      case 'past_eo': return past ? past + '어' : '';
      case 'past_eul_ttae': return past ? past + '을때' : '';
      case 'past_neunde': return past ? past + '는데' : '';
      case 'adnom_n': return adnom(lemma, 'ㄴ');
      case 'adnom_l': return adnom(lemma, 'ㄹ');
      case 'adnom_neun': {
        const d = decomposeChar(stem[stem.length - 1]);
        return (d && d.jong === 'ㄹ') ? stem.slice(0, -1) + composeChar(d.cho, d.jung, '') + '는' : stem + '는';
      }
      case 'deon': return stem + '던';
      case 'aeo_seo': return aeo ? aeo + '서' : '';
      case 'go': return stem + '고';
      case 'myeo': return stem + (hasBatchim(stem) && !hasRieul(stem) ? '으며' : '며');
      case 'myeonseo': return stem + (hasBatchim(stem) && !hasRieul(stem) ? '으면서' : '면서');
      case 'jiman': return stem + '지만';
      case 'neunde': return stem + '는데';
      case 'nikka': return stem + (hasBatchim(stem) && !hasRieul(stem) ? '으니까' : '니까');
      case 'myeon': return stem + (hasBatchim(stem) && !hasRieul(stem) ? '으면' : '면');
      case 'aux_naen': return aeo ? aeo + '낸' : '';
      case 'aux_nan': return aeo ? aeo + '난' : '';
      case 'aux_dun': return aeo ? aeo + '둔' : '';
      case 'aux_jun': return aeo ? aeo + '준' : '';
      default: return '';
    }
  }

  function buildInflectionMap() {
    const specs = [
      ['past_deon','-았던/었던','adnominal'],['past_eo','-았어/었어','predicative'],
      ['past_eul_ttae','-았을때/었을때','connective'],['past_neunde','-았는데/었는데','connective'],
      ['adnom_n','-ㄴ/은','adnominal'],['adnom_l','-ㄹ/을','adnominal'],
      ['adnom_neun','-는','adnominal'],['deon','-던','adnominal'],
      ['aeo_seo','-아서/어서','connective'],['go','-고','connective'],
      ['myeo','-(으)며','connective'],['myeonseo','-(으)면서','connective'],
      ['jiman','-지만','connective'],['neunde','-는데','connective'],
      ['nikka','-(으)니까','connective'],['myeon','-(으)면','connective'],
      ['aux_naen','-아낸/어낸','adnominal'],['aux_nan','-아난/어난','adnominal'],
      ['aux_dun','-아둔/어둔','adnominal'],['aux_jun','-아준/어준','adnominal']
    ];
    for (const lem of DB.coreLemmas) {
      for (const [ek, el, mt] of specs) {
        const f = conj(lem, ek);
        if (f && f.length >= 2 && !DB.inflectionMap.has(f)) {
          DB.inflectionMap.set(f, { form: f, lemma: lem, endingKey: ek, endingLabel: el, morphType: mt });
        }
      }
    }
  }

  function analyzeInflection(pure) {
    if (!pure || pure.length < 2) return null;
    const e = DB.wordMap.get(pure);
    if (e && !e.isGen && !e.isIc && !e.isMm && e.domain !== '발화·관계') return null;
    if (DB.inflectionMap.has(pure)) return DB.inflectionMap.get(pure);
    const rules = [
      [/^(.+)([가-힣])을때$/, 'past_eul_ttae', '-았을때/었을때', 'connective', true],
      [/^(.+)([가-힣])던$/, 'past_deon', '-았던/었던', 'adnominal', true],
      [/^(.+)([가-힣])어$/, 'past_eo', '-았어/었어', 'predicative', true],
      [/^(.+)([가-힣])는데$/, 'past_neunde', '-았는데/었는데', 'connective', true],
      [/^(.+)낸$/, 'aux_naen', '-아낸/어낸', 'adnominal', false],
      [/^(.+)난$/, 'aux_nan', '-아난/어난', 'adnominal', false],
      [/^(.+)둔$/, 'aux_dun', '-아둔/어둔', 'adnominal', false],
      [/^(.+)준$/, 'aux_jun', '-아준/어준', 'adnominal', false],
      [/^(.+)면서$/, 'myeonseo', '-(으)면서', 'connective', false],
      [/^(.+)니까$/, 'nikka', '-(으)니까', 'connective', false],
      [/^(.+)지만$/, 'jiman', '-지만', 'connective', false],
      [/^(.+)는데$/, 'neunde', '-는데', 'connective', false],
      [/^(.+)던$/, 'deon', '-던', 'adnominal', false],
      [/^(.+)는$/, 'adnom_neun', '-는', 'adnominal', false],
      [/^(.+)며$/, 'myeo', '-(으)며', 'connective', false],
      [/^(.+)면$/, 'myeon', '-(으)면', 'connective', false],
      [/^(.+)고$/, 'go', '-고', 'connective', false]
    ];
    for (const [re, ek, el, mt, chk] of rules) {
      const m = pure.match(re);
      if (!m) continue;
      if (chk) {
        const d = decomposeChar(m[2]);
        if (!d || d.jong !== 'ㅆ') continue;
        const lem = m[2] === '했' ? (m[1] + '하다') : (m[1] + composeChar(d.cho, d.jung, '') + '다');
        return { form: pure, lemma: lem, endingKey: ek, endingLabel: el, morphType: mt };
      }
      const lmap = { aux_naen: '내다', aux_nan: '나다', aux_dun: '두다', aux_jun: '주다' };
      return { form: pure, lemma: m[1] + (lmap[ek] || '다'), endingKey: ek, endingLabel: el, morphType: mt };
    }
    return null;
  }

  function analyzeParticle(pure) {
    if (!pure || pure.length < 3) return null;
    if (pure !== '우리만의' && pure !== '우리안의') {
      const e = DB.wordMap.get(pure);
      if (e && !e.isGen && e.domain !== '추천 라임') return null;
    }
    const common = new Set('우리 둘이 너 나 그 서로 혼자 모든 오늘 어제 내일 그날 이밤 그밤 세상 마음 기억 사랑 시간 순간 계절 하루 여름 겨울'.split(' '));
    for (const [suf, role, label] of PARTICLE_SPECS) {
      if (!pure.endsWith(suf)) continue;
      const stem = pure.slice(0, -suf.length);
      if (!stem || (suf.length === 1 && stem.length < 2)) continue;
      if (common.has(stem) || (stem.length >= 2 && DB.wordMap.has(stem))) {
        return { form: pure, lemma: stem, stem, suffix: suf, role, endingKey: 'particle_' + role, endingLabel: label, morphType: role };
      }
    }
    return null;
  }

  function getFastCandidates(pron, lens, noGen, targetWord) {
    const tv = getVowels(pron);
    if (!tv) return [];
    const tLen = pron.length;
    const compat = compatVowels(tv[tv.length - 1]);
    const merged = new Map();
    const take = (arr, limit) => {
      if (!arr) return;
      let added = 0;
      for (let i = 0; i < arr.length && added < limit; i++) {
        const o = arr[i];
        if (noGen && o.isGen) continue;
        if (!merged.has(o.word)) { merged.set(o.word, o); added++; }
      }
    };
    take(DB.byVowels.get(tv), 1000);
    const ck1 = getCho(targetWord), ck2 = getCho(pron);
    if (ck1) take(DB.byCho.get(ck1), 600);
    if (ck2 && ck2 !== ck1) take(DB.byCho.get(ck2), 600);
    const endArr = DB.byEndPron.get(pron[pron.length - 1]);
    if (endArr) {
      const lenSet = new Set(lens);
      let c = 0;
      for (let i = 0; i < endArr.length && c < 900; i++) {
        const o = endArr[i];
        if (noGen && o.isGen) continue;
        if (lenSet.has(o.len) && !merged.has(o.word)) { merged.set(o.word, o); c++; }
      }
    }
    for (const v of compat) take(DB.byLenLastV.get(tLen + '|' + v), Math.floor(2400 / compat.length));
    for (const n of lens) {
      if (n === tLen) continue;
      for (const v of compat) take(DB.byLenLastV.get(n + '|' + v), Math.floor(1100 / compat.length));
    }
    return Array.from(merged.values());
  }

  function findSimilarRhymes(word, minScore, opts) {
    opts = opts || {};
    minScore = minScore || 70;
    const pure = extractPure(word), pron = toPron(pure), tSyls = decomposeWord(pron);
    if (!tSyls.length) return [];

    const curated = Object.assign({}, DB.curatedSimilar[pure] || {}, EXTRA_CURATED_SIMILAR_V39[pure] || {});
    const lens = [tSyls.length, tSyls.length + 1];
    if (tSyls.length > 2) lens.push(tSyls.length - 1);
    const cands = getFastCandidates(pron, lens, Boolean(opts.noGenerated), pure);

    const creative = [], compounds = [], seen = new Set([pure]);

    for (const [cw, cscore] of Object.entries(curated)) {
      if (seen.has(cw) || BAN_WORDS.has(cw)) continue;
      seen.add(cw);
      const entry = DB.wordMap.get(cw);
      const cp = entry ? entry.pron : toPron(cw);
      const comp = isCompound(pure, pron, cw, cp);
      const item = {
        word: cw, pron: cp, domain: entry ? entry.domain : '추천 라임',
        score: comp ? Math.min(75, Math.max(70, cscore - 14)) : cscore,
        isCurated: true, isCompound: comp, isGenerated: false, priority: 30,
        freqScore: entry ? entry.freq : 5.0, isBuiltin: true
      };
      (comp ? compounds : creative).push(item);
    }

    const preCut = Math.max(62, minScore - 4);
    for (let i = 0; i < cands.length; i++) {
      const cand = cands[i];
      if (seen.has(cand.word) || BAN_WORDS.has(cand.word)) continue;
      const raw = calcPronSim(tSyls, decomposeWord(cand.pron));
      if (raw < preCut) continue;

      const comp = isCompound(pure, pron, cand.word, cand.pron);
      let adj = raw;
      if (!comp) {
        if (cand.isGen) {
          if (AWKWARD_GEN_ENDINGS.some((e) => cand.word.endsWith(e)) && cand.freq < 3.0) adj -= 12.0;
          else adj -= 3.5;
        }
        if (cand.isNnp || DB.nonLyricProper.has(cand.word)) adj -= 13.0;
        if (NICHE_RARE_V39.has(cand.word)) adj -= 12.0;
        if (cand.isBuiltin && !cand.isGen) {
          if (!NICHE_RARE_V39.has(cand.word)) {
            if (cand.freq >= 4.2) adj += 5.0;
            else if (cand.freq >= 3.4) adj += 4.0;
            else if (cand.freq >= 2.6 || cand.freq === 0) adj += 2.0;
            else adj -= 3.0;
          }
        } else {
          if (cand.freq >= 4.5) adj += 2.5;
          else if (cand.freq >= 3.8) adj += 1.0;
          else if (cand.freq >= 3.1) adj += 0.0;
          else if (cand.freq >= 2.3) adj -= 4.0;
          else if (cand.freq > 1.65) adj -= 7.0;
          else adj -= 9.5;
        }
      }
      const finalScore = comp ? Math.min(75, Math.max(0, raw - 14)) : Math.min(99, Math.max(0, Math.round(adj)));
      if (finalScore >= minScore) {
        seen.add(cand.word);
        const item = {
          word: cand.word, pron: cand.pron, domain: cand.domain, score: finalScore,
          isCurated: false, isCompound: comp, isGenerated: cand.isGen,
          priority: cand.prio, freqScore: cand.freq, isBuiltin: cand.isBuiltin && !cand.isGen
        };
        (comp ? compounds : creative).push(item);
      }
    }

    const sortFn = (a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const ca = a.isCurated ? 0 : (a.isBuiltin ? 1 : 2);
      const cb = b.isCurated ? 0 : (b.isBuiltin ? 1 : 2);
      if (ca !== cb) return ca - cb;
      if (a.isGenerated !== b.isGenerated) return a.isGenerated ? 1 : -1;
      if (b.freqScore !== a.freqScore) return b.freqScore - a.freqScore;
      return b.priority - a.priority;
    };
    creative.sort(sortFn);
    compounds.sort(sortFn);
    const lim = opts.limit || 60;
    if (opts.excludeCompounds) return creative.slice(0, lim);
    const maxComp = Math.min(compounds.length, 8);
    return creative.slice(0, Math.max(1, lim - maxComp)).concat(compounds.slice(0, maxComp));
  }

  function findParticleRhymes(pure, pInfo, minScore) {
    const tPron = toPron(pure), tSyls = decomposeWord(tPron);
    const rawMap = new Map();
    for (const [cw, sc] of Object.entries(DB.curatedSimilar[pure] || {})) {
      rawMap.set(cw, { source: '추천 라임', fixed: sc });
    }
    const tails = pInfo.role === 'adnominal' ? ADNOM_TAILS : ADVERB_TAILS;
    for (const t of tails) {
      const c = pInfo.stem + t;
      if (c !== pure && !rawMap.has(c)) rawMap.set(c, { source: '끝표현 치환 (-' + t + ')', boost: 3 });
    }
    const sAlts = findSimilarRhymes(pInfo.stem, 72, { noGenerated: true, excludeCompounds: true, limit: 20 });
    const stems = [...new Set([...sAlts.map((x) => x.word), '둘이','오랜','무리','소리','서로','그리','우리','너와','나와'])];
    for (const st of stems) {
      if (st === pInfo.stem || st.endsWith('다')) continue;
      const c = st + pInfo.suffix;
      if (c !== pure && !rawMap.has(c) && Math.abs(c.length - pure.length) <= 1) {
        rawMap.set(c, { source: '앞단어 치환 (' + st + '+' + pInfo.suffix + ')', boost: 2 });
      }
    }
    if (pInfo.role === 'adnominal') {
      for (const vs of ADNOM_VERBS) {
        const c = vs + '는';
        if (c !== pure && !rawMap.has(c) && Math.abs(c.length - pure.length) <= 1) rawMap.set(c, { source: '관형형 라임', boost: 2 });
      }
    }
    const res = [], seen = new Set([pure]);
    rawMap.forEach((meta, cw) => {
      if (seen.has(cw) || BAN_WORDS.has(cw)) return;
      const cp = toPron(cw);
      const sc = Math.min(99, Math.max(0, meta.fixed !== undefined ? meta.fixed : (calcPronSim(tSyls, decomposeWord(cp)) + (meta.boost || 0))));
      if (sc >= minScore) {
        seen.add(cw);
        res.push({ word: cw, pron: cp, domain: meta.source, score: sc, isCurated: meta.fixed !== undefined, isCompound: false, isGenerated: false });
      }
    });
    for (const r of findSimilarRhymes(pure, Math.max(minScore, 80), { noGenerated: true, excludeCompounds: true, limit: 14 })) {
      if (!seen.has(r.word)) { seen.add(r.word); res.push(r); }
    }
    res.sort((a, b) => (b.score - a.score) || ((b.isCurated?1:0) - (a.isCurated?1:0)));
    return res.slice(0, 48);
  }

  function findInflectedRhymes(pure, mInfo, minScore) {
    const tPron = toPron(pure), tSyls = decomposeWord(tPron), ek = mInfo.endingKey;
    const extStem = (w) => ek === 'past_eul_ttae' ? w.replace(/을때$/, '') : (['past_neunde','myeonseo','nikka','jiman','neunde'].includes(ek) ? w.slice(0, -2) : w.slice(0, -1));
    const tStem = extStem(pure), tStemSyls = decomposeWord(toPron(tStem));
    const tHada = tStem.endsWith('했') || mInfo.lemma.endsWith('하다');
    const tBareSyls = decomposeWord(toPron(tHada ? tStem.replace(/했$/, '') : tStem));

    const cKeys = [ek];
    if (pure.endsWith('낸')) cKeys.push('aux_naen','aux_nan','adnom_n');
    else if (pure.endsWith('난')) cKeys.push('aux_nan','aux_naen','adnom_n');
    else if (pure.endsWith('둔')) cKeys.push('aux_dun','aux_jun');
    else if (pure.endsWith('준')) cKeys.push('aux_jun','aux_dun');

    const rawMap = new Map();
    (DB.inflectionCurated[pure] || []).forEach((w, idx) => rawMap.set(w, { source: '활용 라임', boost: 6 - Math.min(4, Math.floor(idx / 3)) }));
    for (const lem of DB.coreLemmas) {
      for (const ck of cKeys) {
        const f = conj(lem, ck);
        if (!f || f === pure || f.length < 2 || BAN_WORDS.has(f) || Math.abs(f.length - pure.length) > 1) continue;
        if (!rawMap.has(f)) rawMap.set(f, { source: lem + ' 활용', boost: 0 });
      }
    }
    const res = [];
    rawMap.forEach((meta, cw) => {
      const cp = toPron(cw), cSyls = decomposeWord(cp);
      const fullSc = calcPronSim(tSyls, cSyls);
      const cStem = extStem(cw);
      let stemSc = calcPronSim(tStemSyls, decomposeWord(toPron(cStem)));
      if (tHada && cStem.endsWith('했') && tBareSyls.length) {
        const cbSyls = decomposeWord(toPron(cStem.replace(/했$/, '')));
        if (cbSyls.length) {
          const bSim = calcPronSim(tBareSyls, cbSyls), lSim = Math.round(sylSim(tBareSyls[0], cbSyls[0]) * 100);
          stemSc = Math.max(bSim, Math.round(bSim * 0.55 + lSim * 0.45));
        }
      }
      if (pure.length >= 3 && '낸난둔준'.includes(pure[pure.length - 1])) {
        stemSc = calcPronSim(decomposeWord(toPron(pure.slice(0, -1))), decomposeWord(toPron(cw.slice(0, -1))));
      }
      if (stemSc < (meta.boost > 0 ? 54 : 66)) return;
      const comp = isCompound(pure, tPron, cw, cp);
      let sc = Math.round(fullSc * 0.58 + stemSc * 0.42 + meta.boost);
      sc = comp ? Math.min(75, sc - 14) : Math.min(99, sc);
      if (sc >= minScore) res.push({ word: cw, pron: cp, domain: meta.source, score: sc, isCurated: meta.boost > 0, isCompound: comp, isGenerated: false });
    });
    const ex = new Set(res.map((x) => x.word));
    for (const r of findSimilarRhymes(pure, Math.max(minScore, 78), { noGenerated: true, limit: 15 })) {
      if (!ex.has(r.word)) res.push(r);
    }
    res.sort((a, b) => ((a.isCompound?1:0) - (b.isCompound?1:0)) || (b.score - a.score));
    return res.slice(0, 48);
  }

  function detectTwoWordPhrase(cleaned) {
    const parts = cleaned.split(' ').filter(Boolean);
    if (parts.length >= 2) {
      const p1 = extractPure(parts[0]), p2 = extractPure(parts.slice(1).join(''));
      if (p1 && p2) return { part1: p1, part2: p2, display: p1 + ' ' + p2, wasSpaced: true };
    }
    const pure = extractPure(cleaned);
    if (pure.length < 4 || pure.length > 10) return null;
    const direct = DB.wordMap.get(pure);
    if (direct && !direct.isGen) return null;
    if (DB.inflectionMap.has(pure) || analyzeParticle(pure)) return null;

    const isMod = (h) => {
      if (DB.phraseModHeads.has(h)) return true;
      const inf = analyzeInflection(h); if (inf && inf.morphType === 'adnominal') return true;
      const pp = analyzeParticle(h); if (pp && pp.role === 'adnominal') return true;
      const e = DB.wordMap.get(h); return Boolean(e && e.isMm);
    };
    let best = null;
    for (let i = 2; i <= pure.length - 2; i++) {
      const l = pure.slice(0, i), r = pure.slice(i);
      if (!isMod(l)) continue;
      const e2 = DB.wordMap.get(r);
      if (!e2 || e2.isGen) continue;
      const sc = e2.prio + (DB.phraseModHeads.has(l) ? 12 : 8);
      if (!best || sc > best.sc) best = { sc, l, r };
    }
    return best ? { part1: best.l, part2: best.r, display: best.l + ' ' + best.r, wasSpaced: false } : null;
  }

  function validSwap(orig, alt, isFirst, other) {
    if (alt === orig || alt === other) return false;
    if (alt.endsWith('다') && !orig.endsWith('다')) return false;
    if (DB.wordMap.has(isFirst ? (alt + other) : (other + alt))) return true;
    if (DB.curatedSimilar[orig] && DB.curatedSimilar[orig][alt]) return true;
    const eo = DB.wordMap.get(orig), ea = DB.wordMap.get(alt);
    if (ea && ea.freq < 1.8 && !ea.isBuiltin) return false;
    if (isFirst) {
      if (DB.phraseModHeads.has(alt)) return true;
      if (ea && ea.isMm) return true;
      const inf = analyzeInflection(alt); if (inf && inf.morphType === 'adnominal') return true;
    }
    if (eo && ea) {
      const g1 = DOMAIN_COMPAT[eo.domain] || '', g2 = DOMAIN_COMPAT[ea.domain] || '';
      if (g1 && g1 === g2) return true;
      if (!isFirst && g1 === 'timespace' && ['timespace','lyric','human'].includes(g2)) return true;
    }
    return false;
  }

  function findPhraseSwapRhymes(ph, minScore) {
    const strict = Math.max(76, minScore), res = [], seen = new Set([ph.part1 + ' ' + ph.part2]);
    const p1m = analyzeInflection(ph.part1);
    const p1a = p1m ? findInflectedRhymes(ph.part1, p1m, strict) : findSimilarRhymes(ph.part1, strict, { noGenerated: true, excludeCompounds: true, limit: 28 });
    const p2p = toPron(ph.part2);
    for (const a of p1a) {
      if (a.isCompound || !validSwap(ph.part1, a.word, true, ph.part2)) continue;
      const comb = a.word + ' ' + ph.part2;
      if (seen.has(comb)) continue; seen.add(comb);
      res.push({ word: comb, pron: a.pron + ' ' + p2p, domain: '앞단어 치환 (' + ph.part1 + ' → ' + a.word + ')', score: a.score, swapType: 'first', jumpWord: a.word, isCurated: a.isCurated, isCompound: false });
    }
    const p2m = analyzeInflection(ph.part2);
    const p2a = p2m ? findInflectedRhymes(ph.part2, p2m, strict) : findSimilarRhymes(ph.part2, strict, { noGenerated: true, excludeCompounds: true, limit: 28 });
    const p1p = toPron(ph.part1);
    for (const a of p2a) {
      if (a.isCompound || !validSwap(ph.part2, a.word, false, ph.part1)) continue;
      const comb = ph.part1 + ' ' + a.word;
      if (seen.has(comb)) continue; seen.add(comb);
      res.push({ word: comb, pron: p1p + ' ' + a.pron, domain: '뒷단어 치환 (' + ph.part2 + ' → ' + a.word + ')', score: a.score, swapType: 'second', jumpWord: a.word, isCurated: a.isCurated, isCompound: false });
    }
    if (res.length < 8) {
      for (const r of findSimilarRhymes(ph.part1 + ph.part2, minScore, { noGenerated: true, excludeCompounds: true, limit: 15 })) {
        if (!seen.has(r.word)) { seen.add(r.word); res.push(r); }
      }
    }
    res.sort((a, b) => b.score - a.score);
    return res;
  }

  const PRONOUN_WE_V38 = new Set('우리 저희 너희 그들 서로 모두 둘 다같이'.split(' '));
  const PRONOUN_SELF_V38 = new Set('나 자신 본인 스스로'.split(' '));
  const PRONOUN_OTHER_V38 = new Set('너 그대 당신 그 그녀 누구 누군가 아무나 타인 남 얘 걔 쟤'.split(' '));
  const DAILY_TASK_V38 = new Set('청소 빨래 설거지 정리 정돈 요리 장보기 운동 헬스 요가 필라테스 러닝 조깅 등산 수영 공부 연습 복습 예습 과제 숙제 독서 다이어트 샤워 목욕 양치 세수 화장 준비 세차 수리 작업 편집 촬영 녹음 기록 메모 쇼핑 식단관리 홈트'.split(' '));
  const WORK_EVENT_V38 = new Set('출근 퇴근 야근 이직 취업 입사 퇴사 승진 면접 합격 회의 미팅 발표 시험 수업 강의 회식 이사 결혼 졸업 입학 출장 업무 마감 개학 개강 종강'.split(' '));
  const ABSTRACT_ACTION_V38 = new Set('선택 결정 도전 시도 노력 변화 성장 회복 시작 출발 도착 마무리 대화 소통 연락 약속 사과 화해 용서 이해 공감 고백 위로 응원 격려 축하 칭찬 질문 대답 다짐 결심 포기 반성 성찰 기다림 만남 재회 이별 방황 침묵 인내 집중 몰입 창작 표현 설명 비교 분석 평가 계획 상상 공상 기도 배려 존중 양보 협력 경쟁 실패 성공 실수 착오 극복 적응 독립 의존 투자 저축 소비 절약'.split(' '));
  const INNER_ENTITY_V38 = new Set('영혼 정신 마음 심장 가슴 진심 본심 속마음 자존심 자존감 자신감 신념 가치관 이성 지성 감성 감수성 본능 직감 예감 육감 영감 양심 의지 존재 인생 생애 삶 운명 숙명 팔자 인연 악연 청춘 자유 해방 평화 안식 진실 거짓 비밀 환상 착각 낭만 순수 꿈 꿈결 소원 희망 용기 기적 우정 의리 신뢰 믿음 확신 열정 야망 욕심 욕망 집착 관용 정성 품위 품격 기품 고집 허세 가식 위선 상처 생채기 응어리 앙금 빈자리 빈방 빈손 공백 여백 균열 틈 신기루 물거품 파편 조각 잔해 흔적 자취 사랑 첫사랑 짝사랑 끝사랑 미소 웃음 눈물 한숨 성격 성품 본성 천성 기질 태도 자세'.split(' '));
  const APPEARANCE_TRAIT_V39 = new Set('대머리 민머리 곱슬머리 단발머리 반삭 삭발 흰머리 새치 탈모 주름 주근깨 기미 점 수염 콧수염 턱수염 쌍꺼풀 다크서클 뱃살 흉터 여드름 뾰루지 물집 굳은살 사마귀'.split(' '));
  const FRUIT_DESSERT_V39 = new Set('체리 딸기 사과 배 귤 오렌지 한라봉 레몬 라임 자몽 포도 샤인머스캣 블루베리 복숭아 자두 살구 수박 참외 멜론 바나나 파인애플 망고 키위 감 홍시 곶감 석류 무화과 아보카도 과일 베리 젤리 푸딩 사탕 초콜릿 과자 쿠키 마카롱 케이크 치즈케이크 티라미수 브라우니 스콘 머핀 와플 크로플 팬케이크 도넛 츄러스 타르트 아이스크림 젤라또 빙수 팥빙수 요거트 빵 식빵 바게트 크루아상 베이글 소금빵 단팥빵 크림빵 붕어빵 호떡 디저트 간식 후식 감자칩 팝콘 아몬드 호두 땅콩 떡 인절미 송편 약과'.split(' '));
  const DRINK_BEVERAGE_V39 = new Set('음료 물 생수 탄산수 커피 아메리카노 라떼 카페라떼 바닐라라떼 카푸치노 카페모카 콜드브루 에스프레소 드립커피 녹차 홍차 얼그레이 캐모마일 페퍼민트 유자차 생강차 대추차 레몬차 매실차 보리차 밀크티 버블티 코코아 핫초코 에이드 주스 스무디 쉐이크 콜라 사이다 식혜 수정과 미숫가루 우유 두유 바나나우유 소주 맥주 막걸리 와인 샴페인 위스키 하이볼 칵테일 아아 뜨아 말차라떼 아인슈페너 플랫화이트 차 술'.split(' '));
  const WARM_BOWL_FOOD_V39 = new Set('국 찌개 탕 전골 죽 누룽지 밥 쌀밥 현미밥 볶음밥 비빔밥 덮밥 제육덮밥 카레 오므라이스 김치찌개 된장찌개 순두부찌개 부대찌개 청국장 미역국 콩나물국 육개장 갈비탕 설렁탕 곰탕 삼계탕 감자탕 순대국 국밥 어묵탕 샤브샤브 라면 컵라면 짜장면 짬뽕 마라탕 칼국수 수제비 잔치국수 냉면 쫄면 우동 소바 라멘 파스타 스파게티 리조또'.split(' '));
  const SURGING_EMOTION_V38 = new Set('그리움 외로움 슬픔 아픔 설렘 미련 후회 불안 걱정 두려움 고독 공허 허무 쓸쓸함 먹먹함 막막함 아득함 답답함 서운함 섭섭함 억울함 죄책감 부끄러움 분노 미움 질투 원망 우울 허전함 상실감 소외감 피로감 무력감 긴장감 조급함 초조함 권태 애수 비애 근심 시름 번민 고뇌 갈증 향수 안도 행복 기쁨 즐거움 감동 감사 고마움 미안함 여운 기억 추억 애틋함 간절함 다정함 따뜻함 포근함 차가움 서늘함 고요함 평온함 편안함 씁쓸함 뭉클함 애잔함 울컥함 허탈함 설움 서러움 속상함'.split(' '));

  const EXTRA_CURATED_LYRICS_V38 = {
    '청소': [
      { text: '미뤄 두었던 방 청소를 끝내고 나니 복잡하던 머릿속도 조금은 정리된 기분이야', tone: 'daily', tag: '일상·정리' },
      { text: '쌓여 있던 먼지랑 어제의 마음까지 오늘 청소하면서 다 털어 내고 싶어', tone: 'dawn', tag: '새벽·독백' },
      { text: '별생각 없이 시작한 청소 덕분에 서랍 깊숙이 잊고 있던 사진 한 장을 찾았어', tone: 'echo', tag: '대화·여운' },
      { text: '평소엔 미루기만 하던 청소를 끝내고 창문을 여니 밤공기가 유난히 시원해', tone: 'hook', tag: '내부라임: 청소 ↔ 평소' }
    ],
    '우리': [
      { text: '세상이 아무리 빨리 변해도 우리만큼은 지금 이 온도 그대로였으면 좋겠어', tone: 'echo', tag: '대화·여운' },
      { text: '서툴고 어설펐지만 함께 웃던 그 시절의 우리가 오늘따라 유난히 그리워', tone: 'dawn', tag: '새벽·독백' },
      { text: '긴 말 하지 않아도 눈빛만으로 통하던 우리, 그 시간이 참 따뜻했지', tone: 'daily', tag: '구어체·일상' },
      { text: '다시 처음부터 시작한다 해도 나는 망설임 없이 우리를 선택할 거야', tone: 'hook', tag: '진심·고백' }
    ],
    '영혼': [
      { text: '겉으로 웃고 있어도 지쳐 버린 영혼은 결국 조용한 밤에 숨을 고르게 돼', tone: 'dawn', tag: '내면·독백' },
      { text: '세상의 소음이 다 잦아든 새벽, 비로소 내 영혼이 하는 이야기가 들려', tone: 'echo', tag: '대화·여운' },
      { text: '누구에게도 들키지 않게 깊숙이 숨겨 두었던 영혼의 결을 네가 먼저 알아봤어', tone: 'daily', tag: '감성·서정' },
      { text: '영원보다 깊게 닮아 있던 우리의 영혼, 시간이 흘러도 쉽게 잊히지 않아', tone: 'hook', tag: '내부라임: 영혼 ↔ 영원' }
    ],
    '배터리': [
      { text: '하루 종일 버텨 내느라 내 마음의 배터리도 어느새 빨간불이 켜졌어', tone: 'daily', tag: '일상·공감' },
      { text: '충전 없이 달려온 밤, 방전 직전의 배터리처럼 잠시 멈춰 숨을 골라', tone: 'dawn', tag: '새벽·독백' },
      { text: '네 목소리 한 통이면 바닥났던 내 배터리도 금세 다시 채워지더라', tone: 'echo', tag: '대화·여운' },
      { text: '갤러리 속 지난 사진들을 넘기다 보니 휴대폰 배터리보다 내 마음이 먼저 닳아', tone: 'hook', tag: '내부라임: 배터리 ↔ 갤러리' }
    ],
    '대머리': [
      { text: '거울 앞에서 괜히 웃어넘겼지만, 세월이 남겨 둔 대머리마저 이제는 정이 들었어', tone: 'daily', tag: '구어체·일상' },
      { text: '화려한 겉모습보다 대머리라도 당당하게 웃는 그 사람이 훨씬 멋지더라', tone: 'echo', tag: '대화·여운' },
      { text: '모자 속에 감추려 애쓰던 날도 있었지만 이제는 대머리인 채로 바람을 맞아', tone: 'dawn', tag: '새벽·독백' },
      { text: '쉽게 닳아 버릴 겉치레보다 대머리여도 변치 않는 진심이 오래 남더라', tone: 'hook', tag: '진심·여운' }
    ],
    '체리': [
      { text: '새콤달콤한 체리 한 알에 지쳐 있던 오후 기분이 금세 환해졌어', tone: 'daily', tag: '과일·일상' },
      { text: '붉게 익은 체리처럼 유난히 선명하게 남아 있는 그 여름날의 기억', tone: 'dawn', tag: '감성·독백' },
      { text: '케이크 위에 올라간 작은 체리 하나도 늘 나한테 먼저 양보해 주던 너', tone: 'echo', tag: '대화·여운' },
      { text: '젤리처럼 말랑했던 그 오후, 체리 향이 번지던 골목이 아직도 생각나', tone: 'hook', tag: '내부라임: 체리 ↔ 젤리' }
    ]
  };

  function classifyRoleV38(pure, entry) {
    if (!pure) return 'general';
    if (PRONOUN_WE_V38.has(pure)) return 'pronoun_we';
    if (PRONOUN_SELF_V38.has(pure)) return 'pronoun_self';
    if (PRONOUN_OTHER_V38.has(pure)) return 'pronoun_other';
    if (APPEARANCE_TRAIT_V39.has(pure)) return 'appearance_trait';
    if (FRUIT_DESSERT_V39.has(pure)) return 'fruit_dessert';
    if (DRINK_BEVERAGE_V39.has(pure)) return 'drink_beverage';
    if (WARM_BOWL_FOOD_V39.has(pure) || (pure.length >= 2 && /(국|찌개|탕|죽|밥|면|우동|라멘|국수)$/.test(pure) && entry && entry.domain === '음식·미각')) return 'warm_bowl_food';
    if (DAILY_TASK_V38.has(pure) || (pure.length >= 3 && /(청소|정리|관리|운동|공부|연습|준비|작업|촬영|편집|녹음)$/.test(pure))) return 'daily_task';
    if (WORK_EVENT_V38.has(pure)) return 'work_event';
    if (INNER_ENTITY_V38.has(pure)) return 'inner_entity';
    if (SURGING_EMOTION_V38.has(pure)) return 'emotion';
    if (ABSTRACT_ACTION_V38.has(pure)) return 'abstract_action';

    const baseRole = entry ? (entry.role || 'general') : 'general';
    if (baseRole === 'emotion' && !SURGING_EMOTION_V38.has(pure)) return 'inner_entity';
    if (baseRole === 'food') return 'general_food';
    if (baseRole === 'general' && pure.length >= 2 && DB.wordMap.has(pure + '하다')) {
      const dom = entry ? (entry.domain || '') : '';
      if (dom === '도시·생활' || dom === '일상·사물') return 'daily_task';
      return 'abstract_action';
    }
    if (baseRole === 'general' && entry) {
      if (entry.domain === '음식·미각') return 'general_food';
      if (entry.domain === '신체·감각') return 'body';
      if (entry.domain === '빛·색·소리') return 'light_color';
      if (entry.domain === '자연·계절') return 'plant_nature';
    }
    return baseRole;
  }

  function generateSentences(displayWord, pure, rhymes, pInfo, mInfo, phInfo) {
    if (!phInfo && EXTRA_CURATED_LYRICS_V38[pure]) return EXTRA_CURATED_LYRICS_V38[pure];
    if (!phInfo && DB.curatedLyrics[pure]) return DB.curatedLyrics[pure];
    const topR = (rhymes.find((r) => !r.isCompound && r.word !== displayWord && r.word !== pure) || {}).word || '';
    if (phInfo) {
      const d = phInfo.display, out = [
        { text: d + '까지 네 손을 놓지 않으려던 그날 밤이 아직도 생생해', tone: 'dawn', tag: '2어절·독백' },
        { text: '다시 돌아갈 수 있다면 우리의 ' + attachP(d, '을/를') + ' 조금 더 따뜻하게 남기고 싶어', tone: 'echo', tag: '대화·여운' },
        { text: '아무렇지 않은 척 넘겼던 ' + attachP(d, '이/가') + ' 시간이 흐를수록 더 크게 다가와', tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: attachP(d, '을/를') + ' 지나 ' + attachP(topR, '으로/로') + ' 이어지던 우리의 계절', tone: 'hook', tag: '부분 치환 라임: ' + d + ' ↔ ' + topR });
      return out;
    }
    if (pInfo) {
      if (pInfo.role === 'adnominal') {
        const out = [
          { text: '아무도 모르는 ' + pure + ' 이야기를 밤새 조용히 나눠 보고 싶어', tone: 'echo', tag: '관형격·대화' },
          { text: '세상이 뭐라 하든 그냥 ' + pure + ' 속도로 천천히 걸어가면 돼', tone: 'daily', tag: '구어체·일상' },
          { text: '오래 지나도 흐려지지 않을 ' + pure + ' 계절을 마음속에 담아 둬', tone: 'dawn', tag: '새벽·독백' }
        ];
        if (topR) out.push({ text: topR + ' 온기가 식지 않게 ' + pure + ' 시간을 오래 지켜 가고 싶어', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
        return out;
      }
      return [
        { text: '가끔은 그냥 ' + pure + ' 가볍게 털어 버리고 싶을 때가 있어', tone: 'daily', tag: '구어체·일상' },
        { text: '아무렇지 않은 척 ' + pure + ' 긴 하루를 조용히 버텨 냈어', tone: 'dawn', tag: '새벽·독백' },
        { text: '돌아보면 결국 ' + pure + ' 흘러온 시간이 나를 만들었더라', tone: 'echo', tag: '대화·여운' }
      ];
    }
    if (mInfo) {
      const mt = mInfo.morphType || 'adnominal';
      if (mt === 'adnominal') {
        const out = [
          { text: '서툴게 ' + pure + ' 마음마저 돌이켜 보면 다 진심이었어', tone: 'echo', tag: '관형형·여운' },
          { text: '조용히 ' + pure + ' 그 계절의 공기가 문득 오늘따라 그리워져', tone: 'dawn', tag: '새벽·독백' },
          { text: '별것 아닌 하루에 ' + pure + ' 기억 하나가 오래도록 나를 붙잡아', tone: 'daily', tag: '구어체·일상' }
        ];
        if (topR) out.push({ text: topR + ' 시간 끝에서 다시 마주한 건 결국 우리가 ' + pure + ' 마음', tone: 'hook', tag: '활용 내부라임: ' + pure + ' ↔ ' + topR });
        return out;
      }
      return [
        { text: '조용히 ' + pure + ' 문득 네 얼굴이 제일 먼저 떠올랐어', tone: 'dawn', tag: '활용형·독백' },
        { text: '아무 말 없이 ' + pure + ' 그날의 온기가 아직도 남아 있어', tone: 'echo', tag: '대화·여운' },
        { text: '혼자서 ' + pure + ' 지나온 하루가 조금은 대견하게 느껴져', tone: 'daily', tag: '구어체·일상' }
      ];
    }

    const entry = DB.wordMap.get(pure);
    const role = classifyRoleV38(pure, entry);
    const ig = attachP(pure, '이/가'), ur = attachP(pure, '을/를'), ro = attachP(pure, '으로/로');
    const copula = hasBatchim(pure) ? (pure + '이었을지도') : (pure + '였을지도');

    if (role === 'pronoun_we') {
      const out = [
        { text: '시간이 한참 흘러도 변하지 않는 ' + pure + '의 온도를 오래 지켜 가고 싶어', tone: 'echo', tag: '관계·여운' },
        { text: '아무 말 없이 곁에 앉아만 있어도 마음이 놓이던 ' + pure + '의 그 오후가 생각나', tone: 'dawn', tag: '새벽·독백' },
        { text: '세상이 조금 차갑게 느껴질 때마다 가장 먼저 떠오르는 건 결국 ' + pure, tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: topR + ' 같은 거창한 말보다 지금 여기 함께 있는 ' + ig + ' 제일 소중해', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'pronoun_self') {
      const out = [
        { text: '남들 시선에 맞추느라 애쓰던 어제의 ' + ur + ' 오늘은 조금 안아 주고 싶어', tone: 'echo', tag: '내면·위로' },
        { text: '조용한 밤이 오면 결국 가장 솔직하게 마주하게 되는 건 ' + pure + '더라', tone: 'dawn', tag: '새벽·독백' },
        { text: '괜찮은 척 웃어넘기지 말고 오늘만큼은 ' + pure + '의 속도에 맞춰 걸어가 볼래', tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: topR + ' 걱정일랑 내려놓고 오늘은 온전히 ' + ur + ' 위해 숨 쉬고 싶어', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'pronoun_other') {
      const out = [
        { text: '수많은 계절을 지나오면서도 끝내 잊지 못한 건 그날의 ' + pure, tone: 'dawn', tag: '관계·독백' },
        { text: '아무렇지 않은 척 하루를 보내다 문득 ' + ur + ' 떠올리며 잠깐 멈춰 섰어', tone: 'echo', tag: '대화·여운' },
        { text: '복잡한 하루 끝에서도 괜히 ' + pure + ' 생각에 한참을 머물게 돼', tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: topR + ' 얘기를 꺼내다 결국 다시 마주하게 된 건 그날의 ' + pure, tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'daily_task') {
      const out = [
        { text: '미뤄 두었던 ' + ur + ' 끝내고 나니 복잡하던 머릿속도 조금은 가벼워졌어', tone: 'daily', tag: '일상·활동' },
        { text: '별생각 없이 시작한 ' + ig + ' 생각보다 지친 마음을 조용히 달래 주더라', tone: 'echo', tag: '대화·여운' },
        { text: '오늘만큼은 핑계 대지 말고 차분하게 ' + pure + '부터 천천히 해 볼래', tone: 'dawn', tag: '새벽·다짐' }
      ];
      if (topR) out.push({ text: topR + ' 생각은 잠시 접어 두고 오늘은 ' + pure + '에 온전히 집중해 보려 해', tone: 'hook', tag: '일상 내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'work_event') {
      const out = [
        { text: '숨 가쁘게 지나간 ' + pure + ' 끝에 창문을 여니 밤공기가 유난히 시원해', tone: 'daily', tag: '일상·하루' },
        { text: '늘 반복되는 ' + pure + ' 속에서도 가끔은 작은 쉼표가 필요하더라', tone: 'echo', tag: '대화·여운' },
        { text: '유난히 길게 느껴졌던 ' + ur + ' 마치고 돌아오는 길에 문득 네가 생각났어', tone: 'dawn', tag: '새벽·독백' }
      ];
      if (topR) out.push({ text: topR + ' 걱정은 잠시 내려놓고 오늘의 ' + ur + ' 담담히 마주해 볼래', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'inner_entity') {
      const out = [
        { text: '세상의 소음이 다 잦아든 밤이면 내 안에 남아 있던 ' + ur + ' 천천히 들여다보게 돼', tone: 'dawn', tag: '내면·독백' },
        { text: '흔들리는 하루 끝에도 끝까지 지켜 내고 싶은 건 결국 나만의 ' + pure, tone: 'echo', tag: '대화·여운' },
        { text: '아무에게도 쉽게 꺼내 보이지 않던 ' + ur + ' 네 앞에선 이상하게 숨길 수가 없어', tone: 'daily', tag: '감성·서정' }
      ];
      if (topR) out.push({ text: topR + ' 끝에 비로소 선명해지는 건 오래 지켜 온 나만의 ' + pure, tone: 'hook', tag: '내면 내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'abstract_action') {
      const out = [
        { text: '오래 망설이던 ' + ur + ' 끝내 마주하고 나니 어제보다 조금은 단단해진 기분이야', tone: 'daily', tag: '행위·다짐' },
        { text: '조금은 서툰 ' + pure + '일지 몰라도 지금의 나에겐 꼭 필요했던 한 걸음이었어', tone: 'echo', tag: '대화·여운' },
        { text: '거창한 이유 없이도 오늘의 ' + ig + ' 내일을 바꾸는 작은 계기가 될 거야', tone: 'dawn', tag: '새벽·독백' }
      ];
      if (topR) out.push({ text: topR + ' 사이에서 흔들리다 결국 내가 택한 건 솔직한 ' + pure, tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'rest_travel') {
      return [
        { text: '달력에 표시해 둔 ' + pure + '만 기다리며 이번 주도 겨우 버텨 냈어', tone: 'daily', tag: '휴식·일상' },
        { text: '거창한 계획 없이 그냥 네 곁에서 보내는 ' + ig + ' 제일 좋아', tone: 'echo', tag: '대화·여운' },
        { text: '복잡한 생각 다 내려놓고 훌쩍 떠나고 싶은 밤, 문득 떠오른 ' + pure, tone: 'dawn', tag: '새벽·독백' }
      ];
    }
    if (role === 'person') {
      const out = [
        { text: '세상은 자꾸 현실을 말하지만 나는 가끔 ' + pure + '처럼 살아가고 싶어', tone: 'dawn', tag: '인물·독백' },
        { text: '어쩌면 우리 둘 다 남들 눈엔 조금 서툰 ' + copula + ' 몰라', tone: 'echo', tag: '대화·여운' },
        { text: '누가 뭐라 해도 끝까지 자기만의 이야기를 품고 걷는 ' + ig + ' 되고 싶어', tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: '어린 날 품었던 ' + topR + ' 기억을 아직도 놓지 못한 서툰 ' + pure, tone: 'hook', tag: '인물 내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'plant_nature') {
      return [
        { text: '오래된 담장 너머로 무성하게 얽힌 ' + pure + ' 사이로 계절이 스쳐 가', tone: 'dawn', tag: '자연·독백' },
        { text: '골목 모퉁이에서 마주친 ' + pure + ' 앞에서 문득 발걸음을 멈췄어', tone: 'daily', tag: '구어체·일상' },
        { text: '말없이 계절을 견뎌 내며 조용히 피어난 ' + ig + ' 오늘따라 유난히 예뻐', tone: 'echo', tag: '대화·여운' }
      ];
    }
    if (role === 'sound_music') {
      const out = [
        { text: '잠 못 이루던 밤마다 귓가에 잔잔히 맴돌던 ' + ig + ' 아직도 생각나', tone: 'dawn', tag: '소리·독백' },
        { text: '아무 말 없이 조용히 흘러나오던 ' + pure + ' 덕분에 굳어 있던 마음이 스르르 놓였어', tone: 'echo', tag: '대화·여운' },
        { text: '가끔은 예전에 들었던 ' + pure + '처럼 나를 편하게 감싸 주는 목소리가 그리워', tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: '어린 날의 ' + topR + ' 기억과 함께 문득 귓가에 맴도는 작은 ' + pure, tone: 'hook', tag: '소리 내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'vehicle') {
      return [
        { text: '해 질 녘 바람을 가르며 ' + pure + ' 타고 돌아오던 그 골목이 아직도 선명해', tone: 'dawn', tag: '이동·독백' },
        { text: '익숙한 풍경이 창밖으로 스쳐 갈 때면 ' + pure + ' 안에서 괜히 네 생각이 나', tone: 'echo', tag: '대화·여운' },
        { text: '별다른 목적지 없이 그냥 ' + pure + '에 몸을 싣고 한참을 달리고 싶어', tone: 'daily', tag: '구어체·일상' }
      ];
    }
    if (role === 'emotion') {
      return [
        { text: '설명하려 할수록 멀어지는 이 ' + ur + ' 그저 노래에 담아 불러 봐', tone: 'dawn', tag: '감정·독백' },
        { text: ig + ' 밀려오는 밤이면 괜히 옛날 사진첩을 넘겨 보게 돼', tone: 'daily', tag: '구어체·일상' },
        { text: '시간이 흐르면 무뎌질 줄 알았던 ' + ig + ' 오늘따라 더 선명해', tone: 'echo', tag: '대화·여운' }
      ];
    }
    if (role === 'appearance_trait') {
      const out = [
        { text: '거울 속에 비친 ' + pure + '마저 이제는 내가 살아온 시간의 흔적 같아', tone: 'dawn', tag: '외모·일상' },
        { text: '남들 시선에 괜히 신경 쓰이던 ' + ig + ' 오늘은 조금 덜 낯설게 느껴져', tone: 'daily', tag: '구어체·일상' },
        { text: '애써 가리려던 ' + ur + ' 있는 그대로 받아들이니 마음이 한결 편해졌어', tone: 'echo', tag: '대화·여운' }
      ];
      if (topR) out.push({ text: topR + '처럼 쉽게 지나갈 겉모습보다 ' + pure + '마저 웃어넘기는 여유가 좋아', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'fruit_dessert') {
      const out = [
        { text: '지친 오후에 달콤한 ' + pure + ' 하나 꺼내 먹으니 굳어 있던 기분이 조금 풀려', tone: 'daily', tag: '과일·디저트' },
        { text: '네가 좋아하던 ' + ur + ' 볼 때마다 괜히 같이 웃던 그날이 떠올라', tone: 'echo', tag: '대화·여운' },
        { text: '별일 없는 주말에 ' + pure + ' 사 들고 집에 돌아오는 길이 참 소소하게 행복해', tone: 'dawn', tag: '일상·여유' }
      ];
      if (topR) out.push({ text: topR + ' 같은 달콤한 기억 속에 유난히 선명하게 남은 ' + pure + ' 향기', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'drink_beverage') {
      const out = [
        { text: '잠시 숨 돌리고 싶은 오후, ' + pure + ' 한 잔 앞에 두고 창밖을 바라봐', tone: 'dawn', tag: '음료·여유' },
        { text: '마주 앉아 ' + ur + ' 나누며 별것 아닌 얘기로 밤새 웃던 날이 그리워', tone: 'echo', tag: '대화·여운' },
        { text: '피곤한 하루 끝에 마시는 ' + pure + ' 한 모금이 생각보다 큰 위로가 돼', tone: 'daily', tag: '구어체·일상' }
      ];
      if (topR) out.push({ text: topR + ' 얘기로 밤을 채우던 날, 테이블 위에 놓여 있던 ' + pure + ' 한 잔', tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
      return out;
    }
    if (role === 'warm_bowl_food') {
      return [
        { text: '지친 퇴근길에 따뜻한 ' + pure + ' 한 그릇이면 굳어 있던 마음이 조금 풀려', tone: 'daily', tag: '음식·위로' },
        { text: '마주 앉아 ' + ur + ' 나눠 먹으며 별것 아닌 얘기로 웃던 밤이 그리워', tone: 'echo', tag: '대화·여운' },
        { text: '혼자 먹는 ' + pure + '보다 네가 좋아하던 그 맛이 자꾸 생각나', tone: 'dawn', tag: '새벽·독백' }
      ];
    }
    if (role === 'general_food' || role === 'food') {
      return [
        { text: '지친 퇴근길에 맛있는 ' + pure + ' 생각만 해도 굳어 있던 마음이 조금 풀려', tone: 'daily', tag: '음식·일상' },
        { text: '마주 앉아 ' + ur + ' 나눠 먹으며 별것 아닌 얘기로 웃던 밤이 그리워', tone: 'echo', tag: '대화·여운' },
        { text: '혼자 먹는 ' + pure + '보다 네가 좋아하던 그 맛이 자꾸 생각나', tone: 'dawn', tag: '새벽·독백' }
      ];
    }
    if (role === 'body') {
      return [
        { text: '차가운 밤바람 속에서 조용히 마주했던 너의 ' + pure, tone: 'dawn', tag: '신체·감각' },
        { text: '아무 말 하지 않아도 네 ' + pure + '에서 진심이 다 느껴졌어', tone: 'daily', tag: '구어체·일상' },
        { text: pure + '에 스치던 그날의 온기를 아직도 잊지 못해', tone: 'echo', tag: '대화·여운' }
      ];
    }
    if (role === 'light_color') {
      return [
        { text: '창문을 열자마자 방 안 가득 번져 오던 그 ' + pure + '의 분위기가 참 좋아', tone: 'daily', tag: '빛·감각' },
        { text: ro + ' 물들어 가던 저녁 하늘 아래 우리 둘이 말없이 서 있었지', tone: 'dawn', tag: '새벽·독백' },
        { text: '계절이 바뀔 때마다 제일 먼저 떠오르는 건 그날의 ' + pure, tone: 'echo', tag: '대화·여운' }
      ];
    }
    if (role === 'place') {
      return [
        { text: '불 꺼진 ' + pure + ' 앞을 지나칠 때마다 문득 네 얼굴이 스쳐 가', tone: 'dawn', tag: '공간·독백' },
        { text: '익숙한 ' + pure + '에서 너를 기다리던 그 오후가 제일 따뜻했어', tone: 'echo', tag: '대화·여운' },
        { text: '별일 없는 주말이면 괜히 ' + ro + ' 발걸음이 향하더라', tone: 'daily', tag: '구어체·일상' }
      ];
    }
    if (role === 'time') {
      return [
        { text: ig + ' 지나고 나면 지금의 걱정도 웃으며 꺼낼 이야기가 될 거야', tone: 'echo', tag: '시간·여운' },
        { text: '유난히 길게 느껴지던 그 ' + pure + '의 공기가 아직도 생생해', tone: 'dawn', tag: '새벽·독백' },
        { text: '아무 계획 없이 흘려보낸 ' + pure + '마저 너와 함께라 좋았어', tone: 'daily', tag: '구어체·일상' }
      ];
    }
    if (role === 'adverb') {
      return [
        { text: '네가 남긴 작은 말도 나는 단 한 번을 ' + pure + ' 흘려듣지 않았어', tone: 'echo', tag: '부사·대화' },
        { text: pure + ' 지나쳐 버린 어제가 오늘따라 자꾸 마음에 걸려', tone: 'dawn', tag: '새벽·독백' },
        { text: '아무렇지 않은 척 ' + pure + ' 웃어넘겼지만 사실은 많이 떨렸어', tone: 'daily', tag: '구어체·일상' }
      ];
    }
    if (role === 'verb') {
      const s = pure.slice(0, -1);
      return [
        { text: s + '고 싶던 마음만 가슴 한켠에 오래 남아 있어', tone: 'dawn', tag: '새벽·독백' },
        { text: s + '던 그날의 기억이 아직도 또렷하게 남아 있어', tone: 'echo', tag: '대화·여운' },
        { text: s + '다 보니 어느새 어제의 걱정이 조금은 가벼워졌어', tone: 'daily', tag: '구어체·일상' }
      ];
    }
    const out = [
      { text: '평소엔 무심코 지나쳤던 ' + ig + ' 오늘따라 이상하게 오래 마음에 남네', tone: 'dawn', tag: '새벽·독백' },
      { text: '별생각 없이 스쳐 지나던 ' + ur + ' 오늘은 괜히 한 번 더 들여다보게 돼', tone: 'daily', tag: '구어체·일상' },
      { text: '남들에겐 평범한 ' + pure + '일지 몰라도 나에겐 유난히 또렷하게 기억돼', tone: 'echo', tag: '대화·여운' }
    ];
    if (topR) out.push({ text: topR + ' 얘기를 나누다 문득 다시 꺼내 보게 된 ' + pure, tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
    return out;
  }

  function analyzeLocalMobile(rawInput, minScore) {
    const cleaned = cleanSpaces(rawInput), pure = extractPure(cleaned);
    if (!pure) return null;
    const ph = detectTwoWordPhrase(cleaned);
    const pp = ph ? null : analyzeParticle(pure);
    const mp = (ph || pp) ? null : analyzeInflection(pure);
    const displayWord = ph ? ph.display : pure;
    const pron = ph ? (toPron(ph.part1) + ' ' + toPron(ph.part2)) : toPron(pure);

    let domainInfo, rhymes;
    if (ph) {
      domainInfo = { domain: '2어절 조합', isKnown: true };
      rhymes = findPhraseSwapRhymes(ph, minScore);
    } else if (pp) {
      domainInfo = { domain: pp.role === 'adnominal' ? '관형격 표현' : '조사 결합어', isKnown: true };
      rhymes = findParticleRhymes(pure, pp, minScore);
    } else if (mp) {
      domainInfo = { domain: '활용·변형어', isKnown: true };
      rhymes = findInflectedRhymes(pure, mp, minScore);
    } else {
      const e = DB.wordMap.get(pure);
      domainInfo = e ? { domain: e.domain, isKnown: true } : { domain: '미등록 어휘', isKnown: false };
      rhymes = findSimilarRhymes(pure, minScore);
    }
    const sentences = generateSentences(displayWord, pure, rhymes, pp, mp, ph);
    return { displayWord, pron, domainInfo, morphInfo: pp || mp, phraseInfo: ph, rhymes, sentences };
  }

  /* =========================================================================
   * 69,000+ mobile_dict.json 비동기 로드 + 가상 로컬 API 가로채기
   * ========================================================================= */
  const origFetch = window.fetch.bind(window);

  const dictReadyPromise = origFetch('./mobile_dict.json')
    .then((r) => r.json())
    .then((data) => {
      DB.domains = data.domains || [];
      DB.roles = data.roles || [];
      DB.curatedSimilar = data.curatedSimilar || {};
      DB.curatedLyrics = data.curatedLyrics || {};
      DB.inflectionCurated = data.inflectionCurated || {};
      DB.coreLemmas = data.coreLemmas || [];
      DB.phraseModHeads = new Set(data.phraseModHeads || []);
      DB.nonLyricProper = new Set(data.nonLyricProper || []);

      const words = data.words || [];
      for (let i = 0; i < words.length; i++) {
        const row = words[i];
        const w = row[0];
        const pron = row[1] || w;
        const vowels = getVowels(pron);
        const flags = row[4] || 0;
        addEntryToIndex({
          word: w,
          pron,
          len: pron.length,
          vowels,
          lastV: vowels ? vowels[vowels.length - 1] : '',
          cho: getCho(w),
          endPron: pron[pron.length - 1] || '',
          domain: DB.domains[row[2]] || '일반·어휘',
          freq: (row[3] || 0) / 10.0,
          isGen: Boolean(flags & 1),
          isNnp: Boolean(flags & 2),
          isBuiltin: Boolean(flags & 4),
          isMm: Boolean(flags & 8),
          isIc: Boolean(flags & 16),
          prio: row[5] || 10,
          role: DB.roles[row[6]] || 'general'
        });
      }

      // 기존 PC 즐겨찾기 초기 병합 (폰 저장소가 비어 있을 때만)
      try {
        if (Array.isArray(data.favorites) && data.favorites.length && !localStorage.getItem('sorisajeon_pro_favorites_v1')) {
          localStorage.setItem('sorisajeon_pro_favorites_v1', JSON.stringify(data.favorites));
        }
      } catch (e) {}

      // v3.9 런타임 보강 어휘 (mobile_dict.json 재추출 없이 즉시 반영)
      const v39Seeds = '배터리 갤러리 메모리 패밀리 테라피 에너지 캐리어 멜로디 레시피 캐릭터 캘린더 대머리 체리 젤리 베리 케미 데뷔 페리 제비 예비 대비'.split(' ');
      for (const sw of v39Seeds) {
        if (!DB.wordMap.has(sw)) {
          const sp = toPron(sw), sv = getVowels(sp);
          addEntryToIndex({
            word: sw, pron: sp, len: sp.length, vowels: sv, lastV: sv ? sv[sv.length - 1] : '',
            cho: getCho(sw), endPron: sp[sp.length - 1] || '', domain: '일상·사물', freq: 4.4,
            isGen: false, isNnp: false, isBuiltin: true, isMm: false, isIc: false, prio: 22, role: 'general'
          });
        }
      }
      buildInflectionMap();
      DB.wordCount = DB.wordMap.size;
      DB.ready = true;
      DB.loading = false;

      // 로드 완료 시 UI 배지 & 결과 즉시 갱신
      setTimeout(() => {
        const urlInput = document.getElementById('serverUrlInput');
        const testBtn = document.getElementById('testServerBtn');
        if (urlInput && testBtn) {
          urlInput.value = window.location.origin;
          testBtn.click();
        }
        const badge = document.getElementById('dbCountBadge');
        if (badge) badge.textContent = '모바일 사전 · ' + DB.wordCount.toLocaleString() + '개';
      }, 80);
    })
    .catch((err) => {
      console.error('mobile_dict.json 로드 실패:', err);
      DB.loading = false;
    });

  window.fetch = async function (input, init) {
    const urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');

    if (urlStr.includes('/api/health')) {
      if (!DB.ready) {
        await Promise.race([dictReadyPromise, new Promise((res) => setTimeout(res, 1500))]);
      }
      return new Response(
        JSON.stringify({
          status: 'ok',
          word_count: DB.wordCount || 13000,
          engine: DB.ready ? '모바일 오프라인 엔진 (v3.9)' : '모바일 사전 불러오는 중...'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (urlStr.includes('/api/analyze')) {
      if (!DB.ready) {
        await Promise.race([dictReadyPromise, new Promise((res) => setTimeout(res, 2200))]);
      }
      if (!DB.ready) return new Response(JSON.stringify({ error: 'loading' }), { status: 503 });
      const u = new URL(urlStr, window.location.origin);
      const q = u.searchParams.get('q') || '';
      const minScore = Number(u.searchParams.get('min_score') || 70);
      const res = analyzeLocalMobile(q, minScore);
      return new Response(JSON.stringify(res || {}), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    if (urlStr.includes('/api/words') && init && init.method === 'POST') {
      try {
        const body = JSON.parse(init.body || '{}');
        const pure = extractPure(body.word);
        if (pure) {
          const pron = toPron(pure), vowels = getVowels(pron);
          addEntryToIndex({
            word: pure, pron, len: pron.length, vowels, lastV: vowels[vowels.length - 1] || '',
            cho: getCho(pure), endPron: pron[pron.length - 1] || '',
            domain: body.domain || '감정·내면', freq: 5.0,
            isGen: false, isNnp: false, isBuiltin: true, isMm: false, isIc: false, prio: 25, role: 'general'
          });
          DB.wordCount = DB.wordMap.size;
        }
      } catch (e) {}
      return new Response(JSON.stringify({ status: 'ok', word_count: DB.wordCount }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    return origFetch(input, init);
  };

  // PWA Service Worker 등록 & 모바일 상단 배지 깔끔하게 정리
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const headerRight = document.getElementById('openServerModalBtn')?.parentElement;
    if (headerRight && !document.getElementById('pwaInstallBtn')) {
      const btn = document.createElement('button');
      btn.id = 'pwaInstallBtn';
      btn.type = 'button';
      btn.className = 'inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700';
      btn.textContent = '앱 설치';
      btn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        btn.remove();
      });
      headerRight.insertBefore(btn, headerRight.firstChild);
    }
  });

  window.addEventListener('load', () => {
    const badge = document.getElementById('dbCountBadge');
    if (badge) {
      const mo = new MutationObserver(() => {
        if (badge.textContent.startsWith('Python 서버')) {
          badge.textContent = badge.textContent.replace('Python 서버', '모바일 사전');
        }
      });
      mo.observe(badge, { childList: true, characterData: true, subtree: true });
    }
  });
})();
