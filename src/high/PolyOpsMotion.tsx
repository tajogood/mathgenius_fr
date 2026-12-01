import {useEffect,useId,useRef,useState,type CSSProperties} from 'react';

type Term='xx'|'px'|'qx'|'pq';
const STAGE_MS=5200;
const FINISH=STAGE_MS*4-1;
const clamp=(v:number,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const ease=(v:number)=>{const t=clamp(v);return t*t*(3-2*t);};
const palettes:Record<Term,{fill:string;dark:string}>={
  xx:{fill:'#cddcff',dark:'#3154aa'},
  px:{fill:'#fedba5',dark:'#955c15'},
  qx:{fill:'#f9e6b6',dark:'#99671b'},
  pq:{fill:'#c4e9dd',dark:'#206d60'}
};
const STEPS=[
  {short:'전체 만들기',title:'가로 × 세로가 바로 넓이예요',
    explain:'한 변이 x인 정사각형에서 출발합니다. 오른쪽에 p만큼, 아래쪽에 q만큼 늘려 보세요. 늘어난 부분까지 모두 포함해야 해요.'},
  {short:'네 부분 계산',title:'모든 부분을 빠짐없이 곱해요',
    explain:'각 직사각형을 누르면 어떤 곱셈으로 넓이를 구하는지 볼 수 있어요. 네 개가 모두 합쳐져야 원래 직사각형의 넓이가 됩니다.'},
  {short:'x항 정리',title:'두 x항을 하나로 정리해요',
    explain:'px와 qx는 x가 공통인 동류항입니다. 두 영역을 함께 보면 px+qx=(p+q)x임을 확인할 수 있어요.'},
  {short:'직접 확인',title:'길이를 바꾸어도 식은 언제나 같아요',
    explain:'x, p, q를 직접 조절해 보세요. 전체 넓이와 네 부분의 넓이 합이 항상 같은지 확인해 보세요.'}
] as const;

type Area={id:Term;x:number;y:number;w:number;h:number;cols:number;rows:number;label:string;
  product:string;value:number;factor:string};
function Diagram({x,p,q,stage,phase,focus,onFocus,uid}:{
  x:number;p:number;q:number;stage:number;phase:number;focus:Term|null;
  onFocus:(t:Term)=>void;uid:string;
}){
  const unit=Math.min(43,265/Math.max(x+p,x+q));
  const left=(580-(x+p)*unit)/2+12,top=56;
  const ux=x*unit,up=p*unit,uq=q*unit;
  const full=(x+p)*unit,high=(x+q)*unit;
  const revealP=stage===0?ease((phase-.12)/.35):1;
  const revealQ=stage===0?ease((phase-.48)/.35):1;
  const areas:Area[]=[
    {id:'xx',x:left,y:top,w:ux,h:ux,cols:x,rows:x,label:'x²',
      product:'x × x',value:x*x,factor:'x²'},
    {id:'px',x:left+ux,y:top,w:up,h:ux,cols:p,rows:x,label:p+'x',
      product:'p × x',value:p*x,factor:p+'x'},
    {id:'qx',x:left,y:top+ux,w:ux,h:uq,cols:x,rows:q,label:q+'x',
      product:'x × q',value:q*x,factor:q+'x'},
    {id:'pq',x:left+ux,y:top+ux,w:up,h:uq,cols:p,rows:q,label:String(p*q),
      product:'p × q',value:p*q,factor:String(p*q)}
  ];
  const emphasis=(t:Term)=>{
    if(stage===2)return t==='px'||t==='qx'?1:.25;
    return stage===1&&focus!==null&&focus!==t?.23:1;
  };
  const labels=<>
    <text x={left+ux/2} y={top-17} textAnchor="middle" className="poly-svg-dimension">x = {x}</text>
    <text x={left+ux+up/2} y={top-17} textAnchor="middle" className="poly-svg-dimension accent" opacity={revealP}>p = {p}</text>
    <text x={left-16} y={top+ux/2+5} textAnchor="end" className="poly-svg-dimension">x = {x}</text>
    <text x={left-16} y={top+ux+uq/2+5} textAnchor="end" className="poly-svg-dimension accent" opacity={revealQ}>q = {q}</text>
  </>;
  return <svg className="poly-visual-svg" viewBox="0 0 580 370" role="img"
    aria-label={'가로 x+'+p+', 세로 x+'+q+'인 직사각형. x='+x+'일 때 각 넓이는 '+x*x+', '+p*x+', '+q*x+', '+p*q+'이며 합은 '+(x+p)*(x+q)}>
    <defs>
      {areas.map(a=><clipPath key={a.id} id={uid+'-'+a.id}>
        <rect x={a.x} y={a.y} width={a.w*(a.id==='px'||a.id==='pq'?revealP:1)}
          height={a.h*(a.id==='qx'||a.id==='pq'?revealQ:1)}/>
      </clipPath>)}
    </defs>
    <text x="290" y="26" textAnchor="middle" className="poly-svg-equation">
      (x + {p}) × (x + {q})
    </text>
    {labels}
    {areas.map(a=>{
      const c=palettes[a.id];
      const selected=focus===a.id;
      return <g key={a.id} clipPath={'url(#'+uid+'-'+a.id+')'} opacity={emphasis(a.id)}
        role="button" tabIndex={0} aria-label={a.label+' 영역 보기'}
        onClick={()=>onFocus(a.id)}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onFocus(a.id);}}}
        style={{cursor:'pointer'}}>
        <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={2} fill={c.fill}
          stroke={selected&&stage===1?c.dark:'#ffffff'} strokeWidth={selected?3:2}/>
        {Array.from({length:a.cols*a.rows},(_,i)=>{
          const col=i%a.cols,row=Math.floor(i/a.cols);
          return <rect key={i} x={a.x+col*unit+1} y={a.y+row*unit+1}
            width={unit-2} height={unit-2} rx={2} fill="none"
            stroke={c.dark} strokeOpacity={stage===1&&focus===a.id ? .35 : .12} strokeWidth={1}/>;
        })}
        <text x={a.x+a.w/2} y={a.y+a.h/2+8}
          textAnchor="middle" className="poly-svg-term" fill={c.dark}
          fontSize={a.w<60||a.h<60?19:25}>{a.label}</text>
      </g>;
    })}
    <rect x={left} y={top} width={ux+up*revealP} height={ux+uq*revealQ} rx={3} fill="none"
      stroke="#354965" strokeWidth="2" pointerEvents="none" opacity={stage===0?Math.max(revealP,revealQ):1}/>
    {stage===2&&<g>
      <path d={'M '+(left+ux+up+13)+' '+top+
        ' h 9 v '+ux+' h -9'} fill="none" stroke="#bb842b" strokeWidth={3}/>
      <path d={'M '+(left-13)+' '+(top+ux)+
        ' h -9 v '+uq+' h 9'} fill="none" stroke="#bb842b" strokeWidth={3}/>
    </g>}
    <text x="290" y="348" textAnchor="middle" className="poly-svg-footnote">
      x = {x}인 경우의 단위 정사각형 표현 · 실제 칸 수 합계 {(x+p)*(x+q)}개
    </text>
  </svg>;
}
function SumTerms({p,q,phase}:{p:number;q:number;phase:number}){
  const t=ease((phase-.27)/.40);
  return <div className="poly-merge" aria-label={p+'x 더하기 '+q+'x는 '+(p+q)+'x'}>
    <div className="poly-merge-before" style={{opacity:1-t,transform:'translateY('+(-7*t)+'px)'}}>
      <span>{p}x</span><b>+</b><span>{q}x</span>
    </div>
    <div className="poly-merge-after" style={{opacity:t,transform:'translateY('+((1-t)*8)+'px)'}}>
      = <strong>{p+q}x</strong>
    </div>
  </div>;
}
export default function PolyOpsMotion({title='다항식의 연산'}:{title?:string}){
  const [elapsed,setElapsed]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [visible,setVisible]=useState(false);
  const [tabVisible,setTabVisible]=useState(true);
  const [reduced,setReduced]=useState(false);
  const [x,setX]=useState(3);
  const [p,setP]=useState(2);
  const [q,setQ]=useState(3);
  const [selected,setSelected]=useState<Term|null>(null);
  const root=useRef<HTMLElement>(null);
  const time=useRef(0);
  const uid=useId().replace(/:/g,'poly');
  const stage=Math.min(3,Math.floor(elapsed/STAGE_MS));
  const phase=(elapsed%STAGE_MS)/STAGE_MS;
  const value=(x+p)*(x+q),sum=x*x+p*x+q*x+p*q;
  const focus:Term|null=stage===1?selected??(['xx','px','qx','pq'][Math.min(3,Math.floor(clamp(phase)*4))] as Term):null;
  const regions:Record<Term,{title:string;explanation:string}>={
    xx:{title:'x × x = x²',explanation:'가로 x, 세로 x여서 x²예요. x='+x+'에서는 '+x*x+'칸입니다.'},
    px:{title:p+' × x = '+p+'x',explanation:'가로 '+p+', 세로 x이므로 '+p+'x예요. 지금은 '+p*x+'칸입니다.'},
    qx:{title:'x × '+q+' = '+q+'x',explanation:'가로 x, 세로 '+q+'이므로 '+q+'x예요. 지금은 '+q*x+'칸입니다.'},
    pq:{title:p+' × '+q+' = '+p*q,explanation:'상수끼리 곱한 부분은 '+p*q+'칸으로 나타나요.'}
  };
  useEffect(()=>{
    const prefers=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
    setReduced(prefers);setPlaying(!prefers);
    const el=root.current;
    if(!el)return;
    if(typeof IntersectionObserver==='undefined'){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:.12});
    observer.observe(el);return ()=>observer.disconnect();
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
      time.current=Math.min(FINISH,time.current+Math.min(90,now-last));
      last=now;
      if(now-paint>34){
        setElapsed(time.current);paint=now;
        if(time.current>=FINISH){setPlaying(false);return;}
      }
      id=window.requestAnimationFrame(tick);
    };
    id=window.requestAnimationFrame(tick);
    return ()=>window.cancelAnimationFrame(id);
  },[playing,visible,tabVisible]);
  const jump=(i:number)=>{
    const next=clamp(i,0,3)*STAGE_MS+(i===0?0:STAGE_MS*.92);
    time.current=next;setElapsed(next);setSelected(null);setPlaying(false);
  };
  const choose=(part:Term)=>{
    if(stage!==1)jump(1);
    setSelected(part);setPlaying(false);
  };
  const restart=()=>{time.current=0;setElapsed(0);setSelected(null);setPlaying(true);};
  const onParam=(key:'x'|'p'|'q',n:number)=>{
    if(key==='x')setX(n);if(key==='p')setP(n);if(key==='q')setQ(n);
    jump(3);
  };
  return <section ref={root} className="poly-v4" aria-label="다항식 곱셈 원리 애니메이션"
    data-testid="high-poly-ops-motion">
    <header className="poly-v4-head">
      <div><span className="poly-eyebrow">공통수학 1 · 다항식의 연산</span>
        <h3>{title}</h3>
        <p>식이 만들어지는 과정을 그림과 계산으로 함께 확인해 보세요.</p></div>
      <span className="poly-v4-step">{stage+1}<em> / 4</em></span>
    </header>
    <nav className="poly-v4-steps" aria-label="개념 설명 순서">
      {STEPS.map((item,i)=><button key={item.short} type="button" aria-current={stage===i?'step':undefined}
        onClick={()=>jump(i)}><span>{i+1}</span>{item.short}</button>)}
    </nav>
    <div className="poly-v4-description">
      <strong>{STEPS[stage].title}</strong><p>{STEPS[stage].explain}</p>
    </div>
    <div className="poly-v4-layout">
      <div className="poly-v4-canvas">
        <Diagram x={x} p={p} q={q} stage={stage} phase={phase} focus={focus} onFocus={choose} uid={uid}/>
        <div className="poly-v4-progress" role="progressbar" aria-label="현재 장면 진행도"
          aria-valuenow={Math.round(phase*100)} aria-valuemin={0} aria-valuemax={100}>
          <span style={{width:phase*100+'%'}}/>
        </div>
      </div>
      <div className="poly-v4-work">
        {stage===0&&<>
          <div className="poly-v4-small">처음</div>
          <div className="poly-v4-symbol">x × x</div>
          <div className="poly-v4-arrow">+</div>
          <div className="poly-v4-equation">오른쪽 p열<br/>아래쪽 q행<br/>모서리 pq칸</div>
          <p>추가한 부분을 빼먹지 않고 모두 세어야 합니다.</p>
        </>}
        {stage===1&&<>
          <div className="poly-v4-small">선택한 영역</div>
          <div className="poly-v4-selected">{regions[focus??'xx'].title}</div>
          <p>{regions[focus??'xx'].explanation}</p>
          <div className="poly-v4-parts">
            {(['xx','px','qx','pq'] as Term[]).map(id=><button type="button" key={id}
              className={focus===id?'is-active':''} onClick={()=>choose(id)}
              aria-label={({xx:'x²',px:p+'x',qx:q+'x',pq:String(p*q)})[id]+' 영역 보기'}
              style={{'--part-color':palettes[id].fill} as CSSProperties}>
              <span className="poly-v4-swatch"/>{({xx:'x²',px:p+'x',qx:q+'x',pq:String(p*q)})[id]}</button>)}
          </div>
        </>}
        {stage===2&&<>
          <div className="poly-v4-small">같은 x항을 합쳐요</div>
          <SumTerms p={p} q={q} phase={phase}/>
          <p>두 직사각형이 같은 <strong>x</strong>를 포함하므로 계수 {p}와 {q}를 더할 수 있습니다.</p>
        </>}
        {stage===3&&<>
          <div className="poly-v4-small">직접 변경하기</div>
          {[{name:'x',label:'x의 길이',value:x,min:2,max:5},
            {name:'p',label:'가로 추가 길이',value:p,min:1,max:4},
            {name:'q',label:'세로 추가 길이',value:q,min:1,max:4}].map(c=>
            <label className="poly-v4-slider" key={c.name}>
              <span>{c.label} <b>{c.value}</b></span>
              <input type="range" min={c.min} max={c.max} step="1" value={c.value}
                aria-label={c.label} onChange={e=>onParam(c.name as 'x'|'p'|'q',Number(e.target.value))}/>
            </label>)}
        </>}
      </div>
    </div>
    <div className="poly-v4-result" aria-live="polite">
      <div className="poly-v4-result-label">분배법칙으로 전개하면</div>
      <div className="poly-v4-result-expression">(x + {p})(x + {q}) = x² + {p}x + {q}x + {p*q}</div>
      <div className="poly-v4-result-final">= x² + {p+q}x + {p*q}</div>
      <div className="poly-v4-check">x={x}를 대입해 검산하면 <strong>({x}+{p})({x}+{q}) = {value}</strong>이고,
        네 영역의 합도 <strong>{x*x}+{p*x}+{q*x}+{p*q} = {sum}</strong>입니다.
        {value===sum?' ✓':''}</div>
    </div>
    <div className="poly-v4-buttons">
      <button type="button" disabled={stage===0} onClick={()=>jump(stage-1)}>이전</button>
      <button type="button" onClick={()=>{
        if(elapsed>=FINISH)restart();else setPlaying(v=>!v);
      }}>{playing?'일시정지':'재생'}</button>
      <button type="button" onClick={restart}>처음부터</button>
      <button type="button" disabled={stage===3} onClick={()=>jump(stage+1)}>다음</button>
    </div>
    <p className="poly-v4-note">
      x, p, q를 양의 길이로 놓은 예시입니다. 다항식 항등식은 다른 x값에서도 성립합니다.
      {reduced?' 기기의 움직임 최소화 설정에 따라 자동 재생은 꺼져 있습니다.':''}
    </p>
  </section>;
}
