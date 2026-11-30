import {useState} from 'react';
import type {LabProps} from './types';
import {gcd,lcm} from '../../math.ts';
import {Fraction} from '../MathText.tsx';
import {LabHint,LabTools} from './types';

/** 분수 나눗셈: 같은 크기의 조각으로 표현한 뒤 묶음 수를 세어 몫을 구한다. */
export default function FractionDivisionLab({problem:p}:LabProps) {
  const firstN=p.a,firstD=p.b,secondN=p.c??1,secondD=p.d??p.b;
  const [a,setA]=useState(firstN);
  const [b,setB]=useState(firstD);
  const [c,setC]=useState(secondN);
  const [d,setD]=useState(secondD);
  const [stage,setStage]=useState(0);
  const common=lcm(b,d);
  const units=a*(common/b);
  const groupUnits=c*(common/d);
  const wholeGroups=Math.floor(units/groupUnits);
  const leftover=units%groupUnits;
  const g=gcd(a*d,b*c);
  const resultN=a*d/g,resultD=b*c/g;
  const quotient=resultD===1?String(resultN):resultN+'/'+resultD;
  const reset=()=>{setA(firstN);setB(firstD);setC(secondN);setD(secondD);setStage(0);};
  const group=(index:number,size:number,remaining=false)=><div key={index}
    style={{display:'flex',gap:3,flexWrap:'wrap',alignItems:'center',maxWidth:'100%',
      padding:9,border:'2px '+(remaining?'dashed #e18d56':'solid #6377e6'),
      borderRadius:12,background:remaining?'#fff5e8':'#f0f3ff'}}>
    {Array.from({length:size},(_,i)=><span key={i} style={{width:15,height:18,background:remaining?'#e6a052':'#6578e8',
      borderRadius:3,display:'inline-block'}}/>)}
    <small style={{fontWeight:750,color:remaining?'#a65f23':'#4055ac'}}>{remaining?'남은 조각':'1묶음'}</small>
  </div>;
  return <section className="lab-body" aria-label="분수 나눗셈 조각 묶기 학습" data-testid="fraction-division-lab">
    <div className="lab-hero-count">
      <strong><Fraction numerator={a} denominator={b}/> ÷ <Fraction numerator={c} denominator={d}/> = {quotient}</strong>
      <span>나누어지는 양에 나누는 분수가 얼마나 들어갈까요?</span>
    </div>
    <nav aria-label="분수 나눗셈 이해 단계" style={{display:'flex',gap:7,flexWrap:'wrap',margin:'12px 0'}}>
      {['① 같은 크기로 나누기','② 묶음 만들기','③ 뒤집어 곱하는 이유'].map((title,i)=>
        <button type="button" key={title} onClick={()=>setStage(i)} aria-current={stage===i?'step':undefined}
          style={{padding:'9px 12px',borderRadius:9,fontSize:15,fontWeight:750,cursor:'pointer',
          border:'1px solid #cbd4f3',background:stage===i?'#5268df':'white',
          color:stage===i?'white':'#40538e'}}>{title}</button>)}
    </nav>
    <div style={{padding:16,borderRadius:14,background:'#f8faff',border:'1px solid #dfe6fa',margin:'12px 0'}}>
      {stage===0&&<>
        <h3 style={{margin:'0 0 10px'}}>먼저 조각 크기를 같게 만들어요</h3>
        <p>한 조각의 크기를 <strong>1/{common}</strong>로 통일하면 두 분수를 같은 단위로 비교할 수 있어요.</p>
        <p><Fraction numerator={a} denominator={b}/> = <Fraction numerator={units} denominator={common}/>
          {' '} / 나누는 크기 <Fraction numerator={c} denominator={d}/> = <Fraction numerator={groupUnits} denominator={common}/></p>
        <div role="img" aria-label={'나누어지는 양 '+units+'개 조각, 나누는 묶음의 크기 '+groupUnits+'개 조각'}>
          <div style={{display:'flex',flexWrap:'wrap',gap:3,margin:'12px 0'}}>
            {Array.from({length:units},(_,i)=><span key={i} style={{width:17,height:23,background:'#6377e6',borderRadius:3}}/>)}
          </div>
        </div>
        <p style={{fontWeight:750}}>같은 1/{common} 조각으로 나타냈으니 이제 {units}개를 {groupUnits}개씩 묶으면 됩니다.</p>
      </>}
      {stage===1&&<>
        <h3 style={{margin:'0 0 10px'}}>나누는 분수 크기만큼 묶어 봐요</h3>
        <p><Fraction numerator={c} denominator={d}/>는 1/{common} 크기의 조각 <strong>{groupUnits}개</strong>예요.</p>
        <div style={{display:'flex',gap:9,flexWrap:'wrap',margin:'12px 0'}} role="img"
          aria-label={groupUnits+'개씩 묶음 '+wholeGroups+'개와 남은 조각 '+leftover+'개'}>
          {Array.from({length:wholeGroups},(_,i)=>group(i,groupUnits))}
          {leftover>0&&group(wholeGroups,leftover,true)}
        </div>
        <p style={{fontWeight:800,fontSize:17}}>{units} ÷ {groupUnits} = {wholeGroups}{leftover>0?' … '+leftover:''}</p>
        {leftover>0?<p>남은 {leftover}개는 한 묶음({groupUnits}개)의 <strong>{leftover}/{groupUnits}</strong>이에요.
          그래서 몫은 {wholeGroups} + {leftover}/{groupUnits} = {quotient}입니다.</p>:
          <p>남는 조각 없이 {wholeGroups}묶음이 만들어지므로 몫은 {quotient}이에요.</p>}
      </>}
      {stage===2&&<>
        <h3 style={{margin:'0 0 10px'}}>왜 나누는 분수를 뒤집어서 곱할까요?</h3>
        <p>나누는 분수 <Fraction numerator={c} denominator={d}/>를 <strong>1</strong>로 만들면 묶음 수를 세기 쉬워요.</p>
        <p>나누는 수에 <Fraction numerator={d} denominator={c}/>를 곱하면
          {' '}<Fraction numerator={c} denominator={d}/> × <Fraction numerator={d} denominator={c}/> = 1이에요.</p>
        <p>몫을 바꾸지 않도록 나누어지는 수에도 <strong>같은 수</strong>를 곱합니다.</p>
        <div style={{fontWeight:800,fontSize:19,margin:'14px 0',overflowWrap:'anywhere'}}>
          <Fraction numerator={a} denominator={b}/> ÷ <Fraction numerator={c} denominator={d}/>
          {' = '}<Fraction numerator={a} denominator={b}/> × <Fraction numerator={d} denominator={c}/>
          {' = '}<Fraction numerator={a*d} denominator={b*c}/> = {quotient}
        </div>
        <p>이 계산은 앞에서 조각을 {groupUnits}개씩 묶어 구한 몫과 같습니다.</p>
      </>}
    </div>
    <LabTools>
      <button className="lab-action" type="button" disabled={stage===0} onClick={()=>setStage(v=>Math.max(0,v-1))}>◀ 이전</button>
      <button className="lab-action" type="button" disabled={stage===2} onClick={()=>setStage(v=>Math.min(2,v+1))}>다음 ▶</button>
      <button className="lab-action" type="button" onClick={reset}>↺ 원래 문제</button>
    </LabTools>
    <details>
      <summary style={{cursor:'pointer',fontWeight:750}}>다른 분수로 직접 연습하기</summary>
      <div style={{display:'flex',gap:12,flexWrap:'wrap',margin:'12px 0'}}>
        {([['나누어지는 분자',a,setA,1,4],['나누어지는 분모',b,setB,2,6],
          ['나누는 분자',c,setC,1,4],['나누는 분모',d,setD,2,6]] as const).map(([label,value,set,min,max])=>
          <label key={label} style={{display:'flex',flexDirection:'column',gap:5,fontWeight:700}}>
            {label} {value}<input type="range" min={min} max={max} value={value}
              onChange={e=>{set(Number(e.target.value));setStage(0);}}/>
          </label>)}
      </div>
    </details>
    <LabHint>나눗셈은 ‘이 크기가 몇 번 들어가는가?’라는 질문이에요. 조각의 크기를 통일한 뒤 묶어 보면 왜 역수를 곱하는지도 이해할 수 있어요.</LabHint>
  </section>;
}
