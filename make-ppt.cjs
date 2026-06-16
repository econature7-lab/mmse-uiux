const PptxGenJS = require('pptxgenjs');
const pptx = new PptxGenJS();

pptx.layout  = 'LAYOUT_WIDE';
pptx.author  = '마음봄날';
pptx.title   = '마음봄날 서비스 기획 분석 브리핑';

const C = {
  pink:    'FFBCCA', peach:   'FFB07A', coral:   'E8715A',
  coralLt: 'FF9A8B', cream:   'FFF8F2', brown:   '5A2814',
  brownMd: '3D2B1F', brownLt: '8B6F60', green:   '6DBE8A',
  greenDk: '3A9E62', lavender:'C4B5E8', yellow:  'FFCC70',
  white:   'FFFFFF', gray:    'F5F0EC', border:  'FFD4C2',
  blue:    '4A90D9', blueLt:  'E8F2FB', red:     'E05555',
  darkBg:  '2D1810',
};

const pinkBg  = s => { s.background = { fill: C.pink } }
const creamBg = s => { s.background = { fill: C.cream } }
const whiteBg = s => { s.background = { fill: C.white } }
const darkBg  = s => { s.background = { fill: C.darkBg } }

function sectionBar(s, text, color) {
  const c = color || C.pink;
  s.addShape('rect', { x:0, y:0, w:'100%', h:0.88, fill:{type:'solid',color:c}, line:{type:'none'} });
  s.addText(text, { x:0.5, y:0.04, w:9.2, h:0.8, fontSize:21, bold:true, color:C.brown, fontFace:'Malgun Gothic' });
}

function box(s, x, y, w, h, fill, lineColor) {
  s.addShape('roundRect', { x, y, w, h, rectRadius:0.13,
    fill:{type:'solid', color:fill},
    line:{color: lineColor||C.border, width:1.2},
  });
}

function txt(s, text, x, y, w, h, opts={}) {
  s.addText(text, { x, y, w, h, fontFace:'Malgun Gothic', wrap:true,
    fontSize:14, color:C.brownMd, ...opts });
}

function stat(s, x, y, value, unit, label, color) {
  box(s, x, y, 2.9, 1.65, C.white, C.border);
  txt(s, value, x, y+0.18, 2.9, 0.8, { align:'center', fontSize:38, bold:true, color:color||C.coral });
  txt(s, unit,  x, y+0.9,  2.9, 0.34,{ align:'center', fontSize:14, color:C.brownLt });
  txt(s, label, x, y+1.24, 2.9, 0.36,{ align:'center', fontSize:12, bold:true, color:C.brownMd });
}

// ══════════════════════════════════
// 슬라이드 1  표지
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  pinkBg(s);

  s.addShape('ellipse',{x:7.8,y:-0.8,w:3.2,h:3.2,fill:{type:'solid',color:'FFFFFF'},line:{type:'none'}});
  s.addShape('ellipse',{x:-0.7,y:4.2,w:2.2,h:2.2,fill:{type:'solid',color:'FFFFFF'},line:{type:'none'}});
  s.addShape('rect',{x:0,y:4.8,w:'100%',h:0.7,fill:{type:'solid',color:C.coral},line:{type:'none'}});

  s.addShape('ellipse',{x:4.25,y:0.38,w:1.5,h:1.5,fill:{type:'solid',color:'FFFFFF'},line:{type:'none'}});
  txt(s,'🌸',4.25,0.38,1.5,1.5,{align:'center',valign:'middle',fontSize:44});

  txt(s,'마음봄날',0,2.05,'100%',1.1,{align:'center',fontSize:56,bold:true,color:C.brown,charSpacing:7});
  txt(s,'서비스 기획 분석 브리핑',0,3.12,'100%',0.55,{align:'center',fontSize:21,color:C.brownLt});
  txt(s,'✿  ─────────────────────  ✿',0,3.65,'100%',0.36,{align:'center',fontSize:12,color:'FFFFFF'});
  txt(s,'어르신을 위한 인지훈련 & 마음 건강 앱  |  2026. 06',0,4.88,'100%',0.5,{align:'center',fontSize:14,color:'FFFFFF'});
}

// ══════════════════════════════════
// 슬라이드 2  목차
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'📋  목차 — 브리핑 구성');

  const toc=[
    ['I.  배경 & 만든 의도',    '왜 이 앱을 만들었는가?',          C.coral],
    ['II. 시장 & 환경 분석',     '고령화 사회, 디지털 헬스케어 현황', C.coral],
    ['III. 핵심 타겟 & 페르소나', '누구를 위한 앱인가?',              C.blue],
    ['IV. 문제 정의 & 솔루션',   '심리적 장벽과 브랜딩 전략',        C.blue],
    ['V.  서비스 & 기능 구성',   '6가지 인지훈련 + MMSE 평가',       C.green],
    ['VI. UI/UX & 기술 설계',   '시니어 친화 설계 원칙',            C.green],
    ['VII. 기대 효과 & 가치',    '사용자·사회·운영자 가치',           C.brownMd],
    ['VIII. 확장 가능성',        '비즈니스 모델 & 서비스 확장',       C.brownMd],
    ['IX. 향후 로드맵',          '단계별 개발 계획',                 'C4A0E0'],
  ];

  toc.forEach(([title, desc, color], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = col===0 ? 0.4 : 5.05, y = 1.03 + row * 1.05;
    box(s, x, y, 4.5, 0.88, C.white);
    s.addShape('roundRect',{x:x+0.1,y:y+0.16,w:0.48,h:0.55,rectRadius:0.08,fill:{type:'solid',color},line:{type:'none'}});
    txt(s, (i+1).toString().padStart(2,'0'), x+0.1,y+0.16,0.48,0.55, {align:'center',valign:'middle',fontSize:11,bold:true,color:C.white});
    txt(s, title, x+0.65, y+0.05, 3.7, 0.4, {fontSize:14, bold:true, color:C.brownMd});
    txt(s, desc,  x+0.65, y+0.46, 3.7, 0.32,{fontSize:11, color:C.brownLt});
  });
}

// ══════════════════════════════════
// 슬라이드 3  배경 & 만든 의도
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  whiteBg(s);
  sectionBar(s,'I.  배경 & 만든 의도 — 왜 이 앱을 만들었는가?');

  box(s,0.4,1.02,9.2,1.0,'FFF0EC',C.coral);
  txt(s,'"어르신들은 두뇌 훈련이 필요하다는 것을 알면서도, 치매를 연상시키는 앱은 절대 사용하지 않는다."',
    0.4,1.02,9.2,1.0,{align:'center',valign:'middle',fontSize:16,bold:true,italic:true,color:C.brown});

  const reasons=[
    {icon:'💡',title:'출발점',
     desc:'기억력·두뇌 훈련 앱들은 시장에 많지만, 정작 가장 필요한 어르신들이 거부합니다. 핵심 이유는 "치매 연상"이라는 낙인 효과입니다.',
     fill:'FFF5F8',line:'FFD4C2'},
    {icon:'🌸',title:'해결 아이디어',
     desc:'"봄날"이라는 감성 언어로 브랜딩하면 심리적 거부감 없이 자녀가 설치해드릴 수 있고, 어르신 스스로도 즐겁게 사용합니다.',
     fill:'EDFAF3',line:'AADDC0'},
    {icon:'🎯',title:'핵심 목표',
     desc:'낙인어 없이 인지강화 효과를 달성하는 것. 게임 형태로 즐기면서 자연스럽게 두뇌를 자극하고 MMSE로 상태를 모니터링합니다.',
     fill:'F0ECFF',line:'C4B5E8'},
  ];
  reasons.forEach((r,i) => {
    const x = 0.38 + i * 3.25;
    box(s, x, 2.2, 3.0, 3.0, r.fill, r.line);
    txt(s, r.icon,  x, 2.27, 3.0, 0.65, {align:'center', fontSize:32});
    txt(s, r.title, x, 2.94, 3.0, 0.44, {align:'center', fontSize:16, bold:true, color:C.brownMd});
    txt(s, r.desc,  x+0.15, 3.42, 2.7, 1.65, {fontSize:12, color:C.brownLt, lineSpacingMultiple:1.3});
  });
}

// ══════════════════════════════════
// 슬라이드 4  시장 & 환경 분석
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'II.  시장 & 환경 분석 — 고령화 사회, 디지털 헬스케어 현황');

  // 통계 4개
  const stats=[
    {v:'20%+',u:'65세 이상 인구 비율',l:'2025 초고령사회 진입',c:C.coral},
    {v:'100만',u:'치매 환자 수 (2025)',l:'매년 약 9만명 증가',c:'E05555'},
    {v:'300만',u:'경도인지장애 추정',l:'치매 전 단계 위험군',c:'FF9A5C'},
    {v:'80%+',u:'60대 스마트폰 보유율',l:'디지털 접근성 확보',c:C.blue},
  ];
  stats.forEach((st,i) => stat(s, 0.38+i*2.44, 1.02, st.v, st.u, st.l, st.c));

  txt(s,'📈  디지털 헬스케어 & 시니어 앱 시장 동향',0.4,2.85,9.2,0.4,{fontSize:16,bold:true,color:C.brownMd});

  const trends=[
    {icon:'📊',title:'디지털치료제 급성장',
     desc:'뇌 훈련·인지강화 디지털치료제(DTx) 글로벌 시장 연평균 20%+ 성장 (2023~2030)'},
    {icon:'🏥',title:'정부 치매 예방 정책',
     desc:'치매안심센터 256개 운영, 예방 프로그램에 연간 2,000억+ 투자. 앱 연계 수요 증가'},
    {icon:'📱',title:'시니어 앱 소비 증가',
     desc:'60대 이상 앱 이용 시간 전년 대비 35% 증가. 단순·직관적 앱 선호도 높음'},
    {icon:'🤝',title:'가족 케어 연결 수요',
     desc:'보호자(자녀 40~50대)가 어르신 건강 모니터링하는 보호자 연동 기능 수요 급증'},
  ];
  trends.forEach((t,i) => {
    const col=i%2, row=Math.floor(i/2);
    const x=col===0?0.38:5.05, y=3.35+row*1.05;
    box(s, x, y, 4.5, 0.88, C.white);
    txt(s, t.icon,  x+0.1, y, 0.7, 0.88, {align:'center', valign:'middle', fontSize:24});
    txt(s, t.title, x+0.85, y+0.06, 3.5, 0.38, {fontSize:14, bold:true, color:C.brownMd});
    txt(s, t.desc,  x+0.85, y+0.46, 3.5, 0.36, {fontSize:11, color:C.brownLt});
  });
}

// ══════════════════════════════════
// 슬라이드 5  핵심 타겟 & 페르소나
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  whiteBg(s);
  sectionBar(s,'III.  핵심 타겟 & 사용자 페르소나');

  const personas=[
    {
      emoji:'👵', name:'김정순 어르신 (72세)',
      role:'직접 사용자 — Primary User',
      fill:'FFF5F8', line:'FFD4C2', tagColor:C.coral,
      traits:['스마트폰 보유, 주로 카카오톡 사용','치매 걱정 있지만 언급되면 거부감','손녀·딸이 설치해줬으면 함','게임처럼 재미있으면 꾸준히 함','글씨 작으면 안보여 금방 포기'],
      need:'낙인 없이 두뇌를 재미있게 자극하고 싶음',
    },
    {
      emoji:'👩', name:'이지현 (45세, 딸)',
      role:'설치자 & 관리자 — Secondary User',
      fill:'EDFAF3', line:'AADDC0', tagColor:C.green,
      traits:['어머니 인지 저하 걱정','직접 병원 데리고 가기 어려움','앱으로 상태 모니터링 원함','자연스럽게 선물할 명분 필요','치매라는 단어가 들어가면 주저함'],
      need:'어머니 건강을 원격으로 확인하고 싶음',
    },
    {
      emoji:'👨‍⚕️', name:'박민준 (35세, 사회복지사)',
      role:'기관 도입 — Institutional User',
      fill:'EEF5FF', line:'AACBEE', tagColor:C.blue,
      traits:['경로당·주간보호센터 담당','어르신 인지훈련 프로그램 필요','단체 진행 가능한 도구 원함','기관 예산 제한, 무료 우선','모니터링 리포트 필요'],
      need:'단체 활동에 활용 가능한 인지훈련 도구',
    },
  ];

  personas.forEach((p,i) => {
    const x = 0.32 + i * 3.28;
    box(s, x, 1.0, 3.05, 5.15, p.fill, p.line);
    // Role badge
    s.addShape('roundRect',{x,y:1.0,w:3.05,h:0.44,rectRadius:0.08,fill:{type:'solid',color:p.tagColor},line:{type:'none'}});
    txt(s, p.role, x, 1.0, 3.05, 0.44, {align:'center',valign:'middle',fontSize:10,bold:true,color:'FFFFFF'});
    // Avatar
    txt(s, p.emoji, x, 1.5, 3.05, 0.9, {align:'center', fontSize:42});
    // Name
    txt(s, p.name, x, 2.38, 3.05, 0.46, {align:'center',fontSize:13,bold:true,color:C.brownMd});
    // Traits
    p.traits.forEach((t,j) =>
      txt(s, '• '+t, x+0.12, 2.92+j*0.42, 2.82, 0.38, {fontSize:11, color:C.brownLt})
    );
    // Need box
    box(s, x+0.1, 5.22, 2.85, 0.7, C.white, p.line);
    txt(s, '💬 '+p.need, x+0.15, 5.22, 2.75, 0.7, {fontSize:10,color:C.brownMd,valign:'middle',bold:true});
  });
}

// ══════════════════════════════════
// 슬라이드 6  문제 정의 & 솔루션
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'IV.  문제 정의 & 솔루션 — 심리적 장벽과 브랜딩 전략');

  // 문제 (좌)
  txt(s,'❌  기존 앱의 문제점',0.38,1.0,4.2,0.44,{fontSize:17,bold:true,color:'E05555'});
  const problems=[
    {t:'"치매 예방" 낙인어 남용', d:'앱 이름·설명에 "기억력 저하","치매 예방" 직접 언급'},
    {t:'의료적 차가운 디자인',   d:'흰색·파란색 위주, 진단서 느낌'},
    {t:'복잡한 UI & 작은 글씨',  d:'어르신을 배려하지 않은 일반적 UX'},
    {t:'설치 명분 부재',         d:'자녀가 "이거 깔아"라고 말할 맥락 없음'},
  ];
  problems.forEach((p,i) => {
    box(s, 0.38, 1.52+i*1.0, 4.2, 0.82, 'FFE8E8', 'FFBBBB');
    txt(s, p.t, 0.52, 1.6+i*1.0,  3.9, 0.36, {fontSize:13,bold:true,color:'C02020'});
    txt(s, p.d, 0.52, 1.98+i*1.0, 3.9, 0.28, {fontSize:11,color:C.brownLt});
  });

  // 화살표
  txt(s,'→', 4.72, 3.1, 0.55, 0.55, {align:'center',fontSize:30,bold:true,color:C.coral});

  // 솔루션 (우)
  txt(s,'✅  마음봄날의 솔루션',5.42,1.0,4.2,0.44,{fontSize:17,bold:true,color:C.green});
  const solutions=[
    {t:'"봄날" 감성 브랜딩',     d:'"매일 봄날처럼 따뜻하게" — 선물 스토리 완성'},
    {t:'살구·복숭아·코럴 팔레트', d:'따뜻하고 고급스러운 봄날 분위기'},
    {t:'시니어 전용 UX 설계',    d:'폰트 18~40px, 버튼 52px+, 심플 네비'},
    {t:'선물 명분 창출',          d:'"엄마, 봄날처럼 지내세요" 자녀 설치 스토리'},
  ];
  solutions.forEach((p,i) => {
    box(s, 5.42, 1.52+i*1.0, 4.2, 0.82, 'E8FAF0', 'AADDC0');
    txt(s, p.t, 5.56, 1.6+i*1.0,  3.9, 0.36, {fontSize:13,bold:true,color:C.greenDk});
    txt(s, p.d, 5.56, 1.98+i*1.0, 3.9, 0.28, {fontSize:11,color:C.brownLt});
  });
}

// ══════════════════════════════════
// 슬라이드 7  서비스 & 기능 구성
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  whiteBg(s);
  sectionBar(s,'V.  서비스 & 기능 구성 — 인지 영역별 훈련 설계');

  txt(s,'🧠  인지 기능 6대 영역 매핑',0.4,1.0,9.2,0.4,{fontSize:16,bold:true,color:C.brownMd});

  const games=[
    {icon:'🌸',name:'꽃잎 카드 기억',cog:'시각적 기억력',desc:'위치·패턴 기억\n난이도 3단계',fill:'FFE8EF',tag:'기억력'},
    {icon:'🔢',name:'숫자 기억하기', cog:'작업 기억',   desc:'숫자열 기억\n5라운드 레벨업',fill:'FFF0E0',tag:'집중력'},
    {icon:'🎨',name:'색깔 & 모양',   cog:'주의집중력',  desc:'빠른 인식·반응\n10초 타이머',fill:'E8FAF0',tag:'반응속도'},
    {icon:'📖',name:'단어 연상',     cog:'언어·의미기억',desc:'단어 연결 능력\n15초 타이머', fill:'F0ECFF',tag:'언어능력'},
    {icon:'🌻',name:'즐거운 계산',   cog:'계산·논리',   desc:'덧셈 뺄셈 곱셈\n난이도 3단계',fill:'FFFBE0',tag:'계산력'},
    {icon:'🖼️',name:'그림 이름 맞추기',cog:'시각인지',  desc:'이름·사물 연결\n확대·20초',  fill:'E0F4FF',tag:'시각인지'},
  ];
  games.forEach((g,i) => {
    const col=i%3, row=Math.floor(i/3);
    const x=0.35+col*3.22, y=1.5+row*2.1;
    box(s,x,y,2.95,1.88,g.fill);
    s.addShape('roundRect',{x:x+0.08,y:y+0.06,w:0.85,h:0.38,rectRadius:0.08,fill:{type:'solid',color:C.coral},line:{type:'none'}});
    txt(s,g.tag,  x+0.08,y+0.06,0.85,0.38,{align:'center',valign:'middle',fontSize:9,bold:true,color:'FFFFFF'});
    txt(s,g.icon, x,y+0.08,2.95,0.72,{align:'center',fontSize:28});
    txt(s,g.name, x,y+0.88,2.95,0.42,{align:'center',fontSize:13,bold:true,color:C.brownMd});
    txt(s,'['+g.cog+']',x,y+1.3,2.95,0.28,{align:'center',fontSize:10,color:C.coral});
    txt(s,g.desc, x+0.12,y+1.56,2.7,0.28,{align:'center',fontSize:10,color:C.brownLt});
  });

  // MMSE 바
  box(s,0.35,5.7,9.3,0.55,C.cream,C.coral);
  txt(s,'🌼  MMSE 스타일 인지 평가  |  15문항 · 정상 / 경도 / 주의 3단계 판정 · 보호자 공유 가능',
    0.35,5.7,9.3,0.55,{align:'center',valign:'middle',fontSize:14,bold:true,color:C.coral});
}

// ══════════════════════════════════
// 슬라이드 8  UI/UX & 기술 설계
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'VI.  UI/UX & 기술 설계 — 시니어 친화 원칙 & 아키텍처');

  // UI/UX 원칙 (좌)
  txt(s,'🎨  시니어 친화 UX 원칙',0.38,1.0,4.5,0.4,{fontSize:16,bold:true,color:C.brownMd});
  const ux=[
    {icon:'🔡',t:'큰 글씨',d:'최소 18px | 타이틀 40px'},
    {icon:'👆',t:'큰 터치 영역',d:'버튼 최소 52px 높이'},
    {icon:'🚫',t:'낙인어 제거',d:'"치매/기억력" 단어 완전 배제'},
    {icon:'✨',t:'단순 내비게이션',d:'뒤로/홈 항상 노출'},
    {icon:'💾',t:'오프라인 동작',d:'localStorage 전용 저장'},
  ];
  ux.forEach((u,i) => {
    const y = 1.5+i*0.84;
    box(s,0.38,y,4.4,0.7,C.white);
    txt(s,u.icon,0.5,y,0.62,0.7,{align:'center',valign:'middle',fontSize:22});
    txt(s,u.t,   1.2,y+0.08,2.0,0.32,{fontSize:14,bold:true,color:C.brownMd});
    txt(s,u.d,   1.2,y+0.4, 3.5,0.24,{fontSize:11,color:C.brownLt});
  });

  // 기술 스택 (우)
  txt(s,'🛠  기술 아키텍처',5.15,1.0,4.5,0.4,{fontSize:16,bold:true,color:C.brownMd});
  const layers=[
    {label:'Frontend',items:'React 18 + Vite 6',fill:'FFF5F8',border:C.coral},
    {label:'상태관리',items:'useState / Custom Hook (useStorage)',fill:'FFF0EC',border:'FFB07A'},
    {label:'데이터 저장',items:'localStorage (오프라인, 서버 불필요)',fill:'EDFAF3',border:C.green},
    {label:'스타일링',items:'CSS-in-JS 인라인 스타일 (번들 최소화)',fill:'F0ECFF',border:'C4B5E8'},
    {label:'배포',items:'Netlify (메인) + Firebase Hosting (서브)',fill:'E8F4FF',border:C.blue},
  ];
  layers.forEach((l,i) => {
    const y = 1.5+i*0.84;
    box(s,5.15,y,4.5,0.7,l.fill,l.border);
    s.addShape('roundRect',{x:5.25,y:y+0.12,w:1.0,h:0.46,rectRadius:0.08,fill:{type:'solid',color:l.border},line:{type:'none'}});
    txt(s,l.label,5.25,y+0.12,1.0,0.46,{align:'center',valign:'middle',fontSize:10,bold:true,color:'FFFFFF'});
    txt(s,l.items,6.35,y+0.18,3.25,0.34,{fontSize:12,color:C.brownMd,valign:'middle'});
  });
}

// ══════════════════════════════════
// 슬라이드 9  기대 효과 & 가치
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  whiteBg(s);
  sectionBar(s,'VII.  기대 효과 & 가치 — 사용자 · 사회 · 운영자');

  const groups=[
    {
      icon:'👵', title:'사용자 (어르신)',
      fill:'FFF5F8', line:'FFD4C2', color:C.coral,
      items:[
        '✦ 낙인 없이 인지훈련 참여',
        '✦ 매일 봄날 감성 동기부여',
        '✦ 게임 형태로 즐거운 자극',
        '✦ 자기 효능감 & 성취감 제공',
        '✦ 연속 활동으로 습관 형성',
      ],
    },
    {
      icon:'👨‍👩‍👧', title:'가족 & 보호자',
      fill:'EDFAF3', line:'AADDC0', color:C.green,
      items:[
        '✦ 자연스럽게 선물할 수 있는 앱',
        '✦ 보호자 모드로 활동 현황 확인',
        '✦ MMSE 결과 공유로 조기 대응',
        '✦ 병원 방문 전 기초 스크리닝',
        '✦ 멀리 있어도 돌봄 연결 유지',
      ],
    },
    {
      icon:'🏢', title:'사회 & 기관',
      fill:'EEF5FF', line:'AACBEE', color:C.blue,
      items:[
        '✦ 치매 예방 → 사회 의료비 절감',
        '✦ 경로당·복지관 프로그램 활용',
        '✦ 디지털 헬스케어 접근성 향상',
        '✦ 치매안심센터 연계 가능성',
        '✦ 고령친화 디지털 사회 기여',
      ],
    },
  ];
  groups.forEach((g,i) => {
    const x=0.32+i*3.28;
    box(s,x,1.02,3.05,5.22,g.fill,g.line);
    txt(s,g.icon, x, 1.08, 3.05, 0.7, {align:'center',fontSize:36});
    s.addShape('rect',{x,y:1.75,w:3.05,h:0.44,fill:{type:'solid',color:g.color},line:{type:'none'}});
    txt(s,g.title,x,1.75,3.05,0.44,{align:'center',valign:'middle',fontSize:15,bold:true,color:'FFFFFF'});
    g.items.forEach((item,j) =>
      txt(s,item,x+0.14,2.28+j*0.58,2.78,0.5,{fontSize:12,color:C.brownMd})
    );
  });
}

// ══════════════════════════════════
// 슬라이드 10  확장 가능성 (비즈니스)
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'VIII.  확장 가능성 — 비즈니스 모델 & 서비스 확장');

  txt(s,'💰  비즈니스 모델 시나리오',0.4,1.0,9.2,0.44,{fontSize:16,bold:true,color:C.brownMd});

  const biz=[
    {icon:'🆓',model:'Freemium',desc:'기본 게임 무료\n프리미엄 기능 구독',fill:'FFF5F8',color:C.coral},
    {icon:'🏥',model:'B2B 기관판',desc:'경로당·복지관·병원\n단체 라이선스',fill:'EDFAF3',color:C.green},
    {icon:'💊',model:'보험·의료 연계',desc:'건강보험 연계\nDTx 인증 추진',fill:'EEF5FF',color:C.blue},
    {icon:'📊',model:'데이터 수익화',desc:'익명 인지 데이터\n연구기관 제공',fill:'FFFBE0',color:'C4A030'},
  ];
  biz.forEach((b,i) => {
    const x=0.38+i*2.45;
    box(s,x,1.5,2.22,1.6,b.fill,'E0D8D4');
    txt(s,b.icon, x,1.56,2.22,0.62,{align:'center',fontSize:28});
    txt(s,b.model,x,2.18,2.22,0.38,{align:'center',fontSize:13,bold:true,color:b.color});
    txt(s,b.desc, x,2.58,2.22,0.46,{align:'center',fontSize:11,color:C.brownLt});
  });

  txt(s,'🚀  서비스 확장 로드맵 — 단계별 플랫폼 확장',0.4,3.22,9.2,0.44,{fontSize:16,bold:true,color:C.brownMd});

  const expansions=[
    {phase:'현재 ✅',color:'6DBE8A',fill:'EDFAF3',line:'6DBE8A',
     items:['반응형 웹 앱 (PWA)','6게임 + MMSE','보호자 모드','Firebase + Netlify 배포']},
    {phase:'6개월',color:'FF9A5C',fill:'FFF5EC',line:'FFAB76',
     items:['Firebase Auth 회원가입','클라우드 기록 동기화','카카오 공유 / 홈 아이콘','AI 게임 난이도 조절']},
    {phase:'12개월',color:C.blue,fill:'EEF5FF',line:'AACBEE',
     items:['Android / iOS 네이티브 앱','음성 안내 (TTS) 지원','가족 공유 대시보드','병원·치매안심센터 연동']},
    {phase:'2년 이상',color:'C4A0E0',fill:'F5EFFF',line:'C4B5E8',
     items:['AI 인지 패턴 분석','웨어러블 연동','해외 시장 (일본/동남아)','DTx 의료기기 인증']},
  ];
  expansions.forEach((e,i) => {
    const x=0.35+i*2.45;
    box(s,x,3.72,2.22,2.55,e.fill,e.line);
    s.addShape('rect',{x,y:3.72,w:2.22,h:0.44,fill:{type:'solid',color:e.color},line:{type:'none'}});
    txt(s,e.phase,x,3.72,2.22,0.44,{align:'center',valign:'middle',fontSize:13,bold:true,color:'FFFFFF'});
    e.items.forEach((item,j) =>
      txt(s,'• '+item,x+0.1,4.24+j*0.5,2.05,0.44,{fontSize:11,color:C.brownMd})
    );
  });
}

// ══════════════════════════════════
// 슬라이드 11  경쟁 앱 & 차별화 분석
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  whiteBg(s);
  sectionBar(s,'VIII-2.  경쟁 앱 & 차별화 분석');

  // 헤더 행
  const cols=[
    {w:2.8,label:'비교 항목'},
    {w:1.7,label:'일반 뇌훈련 앱'},
    {w:1.7,label:'치매 전문 앱'},
    {w:1.7,label:'건강관리 앱'},
    {w:1.9,label:'🌸 마음봄날'},
  ];
  let cx=0.35;
  cols.forEach((c,ci) => {
    const fill = ci===4 ? C.coral : ci===0 ? C.pink : 'F0ECE8';
    const tc   = ci===4 ? 'FFFFFF' : ci===0 ? C.brown : C.brownMd;
    box(s,cx,1.02,c.w,0.52,fill);
    txt(s,c.label,cx,1.02,c.w,0.52,{align:'center',valign:'middle',fontSize:13,bold:true,color:tc});
    cx+=c.w+0.06;
  });

  const rows=[
    ['낙인어 사용',     '❌ 많음',   '❌ 직접적', '△ 일부',  '✅ 전혀 없음'],
    ['시니어 UX',      '△ 보통',    '△ 보통',   '❌ 일반',  '✅ 전용 설계'],
    ['선물 명분',      '❌ 없음',    '❌ 없음',   '❌ 없음',  '✅ "봄날 선물"'],
    ['보호자 연동',    '❌ 없음',    '△ 일부',   '△ 일부',  '✅ PIN 전용모드'],
    ['오프라인 동작',  '❌ 서버필요','△ 부분',   '❌ 필요',  '✅ 완전 오프라인'],
    ['MMSE 스크리닝',  '❌ 없음',    '✅ 있음',  '❌ 없음',  '✅ 게임과 통합'],
    ['무료 사용',      '△ 일부',    '△ 유료',   '△ 일부',  '✅ 완전 무료'],
  ];
  const rowW=[2.8,1.7,1.7,1.7,1.9];
  rows.forEach((row,ri) => {
    row.forEach((cell,ci) => {
      const fill = ci===4 ? 'FFF5F8' : ri%2===0 ? C.white : C.cream;
      const border= ci===4 ? 'FFD4C2' : C.border;
      let rx=0.35; for(let k=0;k<ci;k++) rx+=rowW[k]+0.06;
      box(s,rx,1.6+ri*0.62,rowW[ci],0.55,fill,border);
      const isCheck=cell.startsWith('✅'), isX=cell.startsWith('❌');
      const tc=isCheck?C.greenDk:isX?C.red:C.brownMd;
      txt(s,cell,rx,1.6+ri*0.62,rowW[ci],0.55,{align:'center',valign:'middle',fontSize:12,bold:ci===4||ci===0,color:tc});
    });
  });
}

// ══════════════════════════════════
// 슬라이드 12  향후 로드맵
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'IX.  향후 로드맵 — 단계별 개발 & 서비스 계획');

  const phases=[
    {
      phase:'Phase 1', period:'2026년 6월 (완료 ✅)',
      color:C.green, fill:'EDFAF3', line:'6DBE8A',
      title:'MVP 런칭',
      items:[
        '반응형 웹앱 (React + Vite)',
        '6가지 인지훈련 게임 개발',
        'MMSE 스타일 15문항 평가',
        '보호자 모드 (PIN 1234)',
        '마음봄날 브랜딩 & 배포',
        'Netlify 커스텀 도메인 확보',
      ],
    },
    {
      phase:'Phase 2', period:'2026년 하반기 🔄',
      color:'FF9A5C', fill:'FFF5EC', line:'FFAB76',
      title:'서비스 성장',
      items:[
        'Firebase Auth 회원/로그인',
        '클라우드 기록 동기화',
        '카카오 공유하기 연동',
        '홈 화면 아이콘 (PWA)',
        'AI 기반 난이도 자동 조절',
        '사용성 테스트 & 개선',
      ],
    },
    {
      phase:'Phase 3', period:'2027년 상반기 🔮',
      color:C.blue, fill:'EEF5FF', line:'AACBEE',
      title:'플랫폼 확장',
      items:[
        'Android / iOS 네이티브 앱',
        '음성 안내 (TTS) 지원',
        '가족 공유 대시보드',
        '치매안심센터 연계 MOU',
        'B2B 기관 버전 출시',
        '경도인지장애 전문 컨텐츠',
      ],
    },
  ];

  phases.forEach((p,i) => {
    const x=0.35+i*3.28;
    box(s,x,1.02,3.05,5.3,p.fill,p.line);
    s.addShape('rect',{x,y:1.02,w:3.05,h:0.48,fill:{type:'solid',color:p.color},line:{type:'none'}});
    txt(s,p.phase,x,1.02,3.05,0.48,{align:'center',valign:'middle',fontSize:15,bold:true,color:'FFFFFF'});
    txt(s,p.period,x,1.54,3.05,0.36,{align:'center',fontSize:11,color:p.color,bold:true});
    txt(s,p.title, x,1.88,3.05,0.4, {align:'center',fontSize:14,bold:true,color:C.brownMd});
    s.addShape('line',{x:x+0.25,y:2.28,w:2.55,h:0,line:{color:p.line,width:1}});
    p.items.forEach((item,j) =>
      txt(s,'✦ '+item,x+0.14,2.36+j*0.48,2.78,0.42,{fontSize:11,color:C.brownMd})
    );
  });

  box(s,0.35,6.38,9.3,0.5,'FFF0EC',C.coral);
  txt(s,'🎯  최종 목표: 한국 시니어 인지훈련 1등 앱  |  누적 사용자 10만 · 치매안심센터 50곳 연계 · DTx 인증 추진',
    0.35,6.38,9.3,0.5,{align:'center',valign:'middle',fontSize:13,bold:true,color:C.coral});
}

// ══════════════════════════════════
// 슬라이드 13  핵심 지표 & KPI
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  whiteBg(s);
  sectionBar(s,'IX-2.  핵심 지표 & 성공 기준 (KPI)');

  txt(s,'📊  단계별 목표 지표',0.4,1.05,9.2,0.44,{fontSize:16,bold:true,color:C.brownMd});

  const kpis=[
    {period:'6개월',label:'초기 사용자 확보',items:[
      ['MAU (월 활성 사용자)','1,000명'],
      ['평균 세션 시간','8분 이상'],
      ['7일 리텐션','40% 이상'],
      ['보호자 모드 사용률','30% 이상'],
    ],fill:'FFF5F8',color:C.coral},
    {period:'12개월',label:'서비스 안정화',items:[
      ['MAU','10,000명'],
      ['앱스토어 평점','4.5 이상'],
      ['연속 활동 7일 이상','50%'],
      ['기관 도입','10곳 이상'],
    ],fill:'EDFAF3',color:C.green},
    {period:'2년',label:'비즈니스 성장',items:[
      ['누적 사용자','100,000명'],
      ['유료 전환율 (Freemium)','5% 이상'],
      ['B2B 기관 파트너','50곳'],
      ['월 매출 목표','3,000만원+'],
    ],fill:'EEF5FF',color:C.blue},
  ];
  kpis.forEach((k,i) => {
    const x=0.35+i*3.28;
    box(s,x,1.6,3.05,4.55,k.fill,'E0D8D4');
    s.addShape('roundRect',{x,y:1.6,w:3.05,h:0.52,rectRadius:0.1,fill:{type:'solid',color:k.color},line:{type:'none'}});
    txt(s,k.period+' 후',x,1.6,3.05,0.52,{align:'center',valign:'middle',fontSize:15,bold:true,color:'FFFFFF'});
    txt(s,k.label,x,2.15,3.05,0.4,{align:'center',fontSize:12,color:k.color,bold:true});
    k.items.forEach(([metric,value],j) => {
      const y=2.6+j*0.88;
      box(s,x+0.12,y,2.82,0.76,C.white,C.border);
      txt(s,metric,x+0.2,y+0.04,2.66,0.38,{fontSize:11,color:C.brownLt});
      txt(s,value,  x+0.2,y+0.38,2.66,0.34,{fontSize:15,bold:true,color:k.color});
    });
  });
}

// ══════════════════════════════════
// 슬라이드 14  리스크 & 대응 전략
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  creamBg(s);
  sectionBar(s,'X.  리스크 & 대응 전략 — 현실적 도전과 해결 방향');

  const risks=[
    {icon:'⚠️',risk:'초기 사용자 유입 어려움',
     desc:'어르신 직접 앱 탐색 거의 없음. 가족이 주 설치 경로.',
     action:'자녀 타겟 SNS 마케팅 + 경로당 오프라인 체험 세션',
     level:'HIGH', fill:'FFE8E8', line:'FFBBBB'},
    {icon:'📱',risk:'디지털 격차 (Digital Divide)',
     desc:'일부 어르신 스마트폰 조작 자체가 어려움.',
     action:'튜토리얼 화면 추가, 음성 안내, 복지관 사용법 교육',
     level:'MED', fill:'FFF5E0', line:'FFCC99'},
    {icon:'🔒',risk:'개인정보 & 의료 데이터 민감성',
     desc:'인지 평가 결과가 민감 정보로 분류될 수 있음.',
     action:'localStorage 완전 로컬 저장, 서버 무전송 방식 유지',
     level:'MED', fill:'FFF5E0', line:'FFCC99'},
    {icon:'💰',risk:'수익화 타이밍',
     desc:'무료 기반 서비스의 유료 전환 저항감.',
     action:'기관 B2B 우선 수익화, 개인 무료 유지 정책',
     level:'LOW', fill:'EDFAF3', line:'AADDC0'},
    {icon:'🏥',risk:'의료기기 인증 요건',
     desc:'DTx 인증 시 임상 근거 데이터 필요.',
     action:'대학병원 IRB 연구 협력, 임상 데이터 사전 수집',
     level:'LOW', fill:'EDFAF3', line:'AADDC0'},
    {icon:'🔄',risk:'콘텐츠 이탈 (재미 감소)',
     desc:'동일 게임 반복으로 흥미 저하 가능.',
     action:'월별 신규 게임 추가, AI 맞춤 난이도 조절',
     level:'MED', fill:'FFF5E0', line:'FFCC99'},
  ];

  risks.forEach((r,i) => {
    const col=i%2, row=Math.floor(i/2);
    const x=col===0?0.35:5.05, y=1.02+row*1.72;
    box(s,x,y,4.55,1.58,r.fill,r.line);
    const lc=r.level==='HIGH'?C.red:r.level==='MED'?'FF8800':C.green;
    s.addShape('roundRect',{x:x+0.1,y:y+0.1,w:0.62,h:0.36,rectRadius:0.06,fill:{type:'solid',color:lc},line:{type:'none'}});
    txt(s,r.level,x+0.1,y+0.1,0.62,0.36,{align:'center',valign:'middle',fontSize:9,bold:true,color:'FFFFFF'});
    txt(s,r.icon+' '+r.risk,x+0.82,y+0.08,3.6,0.38,{fontSize:13,bold:true,color:C.brownMd});
    txt(s,r.desc,  x+0.14,y+0.54,4.28,0.36,{fontSize:11,color:C.brownLt});
    txt(s,'→ '+r.action,x+0.14,y+0.94,4.28,0.52,{fontSize:11,color:C.brownMd,bold:true});
  });
}

// ══════════════════════════════════
// 슬라이드 15  마무리
// ══════════════════════════════════
{
  const s = pptx.addSlide();
  pinkBg(s);
  s.addShape('ellipse',{x:7.9,y:-0.6,w:3.0,h:3.0,fill:{type:'solid',color:'FFFFFF'},line:{type:'none'}});
  s.addShape('ellipse',{x:-0.6,y:4.1,w:2.2,h:2.2,fill:{type:'solid',color:'FFFFFF'},line:{type:'none'}});
  s.addShape('rect',{x:0,y:5.0,w:'100%',h:0.7,fill:{type:'solid',color:C.coral},line:{type:'none'}});

  txt(s,'🌸',0,0.55,'100%',0.9,{align:'center',fontSize:52});
  txt(s,'마음봄날',0,1.45,'100%',1.1,{align:'center',fontSize:54,bold:true,color:C.brown,charSpacing:7});
  txt(s,'"매일 봄날처럼 따뜻하게"',0,2.52,'100%',0.5,{align:'center',fontSize:19,color:C.brownLt});
  txt(s,'✿  ──────────────────────────  ✿',0,3.0,'100%',0.4,{align:'center',fontSize:12,color:'FFFFFF'});

  box(s,0.8,3.42,8.4,0.72,C.white,C.border);
  txt(s,'🔗  https://maumbomnal.netlify.app  |  지금 바로 체험해보세요!',
    0.8,3.42,8.4,0.72,{align:'center',valign:'middle',fontSize:16,bold:true,color:C.coral});

  const sum=[
    ['15', '슬라이드\n브리핑'],
    ['7', '인지 훈련\n모듈'],
    ['3', '타겟\n페르소나'],
    ['∞', '확장\n가능성'],
  ];
  sum.forEach((item,i) => {
    const x=1.2+i*2.35;
    txt(s,item[0],x,4.15,2.0,0.55,{align:'center',fontSize:30,bold:true,color:C.brown});
    txt(s,item[1],x,4.68,2.0,0.42,{align:'center',fontSize:11,color:C.brownLt});
  });

  txt(s,'감사합니다  🌷',0,5.1,'100%',0.5,{align:'center',fontSize:17,color:'FFFFFF'});
}

// ── 저장 ──
pptx.writeFile({ fileName:'dist/마음봄날_브리핑_v2.pptx' })
  .then(() => console.log('✅ PPT 저장 완료: dist/마음봄날_브리핑_v2.pptx'))
  .catch(e => console.error('❌', e.message));
