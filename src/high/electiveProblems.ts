import type {ElectiveTopic} from './electiveContent.ts';
import type {HighProblem} from './problems.ts';
import {num} from './format.ts';

const R=(a:number,b:number)=>a+Math.floor(Math.random()*(b-a+1));
const K=<T,>(...items:T[]):T=>items[R(0,items.length-1)];
const Q=(topic:ElectiveTopic,prompt:string,answer:string|number,wrong:(string|number)[],solution:string):HighProblem=>{
  const correct=String(answer);
  const choices=[correct,...wrong.map(String)].filter((v,i,all)=>v!==''&&all.indexOf(v)===i);
  for(let i=1;choices.length<4&&i<=40;i++){
    if(Number.isFinite(Number(correct))){
      for(const v of [Number(correct)+i,Number(correct)-i])if(!choices.includes(String(v)))choices.push(String(v));
    }else choices.push(correct+' ('+i+')');
  }
  const selected=choices.slice(0,4);
  for(let i=selected.length-1;i>0;i--){const j=R(0,i);[selected[i],selected[j]]=[selected[j],selected[i]];}
  return {topic,prompt,answer:correct,choices:selected,solution};
};

/** Topic-specific representative checks. Exploration-oriented classes also require
 * real observation/recording in the concept lab; multiple choice is not a project substitute.
 */
export function createElectiveProblem(topic:ElectiveTopic):HighProblem{
  switch(topic){
    case 'geoParabola':{
      const p=R(1,4);return Q(topic,`포물선 y²=${4*p}x의 초점은?`,`(${p}, 0)`,
        [`(${-p}, 0)`,`(0, ${p})`,`(0, ${-p})`],
        `y²=4px와 비교하면 p=${p}. 초점은 (p,0)입니다.`);}
    case 'geoEllipse':{
      const a=R(4,6),b=R(1,3),c=a*a-b*b;
      return Q(topic,`타원 x²/${a*a}+y²/${b*b}=1의 초점거리 c의 제곱은?`,c,
        [a*a+b*b,a*a,b*b],`c²=a²−b²=${a*a}−${b*b}=${c}입니다.`);}
    case 'geoHyperbola':{
      const a=R(1,3),b=R(1,3);
      return Q(topic,`쌍곡선 x²/${a*a}−y²/${b*b}=1의 점근선 두 개는?`,
        `y=±${num(b/a,3)}x`,[`y=±${num(a/b,3)}x+1`,`y=±${num(b/a,3)}x−1`,`y=${num(b/a,3)}x²`],
        '점근선은 y=±(b/a)x입니다.');}
    case 'geoSpace':{
      const x=R(1,4),y=R(1,4),z=R(1,4),v=x*x+y*y+z*z;
      return Q(topic,`원점 O와 P(${x},${y},${z}) 사이 거리의 제곱은?`,v,
        [x*x+y*y,x+y+z,v+z],`OP²=${x}²+${y}²+${z}²=${v}입니다.`);}
    case 'geoVector':{
      const a=R(-3,3),b=R(-3,3);
      return Q(topic,`벡터 u=(${a},${b}), v=(2,−1)의 내적 u·v는?`,2*a-b,
        [2*a+b,a*2*b,a-b],`성분끼리 곱해 더하여 2×${a}−${b}=${2*a-b}입니다.`);}
    case 'calcSeqLimit':{
      const c=R(-2,5);
      return Q(topic,`수열 aₙ=${c}+1/n의 n→∞ 극한은?`,c,
        [c+1,c-1,0],`n이 무한히 커지면 1/n은 0에 가까워져 극한은 ${c}입니다.`);}
    case 'calcGeomSeries':{
      const r=K(2,3,4),answer=num(r/(r-1),4);
      return Q(topic,`1+1/${r}+(1/${r})²+⋯의 무한 합은?`,answer,
        [num(1/(r-1)),num(r-1),num(r/(r+1))],
        `초항 1, 공비 1/${r}이므로 합은 1/(1−1/${r})=${answer}입니다.`);}
    case 'calcExpDerivative':{
      const t=K(0,1);
      return t?Q(topic,'f(x)=ln x일 때 f′(2)는?','1/2',['2','1','ln 2'],
          'ln x를 미분하면 1/x이므로 x=2에서 기울기는 1/2입니다.'):
        Q(topic,'f(x)=eˣ일 때 f′(0)은?','1',['0','e','−1'],
          '(eˣ)′=eˣ이며 e⁰=1입니다.');}
    case 'calcTrigDerivative':{
      const t=K(0,1);
      return t?Q(topic,'f(x)=cos x일 때 f′(π/2)는?','−1',['0','1','π/2'],
        '(cos x)′=−sin x이므로 x=π/2에서 −1입니다.'):
        Q(topic,'f(x)=sin x일 때 f′(0)은?','1',['0','−1','π'],
        '(sin x)′=cos x, cos 0=1입니다.');}
    case 'calcChainRule':{
      const a=R(2,4),b=R(1,3),x=R(0,2),ans=2*a*(a*x+b);
      return Q(topic,`f(x)=(${a}x+${b})²일 때 f′(${x})는?`,ans,
        [2*(a*x+b),a*(a*x+b),ans+a],`연쇄법칙으로 f′(x)=2(${a}x+${b})×${a}, 대입하면 ${ans}입니다.`);}
    case 'calcIntegration':return Q(topic,'정적분 ∫₀^π sin x dx의 값은?',2,
      [0,1,Math.PI], 'sin x의 부정적분은 −cos x이므로 [−cos x]₀^π=2입니다.');
    case 'econIndicators':{
      const idx=R(11,15)*10;
      return Q(topic,`기준가격이 100원, 현재가격이 ${idx}원이면 가격지수는?`,idx,
        [idx-100,10000/idx,idx+100],`가격지수=(${idx}/100)×100=${idx}입니다.`);}
    case 'econFunctions':{
      const a=R(13,18),b=R(1,5);
      const ans=num((a-b)/2);
      return Q(topic,`수요 Qd=${a}−p, 공급 Qs=p+${b}일 때 균형가격 p는?`,ans,
        [num(a-b),num((a+b)/2),num(a+b)],`수요=공급: ${a}−p=p+${b}, 따라서 p=${ans}입니다.`);}
    case 'econMatrix':{
      const a=R(3,9),b=R(2,7),v=a*3+b*5;
      return Q(topic,`A상품 ${a}개(개당 3천 원), B상품 ${b}개(개당 5천 원)의 총매출(천 원)은?`,v,
        [a+b,a*5+b*3,a*3+b*3],`판매량 행벡터와 가격 열벡터의 곱은 ${a}×3+${b}×5=${v}천 원입니다.`);}
    case 'econMarginal':{
      const a=R(2,6),q=R(2,7),ans=2*q+a;
      return Q(topic,`비용함수 C(q)=q²+${a}q+10일 때 q=${q}에서 한계비용은?`,ans,
        [q*q+a*q+10,q+a,ans+10],`C′(q)=2q+${a}. q=${q}에서 ${ans}입니다.`);}
    case 'aiBigData':{
      const data=[1,2,4,5,7,9,11,12,13,14],t=R(5,10),n=data.filter(x=>x>=t).length;
      return Q(topic,`데이터 [${data.join(', ')}] 중 x≥${t}인 데이터 개수는?`,n,
        [10-n,n+1,n-1],`임계값 ${t} 이상인 자료를 세면 ${n}개입니다.`);}
    case 'aiTextVector':{
      const a=R(1,4),b=R(1,4),c=R(1,4),ans=a+2*b+c;
      return Q(topic,`벡터 (${a},${b},${c})와 (1,2,1)의 내적은?`,ans,
        [a+b+c,2*(a+b+c),a+2*b-c],`성분별 곱의 합은 ${a}×1+${b}×2+${c}×1=${ans}입니다.`);}
    case 'aiImageMatrix':{
      const d=K(20,40,-20),v=Math.max(0,Math.min(255,165+d));
      return Q(topic,`흑백 픽셀 밝기 165에 ${d}을(를) 더할 때 새 밝기값은? (0~255로 제한)`,v,
        [165,165-d,Math.abs(d)],`밝기값은 165+${d}=${v}이고 0~255 범위 안입니다.`);}
    case 'aiGradient':{
      const w=R(2,5),target=R(-1,1),rate=.25,next=num(w-.25*2*(w-target));
      return Q(topic,`L(w)=(w−${target})², 현재 w=${w}, 학습률 η=0.25일 때 경사하강법 1회 뒤 w는?`,next,
        [w,w+2*(w-target)*.25,w-target],`기울기 2(w−${target})를 이용해 w−0.25×2(${w}−${target})=${next}입니다.`);}
    case 'aiFairness':{
      const a=K(20,40,60,80),result=.8*a+.2*(100-a);
      return Q(topic,`전체 100명 중 A그룹 ${a}명(성공률 80%), B그룹 ${100-a}명(성공률 20%)일 때 전체 성공률(%)은?`,result,
        [50,80,20],`A그룹 성공 인원 ${.8*a}명, B그룹 ${.2*(100-a)}명으로 전체 ${result}%입니다.`);}
    case 'workUnits':{
      const n=R(3,8),m=R(2,6);
      return Q(topic,`${m}m짜리 재료 ${n}개의 전체 길이는 몇 cm인가요?`,m*n*100,
        [m*n,m+n,m*n*10],`${m}×${n}=${m*n}m, 1m=100cm이므로 ${m*n*100}cm입니다.`);}
    case 'workPercent':{
      const n=K(50,100,200),d=K(2,4,6),rate=num(d/n*100,2);
      return Q(topic,`제품 ${n}개 중 불량품이 ${d}개라면 불량률(%)은?`,rate,
        [d,n/d,num((n-d)/n*100,2)],`불량률=${d}/${n}×100=${rate}%입니다.`);}
    case 'workPackage':{
      const a=R(2,6),b=R(2,6),c=R(2,6);
      return Q(topic,`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 상자의 부피는 몇 cm³인가요?`,a*b*c,
        [a*b+c,2*(a*b+a*c+b*c),a+b+c],`직육면체 부피=${a}×${b}×${c}=${a*b*c}cm³입니다.`);}
    case 'workData':{
      const a=R(8,16),b=R(8,16),sum=6+8+10+a+b,mean=num(sum/5,2);
      return Q(topic,`5회 작업 시간이 6, 8, 10, ${a}, ${b}분이면 평균 작업시간(분)은?`,mean,
        [sum,num(sum/4,2),num((a+b)/2,2)],`시간을 모두 더한 ${sum}분을 5회로 나누면 ${mean}분입니다.`);}
    case 'cultureSymmetry':{
      const a=R(1,5),b=R(-3,3);
      return Q(topic,`점 P(${a},${b})를 y축 대칭이동한 점의 좌표는?`,`(${-a}, ${b})`,
        [`(${a}, ${-b})`,`(${-a}, ${-b})`,`(${b}, ${a})`], 'y축 대칭은 x부호만 바꿉니다.');}
    case 'cultureMusic':{
      const d=K(24,12),v=48/d;
      return Q(topic,`같은 조건에서 길이 48cm인 현의 진동수를 f라고 할 때 길이 ${d}cm인 현의 진동수는?`,
        v===2?'2f':'4f',['f','f/2','3f'],'같은 장력과 선밀도에서 진동수는 현 길이에 반비례합니다.');}
    case 'cultureArchitecture':{
      const k=R(2,4);return Q(topic,`같은 모양의 건축 모형에서 길이를 ${k}배 하면 부피는 몇 배인가요?`,k**3,
        [k,k*k,2*k],`세 방향 길이가 각각 ${k}배이므로 부피는 ${k}³=${k**3}배입니다.`);}
    case 'cultureEnvironment':{
      const base=K(100,200),diff=K(10,20,40),rate=diff/base*100;
      return Q(topic,`관측값이 ${base}에서 ${base+diff}(으)로 증가했다면 증가율(%)은?`,rate,
        [diff,num(diff/(base+diff)*100,2),base+diff],`증가율=${diff}/${base}×100=${rate}%입니다.`);}
    case 'statsQuestion':return Q(topic,'다음 중 자료의 변동성을 고려해야 하는 통계적 질문은?',
      '우리 반 학생들의 통학 시간은 보통 몇 분인가?',
      ['이번 주 월요일은 무슨 요일인가?','교실 창문은 몇 개인가?','대한민국의 수도는 어디인가?'],
      '통학 시간은 학생마다 달라 여러 자료를 모아 요약해야 하므로 통계적 질문입니다.');
    case 'statsSampling':{
      const a=K(20,40,60,80),rate=.7*a+.3*(100-a);
      return Q(topic,`전체 100명 중 A그룹 ${a}명(찬성률 70%), B그룹 ${100-a}명(찬성률 30%)일 때 전체 찬성률(%)은?`,rate,
        [50,70,30],`A그룹 ${.7*a}명, B그룹 ${.3*(100-a)}명이 찬성하므로 ${rate}%입니다.`);}
    case 'statsSpread':{
      const d=R(2,6),sd=d;
      return Q(topic,`자료 [${10-d}, ${10+d}]의 모표준편차는?`,sd,
        [2*d,d*d,0],`평균은 10, 두 편차가 ±${d}이므로 분산은 ${d*d}, 표준편차는 ${d}입니다.`);}
    case 'statsInference':{
      const n=K(25,100,400),p=.5,se=num(Math.sqrt(p*(1-p)/n),3);
      return Q(topic,`표본비율 0.5, 표본 크기 n=${n}일 때 정규근사 표준오차 √(p(1−p)/n)은?`,se,
        [num(.5/n,3),num(.25/Math.sqrt(n),3),num(.25/n,3)],
        `√(0.5×0.5/${n})=${se}입니다.`);}
    case 'inquiryQuestion':return Q(topic,'종이를 잘라 상자를 만드는 탐구에서 부피에 대한 질문을 검증하려면 무엇을 바꾸어야 하나요?',
      '모서리에서 잘라 내는 길이 x',
      ['상자 색깔','관찰자 이름','종이 브랜드 이름'],
      '종이 크기를 통제하고 잘라 낸 길이를 달리하여 부피 변화를 측정해야 합니다.');
    case 'inquiryMethods':{
      const L=K(24,30,36),x=R(2,6),v=x*(L-2*x)**2;
      return Q(topic,`한 변 ${L}cm인 정사각형 종이에서 네 모서리를 ${x}cm씩 잘라 접은 상자의 부피(cm³)는?`,v,
        [x*L*L,(L-2*x)**2,x*(L-x)**2],`높이는 ${x}, 바닥 한 변은 ${L}-2×${x}=${L-2*x}이므로 부피는 ${v}cm³입니다.`);}
    case 'inquiryReport':{
      const measured=R(18,25),predicted=20;
      return Q(topic,`모형의 예측값이 ${predicted}, 실제 측정값이 ${measured}일 때 오차(측정−예측)는?`,
        measured-predicted,[Math.abs(measured-predicted)+10,predicted-measured,measured+predicted],
        `오차=${measured}−${predicted}=${measured-predicted}입니다. 보고서에는 측정 방식의 한계도 적어야 해요.`);}
  }
}
