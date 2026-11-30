import {useEffect,useMemo,useRef,useState} from 'react';
import {MathLine} from '../components/MathLine.tsx';
import type {HighTopic} from './curriculum.ts';
import {labs,type Vals} from './labs.ts';
import {SceneView} from './HighLab.tsx';
import {HIGH_MOTION_GUIDES} from './motionGuides.ts';

const STAGE_SECONDS=5;
const CHANGE_SECONDS=3.3;
const FULL_SECONDS=STAGE_SECONDS*3;

function progression(topic:HighTopic,seconds:number){
  const def=labs[topic];
  const guides=HIGH_MOTION_GUIDES[topic];
  const defaults:Vals={a:0,b:0,c:0,t:0,u:0};
  for(const ctl of def.controls)defaults[ctl.key]=ctl.initial;
  const targets=[{...defaults}];
  for(let i=1;i<3;i++)targets.push({...targets[i-1],...guides[i].patch});
  const step=Math.min(2,Math.floor(Math.max(0,seconds)/STAGE_SECONDS));
  const from=step===0?defaults:targets[step-1];
  const to=targets[step];
  const progress=Math.max(0,Math.min(1,(seconds-step*STAGE_SECONDS)/CHANGE_SECONDS));
  // Discrete and integer controls are stepped through valid values; no invalid
  // half-rows in matrices or fractional group counts in combinatorics.
  const vals:Vals={...to};
  for(const ctl of def.controls){
    const start=from[ctl.key],end=to[ctl.key];
    if(ctl.options){
      const first=Math.max(0,ctl.options.indexOf(start));
      const last=Math.max(0,ctl.options.indexOf(end));
      vals[ctl.key]=ctl.options[Math.round(first+(last-first)*progress)];
    }else{
      const stride=ctl.step??1;
      const raw=start+(end-start)*progress;
      const snapped=ctl.min+Math.round((raw-ctl.min)/stride)*stride;
      vals[ctl.key]=Math.max(ctl.min,Math.min(ctl.max,Number(snapped.toFixed(5))));
    }
  }
  for(const k of ['t','u'] as const)vals[k]=progress>=.5?to[k]:from[k];
  return {step,progress,vals,guide:guides[step]};
}

/** Automatic concept demonstration; reuses the exact mathematical scene generator
 * in the user's interactive lab so the two displays cannot teach divergent models.
 */
export default function HighMotion({topic}:{topic:HighTopic}){
  const [seconds,setSeconds]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [visible,setVisible]=useState(false);
  const [reduceMotion,setReduceMotion]=useState(false);
  const root=useRef<HTMLElement>(null);
  const ref=useRef(0);
  ref.current=seconds;

  useEffect(()=>{
    const prefers=typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setReduceMotion(Boolean(prefers));
    setSeconds(0);setPlaying(false);setVisible(false);
    const el=root.current;
    if(!el)return;
    if(typeof IntersectionObserver==='undefined'){
      setVisible(true);if(!prefers)setPlaying(true);
      return;
    }
    const io=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){
        setVisible(true);
        if(!prefers)setPlaying(true);
        io.disconnect();
      }
    },{threshold:.24});
    io.observe(el);
    return ()=>io.disconnect();
  },[topic]);

  useEffect(()=>{
    if(!playing||!visible||reduceMotion)return;
    const base=performance.now()-ref.current*1000;
    const id=window.setInterval(()=>{
      const next=Math.min(FULL_SECONDS,(performance.now()-base)/1000);
      setSeconds(next);
      if(next>=FULL_SECONDS)setPlaying(false);
    },110);
    return ()=>window.clearInterval(id);
  },[playing,visible,reduceMotion,topic]);

  const {step,progress,vals,guide}=progression(topic,seconds);
  const model=useMemo(()=>labs[topic].model(vals),[topic,vals.a,vals.b,vals.c,vals.t,vals.u]);
  const jump=(index:number)=>{
    setPlaying(false);
    setSeconds(Math.min(2,Math.max(0,index))*STAGE_SECONDS+CHANGE_SECONDS);
  };
  const toggle=()=>{
    if(playing){setPlaying(false);return;}
    if(seconds>=FULL_SECONDS)setSeconds(0);
    setVisible(true);setPlaying(!reduceMotion);
  };
  const replay=()=>{setSeconds(0);setVisible(true);setPlaying(!reduceMotion);};
  return <section ref={root} className="high-motion" aria-label="고등 수학 핵심 원리 애니메이션" data-testid="high-concept-animation">
    <div className="high-motion-head">
      <div><span className="high-motion-eyebrow">CONCEPT IN MOTION</span>
        <h3>움직임으로 원리 이해하기</h3></div>
      <span className="high-motion-counter">{step+1} / 3</span>
    </div>
    <div className="high-motion-stage" aria-live="off">
      <svg viewBox="0 0 440 300" role="img"
        aria-label={model.aria+' · '+guide.title} className="middle-svg high-svg">
        <g key={topic+'-'+step} className={reduceMotion?'':'high-motion-scene-reveal'}>
          <SceneView scene={model.scene}/>
        </g>
      </svg>
      <div className="high-motion-progress" role="progressbar" aria-label="개념 애니메이션 재생 위치"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(seconds/FULL_SECONDS*100)}>
        <span style={{width:(seconds/FULL_SECONDS*100)+'%'}}/>
      </div>
    </div>
    <div className="high-motion-narration" aria-live="polite" aria-atomic="true">
      <strong>{guide.title}</strong>
      <p>{guide.description}</p>
      <div className="high-motion-live-math"><span>현재 관계</span><MathLine text={model.formula}/></div>
      <div className="high-motion-live-value"><span>변화 결과</span><MathLine text={model.value}/></div>
    </div>
    <div className="high-motion-controls">
      <button type="button" onClick={()=>jump(step-1)} disabled={step===0}
        aria-label="이전 장면 보기">◀ 이전</button>
      <button type="button" onClick={toggle} aria-label={playing?'애니메이션 일시정지':'애니메이션 재생'}>
        {playing?'❚❚ 일시정지':'▶ 재생'}
      </button>
      <button type="button" onClick={replay} aria-label="첫 장면부터 다시 재생">↻ 다시 보기</button>
      <button type="button" onClick={()=>jump(step+1)} disabled={step===2}
        aria-label="다음 장면 보기">다음 ▶</button>
    </div>
    <p className="high-motion-footnote">아래 학습 화면에서는 같은 수학적 모형의 값을 직접 바꿔 볼 수 있어요.
      {reduceMotion?' 화면의 움직임 최소화 설정에 따라 자동 재생하지 않습니다.':''}</p>
  </section>;
}
