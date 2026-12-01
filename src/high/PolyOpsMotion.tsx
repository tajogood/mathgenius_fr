import {useEffect,useRef,useState} from 'react';

/** 공통수학1·다항식의 연산 전용 4장면.
 * 단순 매개변수 변경 대신 동류항 타일의 이동, 넓이의 실제 분할,
 * 교차항 결합, 수치 변형을 SVG 프레임으로 그린다.
 */
const STAGE_MS=6500;
const DURATION=4*STAGE_MS;
const TITLES=[
  '① 동류항끼리만 더해요',
  '② 곱셈을 네 영역으로 나누어요',
  '③ 같은 ab를 합쳐 2ab로 만들어요',
  '④ a와 b를 바꿔도 공식은 같아요'
] as const;
const EXPLAINS=[
  '2x와 3x는 똑같은 x 조각이므로 5x가 돼요. x와 x²는 서로 다른 항이어서 바로 합칠 수 없어요.',
  '(a+b)(a+b)는 (a+b)를 가로와 세로에 놓은 정사각형의 넓이예요. 각 부분이 하나의 곱셈 항이에요.',
  '가로 a·세로 b인 직사각형과 가로 b·세로 a인 직사각형의 넓이는 모두 ab예요. 그래서 ab+ab=2ab입니다.',
  '분할된 넓이의 합과 전체 정사각형의 넓이가 언제나 같은지, 실제 길이가 변하는 동안 확인해 보세요.'
] as const;
const ease=(v:number)=>{const t=Math.max(0,Math.min(1,v));return t*t*(3-2*t);};
const between=(x:number,y:number,t:number)=>x+(y-x)*t;
const fmt=(x:number)=>Number(x.toFixed(2)).toString();
const cx=Number;
function Region({x,y,w,h,fill,text,opacity=1,fontSize=17}:{
  x:number;y:number;w:number;h:number;fill:string;text?:string;opacity?:number;fontSize?:number;
}){
  return <g opacity={opacity}>
    <rect x={x} y={y} width={Math.max(w,0)} height={Math.max(h,0)}
      fill={fill} stroke="#fff" strokeWidth={2.5} rx={2}/>
    {text&&w>=38&&h>=38&&<text x={x+w/2} y={y+h/2}
      textAnchor="middle" dominantBaseline="central" fill="#21375c"
      fontSize={fontSize} fontWeight="850">{text}</text>}
  </g>;
}
function AreaDiagram({a,b,phase,stage}:{
  a:number;b:number;phase:number;stage:number;
}){
  const x=88,y=41,side=236;
  const aw=side*a/(a+b),bw=side-aw;
  const symbols=stage!==2;
  const reveal=(i:number)=>stage===1?ease((phase-.08-i*.16)/.23):1;
  const split=stage===1?ease((phase-.05)/.40):1;
  const label=(name:string,numValue:number)=>stage===3?fmt(numValue):name;
  const moving=ease((phase-.12)/.58);
  const topCX=x+aw+bw/2,topCY=y+aw/2;
  const lowerCX=x+aw/2,lowerCY=y+aw+bw/2;
  const pulse=stage===2?.86+.14*Math.sin(phase*Math.PI*6)**2:1;
  return <svg viewBox="0 0 440 302" role="img" className="high-poly-svg"
    aria-label={'정사각형 한 변 '+fmt(a+b)+', 네 부분 넓이 a제곱 '+fmt(a*a)+', ab '+fmt(a*b)+' 두 개, b제곱 '+fmt(b*b)}>
    <text x="206" y="23" fontWeight="800" fontSize="17" textAnchor="middle" fill="#334b89">
      {stage===3?'한 변 '+fmt(a+b):'(a + b) × (a + b)'}
    </text>
    <rect x={x} y={y} width={side} height={side} fill="#f8faff"
      stroke="#485fc3" strokeWidth="2.5"/>
    <Region x={x} y={y} w={aw} h={aw} fill="#aec4fa"
      text={label('a²',a*a)} opacity={reveal(0)}/>
    <Region x={x+aw} y={y} w={bw} h={aw} fill="#ffd0a4"
      text={symbols?label('ab',a*b):undefined} opacity={reveal(1)*pulse}/>
    <Region x={x} y={y+aw} w={aw} h={bw} fill="#ffd0a4"
      text={symbols?label('ab',a*b):undefined} opacity={reveal(2)*pulse}/>
    <Region x={x+aw} y={y+aw} w={bw} h={bw} fill="#b8eadc"
      text={label('b²',b*b)} opacity={reveal(3)}/>
    <line x1={x+aw} y1={y} x2={x+aw} y2={y+side*split}
      stroke="#4860a9" strokeWidth="1.6" strokeDasharray="5 3"/>
    <line x1={x} y1={y+aw} x2={x+side*split} y2={y+aw}
      stroke="#4860a9" strokeWidth="1.6" strokeDasharray="5 3"/>
    <text x={x+aw/2} y={y-9} textAnchor="middle" fontSize="14" fontWeight="750" fill="#445b98">a = {fmt(a)}</text>
    <text x={x+aw+bw/2} y={y-9} textAnchor="middle" fontSize="14" fontWeight="750" fill="#a96526">b = {fmt(b)}</text>
    <text x={x-9} y={y+aw/2} textAnchor="end" dominantBaseline="central" fontSize="14" fontWeight="750" fill="#445b98">a</text>
    <text x={x-9} y={y+aw+bw/2} textAnchor="end" dominantBaseline="central" fontSize="14" fontWeight="750" fill="#a96526">b</text>
    {stage===2&&<>
      <text x={between(topCX,158,moving)} y={between(topCY,288,moving)} textAnchor="middle"
        fontSize="17" fontWeight="900" fill="#b2681d" opacity={1-ease((phase-.70)/.13)}>ab</text>
      <text x={between(lowerCX,253,moving)} y={between(lowerCY,288,moving)} textAnchor="middle"
        fontSize="17" fontWeight="900" fill="#b2681d" opacity={1-ease((phase-.70)/.13)}>ab</text>
      <text x="206" y="291" textAnchor="middle" fontSize="23" fontWeight="900" fill="#af5d12"
        opacity={ease((phase-.70)/.18)}>ab + ab = 2ab</text>
    </>}
    {stage!==2&&<text x="206" y="294" textAnchor="middle" fontWeight="800" fontSize="15" fill="#334b89">
      {stage===3?
        fmt((a+b)**2)+' = '+fmt(a*a)+' + '+fmt(2*a*b)+' + '+fmt(b*b):
        'a² + ab + ab + b²'}
    </text>}
  </svg>;
}
function LikeTerms({phase}:{phase:number}){
  const motion=ease((phase-.15)/.60);
  const start=[82,148,224,292,360],end=[60,124,188,252,316];
  return <svg viewBox="0 0 440 302" className="high-poly-svg" role="img"
    aria-label="2개의 x 타일과 3개의 x 타일이 이동하여 5개의 x 타일로 합쳐지는 애니메이션">
    <text x="122" y="49" textAnchor="middle" fontSize="22" fill="#3b57a9" fontWeight="850"
      opacity={1-motion}>2x</text>
    <text x="302" y="49" textAnchor="middle" fontSize="22" fill="#b5682e" fontWeight="850"
      opacity={1-motion}>3x</text>
    <text x="206" y="111" textAnchor="middle" fontSize="28" fill="#8c97ad"
      opacity={1-motion}>+</text>
    {Array.from({length:5},(_,i)=>{
      const x=between(start[i],end[i],motion);
      const y=between(i<2?80:110,154,motion);
      return <g key={i}>
        <rect x={x-22} y={y-26} width="48" height="55" rx="9"
          fill={i<2?'#b7c9ff':'#ffd9b1'} stroke={i<2?'#5f7ae2':'#db8c42'} strokeWidth="2.4"/>
        <text x={x+2} y={y+3} textAnchor="middle" dominantBaseline="central"
          fontSize="23" fontWeight="900" fill="#354875">x</text>
      </g>;
    })}
    <text x="220" y="243" textAnchor="middle" fontSize="28" fontWeight="900"
      opacity={ease((phase-.67)/.20)} fill="#3c559b">2x + 3x = 5x</text>
    <text x="220" y="275" textAnchor="middle" fontSize="15" fill="#586b8b"
      opacity={ease((phase-.67)/.2)}>같은 x 조각 다섯 개</text>
  </svg>;
}
export default function PolyOpsMotion({title='다항식의 연산'}:{title?:string}){
  const [time,setTime]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [visible,setVisible]=useState(false);
  const [pageVisible,setPageVisible]=useState(true);
  const [reduced,setReduced]=useState(false);
  const root=useRef<HTMLElement>(null);
  const timeRef=useRef(0);

  useEffect(()=>{
    const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
    setReduced(reducedMotion);setPlaying(!reducedMotion);
    const node=root.current;
    if(!node)return;
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>{
      setVisible(entries.some(e=>e.isIntersecting));
    },{threshold:.08});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    const change=()=>setPageVisible(document.visibilityState!=='hidden');
    change();document.addEventListener('visibilitychange',change);
    return ()=>document.removeEventListener('visibilitychange',change);
  },[]);
  useEffect(()=>{
    if(!playing||!visible||!pageVisible)return;
    let id=0,previous=0,lastDraw=0;
    const tick=(now:number)=>{
      if(previous===0){previous=now;lastDraw=now;}
      timeRef.current=(timeRef.current+Math.min(90,now-previous))%DURATION;
      previous=now;
      if(now-lastDraw>=40){setTime(timeRef.current);lastDraw=now;}
      id=window.requestAnimationFrame(tick);
    };
    id=window.requestAnimationFrame(tick);
    return ()=>window.cancelAnimationFrame(id);
  },[playing,visible,pageVisible]);

  const stage=Math.min(3,Math.floor(time/STAGE_MS));
  const phase=(time%STAGE_MS)/STAGE_MS;
  const a=stage===3?2+3*(.5-.5*Math.cos(phase*Math.PI*2)):3;
  const b=stage===3?2+2*(.5-.5*Math.cos(phase*Math.PI*2+Math.PI/2)):2;
  const seek=(step:number)=>{
    const next=Math.max(0,Math.min(3,step))*STAGE_MS;
    timeRef.current=next;setTime(next);setPlaying(false);
  };
  const replay=()=>{timeRef.current=0;setTime(0);setPlaying(true);};
  return <section ref={root} className="high-motion high-poly-motion"
    data-testid="high-poly-ops-motion" aria-label="다항식의 연산 단계별 애니메이션">
    <div className="high-motion-head">
      <div><span className="high-motion-eyebrow">POLYNOMIAL ANIMATION</span>
        <h3>{title} · 실제 원리 애니메이션</h3></div>
      <span className="high-motion-counter">{stage+1} / 4</span>
    </div>
    <div className="high-motion-stage">
      {stage===0?<LikeTerms phase={phase}/>:<AreaDiagram stage={stage} a={a} b={b} phase={phase}/>}
      <div className="high-motion-progress" role="progressbar" aria-label="현재 장면 재생 위치"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(phase*100)}>
        <span style={{width:phase*100+'%' }}/>
      </div>
    </div>
    <div className="high-motion-narration" aria-live="polite">
      <strong>{TITLES[stage]}</strong>
      <p>{EXPLAINS[stage]}</p>
      <div className="high-motion-live-math">
        <span>{stage===0?'동류항':'곱셈 공식'}</span>
        <strong>{stage===0?'2x + 3x = 5x':stage===3?
          '('+fmt(a)+'+'+fmt(b)+')² = '+fmt((a+b)**2):
          '(a+b)² = a² + 2ab + b²'}</strong>
      </div>
      {stage===3&&<p className="high-poly-check" aria-live="off">
        한 변의 제곱 {fmt((a+b)**2)} = a²({fmt(a*a)}) + 2ab({fmt(2*a*b)}) + b²({fmt(b*b)})
      </p>}
    </div>
    <div className="high-motion-controls">
      <button type="button" onClick={()=>seek(stage-1)} disabled={stage===0}>◀ 이전</button>
      <button type="button" onClick={()=>setPlaying(p=>!p)}>
        {playing?'❚❚ 일시정지':'▶ 재생'}</button>
      <button type="button" onClick={replay}>↻ 처음부터 다시 보기</button>
      <button type="button" onClick={()=>seek(stage+1)} disabled={stage===3}>다음 ▶</button>
    </div>
    <p className="high-motion-footnote">
      {reduced?'기기의 움직임 최소화 설정에 따라 자동 재생은 끕니다. 재생 버튼으로 직접 시작할 수 있어요.':
        'x 타일 합치기부터 분배법칙과 넓이 비교까지 자동으로 반복 재생합니다.'}
    </p>
  </section>;
}
