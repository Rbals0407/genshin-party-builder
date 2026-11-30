// 6.0 이후 출시 캐릭터 공략 (KeqingMains 퀵가이드 기준, 확인일 2026-11-29)
// 세트명은 {{영문명}} 으로 쓰면 build.js가 게임 데이터의 한국어 명칭으로 바꾼다. 못 찾으면 영문으로 남긴다.
const T = (reaction, arr) => ({ name: reaction, reaction, members: arr.map(([id, role]) => ({ id, role })) });
const G = (slug, title) => [{ title: `KeqingMains - ${title} Quick Guide`, url: `https://keqingmains.com/q/${slug}-quickguide/` }];
const PRE = '작성자가 잠정 정보라고 명시한 페이지.';

module.exports = {
  Aino: {
    role: '오프필드 물 원소 서포터 (4성)', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna I 기준(수정 2026-04-23). ${PRE} 이후 버전 반영 여부는 확실하지 않음.`,
    teams: [
      T('달 감전(Lunar-Charged)', [['Aino', '물 서포터'], ['Flins', '번개'], ['Ineffa', '번개'], ['Sucrose', '바람']]),
      T('달 감전(Lunar-Charged)', [['Aino', '물 서포터'], ['Ineffa', '번개'], ['Fischl', '번개'], ['Shikanoin Heizou', '바람']]),
      T('달 감전(Lunar-Charged)', [['Aino', '물 서포터'], ['Ineffa', '번개'], ['Ororon', '번개'], ['Ifa', '바람']]),
      T('달 감전(Lunar-Charged)', [['Aino', '물 서포터'], ['Ineffa', '번개'], ['Kamisato Ayato', '물'], ['Xilonen', '유연']]),
      T('Overvape', [['Aino', '물 서포터'], ['Ineffa', '번개 (사실상 필수로 서술)'], ['Yoimiya', '불 딜러'], ['Bennett', '유연']]),
      T('Overvape', [['Aino', '물 서포터'], ['Ineffa', '번개'], ['Chasca', '딜러'], ['Chevreuse', '유연 (6돌 기준)']]),
      T('초개화/발화 계열', [['Aino', '물 (주력 물 원소 공급자는 아님)'], ['Baizhu', '풀'], ['Raiden Shogun', '번개'], ['Xingqiu', '물']]),
      T('초개화/발화 계열', [['Aino', '물'], ['Nahida', '풀'], ['Barbara', '물'], ['Thoma', '불']]),
      T('빙결', [['Aino', '물 공급'], ['Skirk', '얼음 딜러'], ['Dahlia', '유연'], ['Escoffier', '얼음']]),
      T('빙결', [['Aino', '물 공급'], ['Rosaria', '얼음'], ['Kaeya', '얼음'], ['Lan Yan', '바람']]),
      T('유연 채용', [['Aino', '유연 (원소마스터리 버프 목적)'], ['Lauma', '풀'], ['Nilou', '물'], ['Kirara', '풀']]),
      T('유연 채용', [['Aino', '유연'], ['Arlecchino', '불 딜러'], ['Bennett', '버퍼'], ['Yelan', '물']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Silken Moon\'s Serenade}} (팀 원소마스터리 +60/120, 달 반응 피해 +10%) — 주력. 2세트 효과가 원소 충전 효율이라 아이노가 들 때가 많음, 서포터가 들어도 됨', '4세트 {{Instructor}} — 다른 캐릭터가 위 세트를 들 때', '4세트 {{Noblesse Oblige}} — 원소마스터리 버프를 잘 못 쓰는 팀', '4세트 {{Scroll of the Hero of Cinder City}} — 공격력 비의존 피해 보너스 딜러에게 유리'], note: '{{Gilded Dreams}}, {{Flower of Paradise Lost}}는 비권장 (후자는 닐루 개화 팀만 가능).' }
    ],
    mainStats: { sands: '원소 충전 효율 / 원소마스터리', goblet: '원소마스터리 / 물 원소 피해 보너스', circlet: '원소마스터리 / 치명타' },
    substats: '부옵션 별도 순위는 출처에 없음. 스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 확률(파보니우스 발동용) > 원소마스터리 ≥ 치명타 > 공격력%.',
    talent: '폭발 >> 스킬. 달 감전·개화 팀 외에는 특성 레벨업이 중요하지 않다고 서술됨.',
    rotation: '스킬(E) → 폭발(Q)을 쓰고 교체. 보통 메인딜러의 폭발 직후에 넣음 (표기 EQ).',
    sources: G('aino', 'Aino')
  },

  Flins: {
    role: '필드 메인딜러 (번개 장병기) — 피해 대부분이 폭발의 달 감전 직접 피해', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna VI 기준(수정 2026-11-08). ${PRE}`,
    teams: [
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Ineffa', '나드크라이 (찬란한 빛 조건)'], ['Columbina', '물'], ['Sucrose', '바람']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Ineffa', '나드크라이'], ['Aino', '물'], ['Sucrose', '바람']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Ineffa', '나드크라이'], ['Yelan', '물'], ['Sucrose', '바람']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Ineffa', '나드크라이'], ['Furina', '물'], ['Xilonen', '유연']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Fischl', '번개'], ['Columbina', '물'], ['Sucrose', '바람']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Fischl', '번개'], ['Columbina', '물'], ['Durin', '유연']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Fischl', '번개'], ['Mona', '물'], ['Jahoda', '힐러']]),
      T('달 감전(Lunar-Charged)', [['Flins', '메인딜러'], ['Kuki Shinobu', '번개'], ['Aino', '물'], ['Lynette', '바람']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Night of the Sky\'s Unveiling}} — 최적. 달징표 Ascendant Gleam(레벨2)에서 팀 치명타 확률 +30%, 달 반응 피해 +10%', '4세트 {{Marechaussee Hunter}} — 푸리나 팀 임시 선택, 힐러 필요, 팀 달 반응 보너스 없음', '4세트 {{Thundering Fury}} — 피슬 팀 한정, 명의 1돌 이상에서는 비권장', '4세트 {{Gilded Dreams}} — 위 최적 세트 파밍 중 과도기'] }
    ],
    mainStats: { sands: '공격력% 또는 원소마스터리', goblet: '공격력% 또는 원소마스터리 (번개 원소 피해 보너스는 피하라고 서술)', circlet: '치명타 피해 또는 확률 (치확:치피 약 1:2 선호)' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 > 공격력% > 원소마스터리 > 고정 공격력.',
    talent: '폭발 > 90레벨 > 스킬. 일반공격 레벨업은 거의 무의미하다고 서술됨.',
    rotation: '0돌 기본 콤보는 스킬(E)과 일반공격 연계 후 짧은 폭발(sQ)을 섞어 반복. 정확한 순서는 출처 참고.',
    sources: G('flins', 'Flins')
  },

  Lauma: {
    role: '오프필드 개화 서포터, 달 개화(Lunar-Bloom) 버퍼 (풀 법구)', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna V 기준(수정 2026-05-23). ${PRE}`,
    teams: [
      T('달 개화(Lunar-Bloom)', [['Lauma', '풀 서포터'], ['Nefer', '딜러'], ['Columbina', '물'], ['Nahida', '유지/서포트']]),
      T('달 개화(Lunar-Bloom)', [['Lauma', '풀 서포터'], ['Nefer', '딜러'], ['Columbina', '물'], ['Sucrose', '원소마스터리 버퍼']]),
      T('달 개화(Lunar-Bloom)', [['Lauma', '풀 서포터'], ['Nefer', '딜러'], ['Aino', '물'], ['Nahida', '서포트']]),
      T('개화(Bloom)', [['Lauma', '풀 서포터'], ['Nilou', '물 딜러'], ['Sangonomiya Kokomi', '힐러'], ['Nahida', '풀']]),
      T('개화(Bloom)', [['Lauma', '풀 서포터'], ['Nilou', '물'], ['Xingqiu', '물'], ['Kaveh', '필드 드라이버']]),
      T('초개화(Hyperbloom)', [['Lauma', '풀 서포터'], ['Ineffa', '번개 트리거'], ['Neuvillette', '물 딜러'], ['Furina', '물/버퍼']]),
      T('초개화(Hyperbloom)', [['Lauma', '풀 서포터'], ['Raiden Shogun', '번개 트리거'], ['Xingqiu', '물'], ['Yelan', '물 딜러']]),
      T('발화(Burgeon)', [['Lauma', '풀 서포터'], ['Thoma', '불 트리거'], ['Sangonomiya Kokomi', '물'], ['Fischl', '번개']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Silken Moon\'s Serenade}} — 가장 흔함 (팀 원소마스터리와 달 반응 피해 증가, 2세트 원소 충전 효율 +20%)', '4세트 {{Deepwood Memories}} — 풀 저항 추가 감소용 (달 개화 피해는 2세트 효과 혜택 없음)', '2세트 혼합(원소마스터리/원소 충전 효율) — 풀 원소 3명 팀에서 강함', '4세트 {{Gilded Dreams}} — 원소마스터리가 높을 때, 팀원이 이미 최적 서포트 세트를 든 경우'], note: '4세트 {{Night of the Sky\'s Unveiling}}는 찬란한 빛 팀에서 라우마가 딜을 많이 넣을 때만의 틈새 선택.' }
    ],
    mainStats: { sands: '원소마스터리 또는 원소 충전 효율', goblet: '원소마스터리', circlet: '원소마스터리, 그다음 치명타' },
    substats: '부옵션 전체 순위는 출처에 없음. 스탯 우선순위: 원소 충전 효율(필요량까지) > 원소마스터리 > 치명타.',
    talent: '스킬 = 폭발 > 90레벨. 90레벨은 결국 권장하나 우선순위는 높지 않다고 서술됨.',
    rotation: '기본은 강스킬(hE)과 폭발(Q)을 함께 사용. 네페르 팀(콜롬비나 없음)은 탭 스킬(tE)+Q. 첫 로테이션은 스킬 → 팀원 행동 → Q hE.',
    sources: G('lauma', 'Lauma')
  },

  Nefer: {
    role: '필드 메인딜러 (풀 법구) — 거의 항상 달 개화 딜러, 나드크라이 팀원 필요(라우마 이상적)', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna II 기준(수정 2026-05-11). ${PRE} 버전이 오래돼 이후 변경 가능성 있음 (확실하지 않음).`,
    teams: [
      T('달 개화(Lunar-Bloom)', [['Nefer', '메인딜러'], ['Aino', '물 (필수)'], ['Lauma', '나드크라이 (권장)'], ['Kuki Shinobu', '유연']]),
      T('달 개화(Lunar-Bloom)', [['Nefer', '메인딜러'], ['Aino', '물'], ['Lauma', '나드크라이'], ['Nahida', '유연']]),
      T('달 개화(Lunar-Bloom)', [['Nefer', '메인딜러'], ['Aino', '물'], ['Lauma', '나드크라이'], ['Sucrose', '유연']]),
      T('달 개화(Lunar-Bloom)', [['Nefer', '메인딜러'], ['Sangonomiya Kokomi', '물'], ['Lauma', '나드크라이'], ['Nahida', '풀']]),
      T('달 개화(Lunar-Bloom)', [['Nefer', '메인딜러'], ['Furina', '물'], ['Lauma', '나드크라이'], ['Ineffa', '유연']]),
      T('달 개화 (라우마 없음, 딜 낮음)', [['Nefer', '메인딜러'], ['Aino', '물'], ['Nahida', '풀'], ['Kuki Shinobu', '유연']]),
      T('달 개화 (제한 보유)', [['Nefer', '메인딜러'], ['Aino', '물'], ['Collei', '풀'], ['Kuki Shinobu', '유연']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Night of the Sky\'s Unveiling}} — 압도적 최적 (찬란한 빛에서 치명타 확률 +30%, 달 개화 피해 +10%, 원소마스터리 +80)', '4세트 {{Gilded Dreams}} (원소마스터리 2+2) — 훨씬 약함, 파밍 중 과도기'], note: '팀원: 한 명에게 4세트 {{Deepwood Memories}}, 유연 슬롯에 4세트 {{Instructor}} 또는 {{Silken Moon\'s Serenade}}.' }
    ],
    mainStats: { sands: '원소마스터리', goblet: '원소마스터리', circlet: '치명타 (대안: 원소마스터리, 치명타 > 원소마스터리)' },
    substats: '별도 부옵션 순위는 출처에 없음. 원소 충전 효율은 필요량까지(풀 2~3명 팀 100%, 풀 단독 105%), 그다음 치명타, 그다음 원소마스터리. 치명타 피해 왕관이 대체로 선호됨.',
    talent: '스킬 > 폭발. 피해 대부분이 스킬에서 나온다고 서술됨.',
    rotation: '대시 캔슬을 쓰는 기본 콤보는 스킬 후 강공격을 대시 캔슬로 반복. 대시를 쓰지 않으면 안정적이지만 6돌 전에는 딜이 낮음. 정확한 표기는 출처 참고.',
    sources: G('nefer', 'Nefer')
  },

  Durin: {
    role: '오프필드 폭발 딜러/서포터 (불 한손검) — 백(White): 팀 지원·저항 감소, 흑(Dark): 개인 융해/증발 딜', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.1 기준(수정 2026-10-20). ${PRE} 페이지 후반(딜러 팀 일부)을 확인하지 못함.`,
    teams: [
      T('과부하(Overloaded)', [['Durin', '불 오프필드'], ['Raiden Shogun', '필드 딜러'], ['Fischl', '번개 오프필드'], ['Chevreuse', '서포터 (6돌 기준)']]),
      T('바람/바르카', [['Durin', '불 오프필드'], ['Varka', '필드 바람 딜러'], ['Nicole', '버퍼·실드'], ['Venti', '바람']]),
      T('바람/바르카', [['Durin', '불 오프필드'], ['Varka', '필드 바람 딜러'], ['Nicole', '버퍼·실드'], ['Prune', '바람']]),
      T('풀', [['Durin', '불 오프필드'], ['Kinich', '딜러'], ['Emilie', '풀'], ['Nicole', '유연']]),
      T('바위 단일', [['Durin', '불 오프필드'], ['Arataki Itto', '딜러'], ['Albedo', '바위'], ['Gorou', '바위']]),
      T('바람(Venti)', [['Durin', '불 오프필드'], ['Venti', '필드 딜러'], ['Faruzan', '바람 (6돌 기준)'], ['Bennett', '버퍼']]),
      T('플린스', [['Durin', '불 오프필드'], ['Flins', '딜러'], ['Ineffa', '번개'], ['Columbina', '물']]),
      T('융해(Melt)', [['Durin', '불 오프필드'], ['Lohen', '필드 얼음 딜러'], ['Nicole', '서포터'], ['Citlali', '유연']]),
      T('증발(Vape)', [['Durin', '필드 딜러'], ['Furina', '물'], ['Mona', '물'], ['Bennett', '유연']])
    ],
    artifacts: [
      { context: '개인 딜러용', sets: ['4세트 {{A Day Carved From Rising Winds}} — 개인 딜 최적 (마녀의 숙제 완료 필요)', '4세트 {{Noblesse Oblige}} — 딜 선택지, 위 세트보다 열세'], note: '일부 약식 이름(CW, GD, FoPL 등)으로만 서술된 임시 세트는 생략함.' },
      { context: '서포트용', sets: ['4세트 {{Celestial Gift}} — 불 원소 피해% 버프를 중시하는 팀원에게 최적', '4세트 {{Noblesse Oblige}} — 공격력 스케일 딜러 팀의 기본', '4세트 {{Deepwood Memories}} — 키니치·에밀리 같은 풀 딜러 팀'] }
    ],
    mainStats: { sands: '공격력% (원소마스터리도 가능, 필요 원소 충전 효율이 150% 초과면 원소 충전 효율)', goblet: '불 원소 피해 보너스 또는 공격력% (비슷)', circlet: '치명타 확률 또는 피해 (치명타 비율 맞춤)' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 > 공격력% ≥ 원소마스터리 > 고정 공격력.',
    talent: '폭발 > 스킬 > 일반공격 (일반공격은 80레벨이면 충분, 필드 딜러로 쓸 때만 중요).',
    rotation: '폭발 중심의 오프필드 딜러. 예시(바르카 팀): 두린 스킬 2회 + 폭발 → 프루네 → 니콜 → 바르카 딜.',
    sources: G('durin', 'Durin')
  },

  Jahoda: {
    role: '오프필드 서포터/힐러 (바람 활, 4성) — 원소 오프필드 공급·달징표 레벨 상승, 공급은 찬란한 빛이 있어야 가능', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna III 기준(수정 2026-01-06). ${PRE} 가장 오래된 갱신이라 이후 변경 가능성 있음 (확실하지 않음).`,
    teams: [
      T('플린스', [['Jahoda', '유연 서포터'], ['Flins', '딜러'], ['Mona', '물'], ['Fischl', '번개']]),
      T('달 감전/Overvape', [['Jahoda', '유연 서포터'], ['Ineffa', '번개'], ['Mona', '물'], ['Durin', '불']]),
      T('푸리나/달 감전', [['Jahoda', '유연 서포터'], ['Ineffa', '번개'], ['Furina', '물'], ['Ifa', '바람']]),
      T('네페르', [['Jahoda', '유연 서포터'], ['Nefer', '딜러'], ['Xingqiu', '물'], ['Lauma', '풀']]),
      T('제한 보유', [['Jahoda', '서포터'], ['Aino', '물'], ['Fischl', '번개'], ['Sucrose', '바람']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Viridescent Venerer}} — 가장 자연스러우나 스킬/폭발 쿨타임이 길어 업타임 불안정', '4세트 {{Silken Moon\'s Serenade}} — 팀 원소마스터리 +60/120, 달 반응 팀에 좋음', '4세트 {{Tenacity of the Millelith}} — 공격력 스케일 팀원 (찬란한 빛에서 스킬이 2초마다 타격)', '4세트 {{Instructor}} — 네페르 팀 등 VV 가치가 낮을 때 (원소마스터리 +120)', '4세트 {{Deepwood Memories}} — 네페르 팀'] }
    ],
    mainStats: { sands: '원소 충전 효율 또는 공격력%', goblet: '공격력%', circlet: '치명타 확률 또는 치유 보너스, 그다음 공격력%' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 공격력% > 치명타 (> 원소마스터리). 파보니우스 활 사용 시 치명타 권장.',
    talent: '폭발 > 스킬.',
    rotation: '기본은 스킬(E) → 폭발(Q) (플라스크 충전 후 폭발). 찬란한 빛 팀이 아니거나 필드 시간이 짧아도 될 때는 스킬 2회 후 폭발(EEQ).',
    sources: G('jahoda', 'Jahoda')
  },

  Columbina: {
    role: '오프필드 물 원소 공급 / 달 반응 버퍼 (물 법구) — 필드 달 개화 딜러로도 가능', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.0 기준(수정 2026-09-20). ${PRE} 달 결정화 팀 섹션은 확인하지 못함.`,
    teams: [
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Ineffa', '오프필드 딜러'], ['Flins', '필드 딜러'], ['Sucrose', '바람 버퍼']]),
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Fischl', '번개'], ['Flins', '필드 딜러'], ['Xilonen', '힐러']]),
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Ineffa', '번개'], ['Raiden Shogun', '필드 번개 딜러'], ['Sucrose', '바람']]),
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Ineffa', '번개'], ['Neuvillette', '필드 물 딜러'], ['Kaedehara Kazuha', '바람 서포트']]),
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Ineffa', '번개'], ['Yelan', '물'], ['Hu Tao', '필드 불 딜러']]),
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Fischl', '버퍼'], ['Mona', '버퍼'], ['Arlecchino', '필드 불 딜러']]),
      T('달 감전(Lunar-Charged)', [['Columbina', '물'], ['Fischl', '번개'], ['Durin', '불'], ['Jahoda', '찬란한 빛 활성화']]),
      T('달 감전 (제한 보유)', [['Columbina', '물'], ['Fischl', '번개'], ['Aino', '물'], ['Lan Yan', '바람']]),
      T('달 개화(Lunar-Bloom)', [['Columbina', '물'], ['Lauma', '풀 버퍼'], ['Nefer', '필드 하이퍼캐리'], ['Nahida', '서포트']]),
      T('달 개화(Lunar-Bloom)', [['Columbina', '물'], ['Lauma', '풀 버퍼'], ['Nefer', '필드 하이퍼캐리'], ['Sucrose', '서포트']]),
      T('달 개화(Lunar-Bloom)', [['Columbina', '물'], ['Collei', '풀'], ['Nefer', '필드 딜러'], ['Aino', '물']]),
      T('달 개화(Lunar-Bloom)', [['Columbina', '물'], ['Lauma', '풀'], ['Ineffa', '초개화 트리거'], ['Kamisato Ayato', '서포트']]),
      T('달 개화(Lunar-Bloom)', [['Columbina', '필드 달 개화 딜러'], ['Lauma', '풀'], ['Nilou', '물'], ['Nahida', '풀']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Silken Moon\'s Serenade}} — 팀원이 다른 세트가 더 맞을 때의 기본 (2세트가 원소 충전 효율 확보에 도움)', '4세트 {{Aubade of Morningstar and Moon}} — 찬란한 빛 팀의 오프필드 개인 딜 최적', '4세트 {{Night of the Sky\'s Unveiling}} — 필드 플레이용 최적이나 치명타 확률 확보가 어려움', '2세트 혼합(원소 충전 효율/HP%/원소마스터리) — 무난한 대안', '4세트 {{Tenacity of the Millelith}} — SMS를 다른 캐릭터가 들 때 서포트 선택'], note: '4세트 {{Golden Troupe}}는 Nascent Gleam 팀에서 최적. HP% 3개 주옵션은 비권장.' }
    ],
    mainStats: { sands: '원소 충전 효율 또는 HP% (요구 충전량이 높고 매 로테 폭발할 때 충전 효율)', goblet: 'HP% (물 원소 피해 보너스나 원소마스터리도 일부 팀에서 경쟁)', circlet: '치명타 또는 HP%' },
    substats: '별도 부옵션 순위는 출처에 없음. 스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 = HP% > 원소마스터리 > 고정 HP.',
    talent: '오프필드: 스킬·폭발 > 캐릭터 레벨. 필드: 일반공격 = 스킬 ≥ 캐릭터 레벨 ≥ 폭발.',
    rotation: '오프필드 기본은 스킬(E) → 폭발(Q) 후 교체.',
    sources: G('columbina', 'Columbina')
  },

  Illuga: {
    role: '오프필드 버퍼 (바위 장병기, 4성) — 지바이 등 바위 딜러 지원', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.1 기준(수정 2026-10-27). ${PRE}`,
    teams: [
      T('지바이 서포트', [['Illuga', '바위 버퍼'], ['Zibai', '필드 딜러'], ['Columbina', '물'], ['Linnea', '바위']]),
      T('지바이 서포트', [['Illuga', '바위 버퍼'], ['Zibai', '필드 딜러'], ['Columbina', '물'], ['Zhongli', '바위']]),
      T('지바이 서포트', [['Illuga', '바위 버퍼'], ['Zibai', '필드 딜러'], ['Columbina', '물'], ['Chiori', '바위']]),
      T('지바이 서포트', [['Illuga', '바위 버퍼'], ['Zibai', '필드 딜러'], ['Linnea', '바위'], ['Aino', '물']]),
      T('바위 딜러 서포트', [['Illuga', '바위 버퍼'], ['Arataki Itto', '딜러'], ['Columbina', '물'], ['Linnea', '바위']]),
      T('바위 딜러 서포트', [['Illuga', '바위 버퍼'], ['Navia', '딜러'], ['Columbina', '물'], ['Yelan', '물']]),
      T('바위 딜러 서포트', [['Illuga', '바위 버퍼'], ['Noelle', '딜러'], ['Columbina', '물'], ['Furina', '물']]),
      T('바위 딜러 서포트', [['Illuga', '바위 버퍼'], ['Chiori', '딜러'], ['Aino', '물'], ['Linnea', '바위']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Silken Moon\'s Serenade}} — 지바이와 최적 (명의 0~1돌은 업타임 제한, 2돌에서 완전)', '4세트 {{Instructor}} — 위 세트의 대안 (같은 업타임 제한)', '4세트 {{Scroll of the Hero of Cinder City}} — SMS/교관 보유자가 이미 있을 때', '4세트 {{Noblesse Oblige}} — 다른 팀원이 못 들 때 바위 딜러용 기본', '2세트 조합 — 4세트 파밍 중 (원소마스터리 2+2는 야상곡 중첩 최대, 충전 효율은 요구량 충족)'] }
    ],
    mainStats: { sands: '원소마스터리 또는 원소 충전 효율', goblet: '원소마스터리', circlet: '원소마스터리 또는 치명타 확률' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 원소마스터리 > 치명타 > 방어력% > 고정 방어력. 파보니우스 장창 사용 시 치명타 확률이 더 중요.',
    talent: '폭발 우선, 그다음 캐릭터 레벨 (80/90 돌파로 원소마스터리 극대화). 스킬 레벨은 우선순위 아님.',
    rotation: '표준 콤보는 스킬(E) → 폭발(Q) (자기 입자로 폭발). 폭발 후 스킬(Q E)은 다음 캐릭터에게 입자를 보내는 용도.',
    sources: G('illuga', 'Illuga')
  },

  Zibai: {
    role: '필드 메인딜러 (바위 한손검) — 달 결정화(Lunar-Crystallize) 개시', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna VI 기준(수정 2026-10-05). ${PRE}`,
    teams: [
      T('바위 3인', [['Zibai', '메인딜러'], ['Illuga', '바위 서포터'], ['Linnea', '서포트·바위 저항 감소·힐'], ['Columbina', '오프필드 물 딜러']]),
      T('바위 3인', [['Zibai', '메인딜러'], ['Linnea', '서포트'], ['Gorou', '버퍼'], ['Columbina', '물']]),
      T('바위 3인', [['Zibai', '메인딜러'], ['Linnea', '서포트'], ['Xilonen', '버퍼·배터리'], ['Columbina', '물']]),
      T('바위 3인', [['Zibai', '메인딜러'], ['Illuga', '바위 서포터'], ['Zhongli', '실드·저항 감소'], ['Columbina', '물']]),
      T('바위 3인', [['Zibai', '메인딜러'], ['Illuga', '바위 서포터'], ['Chiori', '오프필드 딜러'], ['Columbina', '물']]),
      T('바위 3인', [['Zibai', '메인딜러'], ['Illuga', '바위 서포터'], ['Linnea', '서포트'], ['Aino', '물 공급']]),
      T('바위 3인', [['Zibai', '메인딜러'], ['Illuga', '바위 서포터'], ['Gorou', '버퍼'], ['Aino', '물 공급']]),
      T('바위 2인', [['Zibai', '메인딜러'], ['Xilonen', '버퍼·배터리'], ['Columbina', '물'], ['Furina', '물 공급']]),
      T('바위 2인', [['Zibai', '메인딜러'], ['Xilonen', '버퍼·배터리'], ['Columbina', '물'], ['Aino', '물 공급']]),
      T('바위 2인', [['Zibai', '메인딜러'], ['Linnea', '서포트'], ['Columbina', '물'], ['Ineffa', '유지']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Night of the Sky\'s Unveiling}} — 최적 (원소마스터리 +80, 치명타 확률 +30%, 팀 달 반응 피해 +10%)', '4세트 {{Husk of Opulent Dreams}} 또는 2세트 Husk + 원소마스터리 2세트 — 훨씬 약함, 최적 세트 전 임시용'] }
    ],
    mainStats: { sands: '방어력%', goblet: '방어력% (바위 피해%나 원소마스터리보다 선호)', circlet: '치명타 확률 또는 피해 (치명타 피해 무기나 6돌 고로 팀이면 치확이 유리)' },
    substats: '별도 부옵션 순위는 출처에 없음. 스탯 우선순위: 치명타 > 방어력% > 원소마스터리 > 원소 충전 효율.',
    talent: '스킬 우선, 그다음 캐릭터 레벨 = 폭발. 일반공격 레벨은 불필요.',
    rotation: '0돌 기본 콤보: 스킬(E) 후 일반공격4 + 스킬을 반복. 폭발이 있으면 일반공격 중 하나를 N1+Q로 교체.',
    sources: G('zibai', 'Zibai')
  },

  Varka: {
    role: '필드 메인딜러 (바람 양손검) — 바람 피해 + 팀원에 따라 불/물/번개/얼음 피해', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.1 기준. ${PRE}`,
    teams: [
      T('불 2인 (최선)', [['Varka', '메인딜러'], ['Prune', '바람'], ['Nicole', '불 버퍼'], ['Durin', '불 오프필드 딜러']]),
      T('불 2인', [['Varka', '메인딜러'], ['Venti', '바람'], ['Bennett', '버퍼·힐러'], ['Durin', '불 오프필드 딜러']]),
      T('불 2인', [['Varka', '메인딜러'], ['Prune', '바람'], ['Nicole', '버퍼'], ['Bennett', '버퍼·힐러']]),
      T('불 2인 (제한 보유)', [['Varka', '메인딜러'], ['Sucrose', '바람 버퍼'], ['Bennett', '버퍼·힐러'], ['Dehya', '불 오프필드 딜러']]),
      T('물 2인', [['Varka', '메인딜러'], ['Prune', '바람'], ['Vodyanitsa', '힐러·버퍼'], ['Furina', '버퍼/딜러']]),
      T('물 2인', [['Varka', '메인딜러'], ['Prune', '바람'], ['Mona', '버퍼'], ['Furina', '딜러']]),
      T('얼음 2인', [['Varka', '메인딜러'], ['Prune', '바람'], ['Odette', 'Stellar Swirl 개시'], ['Escoffier', '딜러']]),
      T('얼음 2인', [['Varka', '메인딜러'], ['Prune', '바람'], ['Escoffier', '딜러·힐러'], ['Shenhe', '버퍼']]),
      T('번개 2인 (일반적으로 비권장 서술)', [['Varka', '메인딜러'], ['Venti', '바람'], ['Iansan', '버퍼'], ['Fischl', '번개 오프필드 딜러']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{A Day Carved From Rising Winds}} — 최적 (무조건적인 공격력% 증가, 헥세레이 캐릭터로서 치확 추가)', '4세트 {{Marechaussee Hunter}} — 푸리나 팀 2위 (푸리나 HP 소모 필요)', '4세트 {{Scarlet Proof}} — Stellar Swirl 팀 2위', '4세트 {{Shimenawa\'s Reminiscence}} — 범용 2위, 특수 강공격과 권장', '4세트 {{Gladiator\'s Finale}} — 최적 세트 파밍 중 쉬운 대안'], note: '팀원: 불/물/번개/얼음 헥세레이 팀원에 4세트 {{Celestial Gift}}, 바람 팀원에 4세트 {{Viridescent Venerer}}.' }
    ],
    mainStats: { sands: '공격력%', goblet: '불/물/번개/얼음 원소 피해% 또는 공격력% (팀 버프에 따라). 2돌에서는 바람 피해%도 경쟁', circlet: '치명타 피해 / 치명타 확률' },
    substats: '스탯 우선순위: 치명타 > 공격력% (> 원소마스터리) > 고정 공격력. 원소 충전 효율은 권장하지 않는다고 서술됨.',
    talent: '스킬 우선, 그다음 캐릭터 레벨. 폭발은 거의 쓸 가치가 없어 1레벨 유지하고 캐릭터 레벨을 올리라고 서술됨. 일반공격은 불필요.',
    rotation: '예시(불 2인 팀): 두린 스킬 2회 + 폭발 → 프루네 → 니콜 → 바르카 스킬과 콤보. 정확한 콤보는 출처 참고.',
    sources: G('varka', 'Varka')
  },

  Linnea: {
    role: '오프필드 딜러·달 결정화 서포트 (바위 활) — 팀 힐(폭발), 원소마스터리 버프, 바위 저항 감소', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna VI 기준(수정 2026-10-18). ${PRE}`,
    teams: [
      T('지바이', [['Linnea', '서포트'], ['Zibai', '필드 딜러'], ['Columbina', '물'], ['Gorou', '서포트']]),
      T('지바이', [['Linnea', '서포트'], ['Zibai', '필드 딜러'], ['Columbina', '물'], ['Illuga', '서포트']]),
      T('나비아', [['Linnea', '서포트·힐러'], ['Navia', '필드 딜러'], ['Columbina', '물'], ['Furina', '버퍼']]),
      T('이토', [['Linnea', '오프필드 서브딜러·유지'], ['Arataki Itto', '필드 딜러'], ['Gorou', '서포트'], ['Columbina', '물']]),
      T('네페르', [['Linnea', '유지·유틸 (폭발만 사용)'], ['Nefer', '필드 딜러'], ['Lauma', '풀'], ['Columbina', '물']]),
      T('제한 보유', [['Linnea', '오프필드 딜러'], ['Noelle', '필드 딜러'], ['Aino', '물'], ['Gorou', '서포트']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Husk of Opulent Dreams}} — 범용 최적 (방어력%가 4번째 돌파 원소마스터리 버프를 키움)', '4세트 {{Aubade of Morningstar and Moon}} — 달 결정화 피해 증가, 다른 나드크라이 캐릭터와 있을 때 가장 좋음', '4세트 {{Silken Moon\'s Serenade}} — 팀 버프 최적, 팀원이 못 들 때 린네아가 듦 (개인 딜 일부 손해)', '4세트 {{Instructor}} — 4성 선택지, 방어력·치명타 한계로 위 세트 권장', '2세트 혼합(방어력%/원소마스터리/충전 효율) — 파밍 중 과도기'], note: '4세트 {{Tenacity of the Millelith}}는 나비아·응광 같은 공격력 스케일 딜러 팀 한정.' }
    ],
    mainStats: { sands: '방어력%', goblet: '방어력% (바위 피해 보너스보다 권장)', circlet: '치명타 ≥ 방어력% (출처 표기대로)' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 > 방어력% > 원소마스터리. 매 로테 폭발 시 충전 효율 170~185%, 폭발이 될 때만 쓰면 100%.',
    talent: '스킬 > 캐릭터 레벨 > 폭발. 일반공격은 오프필드 표준 플레이에서 생략.',
    rotation: '오프필드 서포터로 스킬 → 폭발 후 교체하는 형태 (상세 콤보는 출처 참고).',
    sources: G('linnea', 'Linnea')
  },

  Lohen: {
    role: '필드 메인딜러 (얼음 장병기) — 정방향 융해(Forward Melt) 개시, 역융해·발화융해·빙결·얼음 단일 팀 딜러', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.1 기준(수정 2026-09-28). ${PRE} 6돌 콤보는 출처에 "Stay tuned"로 미공개.`,
    teams: [
      T('정방향 융해(Forward Melt)', [['Lohen', '융해 개시 딜러'], ['Durin', '불 오프필드 딜러'], ['Nicole', '서포터'], ['Citlali', '유연']]),
      T('정방향 융해(Forward Melt)', [['Lohen', '융해 개시 딜러'], ['Mavuika', '불 오프필드 딜러'], ['Nicole', '서포터'], ['Citlali', '유연']]),
      T('정방향 융해(Forward Melt)', [['Lohen', '융해 개시 딜러'], ['Durin', '불 오프필드 딜러'], ['Albedo', '바위 오프필드 딜러'], ['Xilonen', '서포터']]),
      T('정방향 융해(Forward Melt)', [['Lohen', '융해 개시 딜러'], ['Durin', '불 오프필드 딜러'], ['Escoffier', '얼음 딜러·서포터'], ['Furina', '서포터']]),
      T('정방향 융해 (제한 보유)', [['Lohen', '융해 개시 딜러'], ['Xiangling', '불 딜러'], ['Bennett', '서포터'], ['Kaeya', '얼음 서포터']]),
      T('발화융해/역융해', [['Lohen', '필드 딜러'], ['Durin', '불 개시'], ['Emilie', '풀'], ['Nicole', '서포터']]),
      T('빙결/얼음 단일', [['Lohen', '필드 딜러'], ['Escoffier', '얼음 딜러'], ['Furina', '물'], ['Vodyanitsa', '물/헥세레이 서포트']]),
      T('빙결/얼음 단일', [['Lohen', '필드 딜러'], ['Escoffier', '얼음 딜러'], ['Furina', '물'], ['Skirk', '얼음 딜러']]),
      T('빙결/얼음 단일', [['Lohen', '필드 딜러'], ['Escoffier', '얼음 딜러'], ['Albedo', '바위 딜러'], ['Xilonen', '바위 서포트']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{A Day Carved From Rising Winds}} — 거의 모든 플레이스타일 최적, 파밍 권장', '4세트 {{Shimenawa\'s Reminiscence}} — 2위, 이미 있을 때만 사용 (파밍 가치 없음)'] },
      { context: '발화융해', sets: ['4세트 {{Unfinished Reverie}} — 위 세트보다 근소 우위이나 Rising Winds 파밍이 더 낫다고 서술'] },
      { context: '빙결', sets: ['4세트 {{Marechaussee Hunter}} (푸리나 있을 때), 4세트 {{Blizzard Strayer}} — 차선. Blizzard Strayer는 필드 시간 대부분 적이 얼어 있을 때만 의미'], note: '2세트 얼음 피해% + 2세트 공격력% 조합은 Rising Winds 대비 약 10% 낮음.' }
    ],
    mainStats: { sands: '공격력% 또는 원소마스터리', goblet: '얼음 원소 피해 보너스 (강한 팀 피해 버프에 공격력 버프가 적을 때만 공격력%가 근접)', circlet: '치명타 피해 또는 확률' },
    substats: '부옵션 개별 순위는 출처에 없음. 스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 > 공격력% ≥ 원소마스터리.',
    talent: '스킬 > 폭발. 일반공격은 레벨업 불필요.',
    rotation: '표준 콤보는 스킬(E)과 일반공격1+강공격 반복을 기본으로 스킬/폭발을 사이에 삽입. 정확한 순서는 출처 참고.',
    sources: G('lohen', 'Lohen')
  },

  Nicole: {
    role: '오프필드 서포터 (불 법구) — 팀 공격력 고정 수치 버프 + 실드', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna VIII 기준(수정 2026-10-26). ${PRE}`,
    teams: [
      T('두린 기반', [['Nicole', '서포터'], ['Varka', '헥세레이 딜러'], ['Durin', '불 오프필드 딜러'], ['Prune', '바람']]),
      T('두린 기반', [['Nicole', '서포터'], ['Lohen', '헥세레이 딜러'], ['Durin', '불 오프필드 딜러'], ['Citlali', '유연']]),
      T('두린 기반', [['Nicole', '서포터'], ['Kinich', '딜러'], ['Durin', '불 오프필드 딜러'], ['Emilie', '풀']]),
      T('헥세레이 개시(Mona)', [['Nicole', '서포터'], ['Durin', '불 오프필드 딜러'], ['Mona', '헥세레이'], ['Sucrose', '바람']]),
      T('나비아', [['Nicole', '서포터'], ['Mona', '헥세레이'], ['Xilonen', '유연'], ['Navia', '필드 딜러']]),
      T('Overvape', [['Nicole', '서포터'], ['Yoimiya', '딜러'], ['Yelan', '물'], ['Fischl', '번개']]),
      T('과부하(Overloaded)', [['Nicole', '서포터'], ['Arlecchino', '필드 딜러'], ['Chevreuse', '서포터'], ['Fischl', '번개']]),
      T('라자/클레', [['Nicole', '서포터'], ['Razor', '헥세레이 딜러'], ['Chevreuse', '서포터'], ['Bennett', '유연']]),
      T('라자/클레', [['Nicole', '서포터'], ['Klee', '헥세레이 딜러'], ['Furina', '물'], ['Xilonen', '유연']]),
      T('샌드로네', [['Nicole', '서포터'], ['Sandrone', '필드 딜러'], ['Yae Miko', '번개'], ['Qiqi', '얼음']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Celestial Gift}} — 거의 모든 팀의 기본 (니콜 단독 헥세레이면 불 피해 +20%, 헥세레이 2명이면 불 피해 +40%와 필드 캐릭터 원소 피해 +40%)', '4세트 {{Scroll of the Hero of Cinder City}} 또는 4세트 {{Noblesse Oblige}} — 니콜 단독 헥세레이이고 필드 딜러가 불 피해 보너스 비수혜일 때', '2세트 공격력% + 2세트 공격력% — 폭발을 안 쓰고 피해% 세트가 필요 없는 팀 (일부 달 감전·별빛 전도 팀)'] }
    ],
    mainStats: { sands: '공격력% 또는 원소 충전 효율', goblet: '공격력%', circlet: '공격력%' },
    substats: '부옵션 개별 순위는 출처에 없음. 스탯 우선순위: 원소 충전 효율(필요량까지) > 공격력% > 고정 공격력. 스킬 버프를 위해 공격력 4000을 목표로 쌓으라고 서술됨.',
    talent: '스킬 > 폭발 ≥ 90레벨. 일반공격은 레벨업 불필요.',
    rotation: '오프필드 서포터로 스킬(E) → 폭발(Q) 후 교체. 예시: 니콜 EQ → 두린 → 프루네 → 바르카.',
    sources: G('nicole', 'Nicole')
  },

  Prune: {
    role: '오프필드 바람 서포터 (법구, 4성) — 공격력 비례 팀 피해 보너스, 헥세레이 바람 딜러 공격력% 버프', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, Luna VII 기준(수정 2026-08-27). ${PRE} 일부 팀원의 역할은 출처에 명시되지 않음.`,
    teams: [
      T('헥세레이 바람 딜러', [['Prune', '바람'], ['Varka', '필드 딜러'], ['Durin', '불 오프필드 딜러'], ['Nicole', '서포터']]),
      T('헥세레이 바람 딜러', [['Prune', '바람'], ['Venti', '필드 딜러'], ['Durin', '불 오프필드 딜러'], ['Nicole', '서포터']]),
      T('헥세레이 필드 딜러', [['Prune', '바람'], ['Lohen', '필드 딜러'], ['Durin', '불 오프필드 딜러'], ['Nicole', '서포터']]),
      T('비헥세레이 딜러', [['Prune', '바람'], ['Neuvillette', '(역할 명시 없음)'], ['Furina', '(역할 명시 없음)'], ['Albedo', '(역할 명시 없음, 세트 보유)']]),
      T('비헥세레이 딜러', [['Prune', '바람'], ['Mavuika', '(역할 명시 없음)'], ['Citlali', '(역할 명시 없음)'], ['Bennett', '(역할 명시 없음)']]),
      T('제한 보유', [['Prune', '바람'], ['Fischl', '번개'], ['Keqing', '딜러'], ['Kirara', '풀']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Viridescent Venerer}} — 온필드로 확산한 원소의 저항 감소', '4세트 {{Celestial Gift}} — 벤티 같은 바람 피해 딜러 버프, 프루네가 딜러의 원소를 확산 못 할 때도 들 수 있음', '4세트 {{Scroll of the Hero of Cinder City}} / {{Noblesse Oblige}} — 이미 다른 캐릭터가 Celestial Gift를 든 바람 팀 대안'] }
    ],
    mainStats: { sands: '공격력% 또는 원소 충전 효율', goblet: '공격력%', circlet: '공격력%' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 공격력% > 치명타 확률(파보니우스 코덱스) > 치명타.',
    talent: '캐릭터 레벨 >> 폭발 > 스킬.',
    rotation: '스킬(E) (선택적 E 추가) → 폭발(Q) 후 교체.',
    sources: G('prune', 'Prune')
  },

  Sandrone: {
    role: '필드 메인딜러 (얼음 양손검) — 별빛 전도(Stellar-Conduct) 딜러, 별빛 소용돌이는 보조 선택', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.1 기준(수정 2026-09-28). ${PRE} 원소 충전 효율 계산은 6.7 기준으로 마지막 갱신됨.`,
    teams: [
      T('별빛 전도', [['Sandrone', '메인딜러'], ['Yae Miko', '번개'], ['Odette', '얼음'], ['Escoffier', '유연']]),
      T('별빛 전도', [['Sandrone', '메인딜러'], ['Yae Miko', '번개'], ['Odette', '얼음'], ['Qiqi', '유연 (6돌 기준 서술)']]),
      T('별빛 전도', [['Sandrone', '메인딜러'], ['Alyosha', '번개 (6돌 기준)'], ['Odette', '얼음'], ['Vodyanitsa', '유연']]),
      T('별빛 전도', [['Sandrone', '메인딜러'], ['Yae Miko', '번개'], ['Qiqi', '얼음'], ['Escoffier', '유연']]),
      T('별빛 전도', [['Sandrone', '메인딜러'], ['Yae Miko', '번개'], ['Escoffier', '얼음'], ['Nicole', '유연']]),
      T('별빛 전도', [['Sandrone', '메인딜러'], ['Beidou', '번개 (6돌 기준)'], ['Diona', '얼음 (6돌 기준)'], ['Sucrose', '유연']]),
      T('별빛 전도 (제한 보유)', [['Sandrone', '메인딜러'], ['Alyosha', '번개'], ['Charlotte', '얼음'], ['Sucrose', '유연']]),
      T('달 감전 대안', [['Sandrone', '딜러'], ['Columbina', '물'], ['Ineffa', '번개'], ['Yae Miko', '번개']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Disenchantment in Deep Shadow}} — 필드 별빛 전도 딜러에게 압도적 최적', '4세트 {{Gilded Dreams}} — 위 세트가 없을 때 차선', '2세트 공격력% + 2세트 공격력% 또는 원소마스터리 — 4세트가 없을 때 무난', '4세트 {{A Day Carved From Rising Winds}} — 2+2보다 공격력% 면에서 낫지만 전체 스탯이 나쁘면 제외'], note: '팀원 한 명이 4세트 {{Heart of the Furnace}}를 서포트 기본으로 들며 보통 샌드로네는 아님.' }
    ],
    mainStats: { sands: '공격력%', goblet: '공격력% (얼음 피해 보너스는 별빛 전도 피해에 영향 없음)', circlet: '치명타' },
    substats: '스탯 우선순위: 원소 충전 효율(필요량까지) > 치명타 > 공격력% > 원소마스터리. 충전 효율 요구량은 얼음 +1·매 로테 폭발 시 130~165%, 얼음 +2/번개 +2 시 120~140%, 폭발 격로테 시 100% (140% 초과는 더 쌓지 않음).',
    talent: '일반공격 > 폭발 > 스킬.',
    rotation: '0돌 기본: 강공격+스킬을 3회 반복 (폭발 가능하면 추가). 1돌 이상은 2회 반복. 스킬 캔슬 방식은 출처 참고.',
    sources: G('sandrone', 'Sandrone')
  },

  Alyosha: {
    role: '오프필드 번개 서포터 (장병기, 4성) — 별빛 전도 팀 서포트, 힐·버프', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.0 기준(수정 2026-08-18). ${PRE}`,
    teams: [
      T('별빛 전도', [['Alyosha', '유연/서포트'], ['Cyno', '필드 딜러'], ['Odette', '오프필드 서포트'], ['Yae Miko', '오프필드 딜러']]),
      T('별빛 전도', [['Alyosha', '서포트'], ['Wriothesley', '필드 딜러'], ['Odette', '서포트'], ['Escoffier', '유연']]),
      T('일반 서포트(과부하)', [['Alyosha', '번개 오프필드'], ['Arlecchino', '딜러'], ['Chevreuse', '서포터'], ['Bennett', '서포터']]),
      T('일반 서포트(달 감전)', [['Alyosha', '번개 오프필드'], ['Flins', '딜러'], ['Columbina', '서포터'], ['Sucrose', '서포터']]),
      T('일반 서포트(힐 중심)', [['Alyosha', '번개 오프필드'], ['Chasca', '딜러'], ['Furina', '서포터'], ['Durin', '서포터']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Heart of the Furnace}} — 팀원이 안 들었고 별빛 전도를 발동할 수 있을 때(적에 얼음 상태) 기본', '4세트 {{Noblesse Oblige}} — 팀원이 위 세트를 들었을 때, 별빛 전도가 아닌 팀'], note: '교관 같은 4성 세트는 공격력 감소로 힐이 줄어든다고 서술됨. 기타 4세트 서포트 세트는 팀 이점에 따라 선택.' }
    ],
    mainStats: { sands: '원소 충전 효율 또는 공격력%', goblet: '공격력%', circlet: '치유 보너스, 공격력% 또는 치명타' },
    substats: '부옵션 개별 순위는 출처에 없음. 스탯 우선순위: 원소 충전 효율(필요량까지) → 치명타 확률(파보니우스 장창용) → 공격력% ≥ 치명타.',
    talent: '스킬 > 폭발. 일반공격은 레벨업 불필요.',
    rotation: '표준은 스킬(E) → 폭발(Q). 사이노 같은 팀원 배터리용으로는 폭발 후 스킬(Q E). 2돌 이상에서는 폭발을 격로테로 사용.',
    sources: G('alyosha', 'Alyosha')
  },

  Odette: {
    role: '오프필드 얼음 딜러/서포터 (한손검) — 별빛 전도·별빛 소용돌이 팀', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.0 기준(수정 2026-09-08). ${PRE}`,
    teams: [
      T('별빛 전도', [['Odette', '얼음 오프필드'], ['Yae Miko', '번개'], ['Sandrone', '필드 딜러'], ['Qiqi', '유연']]),
      T('별빛 전도', [['Odette', '얼음 오프필드'], ['Yae Miko', '번개'], ['Sandrone', '필드 딜러'], ['Escoffier', '유연']]),
      T('별빛 전도', [['Odette', '얼음 오프필드'], ['Yae Miko', '번개'], ['Wriothesley', '필드 딜러'], ['Nicole', '유연']]),
      T('별빛 전도', [['Odette', '얼음 오프필드'], ['Cyno', '필드 딜러'], ['Yae Miko', '번개'], ['Alyosha', '유연']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Heart of the Furnace}} — 팀에 다른 적합한 보유자가 없으면 최선 중 하나', '4세트 {{Disenchantment in Deep Shadow}} — 딜 지향, 이미 좋은 Heart of the Furnace 보유자가 있는 별빛 전도 팀에서 최선', '4세트 {{A Day Carved From Rising Winds}} / {{Blizzard Strayer}} — Heart of the Furnace 보유자가 이미 있을 때 임시', '4세트 {{Tenacity of the Millelith}} — 팀원 버프가 개인 딜보다 클 때', '2세트 공격력% 혼합 — 4세트 파밍 중'] }
    ],
    mainStats: { sands: '공격력%', goblet: '공격력% (얼음 피해 보너스는 별빛 반짝임 피해에 영향 없음)', circlet: '치명타 확률 또는 피해' },
    substats: '별도 부옵션 순위는 출처에 없음. 스탯 우선순위: 치명타 > 공격력% > 원소마스터리.',
    talent: '스킬 >> 90레벨 ≥ 폭발. 일반공격은 레벨업 불필요.',
    rotation: '기본 콤보는 스킬 2회(E E), 폭발이 맞는 로테이션이면 폭발 후 스킬(Q E).',
    sources: G('odette', 'Odette')
  },

  Vodyanitsa: {
    role: '서포터 (물 법구) — 힐, 저항 감소, 물/얼음/별빛 소용돌이 팀 버프. 필드 시간 짧음', checkedAt: '2026-11-29',
    confidence: `KQM 퀵가이드, 7.1 기준(수정 2026-10-31). ${PRE}`,
    teams: [
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Skirk', '얼음 딜러'], ['Escoffier', '얼음'], ['Furina', '물']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Lohen', '필드 딜러'], ['Mona', '물'], ['Escoffier', '얼음']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Sandrone', '필드 딜러'], ['Odette', '얼음'], ['Alyosha', '번개']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Neuvillette', '필드 딜러'], ['Furina', '물'], ['Escoffier', '얼음']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Neuvillette', '필드 딜러'], ['Xilonen', '유연'], ['Kaedehara Kazuha', '바람']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Kamisato Ayato', '필드 딜러'], ['Citlali', '유연'], ['Escoffier', '얼음']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Varka', '필드 딜러'], ['Mona', '물'], ['Prune', '바람']]),
      T('물/얼음', [['Vodyanitsa', '서포터'], ['Chasca', '필드 딜러'], ['Furina', '물'], ['Mavuika', '불']]),
      T('Stellar Swirl', [['Vodyanitsa', '서포터'], ['Vesna', '바람 딜러'], ['Odette', '얼음'], ['Faruzan', '바람 (6돌 기준)']]),
      T('기타', [['Vodyanitsa', '서포터'], ['Nilou', '물'], ['Lauma', '풀'], ['Nahida', '풀']])
    ],
    artifacts: [
      { context: '기본', sets: ['4세트 {{Tenacity of the Millelith}} — 공격력 스케일 팀 서포트 최적 (2세트 HP 보너스가 4번째 돌파·1돌 효과도 키움)', '2세트 {{Tenacity of the Millelith}} + 2세트 {{Vourukasha\'s Glow}} — 네뷸렛·미즈키처럼 공격력 비스케일 딜러 팀 (공격력% 대신 개인 HP)', '4세트 {{Scroll of the Hero of Cinder City}} — 팀원이 이미 Tenacity를 들었을 때 (패시브가 보통 얼림 상태 반응에 의존)', '4세트 {{Archaic Petra}} — 바위 캐릭터가 있는 팀, 결정화 조각을 자주 주울 때만 강함'], note: '{{Ocean-Hued Clam}}, {{Song of Days Past}}는 위 세트보다 대체로 성능이 낮다고 서술됨.' }
    ],
    mainStats: { sands: 'HP%', goblet: 'HP%', circlet: 'HP%' },
    substats: '부옵션: HP% > (원소 충전 효율 > 치명타) > 고정 HP. 충전 효율·치명타는 매 로테 폭발할 때만 더 중요하고, 아니면 HP를 쌓으라고 서술됨.',
    talent: '스킬 > 캐릭터 레벨 > 폭발. 별빛 소용돌이 팀에서는 90레벨이 스킬만큼 중요하다고 서술됨.',
    rotation: '필드 시간이 짧은 서포터로, 스킬(E)을 쓰고 바로 교체하는 형태.',
    sources: G('vodyanitsa', 'Vodyanitsa')
  }
};
