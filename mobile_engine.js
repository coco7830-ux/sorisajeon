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
        score += (firstC >= 0.78 ? 5.5 : 3.0);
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
      eScore = (eTot / eW) * 93.0;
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

    const curated = DB.curatedSimilar[pure] || {};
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
        if (cand.isBuiltin && !cand.isGen) {
          adj += 3.0;
          if (cand.freq >= 4.2) adj += 2.0;
          else if (cand.freq >= 3.4) adj += 1.0;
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

  function generateSentences(displayWord, pure, rhymes, pInfo, mInfo, phInfo) {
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
    const role = entry ? entry.role : 'general';
    const ig = attachP(pure, '이/가'), ur = attachP(pure, '을/를'), ro = attachP(pure, '으로/로');
    const copula = hasBatchim(pure) ? (pure + '이었을지도') : (pure + '였을지도');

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
        { text: '골목 모퉁이에서 마주친 ' + pure + ' 하나에 문득 발걸음을 멈췄어', tone: 'daily', tag: '구어체·일상' },
        { text: '말없이 계절을 견뎌 내며 조용히 피어난 ' + ig + ' 오늘따라 유난히 예뻐', tone: 'echo', tag: '대화·여운' }
      ];
    }
    if (role === 'sound_music') {
      const out = [
        { text: '잠 못 이루던 밤마다 귓가에 잔잔히 맴돌던 ' + ig + ' 아직도 생각나', tone: 'dawn', tag: '소리·독백' },
        { text: '아무 말 없이 조용히 흘러나오던 ' + pure + ' 하나에 굳어 있던 마음이 스르르 놓였어', tone: 'echo', tag: '대화·여운' },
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
      { text: '문득 떠오른 ' + pure + ' 하나가 오늘 하루의 분위기를 다 바꿔 놓았어', tone: 'dawn', tag: '새벽·독백' },
      { text: '별생각 없이 지나치던 ' + ur + ' 오늘은 괜히 한 번 더 들여다보게 돼', tone: 'daily', tag: '구어체·일상' },
      { text: '남들에겐 사소한 ' + pure + '일지 몰라도 내겐 오래 기억될 장면이야', tone: 'echo', tag: '대화·여운' }
    ];
    if (topR) out.push({ text: topR + ' 얘기를 꺼내다 문득 다시 떠오른 ' + pure, tone: 'hook', tag: '내부라임: ' + pure + ' ↔ ' + topR });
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
          engine: DB.ready ? '모바일 오프라인 엔진 (v3.7)' : '모바일 사전 불러오는 중...'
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
