/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "cbnu",
 "short": [
  "충북대",
  "CBNU"
 ],
 "full": [
  "충북대학교",
  "Chungbuk National University"
 ],
 "campus": [
  "청주캠퍼스",
  "Cheongju campus"
 ],
 "start": [
  -317,
  -439
 ],
 "yaw": 0.501,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "개신동 산책러",
   "Gaesin-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "솔못 벤치 단골",
   "Solmot Bench Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "천문대 별지기",
   "Observatory Stargazer"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "중문 맛집 원정대",
   "Middle Gate Food Squad"
  ],
  [
   30,
   "충북대 전설",
   "CBNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 구관과 신관, 과학기술도서관",
    "Central Library old and new wings, and the Science Library"
   ],
   "rx": "중앙도서관|과학기술도서관",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "sci",
   "t": [
    "자연대 호관 네 곳",
    "Four natural science halls"
   ],
   "rx": "^자연대 [0-9]호관$|자연과학대학 본관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "eng",
   "t": [
    "공학관, 건설공학관, 토목공학관, 제5 공학관",
    "Engineering, Construction, Civil and Engineering Hall 5"
   ],
   "rx": "공학관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "hum",
   "t": [
    "인문대학, 사회과학대학, 경영대학 본관",
    "Humanities, Social Science and Business main halls"
   ],
   "rx": "^인문대학 본관$|^사회과학대학 본관$|^경영대학 본관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "star",
   "t": [
    "충북대 천문대 찾기",
    "Find the CBNU Observatory"
   ],
   "rx": "천문대",
   "goal": 1,
   "xp": 60
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "libs",
   "t": [
    "도서관 3곳 모두 들르기",
    "Stop by all 3 libraries"
   ],
   "kind": "library",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 3곳",
    "3 admin buildings"
   ],
   "kind": "admin",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "qarts",
   "t": [
    "예술, 체육 건물 3곳",
    "3 arts and sports buildings"
   ],
   "rx": "예술|음악|미술|디자인|체육관",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "qedu",
   "t": [
    "사범, 교육 건물 5곳",
    "5 education buildings"
   ],
   "rx": "사범|교육",
   "goal": 5,
   "xp": 125
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#a50034");
document.documentElement.style.setProperty("--c2", "#d1335b");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#a50034",
  "accent": "#ffc857"
 },
 "mascot": {
  "kind": "ox",
  "body": "#c9802f",
  "belly": "#f0cf9a",
  "name": [
   "우왕이",
   "Uwang-i"
  ],
  "about": [
   "충북대 마스코트 우왕이는 듬직한 황소예요. 예전 캐릭터 우람이의 뒤를 이었어요.",
   "Uwang-i, CBNU's mascot, is a sturdy bull that took over from the older character Uram-i."
  ],
  "source": "https://www.daejonilbo.com/news/articleView.html?idxno=2193631",
  "emoji": "🐂"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-326.3, -462.6], "name": ["충북대학교 정문", "CBNU Main Gate"], "plate": ["충북대학교", "CHUNGBUK NATIONAL UNIVERSITY"], "about": ["사암빛 돌탑 셋이 서 있는 정문이에요. 가운데 분리대의 가장 높은 탑에 붉은 방패 교표가 달려 있고, 오른쪽 낮은 돌담에도 교표와 학교 이름이 있어요.", "Three sandstone pylons mark the gate. The tallest one stands in the median with the red shield emblem near the top, and a low stone wall on the right carries the emblem and the school name."], "w": 20, "parts": [{"t": "box", "s": [2.4, 14, 2.4], "p": [0, 7, 0], "c": "#cdb892"}, {"t": "box", "s": [2.8, 0.5, 2.8], "p": [0, 14.25, 0], "c": "#b9a47f"}, {"t": "cyl", "s": [1, 1, 0.25, 20], "p": [0, 11.8, 1.25], "c": "#b0242c", "r": [90, 0, 0]}, {"t": "plate", "s": [1.2, 0.5], "p": [0, 11.8, 1.39], "text": ["충북대", "CBNU"], "bg": "#b0242c", "fg": "#f6efe0"}, {"t": "plate", "s": [7, 1.1], "p": [0, 6.5, 1.22], "vert": true, "bg": "#cdb892", "fg": "#5a2b20"}, {"t": "box", "s": [1.9, 9, 1.9], "p": [9.5, 4.5, 0], "c": "#cdb892", "m": 1}, {"t": "box", "s": [2.2, 0.4, 2.2], "p": [9.5, 9.2, 0], "c": "#b9a47f", "m": 1}, {"t": "box", "s": [7, 1.5, 1.1], "p": [16, 0.75, 3], "c": "#b7a37f"}, {"t": "cyl", "s": [0.55, 0.55, 0.12, 16], "p": [13.6, 1.0, 3.58], "c": "#b0242c", "r": [90, 0, 0]}, {"t": "plate", "s": [4.6, 0.6], "p": [16.6, 0.85, 3.57], "bg": "#b7a37f", "fg": "#2d2520"}, {"t": "cyl", "s": [0.06, 0.07, 9, 6], "p": [20, 4.5, -2], "c": "#d9d9d9", "rep": [3, 0, 0, 2.4]}]},
 {"id": "mascot", "kind": "animal", "at": [-200, -250]},
 {"id": "motto_stone", "kind": "rock", "at": [-292.0, -418.0], "rot": -35, "w": 5.5, "h": 2.5, "color": "#8e887b", "ink": "#2b231d", "name": ["충북대 교훈비", "CBNU Motto Stone"], "plate": ["진리 · 정의 · 개척", "Truth · Justice · Pioneer"], "about": ["정문 가로수길 초입에 자리한 충북대학교 교훈 표지석이에요. '진리·정의·개척'의 건학 이념이 새겨져 있어요.", "A natural granite motto boulder near the main gate boulevard engraved with CBNU's founding ideals: Truth, Justice, and Pioneer."]},
 {"id": "solmot_pavilion", "kind": "gate", "style": "parts", "at": [-68.0, -124.0], "rot": 145, "fit": false, "name": ["솔못 수변 정자", "Solmot Lakeside Pavilion"], "plate": ["솔못", "Solmot Pond"], "about": ["캠퍼스 한가운데 솔못 물가에 놓인 목재 데크와 전통 정자예요. 소나무 그늘 아래서 호수를 바라보며 쉬어 가는 개신인들의 대표 쉼터예요.", "A wooden lakeside deck and traditional pavilion overlooking Solmot Pond, one of CBNU's most beloved campus resting spots."], "parts": [
  {"t": "box", "s": [7.2, 0.45, 7.2], "p": [0, 0.22, 0], "c": "#8c6239"},
  {"t": "box", "s": [7.6, 0.14, 7.6], "p": [0, 0.46, 0], "c": "#6f4b2a"},
  {"t": "box", "s": [0.55, 0.25, 0.55], "p": [2.2, 0.58, 2.2], "c": "#b5afa0", "m": 1},
  {"t": "box", "s": [0.55, 0.25, 0.55], "p": [2.2, 0.58, -2.2], "c": "#b5afa0", "m": 1},
  {"t": "cyl", "s": [0.22, 0.24, 3.1, 10], "p": [2.2, 2.25, 2.2], "c": "#7a3b28", "m": 1},
  {"t": "cyl", "s": [0.22, 0.24, 3.1, 10], "p": [2.2, 2.25, -2.2], "c": "#7a3b28", "m": 1},
  {"t": "box", "s": [5.0, 0.3, 0.28], "p": [0, 3.65, 2.2], "c": "#3a6955"},
  {"t": "box", "s": [5.0, 0.3, 0.28], "p": [0, 3.65, -2.2], "c": "#3a6955"},
  {"t": "box", "s": [0.28, 0.3, 5.0], "p": [2.2, 3.65, 0], "c": "#3a6955", "m": 1},
  {"t": "roof", "p": [0, 4.75, 0], "k": [7.4, 2.0, 7.4], "c": "#3a3f46"},
  {"t": "box", "s": [1.8, 0.26, 0.36], "p": [0, 5.75, 0], "c": "#262a2f"},
  {"t": "box", "s": [0.16, 0.72, 0.16], "p": [3.4, 0.85, 3.4], "c": "#6e4a2b", "m": 1},
  {"t": "box", "s": [0.16, 0.72, 0.16], "p": [3.4, 0.85, -3.4], "c": "#6e4a2b", "m": 1},
  {"t": "box", "s": [6.9, 0.1, 0.14], "p": [0, 1.18, 3.4], "c": "#6e4a2b"},
  {"t": "box", "s": [0.14, 0.1, 6.9], "p": [3.4, 1.18, 0], "c": "#6e4a2b", "m": 1},
  {"t": "plate", "s": [2.2, 0.6], "p": [0, 3.25, 2.38], "text": ["솔못", "Solmot Pond"], "bg": "#1e2a28", "fg": "#f0d799"}
 ]},
 {"id": "talmadang_stage", "kind": "gate", "style": "parts", "at": [-235.0, 82.0], "rot": 15, "fit": false, "name": ["탈마당 야외무대", "Talmadang Outdoor Stage"], "plate": ["탈마당 야외무대", "Talmadang Stage"], "about": ["개신대동제와 동아리 공연이 열리는 충북대의 대표 야외공연장 탈마당 무대예요. 넓은 화강석 단상 위로 붉은빛 음향 캐노피 아치가 드리워져 있어요.", "The open-air performance stage at Talmadang Park, hosting student festivals and club concerts beneath its curved acoustic canopy."], "parts": [
  {"t": "box", "s": [12.0, 0.9, 6.0], "p": [0, 0.45, 0], "c": "#c6c0b4"},
  {"t": "box", "s": [12.3, 0.16, 6.3], "p": [0, 0.88, 0], "c": "#aba598"},
  {"t": "box", "s": [6.4, 0.3, 0.9], "p": [0, 0.15, 3.45], "c": "#b8b2a6"},
  {"t": "box", "s": [5.8, 0.3, 0.6], "p": [0, 0.45, 3.15], "c": "#c2bcb0"},
  {"t": "box", "s": [1.1, 5.2, 1.4], "p": [5.4, 3.5, -1.6], "c": "#d8d3c8", "m": 1},
  {"t": "box", "s": [0.35, 4.6, 0.2], "p": [5.4, 3.5, -0.86], "c": "#a50034", "m": 1},
  {"t": "arc", "s": [5.6, 0.58, 2.8, 150], "p": [0, 2.2, -1.2], "c": "#dcd8cf"},
  {"t": "arc", "s": [5.05, 0.28, 3.0, 150], "p": [0, 2.2, -1.2], "c": "#a50034"},
  {"t": "box", "s": [9.6, 1.8, 0.35], "p": [0, 1.8, -2.75], "c": "#5c6068"},
  {"t": "plate", "s": [4.6, 0.72], "p": [0, 1.9, -2.54], "text": ["탈마당 야외무대", "Talmadang Stage"], "bg": "#a50034", "fg": "#fff8ec"}
 ]},
 {"id": "gaesin_plaza", "kind": "gate", "style": "parts", "at": [196.0, -15.0], "rot": -90, "fit": false, "name": ["개신문화관 광장 조형물", "Gaesin Cultural Center Plaza"], "plate": ["개신문화관 광장", "Gaesin Plaza"], "about": ["개신문화관 서쪽 광장에 세워진 상징 조형물과 휴게 석재 벤치예요. 충북대의 진홍색과 황금빛이 어우러진 쌍날개 기둥이 광장을 밝혀 줘요.", "A sculptural twin-wing monument and granite benches on the west plaza of Gaesin Cultural Center, accented in CBNU crimson and gold."], "parts": [
  {"t": "box", "s": [8.4, 0.36, 5.4], "p": [0, 0.18, 0], "c": "#b5afa2"},
  {"t": "box", "s": [6.4, 0.42, 3.6], "p": [0, 0.57, 0], "c": "#ccc6b9"},
  {"t": "box", "s": [0.95, 6.4, 1.3], "p": [2.0, 3.9, 0], "c": "#a50034", "r": [0, 0, -10], "m": 1},
  {"t": "box", "s": [0.42, 6.8, 0.9], "p": [1.45, 4.1, 0.15], "c": "#ffc857", "r": [0, 0, -10], "m": 1},
  {"t": "arc", "s": [2.6, 0.34, 0.7, 160], "p": [0, 5.2, 0], "c": "#ffc857"},
  {"t": "box", "s": [2.4, 0.48, 0.75], "p": [3.5, 0.6, 1.9], "c": "#d5d0c4", "m": 1},
  {"t": "plate", "s": [3.8, 0.62], "p": [0, 0.62, 1.84], "text": ["개신문화관 광장", "Gaesin Plaza"], "bg": "#2b2524", "fg": "#f7e7c0"}
 ]},
 {"id": "museum_pagoda", "kind": "pagoda", "at": [-88.0, 35.0], "rot": 90, "floors": 5, "size": 1.05, "color": "#b0aba0", "name": ["충북대 박물관 야외 석탑", "CBNU Museum Stone Pagoda"], "about": ["충북대학교 박물관 동쪽 야외 전시장에 세워진 5층 화강암 석탑이에요. 중원 문화권의 유서 깊은 석조 미술 전통을 가까이에서 볼 수 있어요.", "A five-story granite pagoda displayed in the east outdoor yard of the CBNU Museum, showcasing the stone heritage of the Jungwon region."]}
];

/* shuttle-route: 교내 셔틀 노선(실제 교내 순환버스가 없어 게임에서 고른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[-276.4,-477.6],[-235.9,-479.1],[-216.2,-479.4],[-168.9,-457.5],[-138,-427],[-144.1,-405.1],[-164.7,-345.8],[-185.3,-311.7],[-123.2,-267],[-139.9,-243.9],[-219.5,-196.4],[-188.4,-170.1],[-202.4,-150.5],[-241,-190.6],[-258.5,-155.4],[-289.4,-87.2],[-319.7,-23.5],[-328.3,-5.7],[-333.2,3.8],[-308.5,59.3],[-185.2,57.2],[-215.5,210.9],[-146.1,220.7],[-111,220.5],[-54.5,217.7],[-33.3,218.4],[-16,223.5],[51.5,209.4],[53.9,198.7],[55.4,173.9],[55.6,161.7],[55.7,159.2],[19.9,162.2],[55.7,159.2],[67,109.4],[90.4,114.5],[111.6,116.5],[138.6,126.7],[157.6,99.8],[190,123.8],[201.9,106.3],[241.7,49.5],[229,40.4],[208.6,25.8],[229,40.4],[235.9,31.6],[265,53],[258.6,61.6],[271.1,70.6],[217.6,144.4],[214.2,141.6],[190,123.8],[157.6,99.8],[102.9,60.3],[-0.2,5.9],[-74.7,-32],[-120.2,-73.1],[-102.4,-99.7],[-70.1,-144.8],[-46.9,-176],[-28.3,-199.2],[-3.8,-181.9],[27.4,-159.8],[39.4,-151.3],[49.5,-144.2],[61.3,-135.8],[174.6,-55.5],[190.8,-89.7],[197.4,-103.4],[201.1,-111.7],[197.6,-138],[166.5,-160],[134.4,-193.5],[166.5,-160],[197.6,-138],[228.1,-138.8],[260.3,-152.9],[265.6,-159.8],[285.5,-225.8],[288.1,-258.9],[234.2,-272.1],[204.7,-277.7],[158.3,-286.5],[68.4,-276.2],[67,-342.7],[75.9,-347.3],[67,-342.7],[59,-346.2],[48,-340.5],[15.3,-303.4],[-9.1,-270.7],[-32.6,-231.4],[-43.7,-210.1],[-123.2,-267],[-185.3,-311.7],[-237.5,-349.4],[-276.8,-377.4],[-329,-503.1],[-272,-500.5],[-236.3,-500],[-235.9,-479.1],[-276.4,-477.6]] });
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "shuttle", stops: [
  ["gate", "정문", "Main Gate", null, [-317, -439], 3.5],
  ["hq", "대학본부", "University Headquarters", "대학본부", null, 3.5],
  ["union1", "구학생회관", "Old Student Union", "구학생회관", null, 3.5],
  ["scilib", "과학기술도서관", "Science and Technology Library", "과학기술도서관", null, 3.5],
  ["union2", "신학생회관", "New Student Union", "신학생회관", null, 3.5],
  ["lib", "중앙도서관", "Central Library", "중앙도서관 신관", null, 3.5],
  ["hum", "인문대학", "College of Humanities", "인문대학 본관", null, 3.5],
  ["dorm", "개성재", "Gaeseongjae Dormitory", "개성재 관리동", null, 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["올갱이 해장국", "River snail soup", "🍲", 1.13, 180], ["짜글이", "Cheongju pork and kimchi stew", "🍲", 1.14, 170]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 위키미디어 공용 충북대 사진 목록과 일반 캠퍼스 인상(자료가 적어 추정), 개신동 캠퍼스는 갈색, 붉은 벽돌 강의동이 많고 대학본부와 새 연구동은 화강석, 유리. 개성재, 양성재, 양진재, 양현재 건물 이름(계영원, 지선관, 예지관 등)은 기숙사로 둠(재질 서술 자료는 적음) 로드뷰(2026-12-04): 학연산공동교육관 쪽은 짙은 적갈색 벽돌 7층에 층마다 콘크리트 띠.
window.SCHOOL.facades = { mix: {brick:.6, ribbon:.25, stone:.08, glass:.07}, names: [["^대학본부$|제2본관", "stone"], ["중앙도서관 신관|과학기술도서관", "glass"], ["중앙도서관 구관", "brick"], ["법학전문대학원|세종국가정책대학원", "stone"], ["학연산공동기술연구원|첨단바이오|임상연구동|제5 공학관|글로컬교육스포츠센터", "glass"], ["^(계영원|지선관|명덕관|신민관|정의관|진리관|예지관|인의관|등용관|청운관)$|양성재|양현재|개성재", "dorm"], ["개신문화관|학생회관", "brick"]], tint: {brick:"#ffffff"}, brick: "#7c4636" };
