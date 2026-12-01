/**
 * 2022 개정 교육과정 진로선택 5과목·융합선택 3과목의 대표 학습 영역.
 * 자체 웹 학습 단원 편제이며 과목별 모든 성취기준을 1:1로 복제한 것은 아님.
 * sources: https://home.pen.go.kr/hscredit/cm/cntnts/cntntsView.do?cntntsId=3729&mi=17411
 * https://whatquiz.co.kr/curriculum/
 */
export const ELECTIVE_TOPICS=[
  "geoParabola",
  "geoEllipse",
  "geoHyperbola",
  "geoSpace",
  "geoVector",
  "calcSeqLimit",
  "calcGeomSeries",
  "calcExpDerivative",
  "calcTrigDerivative",
  "calcChainRule",
  "calcIntegration",
  "econIndicators",
  "econFunctions",
  "econMatrix",
  "econMarginal",
  "aiBigData",
  "aiTextVector",
  "aiImageMatrix",
  "aiGradient",
  "aiFairness",
  "workUnits",
  "workPercent",
  "workPackage",
  "workData",
  "cultureSymmetry",
  "cultureMusic",
  "cultureArchitecture",
  "cultureEnvironment",
  "statsQuestion",
  "statsSampling",
  "statsSpread",
  "statsInference",
  "inquiryQuestion",
  "inquiryMethods",
  "inquiryReport"
] as const;
export type ElectiveTopic=typeof ELECTIVE_TOPICS[number];
export const ELECTIVE_COURSE_IDS=[
  "geo",
  "calc2",
  "econ",
  "aimath",
  "work",
  "culture",
  "practical",
  "inquiry"
] as const;
export type ElectiveCourseId=typeof ELECTIVE_COURSE_IDS[number];
export const isElectiveTopic=(topic:string):topic is ElectiveTopic=>
  (ELECTIVE_TOPICS as readonly string[]).includes(topic);
export type ElectiveEntry={part:string;topic:ElectiveTopic;title:string;subtitle:string;
  concept:readonly [string,string,string];action:string;notice:string;reason:string;illustration:string};
export type ElectiveCourse={name:string;level:string;kind:'진로 선택'|'융합 선택';summary:string;entries:ElectiveEntry[]};
export const ELECTIVE_COURSE_CONTENT:Record<ElectiveCourseId,ElectiveCourse>=
{
  "geo": {
    "name": "기하",
    "level": "선택",
    "kind": "진로 선택",
    "summary": "이차곡선·공간도형·벡터",
    "entries": [
      {
        "part": "이차곡선",
        "topic": "geoParabola",
        "title": "포물선",
        "subtitle": "초점과 준선에서의 거리가 같은 점들이 만드는 곡선",
        "concept": [
          "포물선 y²=4px는 초점 (p,0), 준선 x=−p와의 거리가 같은 점들의 모임이에요.",
          "p가 커지면 포물선이 더 넓게 벌어집니다.",
          "각 점에서 초점까지의 거리와 준선까지의 거리는 같아요."
        ],
        "action": "p를 바꾸고 포물선의 벌어짐과 초점 위치를 비교하세요.",
        "notice": "p는 초점까지의 거리와 굽은 정도를 함께 결정합니다.",
        "reason": "두 거리의 제곱이 같다는 식을 정리하면 y²=4px가 됩니다.",
        "illustration": "🪞"
      },
      {
        "part": "이차곡선",
        "topic": "geoEllipse",
        "title": "타원",
        "subtitle": "두 초점까지 거리의 합이 일정한 곡선",
        "concept": [
          "타원 x²/a²+y²/b²=1은 두 초점까지 거리의 합이 2a인 점들로 이루어져요.",
          "a>b일 때 초점은 (±√(a²−b²),0)에 놓여요.",
          "장축과 단축을 바꾸면 길쭉한 정도가 변합니다."
        ],
        "action": "장축과 단축을 조절하여 초점 위치를 확인하세요.",
        "notice": "초점은 타원의 중심에서 같은 거리만큼 떨어집니다.",
        "reason": "초점거리의 제곱은 a²−b²입니다.",
        "illustration": "🥚"
      },
      {
        "part": "이차곡선",
        "topic": "geoHyperbola",
        "title": "쌍곡선",
        "subtitle": "두 초점까지 거리의 차가 일정한 곡선",
        "concept": [
          "쌍곡선 x²/a²−y²/b²=1은 서로 떨어진 두 가지로 이루어져요.",
          "초점까지 거리 차의 절댓값은 2a예요.",
          "점근선은 y=±(b/a)x입니다."
        ],
        "action": "a와 b를 바꾸며 쌍곡선과 점근선의 관계를 보세요.",
        "notice": "멀리 갈수록 쌍곡선의 가지는 점근선에 가까워집니다.",
        "reason": "방정식에서 상수 1의 영향이 상대적으로 작아지기 때문입니다.",
        "illustration": "⌛"
      },
      {
        "part": "공간도형과 공간좌표",
        "topic": "geoSpace",
        "title": "공간좌표와 거리",
        "subtitle": "3차원에서 두 점 사이 거리를 구하기",
        "concept": [
          "좌표공간의 점은 P(x,y,z)로 나타냅니다.",
          "두 점의 거리는 x, y, z 차이의 제곱을 더한 값의 제곱근이에요.",
          "평면의 피타고라스 정리를 공간까지 확장한 결과입니다."
        ],
        "action": "세 좌표 차이를 바꿔 공간 거리 변화를 확인하세요.",
        "notice": "z 좌표만 달라도 두 점은 공간에서 떨어져 있을 수 있어요.",
        "reason": "세 방향의 길이는 서로 직각이므로 제곱을 더합니다.",
        "illustration": "📦"
      },
      {
        "part": "벡터",
        "topic": "geoVector",
        "title": "벡터의 성분과 내적",
        "subtitle": "벡터의 크기·합·내적으로 방향 비교",
        "concept": [
          "벡터는 크기와 방향을 가진 양이에요.",
          "벡터 (a,b)의 크기는 √(a²+b²), 내적은 ax+by 방식으로 계산합니다.",
          "내적이 0이면 두 벡터가 서로 수직입니다."
        ],
        "action": "두 벡터의 성분을 바꾸며 내적이 0인 순간을 찾아보세요.",
        "notice": "내적의 부호는 두 벡터 사이 각의 예각·둔각 여부와 관련돼요.",
        "reason": "u·v=|u||v|cosθ이기 때문입니다.",
        "illustration": "↗️"
      }
    ]
  },
  "calc2": {
    "name": "미적분Ⅱ",
    "level": "선택",
    "kind": "진로 선택",
    "summary": "수열의 극한·여러 가지 미분법·적분법",
    "entries": [
      {
        "part": "수열의 극한",
        "topic": "calcSeqLimit",
        "title": "수열의 수렴과 발산",
        "subtitle": "항 번호가 커질 때 수열이 가까워지는 값",
        "concept": [
          "수열 aₙ=1+1/n에서 n이 커질수록 값은 1에 가까워져요.",
          "aₙ이 일정한 수에 한없이 가까워질 때 수렴한다고 해요.",
          "값이 계속 커지거나 진동하여 한 값에 가까워지지 않으면 발산해요."
        ],
        "action": "n을 늘리며 aₙ이 1에 얼마나 가까워지는지 보세요.",
        "notice": "1/n은 0에 가까워지지만 n은 계속 커집니다.",
        "reason": "극한은 항 하나의 값이 아닌 항이 계속 진행될 때의 경향입니다.",
        "illustration": "〰️"
      },
      {
        "part": "수열의 극한",
        "topic": "calcGeomSeries",
        "title": "등비급수",
        "subtitle": "계속 더한 합이 유한한 값으로 가까워지기",
        "concept": [
          "1+r+r²+…에서 |r|<1이면 부분합이 1/(1−r)에 가까워집니다.",
          "공비가 1 이상이면 양의 등비급수의 합이 무한히 커집니다.",
          "부분합 Sₙ=(1−rⁿ)/(1−r)로 수렴을 설명할 수 있습니다."
        ],
        "action": "항의 개수와 공비를 바꾸며 부분합이 어떻게 변하는지 보세요.",
        "notice": "|r|<1에서 rⁿ이 0에 가까워집니다.",
        "reason": "그래서 Sₙ의 극한은 1/(1−r)입니다.",
        "illustration": "🌀"
      },
      {
        "part": "미분법",
        "topic": "calcExpDerivative",
        "title": "지수함수와 로그함수의 미분",
        "subtitle": "지수함수의 증가율과 로그함수의 기울기",
        "concept": [
          "eˣ의 도함수는 원래 함수와 같은 eˣ입니다.",
          "ln x의 도함수는 1/x이며 x>0에서 정의됩니다.",
          "같은 함수라도 x에 따라 순간변화율이 달라집니다."
        ],
        "action": "x좌표를 이동해 eˣ 및 ln x의 접선 기울기를 비교하세요.",
        "notice": "eˣ는 높이와 접선 기울기가 같습니다.",
        "reason": "자연상수 e의 특별한 미분 성질입니다.",
        "illustration": "📈"
      },
      {
        "part": "미분법",
        "topic": "calcTrigDerivative",
        "title": "삼각함수의 미분",
        "subtitle": "사인·코사인의 접선 기울기 관계",
        "concept": [
          "sin x를 미분하면 cos x가 됩니다.",
          "cos x를 미분하면 −sin x가 됩니다.",
          "각도는 도가 아닌 라디안 단위로 계산합니다."
        ],
        "action": "접점을 옮기며 sin 그래프와 cos 그래프의 값을 비교하세요.",
        "notice": "sin 그래프가 가장 가파를 때 cos값의 절댓값이 큽니다.",
        "reason": "미분계수는 곡선의 순간변화율이기 때문입니다.",
        "illustration": "🌊"
      },
      {
        "part": "미분법",
        "topic": "calcChainRule",
        "title": "합성함수의 미분",
        "subtitle": "안쪽 함수의 변화율까지 곱하는 이유",
        "concept": [
          "y=(ax+b)²을 미분하면 y′=2a(ax+b)입니다.",
          "바깥 제곱의 변화율에 안쪽 ax+b의 변화율 a를 곱합니다.",
          "합성함수 미분법은 변화율이 연달아 전달되는 구조입니다."
        ],
        "action": "a와 b를 바꾸며 접선 기울기가 어떻게 달라지는지 보세요.",
        "notice": "안쪽 기울기가 두 배라면 전체 변화율도 두 배가 됩니다.",
        "reason": "미소 변화가 안쪽 함수와 바깥 함수에서 연쇄적으로 변하기 때문입니다.",
        "illustration": "🔗"
      },
      {
        "part": "적분법",
        "topic": "calcIntegration",
        "title": "여러 가지 함수의 적분",
        "subtitle": "곡선 아래의 면적과 정적분 계산",
        "concept": [
          "eˣ의 적분은 eˣ+C입니다.",
          "sin x의 적분은 −cos x+C입니다.",
          "정적분은 부정적분의 위끝값에서 아래끝값을 뺀 결과입니다."
        ],
        "action": "적분 상한을 바꾸며 eˣ 곡선 아래 넓이가 변하는 모습을 보세요.",
        "notice": "구간이 길어지면 양의 함수 아래 넓이가 커집니다.",
        "reason": "미적분의 기본정리로 정적분을 계산합니다.",
        "illustration": "∫"
      }
    ]
  },
  "econ": {
    "name": "경제 수학",
    "level": "선택",
    "kind": "진로 선택",
    "summary": "수와 경제·함수·행렬·한계량",
    "entries": [
      {
        "part": "수와 경제",
        "topic": "econIndicators",
        "title": "물가지수와 경제지표",
        "subtitle": "기준값과 비교값을 백분율로 나타내기",
        "concept": [
          "물가지수는 현재 가격을 기준 가격과 비교하여 나타낸 비율이에요.",
          "기준 가격이 100이고 현재 가격이 120이면 물가지수는 120입니다.",
          "증가율은 (현재−기준)/기준×100으로 계산합니다."
        ],
        "action": "기준과 현재의 값을 바꿔 물가지수와 상승률을 확인하세요.",
        "notice": "지수 120은 기준에 비해 20% 높다는 의미입니다.",
        "reason": "물가지수는 기준시점을 100으로 정한 비율입니다.",
        "illustration": "💹"
      },
      {
        "part": "함수와 경제",
        "topic": "econFunctions",
        "title": "수요·공급과 균형가격",
        "subtitle": "수요곡선과 공급곡선이 만나는 지점",
        "concept": [
          "가격이 오르면 단순 모형에서 수요량은 줄고 공급량은 늘어납니다.",
          "수요량 Qd=a−p, 공급량 Qs=p+b일 때 교점이 균형가격입니다.",
          "수요·공급이 같은 지점에서 초과 수요와 초과 공급이 사라집니다."
        ],
        "action": "수요·공급의 절편을 움직여 균형가격 변화를 관찰하세요.",
        "notice": "수요의 이동과 공급의 이동은 균형가격을 다르게 바꿉니다.",
        "reason": "두 함수값이 같은 연립방정식을 풀어 교점을 구합니다.",
        "illustration": "⚖️"
      },
      {
        "part": "행렬과 경제",
        "topic": "econMatrix",
        "title": "행렬로 매출 계산",
        "subtitle": "판매 수량과 단가를 곱해 총매출 구하기",
        "concept": [
          "상품별 판매 수량은 행벡터로 나타낼 수 있어요.",
          "단가를 열벡터로 놓고 곱하면 판매금액 합을 구합니다.",
          "행렬곱은 행과 열의 대응 성분을 곱해 더하는 연산입니다."
        ],
        "action": "상품별 판매 수량을 바꿔 총매출이 얼마나 달라지는지 보세요.",
        "notice": "같은 단가라도 많이 팔린 상품이 총매출에 크게 기여합니다.",
        "reason": "판매 수량×단가의 합이 총매출입니다.",
        "illustration": "🧾"
      },
      {
        "part": "미분과 경제",
        "topic": "econMarginal",
        "title": "한계비용과 최적화",
        "subtitle": "비용함수의 기울기가 한계비용인 이유",
        "concept": [
          "총비용 C(q)=q²+aq+b라면 한계비용은 C′(q)=2q+a입니다.",
          "생산량을 조금 늘릴 때 비용이 얼마나 증가하는지를 뜻합니다.",
          "수익함수와 비용함수 차이를 최대화하면 이윤을 최적화할 수 있습니다."
        ],
        "action": "생산량과 비용 계수를 바꾸며 한계비용 변화를 확인하세요.",
        "notice": "같은 양을 추가 생산해도 기존 생산량에 따라 비용 증가량이 달라집니다.",
        "reason": "비용함수의 기울기가 한계비용을 알려 줍니다.",
        "illustration": "🏭"
      }
    ]
  },
  "aimath": {
    "name": "인공지능 수학",
    "level": "선택",
    "kind": "진로 선택",
    "summary": "빅데이터·텍스트·이미지·예측과 최적화",
    "entries": [
      {
        "part": "인공지능과 빅데이터",
        "topic": "aiBigData",
        "title": "빅데이터와 분류",
        "subtitle": "데이터 특성과 분류 기준이 결과에 주는 영향",
        "concept": [
          "데이터는 특징을 숫자로 바꾸어 표현할 수 있어요.",
          "간단한 분류 규칙도 기준값을 바꾸면 결과가 달라집니다.",
          "한쪽 자료만 많은 편향된 데이터는 잘못된 판단을 낳을 수 있습니다."
        ],
        "action": "분류 기준을 움직여 양쪽 집단의 분류 건수를 비교하세요.",
        "notice": "기준 하나만 바뀌어도 분류되는 자료의 수가 달라집니다.",
        "reason": "분류기는 입력 특징을 기준값과 비교하여 예측 결과를 정합니다.",
        "illustration": "🤖"
      },
      {
        "part": "텍스트 데이터 처리",
        "topic": "aiTextVector",
        "title": "텍스트의 벡터 표현",
        "subtitle": "단어별 출현 횟수를 숫자 벡터로 나타내기",
        "concept": [
          "문장 속 단어 출현 횟수는 벡터의 성분이 될 수 있어요.",
          "단어 빈도를 세면 문장 간 공통 단어와 차이를 수치로 표현할 수 있어요.",
          "같은 뜻의 다른 단어는 단순 출현 벡터만으로 구분하기 어렵습니다."
        ],
        "action": "단어의 횟수를 바꿔 텍스트 벡터의 변화를 확인하세요.",
        "notice": "각 막대는 단어 하나의 빈도를 뜻합니다.",
        "reason": "벡터는 여러 특징을 한 번에 수로 나타냅니다.",
        "illustration": "📝"
      },
      {
        "part": "이미지 데이터 처리",
        "topic": "aiImageMatrix",
        "title": "이미지의 행렬 표현",
        "subtitle": "픽셀 밝기를 수로 표현하고 변화시키기",
        "concept": [
          "흑백 이미지는 픽셀 밝기 숫자로 된 행렬입니다.",
          "각 픽셀에 같은 값을 더하면 전체가 밝아지고 255를 넘으면 잘라 냅니다.",
          "이미지 필터는 이웃 픽셀의 값을 조합하여 새 픽셀 값을 만듭니다."
        ],
        "action": "밝기 값을 조절하여 픽셀 행렬과 그림이 함께 바뀌는지 보세요.",
        "notice": "밝기는 0(검정)부터 255(흰색) 범위입니다.",
        "reason": "디지털 이미지는 크기가 같은 칸들의 수 배열입니다.",
        "illustration": "🖼️"
      },
      {
        "part": "예측과 최적화",
        "topic": "aiGradient",
        "title": "손실함수와 경사하강법",
        "subtitle": "예측오차를 줄이도록 매개변수를 바꾸기",
        "concept": [
          "예측값과 정답의 차이를 손실함수로 나타내요.",
          "L(w)=(w−t)²이면 기울기는 2(w−t)입니다.",
          "기울기와 반대 방향으로 이동하면 작은 보폭에서는 손실이 줄어듭니다."
        ],
        "action": "학습률을 바꾸며 손실함수가 최솟값으로 가는 모습을 보세요.",
        "notice": "너무 큰 학습률은 최솟값을 지나쳐 손실이 커질 수도 있어요.",
        "reason": "w_next=w−η L′(w)의 원리입니다.",
        "illustration": "🎯"
      },
      {
        "part": "인공지능과 수학 탐구",
        "topic": "aiFairness",
        "title": "데이터 편향 탐구",
        "subtitle": "집단별 자료 비율이 다른 결과를 만드는 과정",
        "concept": [
          "표본이 실제 모집단과 다르면 분석 결과가 왜곡될 수 있어요.",
          "집단별 표본 수와 성공 비율을 따로 살펴봐야 합니다.",
          "전체 평균만으로 집단 간 차이를 숨길 수도 있습니다."
        ],
        "action": "두 집단의 표본 비중을 바꿔 전체 성공률을 비교하세요.",
        "notice": "집단 내부 비율이 같아도 전체 결과는 구성비에 따라 달라집니다.",
        "reason": "가중평균은 집단 비중을 반영합니다.",
        "illustration": "🔎"
      }
    ]
  },
  "work": {
    "name": "직무 수학",
    "level": "선택",
    "kind": "진로 선택",
    "summary": "수량·비율·측정·자료 해석",
    "entries": [
      {
        "part": "수와 연산",
        "topic": "workUnits",
        "title": "작업 단위와 수량 계산",
        "subtitle": "길이·무게·시간 단위를 올바르게 환산하기",
        "concept": [
          "단위가 다른 양은 같은 단위로 바꾸어 계산해야 해요.",
          "1m는 100cm, 1kg은 1000g, 1시간은 60분입니다.",
          "같은 길이라도 사용하는 단위에 따라 수가 바뀝니다."
        ],
        "action": "작업물 길이를 바꿔 필요한 총 cm를 계산하세요.",
        "notice": "단위를 무시한 곱셈은 실제 재료량 계산을 틀리게 합니다.",
        "reason": "길이×개수의 단위도 함께 확인합니다.",
        "illustration": "📏"
      },
      {
        "part": "변화와 관계",
        "topic": "workPercent",
        "title": "불량률과 작업 효율",
        "subtitle": "불량 개수로 백분율을 구하고 개선 효과 확인",
        "concept": [
          "불량률은 불량품 수를 전체 생산품 수로 나눈 비율입니다.",
          "전체 수량이 바뀌면 같은 불량 개수의 비율이 달라질 수 있어요.",
          "불량률은 백분율로 표현해 서로 다른 규모의 공정을 비교합니다."
        ],
        "action": "생산량과 불량 개수를 바꿔 불량률을 비교하세요.",
        "notice": "불량률을 낮추는 것이 품질 개선의 기준이 될 수 있습니다.",
        "reason": "불량률=(불량품/전체 생산품)×100%입니다.",
        "illustration": "🛠️"
      },
      {
        "part": "도형과 측정",
        "topic": "workPackage",
        "title": "포장 상자 부피",
        "subtitle": "직육면체의 크기로 필요한 공간을 계산하기",
        "concept": [
          "직육면체의 부피는 가로×세로×높이입니다.",
          "가로와 세로가 같아도 높이가 달라지면 부피가 달라집니다.",
          "부피를 구할 때 길이의 단위는 세제곱 단위가 됩니다."
        ],
        "action": "포장 상자 크기를 조절해 부피 변화를 관찰하세요.",
        "notice": "높이가 두 배이면 부피도 두 배가 됩니다.",
        "reason": "밑면을 같은 높이로 쌓으면 부피는 밑넓이×높이입니다.",
        "illustration": "📦"
      },
      {
        "part": "자료와 가능성",
        "topic": "workData",
        "title": "작업 시간과 평균",
        "subtitle": "작업 기록의 평균·최댓값·범위를 분석하기",
        "concept": [
          "여러 작업의 소요시간은 표와 그래프로 비교할 수 있어요.",
          "평균은 시간을 모두 더해 작업 횟수로 나눈 값입니다.",
          "범위는 가장 큰 값과 가장 작은 값의 차이입니다."
        ],
        "action": "작업별 시간을 바꾸며 평균과 범위의 변화를 확인하세요.",
        "notice": "한 번 매우 오래 걸린 작업은 평균에 영향을 줍니다.",
        "reason": "자료의 중심과 퍼짐을 함께 살펴봐야 합니다.",
        "illustration": "⏱️"
      }
    ]
  },
  "culture": {
    "name": "수학과 문화",
    "level": "선택",
    "kind": "융합 선택",
    "summary": "예술·생활·사회·환경 속 수학",
    "entries": [
      {
        "part": "예술과 수학",
        "topic": "cultureSymmetry",
        "title": "예술과 대칭 무늬",
        "subtitle": "선대칭을 이용한 반복 문양 만들기",
        "concept": [
          "대칭축을 기준으로 대응하는 점까지 거리는 같아요.",
          "원래 점 (x,y)을 y축 대칭하면 (−x,y)로 옮겨집니다.",
          "대칭을 반복하면 질서 있는 문양을 만들 수 있습니다."
        ],
        "action": "무늬의 한 점을 이동해 대칭점이 따라 움직이는지 확인하세요.",
        "notice": "대칭된 무늬는 크기와 모양이 같습니다.",
        "reason": "대칭이동은 거리와 각을 유지하는 합동변환입니다.",
        "illustration": "🎨"
      },
      {
        "part": "예술과 수학",
        "topic": "cultureMusic",
        "title": "음악의 음정과 비율",
        "subtitle": "현의 길이와 진동수 비율의 관계",
        "concept": [
          "같은 조건의 줄에서 진동수는 길이에 반비례하는 단순 모형으로 나타납니다.",
          "현의 길이를 반으로 줄이면 진동수는 약 두 배가 됩니다.",
          "음정의 조화는 간단한 정수비와 연결할 수 있습니다."
        ],
        "action": "현의 길이를 바꿔 진동수가 어떻게 달라지는지 보세요.",
        "notice": "길이가 짧아질수록 소리는 높아집니다.",
        "reason": "진동수≈상수/줄 길이 관계를 이용합니다.",
        "illustration": "🎵"
      },
      {
        "part": "사회와 수학",
        "topic": "cultureArchitecture",
        "title": "건축과 닮음비",
        "subtitle": "모형의 길이·넓이·부피가 달라지는 비율",
        "concept": [
          "닮음비가 k이면 대응 길이는 k배예요.",
          "같은 모양의 넓이는 k²배, 부피는 k³배가 됩니다.",
          "건축 모형의 배율을 바꾸면 재료와 공간 계산도 달라집니다."
        ],
        "action": "모형 배율을 바꾸고 길이·넓이·부피의 변화를 비교하세요.",
        "notice": "길이를 두 배 하면 넓이는 네 배, 부피는 여덟 배입니다.",
        "reason": "가로·세로·높이가 각각 k배가 되기 때문입니다.",
        "illustration": "🏛️"
      },
      {
        "part": "환경과 수학",
        "topic": "cultureEnvironment",
        "title": "환경 데이터와 변화율",
        "subtitle": "관측값의 변화와 누적량 비교",
        "concept": [
          "같은 현상을 다른 시기에 측정하면 변화량을 구할 수 있어요.",
          "변화율은 변화량을 기준값으로 나눈 비율입니다.",
          "한 번의 증가만 보고 장기 추세를 단정해서는 안 됩니다."
        ],
        "action": "연도별 관측값을 바꾸며 변화율을 계산하세요.",
        "notice": "원래 값이 다르면 같은 증가량도 변화율은 달라집니다.",
        "reason": "상대적인 변화를 비교하려면 비율을 사용합니다.",
        "illustration": "🌱"
      }
    ]
  },
  "practical": {
    "name": "실용 통계",
    "level": "선택",
    "kind": "융합 선택",
    "summary": "통계적 문제·자료 수집·자료 분석·탐구",
    "entries": [
      {
        "part": "통계와 통계적 문제",
        "topic": "statsQuestion",
        "title": "통계적 탐구 질문",
        "subtitle": "변동성이 있는 질문을 자료로 조사하기",
        "concept": [
          "통계적 문제는 사람마다 값이 다를 수 있어 자료를 모아야 답할 수 있어요.",
          "표본의 크기와 조사 방식은 결과에 영향을 줍니다.",
          "한 값만 묻는 질문과 다양한 값을 비교하는 질문을 구분해야 합니다."
        ],
        "action": "표본 크기를 바꿔 결과가 얼마나 안정적으로 보이는지 확인하세요.",
        "notice": "표본이 작으면 비율의 변동이 커질 수 있습니다.",
        "reason": "표본으로 모집단을 추정할 때 불확실성이 있습니다.",
        "illustration": "❔"
      },
      {
        "part": "자료의 수집과 정리",
        "topic": "statsSampling",
        "title": "표본추출과 편향",
        "subtitle": "표본 비율에 따른 추정값 변화",
        "concept": [
          "모집단 일부를 뽑은 자료가 표본입니다.",
          "표본의 구성이 치우치면 전체를 대표하지 못할 수 있어요.",
          "층화표집은 집단별 특성을 반영하는 한 방법입니다."
        ],
        "action": "집단 비중을 바꿔 전체 비율이 어떻게 달라지는지 확인하세요.",
        "notice": "표본 안의 결과와 모집단의 결과를 혼동하지 않아야 합니다.",
        "reason": "전체 비율은 집단별 비율의 가중평균입니다.",
        "illustration": "📋"
      },
      {
        "part": "자료의 분석",
        "topic": "statsSpread",
        "title": "평균과 산포도",
        "subtitle": "평균이 같아도 자료가 다르게 퍼질 수 있음",
        "concept": [
          "자료의 평균은 합을 개수로 나눈 값입니다.",
          "분산은 평균과 자료값 차이의 제곱을 평균한 값입니다.",
          "표준편차는 분산의 제곱근으로 원래 자료와 같은 단위를 가집니다."
        ],
        "action": "자료의 퍼짐 정도를 바꿔 평균과 표준편차 변화를 확인하세요.",
        "notice": "평균이 같아도 큰 편차가 있으면 표준편차가 커집니다.",
        "reason": "제곱편차는 부호가 다른 편차를 함께 비교할 수 있게 합니다.",
        "illustration": "📊"
      },
      {
        "part": "통계적 탐구",
        "topic": "statsInference",
        "title": "추정의 불확실성",
        "subtitle": "표본 크기와 추정의 오차를 연결하기",
        "concept": [
          "비율 추정에는 표본오차가 있습니다.",
          "단순 무작위 추출에서 비율의 표준오차는 √(p(1−p)/n)입니다.",
          "표본을 많이 모을수록 표준오차는 일반적으로 줄어듭니다."
        ],
        "action": "표본 크기를 늘리며 예상 표준오차를 비교하세요.",
        "notice": "표본 수를 네 배로 늘리면 표준오차는 절반이 됩니다.",
        "reason": "분모에 √n이 있기 때문입니다.",
        "illustration": "🔍"
      }
    ]
  },
  "inquiry": {
    "name": "수학과제 탐구",
    "level": "선택",
    "kind": "융합 선택",
    "summary": "탐구 질문·절차 설계·실행과 평가",
    "entries": [
      {
        "part": "과제 탐구의 이해",
        "topic": "inquiryQuestion",
        "title": "탐구 문제 만들기",
        "subtitle": "관찰 가능한 변화가 있는 탐구 질문 세우기",
        "concept": [
          "좋은 탐구 문제는 무엇을 바꾸고 무엇을 측정할지 명확해요.",
          "예를 들어 정사각형 종이를 접는 방법에 따라 상자 부피가 달라지는지 탐구할 수 있어요.",
          "예상 결과와 실제 측정값을 비교할 수 있어야 합니다."
        ],
        "action": "종이 크기를 바꿔 어떤 변수들이 달라지는지 확인하세요.",
        "notice": "질문의 범위가 너무 넓으면 자료를 모으기 어렵습니다.",
        "reason": "탐구 변수와 측정값을 구체적으로 정합니다.",
        "illustration": "🧭"
      },
      {
        "part": "과제 탐구의 방법과 절차",
        "topic": "inquiryMethods",
        "title": "탐구 방법 설계",
        "subtitle": "변수 통제와 모형 계산으로 가설 확인",
        "concept": [
          "변인을 하나씩 바꿔야 변화 원인을 비교하기 쉬워요.",
          "상자의 모서리에서 x만큼 잘라 접으면 부피는 x(L−2x)²입니다.",
          "가능한 x 범위를 먼저 정해야 실제로 상자를 만들 수 있어요."
        ],
        "action": "잘라내는 길이 x를 바꿔 상자 부피의 최대를 찾아보세요.",
        "notice": "x를 너무 크게 자르면 바닥이 작아져 부피가 다시 줄어듭니다.",
        "reason": "높이 x와 바닥넓이 (L−2x)²를 곱하기 때문입니다.",
        "illustration": "📐"
      },
      {
        "part": "과제 탐구의 실행 및 평가",
        "topic": "inquiryReport",
        "title": "탐구 결과 분석과 보고",
        "subtitle": "표·그래프로 결론을 검토하고 한계를 정리하기",
        "concept": [
          "관측값과 모형의 예측값을 나란히 비교해야 해요.",
          "오차를 설명할 때 측정 방식과 표본 크기의 영향을 살펴봅니다.",
          "결론에는 결과뿐 아니라 탐구의 한계와 개선점을 포함합니다."
        ],
        "action": "측정 오차를 바꿔 예측값과 관측값 차이를 비교하세요.",
        "notice": "차이가 있는 자료를 숨기지 않고 원인을 설명해야 합니다.",
        "reason": "좋은 탐구는 반례와 한계도 함께 검토합니다.",
        "illustration": "📄"
      }
    ]
  }
} as Record<ElectiveCourseId,ElectiveCourse>;
