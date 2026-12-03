import {useEffect,useRef,useState} from 'react';

type Example={name:string;roots:[number,number,number]};
const EXAMPLES:Example[]=[
  {name:'예제 A',roots:[1,2,3]},
  {name:'예제 B',roots:[-1,2,4]},
];
const STEP_MS=7200;
const END=4*STEP_MS-1;
const ease=(x:number)=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t);};
const f=(roots:number[],x:number)=>roots.reduce((v,r)=>v*(x-r),1);
const coeffs=(roots:[number,number,number])=>{
  const [a,b,c]=roots;
  return [1,-a-b-c,a*b+a*c+b*c,-a*b*c];
};
const sign=(n:number)=>n>=0?' + '+n:' − '+Math.abs(n);
const term=(n:number,suffix:string)=>n===0?'':n>0?' + '+(n===1&&suffix?'':n)+suffix:
  ' − '+(n===-1&&suffix?'':Math.abs(n))+suffix;
const cubic=(c:number[])=>'x³'+term(c[1],'x²')+term(c[2],'x')+term(c[3],'');
const quad=(b:number,c:number)=>'x²'+term(b,'x')+term(c,'');
const factor=(r:number)=>r>=0?'(x−'+r+')':'(x+'+Math.abs(r)+')';
const nstr=(n:number)=>n<0?'('+n+')':String(n);
const chip=(n:number)=>n===0?'0':String(n);
const STEPS=[
  {name:'근 확인',title:'0이 되는 수를 찾으면 인수 하나를 찾을 수 있어요',
    description:'f(r)=0이면 나머지정리에 따라 (x−r)이 인수입니다. 실제로 대입해 0이 되는지 확인하세요.'},
  {name:'조립제법',title:'찾은 인수로 나누어 남은 이차식을 구해요',
    description:'계수를 내려 적고, 왼쪽의 r을 곱해 다음 계수에 더합니다. 끝에서 나머지가 0이어야 나누어떨어져요.'},
  {name:'이차식 인수분해',title:'남은 이차식도 두 일차식으로 바꿔요',
    description:'두 수의 합과 곱이 이차식의 계수와 맞는지 확인하면 나머지 두 인수를 찾을 수 있어요.'},
  {name:'검산',title:'세 인수를 다시 곱해 원래 식으로 돌아가요',
    description:'인수분해한 식을 전개해서 확인하고, 그래프의 세 교점은 마지막에 결과로만 살펴봅니다.'}
] as const;

function SyntheticDivision({values,r,phase}:{values:number[];r:number;phase:number}){
  const b0=values[0],m1=r*b0,b1=values[1]+m1,m2=r*b1,b2=values[2]+m2,m3=r*b2,last=values[3]+m3;
  const frames=[b0,m1,b1,m2,b2,m3,last];
  const count=Math.min(7,Math.floor(phase*8));
  const visible=(i:number)=>count>i;
  const entries=[
    ['r = '+r,...values.map(chip)],
    ['곱하기','',String(m1),String(m2),String(m3)],
    ['내려쓰기',String(b0),String(b1),String(b2),String(last)]
  ];
  return <div className="fc-synth" aria-label="조립제법: 계수, 곱셈, 더하기와 몫·나머지">
    <div className="fc-synth-row fc-synth-head">
      {entries[0].map((v,i)=><span key={'h'+i}>{v}</span>)}
    </div>
    <div className="fc-synth-row fc-synth-multiplication">
      {entries[1].map((v,i)=><span key={'m'+i} className={i>1&&visible(2*(i-2)+1)?'is-new':''}>
        {(i<2||visible(2*(i-2)+1))?v:''}</span>)}
    </div>
    <div className="fc-synth-row fc-synth-result">
      {entries[2].map((v,i)=>{
        const index=i===0?-1:i===1?0:i===2?2:i===3?4:6;
        const shown=index===-1||visible(index);
        return <span key={'r'+i} className={shown&&i>0?'is-new':''}>
          {shown?v:''}</span>;
      })}
    </div>
    <p className="fc-synth-action" aria-live="off">
      {count===0?'첫째 계수 1을 그대로 내려놓습니다.':
      count===1?'첫째 계수 1을 내려놓았어요.':
      count===2?'1 × '+r+' = '+m1+'을 둘째 계수 아래에 씁니다.':
      count===3?values[1]+sign(m1)+' = '+b1+'을 아래에 씁니다.':
      count===4?b1+' × '+nstr(r)+' = '+m2+'를 셋째 계수 아래에 씁니다.':
      count===5?values[2]+sign(m2)+' = '+b2+'를 아래에 씁니다.':
      count===6?b2+' × '+nstr(r)+' = '+m3+'를 마지막 계수 아래에 씁니다.':
      values[3]+sign(m3)+' = '+last+'이므로 나머지는 '+last+'입니다.'}
    </p>
    <div className="fc-synth-legend">마지막 줄의 앞 세 수는 <strong>이차식의 계수</strong>, 맨 끝은 <strong>나머지</strong>입니다.</div>
  </div>;
}

function GraphResult({roots,expr}:{roots:[number,number,number];expr:string}){
  const W=560,H=248;
  const xmin=-2,xmax=5.3,ymin=-11,ymax=11;
  const X=(x:number)=>45+(x-xmin)/(xmax-xmin)*(W-75);
  const Y=(y:number)=>25+(ymax-y)/(ymax-ymin)*(H-58);
  const path=Array.from({length:230},(_,i)=>{
    const x=xmin+(xmax-xmin)*i/229,y=f(roots,x);
    return (i===0?'M':'L')+X(x).toFixed(2)+' '+Y(y).toFixed(2);
  }).join(' ');
  const clipId='factor-cubic-plot-area';
  return <svg viewBox={'0 0 '+W+' '+H} role="img"
    aria-label={expr+'의 그래프. 세 근은 움직이지 않고 x축과 만나는 곳에 고정되어 있습니다.'}
    className="fc-result-plot">
    <defs><clipPath id={clipId}><rect x={42} y={22} width={W-68} height={H-52}/></clipPath></defs>
    <line x1={42} y1={Y(0)} x2={W-27} y2={Y(0)} stroke="#7c8ba0" strokeWidth="1.5"/>
    <line x1={X(0)} y1={22} x2={X(0)} y2={H-29} stroke="#7c8ba0" strokeWidth="1.5"/>
    <path d={path} fill="none" stroke="#356bbc" strokeWidth={3.3}
      strokeLinecap="round" clipPath={'url(#'+clipId+')'}/>
    {roots.map((r,i)=><g key={i}>
      <circle cx={X(r)} cy={Y(0)} r={5.5} fill="#db8350" stroke="#fff" strokeWidth={2}/>
      <text x={X(r)} y={Y(0)+23} textAnchor="middle"
        fontSize={15} fontWeight="850" fill="#98542b">{r}</text>
    </g>)}
    <text x={W-27} y={Y(0)-10} textAnchor="end" fontSize={12} fill="#738198">x</text>
    <text x={X(0)+12} y={34} fontSize={12} fill="#738198">f(x)</text>
  </svg>;
}

export default function FactorCubicMotion({title='인수분해'}:{title?:string}){
  const [exampleIndex,setExampleIndex]=useState(0);
  const example=EXAMPLES[exampleIndex];
  const [candidate,setCandidate]=useState(1);
  const [elapsed,setElapsed]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [visible,setVisible]=useState(false);
  const [tabVisible,setTabVisible]=useState(true);
  const [reduced,setReduced]=useState(false);
  const root=useRef<HTMLElement>(null);
  const clock=useRef(0);
  const c=coeffs(example.roots);
  const quotient=[c[0],c[1]+candidate*c[0],c[2]+candidate*(c[1]+candidate*c[0])];
  const remainder=f(example.roots,candidate);
  const valid=remainder===0;
  const remaining=example.roots.filter(r=>r!==candidate);
  const s=remaining[0]??0,t=remaining[1]??0;
  const stage=Math.min(3,Math.floor(elapsed/STEP_MS));
  const phase=(elapsed%STEP_MS)/STEP_MS;
  const options=[0,...example.roots].sort((a,b)=>a-b);
  const fullExpression=cubic(c);
  const factorization=example.roots.map(factor).join('');

  useEffect(()=>{
    const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    setReduced(!!media?.matches);
    setPlaying(!media?.matches);
    const el=root.current;
    if(!el)return;
    if(typeof IntersectionObserver==='undefined'){setVisible(true);return;}
    const io=new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:.10});
    io.observe(el);return ()=>io.disconnect();
  },[]);
  useEffect(()=>{
    const onVisibility=()=>setTabVisible(document.visibilityState!=='hidden');
    onVisibility();document.addEventListener('visibilitychange',onVisibility);
    return ()=>document.removeEventListener('visibilitychange',onVisibility);
  },[]);
  useEffect(()=>{
    if(!playing||!visible||!tabVisible)return;
    let id=0,last=0,paint=0;
    const tick=(now:number)=>{
      if(!last){last=now;paint=now;}
      clock.current=Math.min(END,clock.current+Math.min(now-last,90));
      last=now;
      if(now-paint>45){
        paint=now;
        setElapsed(clock.current);
        if(clock.current>=END){setPlaying(false);return;}
      }
      id=window.requestAnimationFrame(tick);
    };
    id=window.requestAnimationFrame(tick);
    return ()=>window.cancelAnimationFrame(id);
  },[playing,visible,tabVisible]);

  const jump=(i:number,filled=false)=>{
    const next=Math.max(0,Math.min(3,i))*STEP_MS+(filled?STEP_MS*.99:0);
    clock.current=next;setElapsed(next);setPlaying(!filled&&!reduced);
  };
  const choose=(r:number)=>{
    setCandidate(r);
    jump(0,true);
  };
  const changeExample=(i:number)=>{
    setExampleIndex(i);
    setCandidate(EXAMPLES[i].roots[0]);
    jump(0,true);
  };
  const restart=()=>{
    setCandidate(example.roots[0]);clock.current=0;setElapsed(0);setPlaying(true);
  };
  return <section ref={root} className="fc-motion" data-testid="factor-cubic-motion"
    aria-label="삼차식 인수분해 원리 애니메이션">
    <header className="fc-head">
      <div><span className="fc-eyebrow">공통수학 1 · 인수분해</span>
        <h3>{title} — 근에서 인수까지</h3>
        <p>움직이는 근을 따라가지 말고, 실제 계산이 연결되는 순서를 확인하세요.</p></div>
      <span className="fc-step-counter">{stage+1} / 4</span>
    </header>
    <div className="fc-example-bar" role="group" aria-label="연습할 삼차식">
      {EXAMPLES.map((e,i)=><button type="button" key={e.name}
        aria-pressed={exampleIndex===i} onClick={()=>changeExample(i)}>{e.name}</button>)}
      <strong>f(x) = {fullExpression}</strong>
    </div>
    <div className="fc-tabs" role="group" aria-label="인수분해 계산 단계">
      {STEPS.map((s,i)=><button key={i} type="button"
        aria-pressed={stage===i} disabled={i>1&&!valid} onClick={()=>jump(i)}>
        <span>{i+1}</span>{s.name}</button>)}
    </div>
    <div className="fc-explain">
      <strong>{STEPS[stage].title}</strong>
      <p>{STEPS[stage].description}</p>
    </div>
    {stage===0&&<div className="fc-section">
      <p className="fc-caption">어떤 x를 넣었을 때 0이 되는지 선택해 보세요.</p>
      <div className="fc-pick-roots" role="group" aria-label="대입할 값">
        {options.map(r=><button type="button" key={r} aria-pressed={candidate===r}
          onClick={()=>choose(r)}>x = {r}</button>)}
      </div>
      <div className="fc-substitution">
        <div className="fc-substitution-top">f({candidate}) = {nstr(candidate)}³
          {term(c[1],'×'+nstr(candidate)+'²')}
          {term(c[2],'×'+nstr(candidate))}
          {term(c[3],'')}</div>
        <div className="fc-substitution-terms">
          {[candidate**3,c[1]*candidate**2,c[2]*candidate,c[3]].map((n,i)=>
            <span key={i} className={'fc-number-chip'+(phase>(i+1)*.16?' revealed':'')}>{i? (n>=0?'+ ':'− '):''}{Math.abs(n)}</span>)}
          <span className="fc-equals">=</span>
          <strong className={valid?'is-zero':'is-nonzero'}>{remainder}</strong>
        </div>
        <div className={'fc-consequence'+(valid?' valid':' invalid')}>
          {valid?'f('+candidate+') = 0이므로 '+factor(candidate)+'는 인수입니다.':
            'f('+candidate+') = '+remainder+'이므로 '+factor(candidate)+'는 인수가 아닙니다. 다른 값을 선택하세요.'}
        </div>
      </div>
    </div>}
    {stage===1&&<div className="fc-section">
      <p className="fc-caption">나누는 식: <strong>{factor(candidate)}</strong> · f(x)의 계수: {c.join(', ')}</p>
      <SyntheticDivision values={c} r={candidate} phase={phase}/>
      <div className={'fc-consequence'+(valid?' valid':' invalid')}>
        {valid?'나머지가 0이므로 f(x) = '+factor(candidate)+'('+quad(quotient[1],quotient[2])+')':
          '나머지가 '+remainder+'이므로 나누어떨어지지 않습니다. 다른 근을 골라 다시 시작하세요.'}
      </div>
    </div>}
    {stage===2&&valid&&<div className="fc-section fc-quadratic">
      <div className="fc-quad-title">이차식 <strong>{quad(quotient[1],quotient[2])}</strong>을 인수분해합니다.</div>
      <div className="fc-quad-cards">
        <div className={'fc-quad-card'+(phase>.20?' is-on':'')}>
          <span>두 수의 합</span>
          <strong>{s} + {nstr(t)} = {s+t}</strong>
          <small>x의 계수는 {quotient[1]}이므로, 두 수의 합은 {-quotient[1]}입니다.</small>
        </div>
        <div className={'fc-quad-card'+(phase>.45?' is-on':'')}>
          <span>두 수의 곱</span>
          <strong>{nstr(s)} × {nstr(t)} = {s*t}</strong>
          <small>상수항 {quotient[2]}와 같습니다.</small>
        </div>
      </div>
      <div className={'fc-quad-factor'+(phase>.73?' is-on':'')}>
        {quad(quotient[1],quotient[2])} = <strong>{factor(s)}{factor(t)}</strong>
      </div>
      <p className="fc-caption">이제 첫째 인수까지 합치면 <strong>{factor(candidate)}{factor(s)}{factor(t)}</strong>입니다.</p>
    </div>}
    {stage===3&&valid&&<div className="fc-section fc-verify">
      <div className="fc-verify-math">
        <span>인수분해 결과</span>
        <strong>{factorization}</strong>
        <span>전개하여 검산</span>
        <strong>{fullExpression}</strong>
      </div>
      <p>각 인수가 0이 되는 수는 {example.roots.join(', ')}입니다. 아래 그래프에서 교점은 <strong>고정</strong>되어 있습니다. 그래프는 인수분해 결과를 확인하는 자료입니다.</p>
      <GraphResult roots={example.roots} expr={fullExpression}/>
    </div>}
    <div className="fc-controls">
      <button type="button" disabled={stage===0} onClick={()=>jump(stage-1,true)}>이전</button>
      <button type="button" onClick={()=>{if(elapsed>=END)restart();else setPlaying(v=>!v);}}>
        {playing?'일시정지':'재생'}</button>
      <button type="button" onClick={restart}>처음부터</button>
      <button type="button" disabled={stage===3||(!valid&&stage>=1)}
        onClick={()=>jump(stage+1)}>다음</button>
    </div>
    <div className="fc-progress" role="progressbar" aria-label="현재 단계 진행도"
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(phase*100)}>
      <span style={{width:phase*100+'%'}}/>
    </div>
    <p className="fc-note">{reduced?
      '움직임 최소화 설정에 따라 자동 재생을 끕니다. 각 단계를 직접 선택해 확인할 수 있습니다.':
      '한 번만 차례대로 재생합니다. 숫자를 누르면 계산을 직접 탐색할 수 있습니다.'}</p>
  </section>;
}
