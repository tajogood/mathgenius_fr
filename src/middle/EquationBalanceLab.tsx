import {useState} from 'react';

/** 계수와 해를 바꿔도 양변의 같은 연산이 유지되는 일차방정식 직접 탐구. */
export default function EquationBalanceLab(){
  const [coefficient,setCoefficient]=useState(3);
  const [solution,setSolution]=useState(4);
  const [constant,setConstant]=useState(2);
  const [stage,setStage]=useState(0);
  const [trial,setTrial]=useState<number|null>(null);
  const right=coefficient*solution+constant;
  const leftFixed=stage===0||stage===3?constant:0;
  const rightFixed=stage===0||stage===3?right:right-constant;
  const xValue=stage<2?null:solution;
  const statement=stage===0?coefficient+'x + '+constant+' = '+right:
    stage===1?coefficient+'x = '+(right-constant):
    stage===2?'x = '+(right-constant)+' ÷ '+coefficient+' = '+solution:
    coefficient+' × '+solution+' + '+constant+' = '+right;
  const block=(index:number)=><span key={index} style={{display:'inline-flex',alignItems:'center',
    justifyContent:'center',width:42,height:34,borderRadius:7,
    border:'2px solid #5770d9',background:'#e2e9ff',color:'#354ba7',fontWeight:850}}>{xValue??'x'}</span>;
  const coin=(i:number,color='orange')=><span key={i} style={{width:13,height:13,display:'inline-block',
    borderRadius:3,background:color==='orange'?'#e9a052':'#55af84'}}/>;
  return <section className="middle-lab" aria-label="일차방정식 저울 직접 탐구">
    <div className="middle-lab-head"><span>🖐️ TRY IT YOURSELF</span><h3>저울의 양쪽에 같은 연산을 해 보세요</h3></div>
    <div style={{padding:'14px 16px',border:'1px solid #dce4f5',borderRadius:14,background:'#f9faff'}}>
      <p style={{fontWeight:800,fontSize:20,color:'#30488e',margin:'0 0 12px'}} aria-live="polite">{statement}</p>
      <div role="group" aria-label="일차방정식 해결 단계" style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:14}}>
        {['① 처음 저울','② 양쪽에서 '+constant+' 빼기','③ 양쪽을 '+coefficient+'로 나누기','④ 대입하여 확인'].map((name,i)=>
          <button type="button" key={i} aria-pressed={stage===i} onClick={()=>{setStage(i);setTrial(null);}}
            style={{fontSize:14,border:'1px solid #b9c7ed',borderRadius:9,
              background:stage===i?'#516bd6':'#fff',color:stage===i?'white':'#304b91',
              fontWeight:750,padding:'9px 11px',cursor:'pointer'}}>{name}</button>)}
      </div>
      <svg viewBox="0 0 540 105" style={{width:'100%',height:'auto'}} role="img" aria-label="수평인 저울의 양쪽에 같은 무게를 놓은 그림">
        <line x1="55" y1="38" x2="485" y2="38" stroke="#5366a7" strokeWidth="6" strokeLinecap="round"/>
        <line x1="142" y1="38" x2="142" y2="65" stroke="#8ca0c6" strokeWidth="2"/>
        <line x1="398" y1="38" x2="398" y2="65" stroke="#8ca0c6" strokeWidth="2"/>
        <path d="M75 65H209L198 82H86Z" fill="#e0e8ff" stroke="#7486b7" strokeWidth="2"/>
        <path d="M331 65H465L454 82H342Z" fill="#e0e8ff" stroke="#7486b7" strokeWidth="2"/>
        <path d="M270 39L239 100H301Z" fill="#b2c2e2" stroke="#7588b6" strokeWidth="2"/>
        <circle cx="270" cy="38" r="7" fill="#4059a7"/>
        <text x="142" y="23" textAnchor="middle" fill="#5266a7" fontSize="18" fontWeight="800">왼쪽</text>
        <text x="398" y="23" textAnchor="middle" fill="#3e967c" fontSize="18" fontWeight="800">오른쪽</text>
      </svg>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:12}}>
        <div style={{border:'2px solid #b7c6f4',borderRadius:12,padding:10,background:'white'}}>
          <p style={{margin:'0 0 9px',fontWeight:800}}>왼쪽: {coefficient}x{leftFixed?' + '+leftFixed:''}</p>
          <div style={{display:'flex',gap:5,flexWrap:'wrap',marginBottom:8}}>
            {Array.from({length:coefficient},(_,i)=>block(i))}
          </div>
          {(stage===0||stage===3)&&<div style={{display:'flex',flexWrap:'wrap',gap:3}}>{Array.from({length:constant},(_,i)=>coin(i))}</div>}
          {stage===1&&<small style={{color:'#a05d31'}}>+{constant}가 없어졌어요</small>}
        </div>
        <div style={{border:'2px solid #b6e4d1',borderRadius:12,padding:10,background:'white'}}>
          <p style={{margin:'0 0 9px',fontWeight:800}}>오른쪽: {rightFixed}</p>
          {stage!==2?<div style={{display:'flex',flexWrap:'wrap',gap:3}}>
            {Array.from({length:rightFixed},(_,i)=>coin(i,'green'))}
          </div>:<div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {Array.from({length:coefficient},(_,i)=><div key={i} style={{border:'2px solid #60ad87',borderRadius:8,
              padding:7,display:'flex',flexWrap:'wrap',gap:3,alignItems:'center'}}>
              {Array.from({length:solution},(_,j)=>coin(j,'green'))}
            </div>)}
          </div>}
        </div>
      </div>
      <div aria-live="polite" style={{marginTop:12,fontSize:16}}>
        {stage===0&&<p>왼쪽의 x 상자 {coefficient}개와 숫자 조각 {constant}개가 오른쪽의 {right}개와 같아요. 균형을 유지하며 x의 값을 찾아봅시다.</p>}
        {stage===1&&<p><strong>양쪽에서 {constant}를 동시에 빼면</strong> 등호는 그대로 유지됩니다.
          {' '}{coefficient}x + {constant} − {constant} = {right} − {constant}. 따라서 {coefficient}x = {right-constant}입니다.</p>}
        {stage===2&&<p>양쪽을 {coefficient}개의 같은 묶음으로 나누면 한 상자 x에는 <strong>{solution}개</strong>씩 들어가요. 즉 x = {solution}입니다.</p>}
        {stage===3&&<>
          <p>x에 다른 수를 넣어서 등식이 성립하는지 확인해 보세요.</p>
          <div style={{display:'flex',alignItems:'center',gap:9,flexWrap:'wrap'}}>
            <label style={{fontWeight:750}}>x에 넣을 값
              <input style={{marginLeft:8,width:65,padding:7,borderRadius:7,border:'1px solid #b7c5e8'}}
                type="number" min="0" max="15" value={trial===null?'':trial}
                placeholder="?" onChange={e=>setTrial(e.target.value===''?null:Number(e.target.value))}/></label>
            {trial!==null&&<b>{coefficient} × {trial} + {constant} = {coefficient*trial+constant}
              {' '}{coefficient*trial+constant===right?'✓ 양쪽이 같아요!':'≠ '+right+' · 다시 확인'}</b>}
          </div>
        </>}
      </div>
      <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
        <button type="button" disabled={stage===0} onClick={()=>{setStage(v=>Math.max(0,v-1));setTrial(null);}}>◀ 이전</button>
        <button type="button" disabled={stage===3} onClick={()=>{setStage(v=>Math.min(3,v+1));setTrial(null);}}>다음 ▶</button>
        <button type="button" onClick={()=>{setStage(0);setTrial(null);}}>↺ 처음부터</button>
      </div>
    </div>
    <div style={{display:'flex',flexWrap:'wrap',gap:16,marginTop:15}}>
      <label> x의 계수 {coefficient}<input type="range" min="2" max="5" value={coefficient}
        onChange={e=>{setCoefficient(Number(e.target.value));setStage(0);setTrial(null);}}/></label>
      <label> 오른쪽 값을 결정할 해 {solution}<input type="range" min="1" max="6" value={solution}
        onChange={e=>{setSolution(Number(e.target.value));setStage(0);setTrial(null);}}/></label>
      <label> 더하는 수 {constant}<input type="range" min="1" max="6" value={constant}
        onChange={e=>{setConstant(Number(e.target.value));setStage(0);setTrial(null);}}/></label>
    </div>
    <p style={{color:'#556582',fontSize:14}}>등식의 성질: 양쪽에 같은 수를 더하거나 빼고, 양쪽을 0이 아닌 같은 수로 나누어도 등식은 성립합니다. ‘이항’은 이 과정을 간단하게 적는 방법이에요.</p>
  </section>;
}
