import {useState} from 'react';
import type {Problem} from '../../math.ts';

/** 학생이 같은 크기로 묶었을 때 나머지가 생기는지 직접 확인하는 약수 탐구. */
export default function FactorDiscoveryLab({problem}:{problem:Problem}) {
  const initial=Number.isInteger(problem.a)&&problem.a>=2&&problem.a<=120?problem.a:12;
  const [total,setTotal]=useState(initial);
  const [size,setSize]=useState<number|null>(null);
  const quotient=size===null?0:Math.floor(total/size);
  const remainder=size===null?0:total%size;
  const groups=size===null?[]:Array.from({length:quotient},(_,i)=>i);
  const options=[...new Set([...Array.from({length:Math.min(total,12)},(_,i)=>i+1),total])];
  const divisors=Array.from({length:total},(_,i)=>i+1).filter(n=>total%n===0);
  const cell=(key:string,loose=false)=><span key={key} style={{
    display:'inline-block',height:16,width:16,borderRadius:'50%',flexShrink:0,
    background:loose?'#ee795f':'#596be9',boxShadow:'0 2px 5px #26336622'
  }}/>;
  return <section className="lab-body" aria-label="약수 직접 탐구">
    <div style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap',alignItems:'center'}}>
      <div>
        <strong style={{fontSize:22}}>{total}개를 똑같이 나누어 볼까요?</strong>
        <p style={{margin:'6px 0',color:'#526187'}}>나눌 개수를 눌러 보고, 남는 점이 있는지 확인하세요.</p>
      </div>
      <label style={{fontWeight:700,color:'#46578e'}}>점의 개수{' '}
        <select value={total} onChange={e=>{setTotal(Number(e.target.value));setSize(null);}}
          style={{fontSize:16,padding:8,borderRadius:9,border:'1px solid #bfc9eb'}}>
          {[12,18,24,30,36,48,60].includes(initial)?[...new Set([initial,12,18,24,30,36,48,60])].sort((a,b)=>a-b).map(n=><option key={n} value={n}>{n}개</option>):
            [...new Set([initial,12,18,24,30,36,48,60])].sort((a,b)=>a-b).map(n=><option key={n} value={n}>{n}개</option>)}
        </select>
      </label>
    </div>
    <div role="group" aria-label="몇 개씩 묶을까요" style={{display:'flex',flexWrap:'wrap',gap:8,margin:'12px 0'}}>
      {options.map(n=><button type="button" key={n} aria-pressed={size===n}
        onClick={()=>setSize(n)} style={{border:'1px solid '+(size===n?'#5266e9':'#d5dbef'),
          background:size===n?'#5266e9':'#fff',color:size===n?'white':'#394973',
          borderRadius:10,padding:'10px 13px',fontSize:16,fontWeight:750,cursor:'pointer'}}>
        {n}개씩</button>)}
    </div>
    <div aria-live="polite" style={{background:'#f7f9ff',border:'1px solid #dfe5fc',borderRadius:14,padding:16,minHeight:190}}>
      {size===null?<div style={{display:'flex',flexWrap:'wrap',gap:9,maxWidth:320,margin:'30px auto'}} aria-label={total+'개의 점'}>
        {Array.from({length:total},(_,i)=>cell('dot'+i))}
      </div>:<>
        <p style={{fontSize:19,fontWeight:800,color:'#293a70',margin:'0 0 14px'}}>
          {total} ÷ {size} = {quotient}{remainder>0?' … '+remainder:''}
        </p>
        <div style={{display:'flex',flexWrap:'wrap',gap:10,alignItems:'flex-start'}}>
          {groups.map(i=><div key={i} aria-label={i+1+'번째 묶음 '+size+'개'}
            style={{border:'2px solid #9aacf5',borderRadius:12,padding:9,background:'white',maxWidth:'100%'}}>
            <div style={{display:'grid',gridTemplateColumns:'repeat('+Math.min(size,6)+',16px)',gap:5}}>
              {Array.from({length:size},(_,j)=>cell('g'+i+'-'+j))}
            </div>
          </div>)}
          {remainder>0&&<div aria-label={'남은 점 '+remainder+'개'}
            style={{border:'2px dashed #ee795f',borderRadius:12,padding:9,background:'#fff1eb'}}>
            <div style={{display:'flex',flexWrap:'wrap',gap:5}}>
              {Array.from({length:remainder},(_,j)=>cell('r'+j,true))}
            </div>
            <small style={{display:'block',color:'#b34e36',marginTop:6,fontWeight:800}}>남은 {remainder}개</small>
          </div>}
        </div>
      </>}
    </div>
    {size!==null&&<p role="status" style={{fontWeight:750,fontSize:17,color:remainder===0?'#16866b':'#b04b37'}}>
      {remainder===0?
        '✓ '+size+'개씩 '+quotient+'묶음, 남는 점 0개! '+size+'는 '+total+'의 약수예요.':
        '남는 점이 '+remainder+'개예요. '+size+'는 '+total+'의 약수가 아니에요.'}
    </p>}
    {size!==null&&remainder===0&&<p style={{fontSize:16}}>
      {size} × {quotient} = {total}이므로 <strong>{size}와 {quotient}는 둘 다 {total}의 약수</strong>예요.
    </p>}
    <details style={{marginTop:12}}>
      <summary style={{cursor:'pointer',fontWeight:700,color:'#5266c9'}}>모든 약수 확인하기</summary>
      <p style={{fontSize:17}}>{total}의 약수: {divisors.join(', ')}</p>
    </details>
    <button type="button" onClick={()=>setSize(null)}
      style={{marginTop:12,border:'1px solid #d5dbef',borderRadius:10,padding:'9px 14px',background:'white',cursor:'pointer'}}>↺ 다시 묶기</button>
  </section>;
}
