import {useState} from 'react';
import type {LabProps} from './types';
import {LabHint,LabTools,SmallControl} from './types';
import {bound} from './types';

const C=['#6079df','#eea253'];
const pos=(cx:number,cy:number,r:number,deg:number)=>({
  x:cx+r*Math.cos(deg*Math.PI/180),
  y:cy+r*Math.sin(deg*Math.PI/180)
});
function sector(cx:number,cy:number,r:number,start:number,end:number){
  const a=pos(cx,cy,r,start),b=pos(cx,cy,r,end);
  return 'M'+cx.toFixed(2)+' '+cy.toFixed(2)+' L'+a.x.toFixed(2)+' '+a.y.toFixed(2)+
    ' A'+r+' '+r+' 0 '+(end-start>180?1:0)+' 1 '+b.x.toFixed(2)+' '+b.y.toFixed(2)+' Z';
}
/** 원의 넓이 = 같은 부채꼴을 엇갈려 배열했을 때 생기는 직사각형에 가까운 모양의 넓이. */
export default function CircleAreaLab({problem:p}:LabProps){
  const initial=bound(Math.round(p.a||3),1,10);
  const [radius,setRadius]=useState(initial);
  const [parts,setParts]=useState(16);
  const [stage,setStage]=useState(0);
  const diameter=2*radius;
  const circumference=diameter*3.14;
  const area=radius*radius*3.14;
  const visualR=82,delta=360/parts;
  const pitch=2*visualR*Math.sin(Math.PI/parts);
  const rectX=328,top=101,bottom=top+visualR;
  const compareR=radius*2;
  const area2=compareR*compareR*3.14;
  return <section className="lab-body" data-testid="circle-area-lab" aria-label="원의 넓이 원리 탐구">
    <div className="lab-hero-count">
      <strong>반지름 {radius}cm인 원</strong><span>원의 안쪽 넓이는 왜 반지름 × 반지름 × 3.14일까요?</span>
    </div>
    <nav aria-label="원의 넓이 이해 순서" style={{display:'flex',flexWrap:'wrap',gap:7,margin:'12px 0'}}>
      {['① 원을 똑같이 나누기','② 조각을 엇갈려 놓기','③ 가로·높이 확인','④ 반지름과 넓이 비교'].map((name,i)=>
        <button key={name} type="button" onClick={()=>setStage(i)} aria-current={stage===i?'step':undefined}
          style={{border:'1px solid #cbd5f0',borderRadius:9,padding:'9px 12px',fontSize:15,fontWeight:750,
            background:stage===i?'#566be2':'white',color:stage===i?'white':'#435585',cursor:'pointer'}}>{name}</button>)}
    </nav>
    <div style={{border:'1px solid #dee5f7',borderRadius:14,padding:12,background:'#fafbff'}}>
      {stage!==3?<svg viewBox="0 0 650 270" role="img" aria-label={stage===0?'원을 '+parts+'개의 같은 부채꼴로 나눈 그림':'동일한 부채꼴 '+parts+'개를 엇갈려 배열한 그림'} style={{width:'100%',maxWidth:760}}>
        <text x="140" y="24" textAnchor="middle" fontSize="16" fontWeight="800" fill="#435a94">원을 {parts}등분</text>
        {Array.from({length:parts},(_,i)=><path key={'circle'+i} d={sector(140,140,visualR,-90+i*delta,-90+(i+1)*delta)}
          fill={C[i%2]} fillOpacity=".85" stroke="#fff" strokeWidth=".8"/>)}
        <circle cx="140" cy="140" r={visualR} fill="none" stroke="#465eaa" strokeWidth="1.6"/>
        <line x1="140" y1="140" x2={140+visualR} y2="140" stroke="#fff" strokeWidth="2.5"/>
        <text x="170" y="133" fontSize="12" fontWeight="800" fill="white">r</text>
        {stage>0&&<>
          <text x="479" y="24" textAnchor="middle" fontSize="16" fontWeight="800" fill="#435a94">조각을 위아래 엇갈려 배열</text>
          {Array.from({length:parts/2},(_,k)=><g key={'pair'+k}>
            <path d={sector(rectX+(k+.5)*pitch,bottom,visualR,-90-180/parts,-90+180/parts)}
              fill={C[0]} fillOpacity=".85" stroke="#fff" strokeWidth=".8"/>
            <path d={sector(rectX+(k+1)*pitch,top,visualR,90-180/parts,90+180/parts)}
              fill={C[1]} fillOpacity=".85" stroke="#fff" strokeWidth=".8"/>
          </g>)}
          <line x1={rectX} y1={top-5} x2={rectX+parts/2*pitch} y2={top-5} stroke="#c37b2c" strokeWidth="2" strokeDasharray="5 5"/>
          <line x1={rectX} y1={bottom+5} x2={rectX+parts/2*pitch} y2={bottom+5} stroke="#465eaa" strokeWidth="2" strokeDasharray="5 5"/>
          {stage===2&&<>
            <text x="480" y="244" fontSize="15" textAnchor="middle" fontWeight="800" fill="#435a94">가로 ≈ 원주 절반 = 반지름 × 3.14</text>
            <text x="632" y="148" fontSize="14" textAnchor="end" fontWeight="800" fill="#c17b2e">높이 ≈ r</text>
          </>}
        </>}
        {stage===0&&<text x="400" y="136" fontSize="18" fill="#405689" fontWeight="750">조각을 하나씩 같은 크기로 나눠요.</text>}
        <text x="140" y="247" fontSize="14" fill="#52648b" textAnchor="middle">원 안의 넓이는 나누어도 그대로예요.</text>
      </svg>:
      <div style={{padding:12}}>
        <h3 style={{margin:'0 0 10px'}}>반지름을 바꾸면 넓이는 어떻게 달라질까요?</h3>
        <svg viewBox="0 0 500 255" style={{width:'100%',maxWidth:650}} role="img"
          aria-label={'반지름 '+radius+'cm와 '+compareR+'cm인 원을 비교하면 넓이는 4배'}>
          <circle cx="109" cy="120" r="48" fill="#e4eaff" stroke="#6079df" strokeWidth="3"/>
          <circle cx="348" cy="120" r="96" fill="#e4eaff" stroke="#6079df" strokeWidth="3"/>
          <line x1="109" y1="120" x2="157" y2="120" stroke="#e69943" strokeWidth="4"/>
          <line x1="348" y1="120" x2="444" y2="120" stroke="#e69943" strokeWidth="4"/>
          <text x="109" y="188" textAnchor="middle" fontSize="17" fill="#344a90" fontWeight="800">반지름 {radius}cm</text>
          <text x="348" y="234" textAnchor="middle" fontSize="17" fill="#344a90" fontWeight="800">반지름 {compareR}cm</text>
          <text x="109" y="217" textAnchor="middle" fontSize="17" fill="#344a90">넓이 {area.toFixed(2)}</text>
          <text x="348" y="253" textAnchor="middle" fontSize="17" fill="#344a90">넓이 {area2.toFixed(2)}cm²</text>
        </svg>
        <p>반지름이 2배면 넓이는 4배예요. 반지름의 길이를 두 번 곱하기 때문이에요.</p>
      </div>}
    </div>
    <div aria-live="polite" style={{margin:'12px 0',fontSize:16}}>
      {stage===0&&<p>똑같은 부채꼴 {parts}개로 나누더라도 원 안쪽의 넓이는 변하지 않아요. 조각 수를 바꾸어 보세요.</p>}
      {stage===1&&<p>조각을 위아래 엇갈려 놓으면 <strong>직사각형에 가까운 모양</strong>이 돼요. 조각이 많아질수록 위아래 곡선이 더 평평해져요. 조각을 더하거나 빼지 않았으니 넓이는 같아요.</p>}
      {stage===2&&<>
        <p>위아래에 늘어선 둥근 변의 길이는 각각 <strong>원주 절반</strong>에 가까워요. 높이는 <strong>반지름</strong>에 가까워요.</p>
        <p>가로 ≈ {circumference.toFixed(2)} ÷ 2 = {(radius*3.14).toFixed(2)}cm, 높이 ≈ {radius}cm</p>
        <p style={{fontWeight:800}}>원의 넓이 ≈ 반지름 × 3.14 × 반지름 = {radius} × {radius} × 3.14 = {area.toFixed(2)}cm²</p>
      </>}
      {stage===3&&<p>반지름 {radius}cm의 넓이는 {area.toFixed(2)}cm²입니다. 반지름이 정확히 두 배일 때 넓이는 {area2.toFixed(2)}cm²로 네 배가 됩니다.</p>}
    </div>
    <LabTools>
      <SmallControl label="반지름 (cm)" value={radius} change={setRadius} min={1} max={10}/>
      <label className="lab-slider-label">나눈 조각 수 {parts}
        <input aria-label="부채꼴 조각 수" type="range" min="0" max="2" step="1"
          value={parts===8?0:parts===16?1:2}
          onChange={e=>setParts([8,16,32][Number(e.target.value)])}/></label>
      <button type="button" className="lab-action" disabled={stage===0} onClick={()=>setStage(x=>Math.max(0,x-1))}>◀ 이전</button>
      <button type="button" className="lab-action" disabled={stage===3} onClick={()=>setStage(x=>Math.min(3,x+1))}>다음 ▶</button>
      <button type="button" className="lab-action" onClick={()=>{setRadius(initial);setParts(16);setStage(0);}}>↺ 처음</button>
    </LabTools>
    <LabHint>조각을 많이 나눌수록 직사각형에 가까워져요. 펼쳐진 모양의 가로는 원주의 절반, 높이는 반지름에 가까우므로 넓이는 반지름 × 반지름 × 원주율입니다. 초등학교에서는 원주율을 3.14로 계산합니다.</LabHint>
  </section>;
}
