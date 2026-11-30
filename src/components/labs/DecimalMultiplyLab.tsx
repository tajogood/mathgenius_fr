import {useState} from 'react';
import type {LabProps} from './types';
import {Fraction} from '../MathText.tsx';
import {LabHint,LabTools} from './types';

/**
 * 소수 × 소수: (a/10) × (b/10).
 * 전체 a/10을 열 개의 같은 부분으로 나누고 그중 b개를 선택한다.
 * 100칸 모형은 원리 확인 이후 마지막 단계에서만 보여 준다.
 */
export function DecimalMultiplyLab({problem:p}:LabProps) {
  const initialA=Math.max(1,Math.min(9,p.a));
  const initialB=Math.max(1,Math.min(9,p.b));
  const [a,setA]=useState(initialA);
  const [b,setB]=useState(initialB);
  const [stage,setStage]=useState(1);
  const [showAddition,setShowAddition]=useState(false);
  const amount=(n:number)=>(n/10).toFixed(1);
  const hundredths=(n:number)=>(n/100).toFixed(2);
  const half=(n:number)=>(n/20).toFixed(2);
  const result=hundredths(a*b);
  const repeatedSum=(a*b/10).toFixed(1);
  const titles=['','① 0.3처럼 소수의 크기 살펴보기','② 절반으로 줄이면?','③ 10등분해서 한 조각의 크기 찾기','④ 필요한 조각만 선택하기','⑤ 100칸으로 결과 확인하기'];
  const cells=Array.from({length:100},(_,index)=>{
    const col=index%10,row=Math.floor(index/10);
    const inFirst=col<a,inSecond=row<b;
    return {index,col,row,kind:inFirst&&inSecond?'overlap':inFirst?'blue':inSecond?'amber':'empty'};
  });
  const changeA=(v:number)=>{setA(v);setStage(1);setShowAddition(false);};
  const changeB=(v:number)=>{setB(v);setStage(1);setShowAddition(false);};
  const tinyDot=(index:number,on:boolean)=>(
    <span key={index} style={{display:'inline-block',width:'100%',aspectRatio:'1',background:on?'#5b6ce6':'#e9edfa',
      border:'1px solid #cad2eb',borderRadius:3}}/>
  );
  return <div className="lab-body lab-decimal-multiply" data-testid="decimal-multiplication-lab">
    <div className="lab-hero-count">
      <strong>{amount(a)} × {amount(b)} = {result}</strong>
      <span>소수의 곱셈: 전체의 일부를 다시 일부만큼 선택해요</span>
    </div>
    <nav aria-label="소수 곱셈 이해 단계" style={{display:'flex',gap:6,flexWrap:'wrap',margin:'12px 0'}}>
      {Array.from({length:5},(_,i)=>i+1).map(n=>
        <button type="button" key={n} aria-current={stage===n?'step':undefined}
          onClick={()=>setStage(n)} style={{padding:'9px 13px',borderRadius:9,cursor:'pointer',fontSize:15,
            fontWeight:700,border:'1px solid #cbd4f3',background:stage===n?'#576be4':'#fff',color:stage===n?'#fff':'#40528c'}}>
          {n}단계</button>)}
    </nav>
    <h3 style={{margin:'10px 0 6px',fontSize:19}}>{titles[stage].replace('0.3',amount(a))}</h3>
    <div className="lab-decimal-layout">
      <div className="lab-decimal-visual">
        {stage<=2&&<>
          <p style={{margin:'5px 0 12px',fontSize:16}}>{stage===1?
            '전체 1을 열 칸으로 나누고 그중 '+a+'칸을 선택했어요.':
            amount(a)+'의 절반은 '+half(a)+'이에요. 1보다 작은 수를 곱하면 원래보다 작아지는 것을 먼저 살펴봐요.'}</p>
          <div role="img" aria-label={stage===1?'10칸 중 '+a+'칸 색칠':'0부터 1까지의 막대에서 원래 크기와 절반을 비교'}
            style={{display:'grid',gridTemplateColumns:'repeat(10,minmax(0,1fr))',gap:3,maxWidth:440}}>
            {Array.from({length:10},(_,i)=>tinyDot(i,i<a))}
          </div>
          <p style={{fontWeight:800,fontSize:17}}>전체 1의 {a}/10 = {amount(a)}</p>
          {stage===2&&<>
            <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
              <div style={{flex:'1 1 160px'}}><small>원래 {amount(a)}</small>
                <div style={{width:(a*10)+'%',height:26,background:'#5b6ce6',borderRadius:6}}/></div>
              <div style={{flex:'1 1 160px'}}><small>절반 {half(a)}</small>
                <div style={{width:(a*5)+'%',height:26,background:'#e8a24c',borderRadius:6}}/></div>
            </div>
            <p style={{fontWeight:750}}>{amount(a)} × 0.5 = {half(a)}</p>
            <small>절반은 비교를 위한 예시예요. 다음 단계에서는 실제 곱하는 수 {amount(b)}를 확인해요.</small>
          </>}
        </>}
        {(stage===3||stage===4)&&<>
          <p style={{fontSize:16,margin:'5px 0 12px'}}>
            {amount(a)}을 똑같이 10부분으로 나누면 한 부분은 <strong>{hundredths(a)}</strong>이에요.
          </p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(10,minmax(0,1fr))',gap:5,maxWidth:520}}
            role="img" aria-label={stage===3?'10조각 모두 각각 '+hundredths(a):
              '10조각 중 '+b+'개 선택, 한 조각 '+hundredths(a)}>
            {Array.from({length:10},(_,i)=><div key={i} style={{border:'2px solid '+(stage===4&&i<b?'#5267e5':'#c3cdec'),
              background:stage===4&&i<b?'#e5eafe':'#fff',borderRadius:8,padding:'8px 1px',textAlign:'center'}}>
              <div style={{margin:'0 auto 6px',width:'65%',height:24,background:'#5b6ce6',borderRadius:4,opacity:stage===4&&i>=b?.25:1}}/>
              <small style={{fontWeight:750}}>{hundredths(a)}</small>
            </div>)}
          </div>
          <p style={{fontSize:17,fontWeight:750}}>{stage===3?
            amount(a)+' ÷ 10 = '+hundredths(a):
            hundredths(a)+' × '+b+' = '+result+' ('+b+'조각)'}</p>
          {stage===4&&<p>즉 <strong>{amount(a)}의 {amount(b)}배</strong>는 10등분한 조각 중 {b}개예요.</p>}
        </>}
        {stage===5&&<>
          <p style={{margin:'4px 0 10px'}}>전체 1을 100칸으로 나누면 한 칸은 0.01이에요. 파란 {a}열과 주황 {b}행이 <strong>겹치는 {a*b}칸</strong>을 확인하세요.</p>
          <div className="lab-decimal-key" aria-label="칸 색깔의 뜻">
            <span><i className="lab-decimal-key--blue"/>첫째 수 {amount(a)}</span>
            <span><i className="lab-decimal-key--amber"/>둘째 수 {amount(b)}</span>
            <span><i className="lab-decimal-key--overlap"/>겹친 {result}</span>
          </div>
          <div className="lab-decimal-grid" role="group" aria-label={'100칸 격자, '+a*b+'칸 겹침'}>
            {cells.map(({index,col,row,kind})=><button type="button" key={index}
              className={'lab-decimal-cell lab-decimal-cell--'+kind}
              aria-label={(row+1)+'번째 행 '+(col+1)+'번째 열, '+(kind==='overlap'?'겹친 칸':'다른 칸')+', 터치하면 소수 값 변경'}
              onClick={()=>{setA(col+1);setB(row+1);}}
              title={'첫째 '+amount(col+1)+', 둘째 '+amount(row+1)}/>)}
          </div>
          <span className="lab-decimal-count" aria-live="polite">
            겹치는 칸 {a*b}개 = <Fraction numerator={a*b} denominator={100}/> = {result}
          </span>
        </>}
      </div>
      <div className="lab-decimal-explain" aria-live="polite">
        {stage===1&&<div className="lab-decimal-explain-row"><b>처음 수 {amount(a)}</b><span>전체 1의 10분의 {a}</span></div>}
        {stage===2&&<div className="lab-decimal-explain-row"><b>크기 예상</b><span>0.5배는 절반, {amount(b)}배는 열 부분 중 {b}부분</span></div>}
        {stage===3&&<div className="lab-decimal-explain-row"><b>한 조각</b><span>{amount(a)} ÷ 10 = {hundredths(a)}</span></div>}
        {stage===4&&<div className="lab-decimal-explain-row lab-decimal-explain-row--result"><b>선택한 조각</b>
          <span>{hundredths(a)} × {b} = {result}</span>
          <strong>{amount(a)} × {amount(b)} = {result}</strong></div>}
        {stage===5&&<div className="lab-decimal-explain-row lab-decimal-explain-row--result">
          <b>100칸에서 같은 결과</b><span>{a} × {b} = {a*b}칸</span>
          <strong>{a*b}칸 ÷ 100칸 = {result}</strong></div>}
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:12}}>
          <button type="button" className="lab-action" disabled={stage===1} onClick={()=>setStage(s=>Math.max(1,s-1))}>◀ 이전</button>
          <button type="button" className="lab-action" disabled={stage===5} onClick={()=>setStage(s=>Math.min(5,s+1))}>다음 ▶</button>
        </div>
        <button type="button" className="lab-action lab-decimal-explanation-toggle"
          onClick={()=>setShowAddition(x=>!x)} aria-expanded={showAddition}>
          {showAddition?'▴ 다른 계산 방식 접기':'▾ 계산식으로 다시 확인하기'}
        </button>
        {showAddition&&<div className="lab-decimal-repeated" data-testid="decimal-repeated-addition">
          <p>{amount(a)}을(를) {b}번 더하면 {repeatedSum}이지만, {amount(b)}은 {b}가 아니라 <strong>{b}/10</strong>이에요.</p>
          <div className="lab-decimal-repeated-chips">
            {Array.from({length:b},(_,index)=><span key={index}>{index>0?' + ':''}<b>{amount(a)}</b></span>)}
          </div>
          <p><strong>{repeatedSum} ÷ 10 = {result}</strong></p>
        </div>}
      </div>
    </div>
    <LabTools>
      <label className="lab-slider-label">첫 번째 소수 {amount(a)}
        <input type="range" min="1" max="9" step="1" value={a} onChange={e=>changeA(Number(e.target.value))}/></label>
      <label className="lab-slider-label">두 번째 소수 {amount(b)}
        <input type="range" min="1" max="9" step="1" value={b} onChange={e=>changeB(Number(e.target.value))}/></label>
      <button type="button" className="lab-action"
        onClick={()=>{setA(initialA);setB(initialB);setStage(1);setShowAddition(false);}}>↺ 처음부터</button>
    </LabTools>
    <LabHint>먼저 첫 번째 소수의 크기를 확인하고, 10등분한 뒤 두 번째 소수만큼 선택하세요. 100칸의 겹친 부분은 마지막에 같은 답을 확인하기 위한 방법이에요.</LabHint>
  </div>;
}
