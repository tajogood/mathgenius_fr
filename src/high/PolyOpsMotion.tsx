import {useEffect,useRef,useState} from 'react';

/**
 * 공통수학1 다항식의 연산: 눈으로 확인하는 4단계
 * 동류항 정리 → 모든 항의 곱 → x항 결합 → 나눗셈(곱셈의 역).
 * 모든 면적은 실제 가로×세로에 비례하며 길이는 x>0인 모형입니다.
 */
const STAGE_MS=7800;
const DURATION=STAGE_MS*4;
const ease=(v:number)=>{const t=Math.max(0,Math.min(1,v));return t*t*(3-2*t);};
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n));
type Part='xx'|'px'|'qx'|'pq';
const parts:Part[]=['xx','px','qx','pq'];
const PART_NAMES:Record<Part,string>={xx:'x²',px:'p×x',qx:'q×x',pq:'p×q'};
const COLORS:Record<Part,string>={xx:'#84adee',px:'#f4c279',qx:'#f9db99',pq:'#a1dfc4'};
const STAGES=[
  {tab:'동류항',title:'같은 차수의 항끼리 계산',
    text:'x²항은 x²항끼리, x항은 x항끼리, 상수항은 상수항끼리 계산해요. 서로 다른 차수의 항은 한 항으로 합칠 수 없어요.'},
  {tab:'분배법칙',title:'두 다항식의 모든 항을 곱하기',
    text:'(x+p)(x+q)를 가로 (x+p), 세로 (x+q)인 직사각형으로 보세요. 네 구역의 면적이 x², px, qx, pq와 정확히 같아요.'},
  {tab:'동류항 정리',title:'px와 qx를 합쳐 (p+q)x 만들기',
    text:'px와 qx는 모두 가로가 x인 직사각형이에요. 폭을 그대로 두고 이어 붙이면 높이가 p+q여서 면적은 (p+q)x입니다.'},
  {tab:'나눗셈',title:'곱셈을 거꾸로 읽으면 몫이 보여요',
    text:'전체 넓이를 (x+p)로 나누면 높이 x+q가 몫이에요. 남는 상수 r이 있다면 나누어지는 식 = (x+p)(x+q)+r로 나타낼 수 있어요.'}
] as const;
const T=(props:{x:number;y:number;children:React.ReactNode;size?:number;fill?:string;weight?:number;anchor?:'middle'|'start'|'end';opacity?:number})=>
  <text x={props.x} y={props.y} textAnchor={props.anchor??'middle'}
    fontSize={props.size??16} fontWeight={props.weight??750} fill={props.fill??'#273c67'}
    opacity={props.opacity??1}>{props.children}</text>;

/** 두 행의 다항식이 동류항별 칸으로 이동하는 실제 시각적 병합 */
function LikeTerms({phase,subtract,selected,setSelected}:{
  phase:number;subtract:boolean;selected:number;setSelected:(v:number)=>void;
}){
  const co=ease((phase-.18)/.54);
  const values=[['2x²','x²',subtract?'x²':'3x²'],
    ['3x','2x',subtract?'x':'5x'],['1','2',subtract?'−1':'3']];
  return <svg className="high-poly-svg" viewBox="0 0 440 300" role="img"
    aria-label="두 다항식의 x제곱항, x항, 상수항이 같은 열로 모여 결과를 만드는 과정">
    <T x={220} y={29} size={17} weight={850}>A(x)=2x²+3x+1</T>
    <T x={220} y={56} size={17} weight={850} fill="#9b6530">
      {subtract?'− B(x)=x²+2x+2':'+ B(x)=x²+2x+2'}</T>
    {values.map((v,i)=>{
      const x=98+i*122;
      const selectedPart=selected===i;
      const y1=lerp(105,183,co),y2=lerp(151,183,co);
      return <g key={i} role="button" tabIndex={0} aria-label={(i===0?'x제곱':i===1?'x':'상수')+'항 계산 보기'}
        onClick={()=>setSelected(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelected(i);}}}
        style={{cursor:'pointer'}}>
        <rect x={x-53} y={82} width={106} height={184} rx={13}
          fill={selectedPart?'#f0f4ff':'#fafbff'} stroke={selectedPart?'#4966c6':'#e0e6f2'} strokeWidth={selectedPart?2.4:1.2}/>
        <T x={x} y={101} size={12} fill="#677a98">{i===0?'x²항':i===1?'x항':'상수항'}</T>
        <rect x={x-39} y={y1-15} width={78} height={30} rx={8} fill={i===0?'#b9cdfa':i===1?'#ffe0aa':'#b8e5d5'}
          opacity={1-ease((phase-.64)/.10)}/>
        <T x={x} y={y1+5} size={17} opacity={1-ease((phase-.64)/.10)}>{v[0]}</T>
        <rect x={x-39} y={y2-15} width={78} height={30} rx={8} fill="#ecf0fa"
          opacity={1-ease((phase-.64)/.10)}/>
        <T x={x} y={y2+5} size={17} opacity={1-ease((phase-.64)/.10)}>
          {(subtract?'−':' +')+v[1]}</T>
        <path d={'M '+(x-28)+' 212 L '+(x+28)+' 212'} stroke="#8291b0"
          strokeWidth="1.7" opacity={ease((phase-.58)/.14)}/>
        <T x={x} y={242} size={23} weight={900} opacity={ease((phase-.66)/.13)}
          fill={selectedPart?'#3956b1':'#344c75'}>{v[2]}</T>
      </g>;
    })}
    <T x={220} y={288} size={15} weight={850} fill="#304c92">
      {subtract?'A(x) − B(x) = x² + x − 1':'A(x) + B(x) = 3x² + 5x + 3'}
    </T>
  </svg>;
}

/** 면적은 x를 128px로 잡고 상수 1당 24px: px, qx, pq가 진짜 비율임 */
function AreaGrid({p,q,phase,stage,selected,setSelected,r}:{
 p:number;q:number;phase:number;stage:1|3;selected:Part|null;setSelected:(v:Part)=>void;r:number;
}){
  const originX=82,originY=51,unit=23,wideX=132,px=p*unit,qx=q*unit;
  const visible=(i:number)=>stage===3?1:ease((phase-.08-i*.18)/.20);
  const regions:[
    {id:Part,x:number,y:number,w:number,h:number,label:string,value:string}
  ]=[
    {id:'xx',x:originX,y:originY,w:wideX,h:wideX,label:'x²',value:'x × x'},
    {id:'px',x:originX+wideX,y:originY,w:px,h:wideX,label:p+'x',value:'x × '+p},
    {id:'qx',x:originX,y:originY+wideX,w:wideX,h:qx,label:q+'x',value:q+' × x'},
    {id:'pq',x:originX+wideX,y:originY+wideX,w:px,h:qx,label:String(p*q),value:p+' × '+q}
  ];
  const selectedRegion=regions.find(e=>e.id===selected);
  return <svg className="high-poly-svg" viewBox="0 0 440 310" role="img"
    aria-label={'(x+'+p+')(x+'+q+')의 네 부분, x제곱, '+p+'x, '+q+'x, 상수 '+p*q}>
    <T x={originX+wideX/2} y={originY-15} size={15}>x</T>
    <T x={originX+wideX+px/2} y={originY-15} size={15} fill="#a66b19">{p}</T>
    <T x={originX-17} y={originY+wideX/2} size={15}>x</T>
    <T x={originX-17} y={originY+wideX+qx/2} size={15} fill="#a66b19">{q}</T>
    {regions.map((g,i)=>{
      const isSelected=selected===g.id,alpha=visible(i)*(selected===null||isSelected?1:.30);
      return <g key={g.id} role="button" tabIndex={0} aria-label={g.label+' 영역 선택'}
        style={{cursor:'pointer'}} onClick={()=>setSelected(g.id)}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelected(g.id);}}}
        opacity={alpha}>
        <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={2}
          fill={COLORS[g.id]} stroke={isSelected?'#284995':'#ffffff'} strokeWidth={isSelected?4:2}/>
        {g.id==='pq'&&Array.from({length:p*q},(_,k)=>
          <rect key={k} x={g.x+k%p*unit+2} y={g.y+Math.floor(k/p)*unit+2}
            width={unit-4} height={unit-4} fill="none" stroke="#59977f" strokeWidth={.8}/>)}
        <T x={g.x+g.w/2} y={g.y+g.h/2+6} size={g.w<54||g.h<54?14:20} weight={900}>{g.label}</T>
      </g>;
    })}
    {stage===3&&r>0&&<g>
      <T x={370} y={54} size={13} fill="#a14c53">남는 항</T>
      {Array.from({length:r},(_,i)=><g key={i}>
        <rect x={350+(i%2)*22} y={65+Math.floor(i/2)*22}
          width={18} height={18} rx={3} fill="#f4bac1" stroke="#b05c66"/>
        <T x={359+(i%2)*22} y={79+Math.floor(i/2)*22} size={11}>1</T>
      </g>)}
      <T x={370} y={124} size={13} fill="#9a4b55">나머지 {r}</T>
    </g>}
    {stage===3&&<g>
      <rect x={originX-5} y={originY-5} width={wideX+px+10} height={wideX+qx+10}
        rx={4} fill="none" stroke="#385bb8" strokeWidth={3}/>
      <path d={'M '+(originX+wideX+px+17)+' '+originY+
        ' l 10 0 l 0 '+(wideX+qx)+' l -10 0'} stroke="#4260b0" fill="none" strokeWidth="2.5"/>
      <T x={originX+wideX+px+34} y={originY+(wideX+qx)/2} size={13} fill="#39579c">
        x+{q}</T>
    </g>}
    <T x={220} y={289} size={14} fill="#384d80" weight={850}>
      {stage===1?
        (selectedRegion?selectedRegion.value+' = '+selectedRegion.label:'색칠된 네 영역이 모든 곱셈 항입니다'):
        '가로 (x+'+p+') × 세로 (x+'+q+')'}
    </T>
  </svg>;
}

/** 같은 폭 x인 두 직사각형을 실제로 이동시켜 하나로 연결한다 */
function CombineAreas({p,q,phase}:{p:number;q:number;phase:number}){
  const progress=ease((phase-.17)/.61);
  const x=145,y=54,width=138,unit=24,firstH=p*unit,secondH=q*unit;
  const fromX=285,fromY=60;
  const movingX=lerp(fromX,x,progress),movingY=lerp(fromY,y+firstH,progress);
  return <svg className="high-poly-svg" viewBox="0 0 440 310" role="img"
    aria-label={p+'x와 '+q+'x의 두 직사각형이 움직여 '+(p+q)+'x의 한 직사각형으로 연결되는 과정'}>
    <T x={215} y={33} size={18} weight={900}>두 x항의 넓이를 그대로 이어 붙여요</T>
    <rect x={x} y={y} width={width} height={firstH} fill={COLORS.px}
      stroke="#fff" strokeWidth={2} rx={3}/>
    <T x={x+width/2} y={y+firstH/2+6} size={22} weight={900}>{p}x</T>
    <rect x={movingX} y={movingY} width={width} height={secondH}
      fill={COLORS.qx} stroke="#fff" strokeWidth={2} rx={3}/>
    <T x={movingX+width/2} y={movingY+secondH/2+6} size={22} weight={900}>{q}x</T>
    <path d={'M '+(x-16)+' '+y+' h -7 v '+(firstH+secondH)+' h 7'}
      fill="none" stroke="#4a70ba" strokeWidth={3} opacity={ease((phase-.57)/.22)}/>
    <T x={85} y={y+(firstH+secondH)/2+6} size={17} weight={900}
      opacity={ease((phase-.64)/.18)} fill="#3053a3">{p+q}x</T>
    <T x={214} y={281} size={17} weight={850} fill="#3e5595">
      {p+'x + '+q+'x = '+(p+q)+'x'}
    </T>
    <T x={214} y={302} size={12} fill="#697997">
      넓이는 그대로, 같은 x항의 계수만 합쳐져요
    </T>
  </svg>;
}
const partExplanation=(part:Part,p:number,q:number)=>({
  xx:'x×x = x². x길이를 가로와 세로에 하나씩 곱한 넓이예요.',
  px:'x×'+p+' = '+p+'x. 오른쪽 직사각형의 넓이예요.',
  qx:q+'×x = '+q+'x. 아래쪽 직사각형의 넓이예요.',
  pq:p+'×'+q+' = '+p*q+'. 실제로 작은 단위 정사각형 '+p*q+'개를 셀 수 있어요.'
})[part];

export default function PolyOpsMotion({title='다항식의 연산'}:{title?:string}){
  const [time,setTime]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [visible,setVisible]=useState(false);
  const [pageVisible,setPageVisible]=useState(true);
  const [reduced,setReduced]=useState(false);
  const [p,setP]=useState(2);
  const [q,setQ]=useState(3);
  const [r,setR]=useState(0);
  const [subtract,setSubtract]=useState(false);
  const [selectedTerm,setSelectedTerm]=useState(1);
  const [selectedPart,setSelectedPart]=useState<Part|null>(null);
  const root=useRef<HTMLElement>(null);
  const timeRef=useRef(0);
  useEffect(()=>{
    const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    setReduced(!!media?.matches);setPlaying(!media?.matches);
    const element=root.current;
    if(!element)return;
    if(typeof IntersectionObserver==='undefined'){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:.07});
    observer.observe(element);return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    const change=()=>setPageVisible(document.visibilityState!=='hidden');
    change();document.addEventListener('visibilitychange',change);
    return ()=>document.removeEventListener('visibilitychange',change);
  },[]);
  useEffect(()=>{
    if(!playing||!visible||!pageVisible)return;
    let id=0,last=0,paint=0;
    const tick=(now:number)=>{
      if(!last){last=now;paint=now;}
      timeRef.current=(timeRef.current+Math.min(now-last,90))%DURATION;
      last=now;
      if(now-paint>=32){paint=now;setTime(timeRef.current);}
      id=window.requestAnimationFrame(tick);
    };
    id=window.requestAnimationFrame(tick);
    return ()=>window.cancelAnimationFrame(id);
  },[playing,visible,pageVisible]);
  const stage=clamp(Math.floor(time/STAGE_MS),0,3);
  const phase=(time%STAGE_MS)/STAGE_MS;
  const setStage=(s:number)=>{
    const next=clamp(s,0,3)*STAGE_MS;
    timeRef.current=next;setTime(next);setSelectedPart(null);setPlaying(false);
  };
  const update=(setter:(v:number)=>void,n:number)=>{
    setter(n);setPlaying(false);
    const t=stage*STAGE_MS+STAGE_MS*.86;
    timeRef.current=t;setTime(t);
  };
  const restart=()=>{
    setSelectedPart(null);timeRef.current=0;setTime(0);setPlaying(true);
  };
  const fullTerm=p*q+r;
  const fullPolynomial='x²+'+(p+q)+'x+'+fullTerm;
  const formula='(x+'+p+')(x+'+q+') = x²+'+(p+q)+'x+'+(p*q);
  const stageDescription=stage===0?
    (selectedTerm===0?'x²항: '+(subtract?'2−1=1':'2+1=3')+'이므로 '+(subtract?'x²':'3x²')+'입니다.':
      selectedTerm===1?'x항: '+(subtract?'3−2=1':'3+2=5')+'이므로 '+(subtract?'x':'5x')+'입니다.':
      '상수항: '+(subtract?'1−2=−1':'1+2=3')+'입니다.'):
    stage===1?selectedPart?partExplanation(selectedPart,p,q):
      '네 영역 중 하나를 눌러 각 항이 어디서 나왔는지 확인하세요. 마지막 초록색 칸은 '+p*q+'개의 단위 정사각형입니다.':
    stage===2?'두 직사각형 모두 가로가 x입니다. '+p+'x+'+q+'x = '+(p+q)+'x가 되는 순간을 관찰하세요.':
    '나누는 식 x+'+p+'에 곱하는 몫은 x+'+q+'입니다. 남은 상수 '+r+'은 몫에 포함되지 않고 나머지가 됩니다.';
  return <section ref={root} className="high-motion high-poly-motion high-poly-lesson"
    data-testid="high-poly-ops-motion" aria-label="다항식의 연산 개념을 직접 확인하는 애니메이션">
    <div className="high-motion-head">
      <div><span className="high-motion-eyebrow">공통수학 1 · 다항식의 연산</span>
        <h3>{title} · 식이 만들어지는 과정을 확인하세요</h3></div>
      <span className="high-motion-counter">{stage+1} / 4</span>
    </div>
    <div className="high-poly-tabs" role="group" aria-label="다항식 학습 단계">
      {STAGES.map((s,i)=><button type="button" key={s.tab}
        aria-pressed={i===stage} onClick={()=>setStage(i)}>{i+1}. {s.tab}</button>)}
    </div>
    <div className="high-poly-exercise-head">
      <strong>{STAGES[stage].title}</strong>
      <p>{STAGES[stage].text}</p>
    </div>
    <div className="high-motion-stage high-poly-art">
      {stage===0?<LikeTerms phase={phase} subtract={subtract} selected={selectedTerm} setSelected={setSelectedTerm}/>:
        stage===2?<CombineAreas p={p} q={q} phase={phase}/>:
        <AreaGrid p={p} q={q} phase={phase} stage={stage===3?3:1}
          selected={selectedPart} setSelected={setSelectedPart} r={r}/>}
      <div className="high-motion-progress" role="progressbar" aria-label="장면 진행도"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(phase*100)}>
        <span style={{width:(phase*100)+'%'}}/>
      </div>
    </div>
    <div className="high-poly-math">
      <strong>{stage===0?(subtract?'(2x²+3x+1) − (x²+2x+2)':'(2x²+3x+1) + (x²+2x+2)'):
        stage===3?fullPolynomial+' = (x+'+p+')(x+'+q+')'+(r?' + '+r:''):formula}</strong>
      {stage===0&&<b>{subtract?'= x²+x−1':'= 3x²+5x+3'}</b>}
      {stage===3&&<b>몫: x+{q} · 나머지: {r}</b>}
      {stage===2&&<b>x²+{p}x+{q}x+{p*q} = x²+{p+q}x+{p*q}</b>}
    </div>
    <p className="high-poly-why" aria-live="polite">{stageDescription}</p>
    {stage===0?<div className="high-poly-adjust">
      <label className="high-poly-switch">
        <input type="checkbox" checked={subtract} onChange={e=>{
          setSubtract(e.target.checked);update(()=>{},subtract?0:1);
        }}/> 뺄셈으로 비교
      </label>
      <span>x²·x·상수항 열을 눌러 계산 과정을 확인하세요.</span>
    </div>:<div className="high-poly-adjust">
      <label>첫 번째 상수 p <b>{p}</b>
        <input aria-label="첫 번째 상수 p" type="range" min="1" max="4" step="1" value={p}
          onChange={e=>update(setP,Number(e.target.value))}/></label>
      <label>두 번째 상수 q <b>{q}</b>
        <input aria-label="두 번째 상수 q" type="range" min="1" max="4" step="1" value={q}
          onChange={e=>update(setQ,Number(e.target.value))}/></label>
      {stage===3&&<label>나머지 r <b>{r}</b>
        <input aria-label="나머지 r" type="range" min="0" max="3" step="1" value={r}
          onChange={e=>update(setR,Number(e.target.value))}/></label>}
    </div>}
    {stage===3&&<p className="high-poly-note">x가 양수일 때의 길이·넓이 모형입니다. 다항식 항등식은 다른 x값에서도 성립합니다.</p>}
    <div className="high-motion-controls">
      <button type="button" onClick={()=>setStage(stage-1)} disabled={stage===0}>◀ 이전</button>
      <button type="button" onClick={()=>setPlaying(v=>!v)}>{playing?'❚❚ 일시정지':'▶ 재생'}</button>
      <button type="button" onClick={restart}>↻ 처음부터 다시 보기</button>
      <button type="button" onClick={()=>setStage(stage+1)} disabled={stage===3}>다음 ▶</button>
    </div>
    <p className="high-motion-footnote">{reduced?
      '움직임 최소화 설정에 따라 자동 재생하지 않습니다. 재생을 눌러 확인할 수 있어요.':
      '자동 재생 중에도 각 영역과 숫자를 직접 선택해 탐구할 수 있습니다.'}</p>
  </section>;
}
