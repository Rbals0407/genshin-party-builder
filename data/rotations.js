// 사이클: 각 단계 = [캐릭터, 행동...]. {r:n, a:[...]} = 괄호 안을 n번 반복.
// 행동: E 원소전투 스킬, tE 짧게, hE 길게, Q 원소폭발, sQ 짧은 원소폭발, Q? 가능하면 원소폭발,
// N1/N2/N4 일반 공격 n타, C 강공격, D 대시, P 낙하 공격, combo 콤보
// 모두 각 캐릭터 KQM 퀵가이드의 표기에서 옮김. 출처에 없으면 넣지 않는다.
const R = { r: (n, ...a) => ({ r: n, a }) };
module.exports = {
  Keqing: { note: '각청·피슬·나히다·카즈하 팀 예시', steps: [
    ['Keqing', 'E'], ['Kaedehara Kazuha', 'tE', 'P'], ['Nahida', 'E', 'Q'], ['Fischl', 'E', 'N1'], ['Kaedehara Kazuha', 'tE', 'P'],
    ['Keqing', 'E', 'Q', 'E', R.r(5, 'N1', 'C')], ['Kaedehara Kazuha', 'Q'], ['Fischl', 'Q'], ['Kaedehara Kazuha', 'tE', 'P'], ['Nahida', 'E'],
    ['Keqing', 'E', 'Q', 'E', R.r(5, 'N1', 'C')]] },
  Aino: { note: '메인딜러가 원소폭발을 쓴 직후에 넣음', steps: [['Aino', 'E', 'Q']] },
  Flins: { note: '0돌 기본 콤보', steps: [['Flins', 'E', 'N1', 'E', 'sQ', R.r(2, 'N4', 'D'), 'N2', 'E', 'sQ', 'N4']] },
  Lauma: { note: '첫 로테이션은 스킬 → 팀원 행동 → 원소폭발 → 길게 스킬', steps: [['Lauma', 'hE', 'Q']] },
  Nefer: { note: '대시 캔슬 콤보', steps: [['Nefer', 'E', R.r(3, 'C', 'D'), 'E', 'C', 'D', 'C', 'Q', 'C', 'D']] },
  Durin: { note: '바르카 팀 예시', steps: [['Durin', 'E', 'E', 'Q'], ['Prune', 'E', 'Q'], ['Nicole', 'E', 'Q'], ['Varka', 'E', 'combo']] },
  Jahoda: { steps: [['Jahoda', 'E', 'Q']] },
  Columbina: { note: '쓰고 바로 교체', steps: [['Columbina', 'E', 'Q']] },
  Illuga: { steps: [['Illuga', 'E', 'Q']] },
  Zibai: { note: '원소폭발이 있으면 4타 하나를 1타 + 원소폭발로', steps: [['Zibai', 'E', R.r(4, 'N4', 'E')]] },
  Varka: { steps: [['Durin', 'E', 'E', 'Q'], ['Prune', 'E', 'Q'], ['Nicole', 'E', 'Q'], ['Varka', 'E', 'combo']] },
  Lohen: { note: '두 번째 스킬 자리는 원소폭발로 바꿔도 됨', steps: [['Lohen', 'E', R.r(2, 'N1', 'C'), 'E', R.r(4, 'N1', 'C'), 'E', R.r(5, 'N1', 'C'), 'E']] },
  Nicole: { steps: [['Nicole', 'E', 'Q'], ['Durin', 'E', 'E', 'Q'], ['Prune', 'E', 'Q'], ['Varka', 'combo']] },
  Prune: { steps: [['Nicole', 'E', 'Q'], ['Durin', 'E', 'E', 'Q'], ['Prune', 'E', 'Q'], ['Varka', 'E', 'N1', 'C', R.r(2, 'N4', 'E'), 'N1']] },
  Sandrone: { note: '0돌 기준 (1돌 이상은 2번 반복)', steps: [['Sandrone', R.r(3, 'C', 'E'), 'Q?']] },
  Alyosha: { steps: [['Alyosha', 'E', 'Q']] },
  Odette: { steps: [['Yae Miko', 'E', 'E', 'E'], ['Odette', 'E', 'E'], ['Qiqi', 'E', 'Q?'], ['Sandrone', 'combo']] },
  Vodyanitsa: { note: '스킬만 쓰고 바로 교체', steps: [['Vodyanitsa', 'E']] }
};
