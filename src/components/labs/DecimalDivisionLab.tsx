import {useState} from 'react';
import type {LabProps} from './types';
import {LabHint,LabTools} from './types';

const fmt=(v:number)=>Number(v.toFixed(3)).toString();

/** Fixed dividend, changing whole-number divisor. Learners discover tenths and hundredths before reading the quotient. */
export function DecimalDivisionLab({problem:p}:LabProps){
  const originalDivisor=Math.max(1,Math.round(p.b));
  const tenths=Math.round(p.a*p.b);
  const dividend=tenths/10;
  const [divisor,setDivisor]=useState(originalDivisor);
  const [stage,setStage]=useState(0);
  const [focused,setFocused]=useState<number|null>(null);
  const quotient=dividend/divisor;
  const hundredths=tenths*10;
  const eachHundredths=Math.floor(hundredths/divisor);
  const leftover=hundredths%divisor;
  const extraHundredths=leftover>0;
  const wholeTenthsPerGroup=Math.floor(tenths/divisor);
  const remainTenths=tenths%divisor;
  const slots=Array.from({length:divisor},(_,i)=>i);
  const visibleHundredths=Math.min(90,eachHundredths);
  const setDiv=(value:number)=>{setDivisor(value);setStage(0);setFocused(null);};
  const tenth=(key:string,tone='blue')=><span key={key} style={{
    width:17,height:25,display:'inline-block',background:tone==='orange'?'#f0a354':'#667ce8',
    border:'1px solid #fff',borderRadius:3,flexShrink:0
  }}/>;
  return <section className="lab-body lab-decimal-division" data-testid="decimal-division-lab">
    <div className="lab-math-feedback lab-math-feedback--big">
      <strong>{dividend.toFixed(1)} ÷ {divisor} = {fmt(quotient)}</strong>
    </div>
    <div className="decimal-division-constant">
      <strong>전체 {dividend.toFixed(1)}은 바뀌지 않아요.</strong>
      <span>이 양을 {divisor}명에게 똑같이 나누면 한 명은 얼마를 받을까요?</span>
    </div>
    <nav aria-label="소수 나눗셈 이해 단계" style={{display:'flex',gap:7,flexWrap:'wrap',margin:'12px 0'}}>
      {['① 전체 양 확인','② 0.1씩 나누기','③ 더 잘게 나누기','④ 식으로 확인'].map((label,i)=>
        <button type="button" key={label} aria-current={stage===i?'step':undefined} onClick={()=>setStage(i)}
          style={{border:'1px solid #cad5f2',borderRadius:9,padding:'9px 12px',fontWeight:750,
            fontSize:15,cursor:'pointer',color:stage===i?'white':'#40538e',background:stage===i?'#546be0':'white'}}>
          {label}</button>)}
    </nav>
    <div style={{background:'#f7f9ff',border:'1px solid #dce4fa',borderRadius:14,padding:16,margin:'12px 0'}}>
      {stage===0&&<>
        <h3 style={{fontSize:19,margin:'0 0 8px'}}>전체를 0.1짜리 조각으로 바꿔 봐요.</h3>
        <p>1은 0.1 조각 10개예요. 따라서 {dividend.toFixed(1)}에는 0.1 조각이 <b>{tenths}개</b> 있어요.</p>
        <div style={{display:'flex',flexWrap:'wrap',gap:4,maxWidth:540,margin:'14px 0'}} role="img" aria-label={'0.1 조각 '+tenths+'개'}>
          {Array.from({length:tenths},(_,i)=>tenth('total'+i))}
        </div>
        <p style={{fontWeight:800}}>{dividend.toFixed(1)} = {tenths} × 0.1</p>
      </>}
      {stage===1&&<>
        <h3 style={{fontSize:19,margin:'0 0 8px'}}>0.1 조각을 한 사람씩 차례로 나눠요.</h3>
        <p>0.1 조각 {tenths}개를 {divisor}명에게 나누면 한 명당 우선 {wholeTenthsPerGroup}개씩,
          {' '}<b>{remainTenths}개</b>가 남아요.</p>
        <div className="decimal-shares" role="group" aria-label={divisor+'명의 몫'} style={{gridTemplateColumns:'repeat('+Math.min(divisor,4)+',minmax(0,1fr))'}}>
          {slots.map(i=><button type="button" key={i} className={'decimal-share'+(focused===i?' decimal-share--selected':'')}
            onClick={()=>setFocused(i)} aria-pressed={focused===i} style={{minWidth:0}}>
            <strong>{i+1}번째</strong>
            <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:3,margin:'8px 0'}}>
              {Array.from({length:wholeTenthsPerGroup},(_,j)=>tenth(i+'-'+j))}
            </div>
            <span>{wholeTenthsPerGroup} × 0.1 = {fmt(wholeTenthsPerGroup/10)}</span>
          </button>)}
        </div>
        {remainTenths>0&&<div style={{marginTop:12}}>
          <b>아직 남은 0.1 조각 {remainTenths}개</b>
          <div style={{display:'flex',gap:4,marginTop:8}}>
            {Array.from({length:remainTenths},(_,i)=>tenth('left'+i,'orange'))}
          </div>
          <p>나머지를 버리지 않아요. 0.1 하나도 다시 10등분하여 0.01로 나눌 수 있어요.</p>
        </div>}
      </>}
      {stage===2&&<>
        <h3 style={{fontSize:19,margin:'0 0 8px'}}>남은 조각을 0.01로 더 잘게 나눠요.</h3>
        <p>0.1 = 0.01 × 10이므로 전체 {dividend.toFixed(1)}은 <b>0.01 조각 {hundredths}개</b>예요.</p>
        <p>{hundredths} ÷ {divisor} = {eachHundredths}{extraHundredths?' … '+leftover:''}이므로
          {' '}한 명당 0.01 조각 <strong>{eachHundredths}개</strong>{extraHundredths?'와 더 작은 나머지':'를 받습니다'}.</p>
        <div style={{borderRadius:12,border:'2px solid #7c8eed',padding:12,background:'white'}}>
          <strong>한 명이 받는 0.01 조각 {eachHundredths}개</strong>
          <div style={{display:'grid',gridTemplateColumns:'repeat(10,minmax(0,1fr))',gap:3,maxWidth:420,margin:'10px 0'}}>
            {Array.from({length:visibleHundredths},(_,i)=><span key={i} style={{height:12,background:'#6175e2',borderRadius:2}}/>)}
          </div>
          {eachHundredths>visibleHundredths&&<small>화면에는 앞의 {visibleHundredths}개만 표시했습니다.</small>}
          <p style={{fontWeight:750}}>각 조각은 전체 1의 100분의 1이에요.</p>
          {extraHundredths&&<p>0.01 단위까지는 {leftover}개가 남아요. 이때는 0.001 등 더 작은 단위로 나누어 몫을 이어서 구할 수 있어요.</p>}
        </div>
      </>}
      {stage===3&&<>
        <h3 style={{fontSize:19,margin:'0 0 8px'}}>왜 소수점을 그대로 두고 나누어도 될까요?</h3>
        <p>0.1을 한 단위로 보면 {dividend.toFixed(1)}은 {tenths}개예요.</p>
        <p style={{fontSize:18,fontWeight:750}}>{tenths} ÷ {divisor} = {fmt(tenths/divisor)}</p>
        <p>여기서 한 단위는 1이 아니라 <strong>0.1</strong>이므로 얻은 결과에 0.1을 곱해야 해요.</p>
        <p style={{fontSize:18,fontWeight:800}}>{fmt(tenths/divisor)} × 0.1 = {fmt(quotient)}</p>
        <p><strong>{dividend.toFixed(1)} ÷ {divisor} = {fmt(quotient)}</strong></p>
        <p>처음 전체 양을 바꾸지 않았고, 같은 크기의 몫을 {divisor}개 합하면 원래 양이 돼요.</p>
      </>}
    </div>
    <LabTools>
      <button className="lab-action" type="button" disabled={stage===0} onClick={()=>setStage(v=>Math.max(0,v-1))}>◀ 이전</button>
      <button className="lab-action" type="button" disabled={stage===3} onClick={()=>setStage(v=>Math.min(3,v+1))}>다음 ▶</button>
      <label className="lab-slider-label">나누는 수 {divisor}
        <input type="range" aria-label="나누는 수" min="1" max="10" step="1"
          value={divisor} onChange={e=>setDiv(Number(e.target.value))}/></label>
      <button className="lab-action" type="button" onClick={()=>setDiv(originalDivisor)}>↺ 원래 문제</button>
    </LabTools>
    <LabHint>같은 양을 여러 명에게 나누면 사람 수가 많아질수록 한 사람 몫은 작아져요. 0.1 조각이 남으면 0.01로 더 잘게 나눌 수 있어요.</LabHint>
  </section>;
}
