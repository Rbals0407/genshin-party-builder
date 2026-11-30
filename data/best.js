// 캐릭터별 고점 파티 + 자리별 대체 캐릭터 + 저보유 대안 팀.
// 모두 이미 수집한 KQM 퀵가이드 내용에서만 가져온다. 출처에 대체가 없으면 alts를 비운다.
// basis: 'stated' = 출처가 최선/표준/프리미엄으로 명시, 'first' = 순위 명시가 없어 출처의 첫 번째 팀
const M = (id, role, alts = []) => ({ id, role, alts: alts.map(a => Array.isArray(a) ? { id: a[0], note: a[1] } : { id: a, note: '' }) });
const B = (basis, members, budget = [], note = '') => ({ basis, members, budget, note });
const TEAM = (label, ids) => ({ label, ids });

module.exports = {
  Keqing: B('first', [
    M('Keqing', '메인딜러'),
    M('Fischl', '번개 오프필드', [['Kujou Sara', '6돌 기준']]),
    M('Nahida', '풀 원소', ['Kirara']),
    M('Kaedehara Kazuha', '바람 버퍼', ['Xilonen', 'Sucrose'])
  ]),
  Aino: B('first', [
    M('Aino', '물 서포터'),
    M('Flins', '번개'),
    M('Ineffa', '번개', ['Kuki Shinobu']),
    M('Sucrose', '바람/번개 서포트', ['Kuki Shinobu', 'Ororon', 'Fischl'])
  ]),
  Flins: B('stated', [
    M('Flins', '메인딜러'),
    M('Ineffa', '나드크라이 (찬란한 빛에 필요하다고 서술)', ['Fischl', 'Iansan', 'Kujou Sara', 'Kuki Shinobu', 'Ororon']),
    M('Columbina', '물', ['Aino', 'Yelan', 'Mona', 'Furina']),
    M('Sucrose', '바람', ['Lan Yan', 'Durin', 'Xilonen', 'Jahoda', 'Bennett', 'Zhongli'])
  ], [], '출처가 "standard"로 표시한 팀. Ineffa를 빼면 찬란한 빛 조건이 깨질 수 있음.'),
  Lauma: B('first', [
    M('Lauma', '풀 서포터'),
    M('Nefer', '딜러'),
    M('Columbina', '물', ['Aino']),
    M('Nahida', '유지/서포트', ['Zhongli', 'Kuki Shinobu', 'Sucrose'])
  ]),
  Nefer: B('stated', [
    M('Nefer', '메인딜러'),
    M('Aino', '물 (필수)', ['Sangonomiya Kokomi', 'Nilou', 'Furina', 'Xingqiu', 'Yelan']),
    M('Lauma', '두 번째 나드크라이 (권장)', [['Nahida', '라우마 없이 풀로 대체, 딜 낮음']]),
    M('Nahida', '풀/유연', ['Baizhu', 'Kirara', 'Yaoyao', 'Collei', 'Ineffa', 'Kuki Shinobu', 'Zhongli', 'Sucrose'])
  ], [TEAM('제한 보유', ['Nefer', 'Aino', 'Collei', 'Kuki Shinobu'])], '출처가 자리별 ★ 추천으로 표시한 조합.'),
  Durin: B('first', [
    M('Durin', '불 오프필드'),
    M('Varesa', '필드 딜러', ['Raiden Shogun', 'Razor', 'Klee']),
    M('Fischl', '번개 오프필드'),
    M('Chevreuse', '서포터 (6돌 기준)')
  ], [TEAM('제한 보유', ['Durin', 'Lan Yan', 'Fischl', 'Xingqiu']), TEAM('제한 보유', ['Durin', 'Kaeya', 'Sucrose', 'Bennett'])],
  '출처가 최선 팀을 명시하지 않아 첫 번째 팀을 표시. 제한 보유 팀의 Lan Yan은 Sucrose로 대체 가능.'),
  Jahoda: B('first', [
    M('Jahoda', '유연 서포터'),
    M('Flins', '딜러', [['Ineffa', '달 감전 팀']]),
    M('Mona', '물'),
    M('Fischl', '번개')
  ], [TEAM('제한 보유', ['Jahoda', 'Aino', 'Fischl', 'Sucrose'])]),
  Columbina: B('stated', [
    M('Columbina', '물'),
    M('Ineffa', '오프필드 딜러', [['Fischl', '이 경우 Sucrose 자리를 Xilonen으로']]),
    M('Flins', '필드 딜러', ['Raiden Shogun']),
    M('Sucrose', '바람 버퍼', ['Xilonen'])
  ], [TEAM('제한 보유 (4성 위주)', ['Columbina', 'Fischl', 'Aino', 'Lan Yan'])], '출처가 "standard LC core"로 표시한 팀.'),
  Illuga: B('stated', [
    M('Illuga', '바위 버퍼'),
    M('Zibai', '필드 딜러'),
    M('Columbina', '물', [['Aino', 'Linnea와 함께'], ['Yelan', 'Linnea와 함께'], ['Xingqiu', 'Linnea와 함께']]),
    M('Linnea', '바위', ['Zhongli', 'Chiori', 'Gorou', ['Xilonen', '2돌 기준']])
  ], [TEAM('제한 보유', ['Illuga', 'Zibai', 'Xingqiu', 'Gorou'])], '출처가 "ideal setup"으로 표시한 팀.'),
  Zibai: B('stated', [
    M('Zibai', '메인딜러'),
    M('Illuga', '바위 서포터', ['Gorou', 'Xilonen']),
    M('Linnea', '서포트·힐', ['Zhongli', 'Chiori']),
    M('Columbina', '물', ['Aino', 'Yelan', 'Xingqiu'])
  ], [], '출처가 "premium team"으로 표시. 제한 보유 팀은 Zibai + Aino + 바위 1명(Gorou 등) + 유연 1명이라고만 서술됨.'),
  Varka: B('stated', [
    M('Varka', '메인딜러'),
    M('Prune', '바람', ['Venti', ['Faruzan', 'Bennett 팀에서']]),
    M('Nicole', '불 버퍼', ['Bennett']),
    M('Durin', '불 오프필드 딜러', ['Bennett'])
  ], [TEAM('제한 보유', ['Varka', 'Sucrose', 'Bennett', 'Dehya'])], '출처가 "best"로 표시한 불 2인 팀.'),
  Linnea: B('first', [
    M('Linnea', '서포트'),
    M('Zibai', '필드 딜러'),
    M('Columbina', '물'),
    M('Gorou', '서포트', ['Illuga'])
  ], [TEAM('제한 보유', ['Linnea', 'Noelle', 'Aino', 'Gorou'])]),
  Lohen: B('first', [
    M('Lohen', '융해 개시 딜러'),
    M('Durin', '불 오프필드 딜러', ['Mavuika']),
    M('Nicole', '서포터'),
    M('Citlali', '유연', ['Xilonen', ['Mona', '4돌 이상'], 'Sucrose'])
  ], [TEAM('제한 보유', ['Lohen', 'Xiangling', 'Bennett', 'Kaeya']), TEAM('제한 보유', ['Lohen', 'Xiangling', 'Bennett', 'Rosaria'])]),
  Nicole: B('first', [
    M('Nicole', '서포터'),
    M('Varka', '헥세레이 딜러', ['Venti', 'Lohen']),
    M('Durin', '불 오프필드 딜러'),
    M('Prune', '바람/유연', ['Faruzan', 'Citlali'])
  ]),
  Prune: B('first', [
    M('Prune', '바람'),
    M('Varka', '필드 딜러', ['Venti', 'Lohen']),
    M('Durin', '불 오프필드 딜러'),
    M('Nicole', '서포터')
  ], [TEAM('제한 보유', ['Prune', 'Fischl', 'Keqing', 'Kirara'])]),
  Sandrone: B('first', [
    M('Sandrone', '메인딜러'),
    M('Yae Miko', '번개', [['Alyosha', '6돌 기준']]),
    M('Odette', '얼음', [['Qiqi', 'Yae Miko 팀에서']]),
    M('Escoffier', '유연', [['Qiqi', '6돌'], ['Alyosha', '6돌'], ['Sucrose', '출처가 최선의 무료 선택으로 서술']])
  ], [TEAM('제한 보유', ['Sandrone', 'Alyosha', 'Charlotte', 'Sucrose']), TEAM('제한 보유', ['Sandrone', 'Alyosha', 'Diona', 'Sucrose'])]),
  Alyosha: B('first', [
    M('Alyosha', '서포트'),
    M('Sandrone', '필드 딜러', ['Cyno']),
    M('Odette', '오프필드 서포트', [['Qiqi', '저예산 팀']]),
    M('Yae Miko', '오프필드 딜러')
  ]),
  Odette: B('first', [
    M('Odette', '얼음 오프필드'),
    M('Yae Miko', '번개'),
    M('Sandrone', '필드 딜러', ['Wriothesley', 'Cyno']),
    M('Qiqi', '유연', ['Escoffier', ['Beidou', '6돌'], ['Diona', '6돌']])
  ]),
  Vodyanitsa: B('first', [
    M('Vodyanitsa', '서포터'),
    M('Skirk', '얼음 딜러'),
    M('Escoffier', '얼음'),
    M('Furina', '물')
  ], [], '출처가 이 팀의 자리별 대체를 따로 제시하지 않음. 아래 "추천 팀"의 다른 조합을 참고.')
};
