import {useEffect,useMemo,useRef,useState} from 'react';
import {MathLine} from '../components/MathLine.tsx';
import type {HighTopic} from './curriculum.ts';
import {labs,type Vals} from './labs.ts';
import {SceneView} from './HighLab.tsx';
import {HIGH_MOTION_GUIDES} from './motionGuides.ts';

/** 실제 수학 모형을 매 프레임 계산해 그래프·점·접선·넓이 등을 움직인다.
 * 첫 장면도 움직이고, 마지막 장면에서 정지하지 않고 처음부터 반복한다.
 * 값이 개수인 조합·확률·행렬에서는 정수 단위를 지켜 잘못된 그림을 피한다.
 */
const STAGE_MS=6500;
const TOTAL_MS=STAGE_MS*3;
const FRAME_MS=40; // 화면에 보일 때 약 25fps
const ease=(x:number)=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t);};
const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
const wholeNumberTopics=new Set<HighTopic>([
  'permComb','matrix','repeatPerm','repeatComb','binomialThm','sigma','induction',
  'binomialDist','statsQuestion','statsSpread','workUnits','workPercent','workData',
  'aiBigData','aiTextVector','aiImageMatrix','econMatrix','cultureArchitecture',
  'geoSpace','statsSampling','aiFairness','inquiryQuestion','inquiryMethods'
]);
const discreteControlTopics:Partial<Record<HighTopic,readonly (keyof Vals)[]>>={
  definiteIntegral:['b'], // 리만 합 직사각형 개수
  calcSeqLimit:['a'],calcGeomSeries:['a'],statsInference:['a'],
  estimation:['a'],normalDist:[],
};
function defaults(topic:HighTopic):Vals{
  const v:Vals={a:0,b:0,c:0,t:0,u:0};
  for(const c of labs[topic].controls)v[c.key]=c.initial;
  return v;
}
function frame(topic:HighTopic,time:number){
  const guide=HIGH_MOTION_GUIDES[topic];
  const definition=labs[topic];
  const stage=Math.min(2,Math.floor(Math.max(0,time%TOTAL_MS)/STAGE_MS));
  const phase=(time%STAGE_MS)/STAGE_MS;
  const defaultVals=defaults(topic);
  const targets=[defaultVals,{...defaultVals,...guide[1].patch},
    {...defaultVals,...guide[1].patch,...guide[2].patch}];
  const final=targets[stage];
  const previous=stage===0?defaultVals:targets[stage-1];
  const controls=definition.controls;
  const changes=controls.filter(c=>previous[c.key]!==final[c.key]);
  const focus=changes[0]??controls[stage%Math.max(1,controls.length)];
  const vals:Vals={...final};
  const action=guide[stage];
  if(focus){
    const end=final[focus.key];
    // 제1장도 반드시 움직이도록 시작값을 반대쪽 끝으로 정한다.
    // 2·3장은 이전 단계의 값에서 목표값까지 실제로 이동한다.
    const far=Math.abs(end-focus.min)>Math.abs(end-focus.max)?focus.min:focus.max;
    const start=stage===0||previous[focus.key]===end?far:previous[focus.key];
    const t=ease((phase-.06)/.77);
    const raw=start+(end-start)*t;
    const forceDiscrete=wholeNumberTopics.has(topic)||
      discreteControlTopics[topic]?.includes(focus.key)||
      (focus.options&&focus.options.length>0);
    const step=focus.step??1;
    const snapped=forceDiscrete?
      (focus.options?.length?focus.options.reduce((best,v)=>Math.abs(v-raw)<Math.abs(best-raw)?v:best,focus.options[0]):
        focus.min+Math.round((raw-focus.min)/step)*step):raw;
    vals[focus.key]=clamp(Number(snapped.toFixed(4)),focus.min,focus.max);
  }
  for(const toggle of definition.toggles??[]){
    const key=toggle.key;
    const start=previous[key],end=final[key];
    vals[key]=phase<.55?start:end;
  }
  return {stage,phase,guide:action,vals,focus};
}

export default function HighMotion({topic,title}:{topic:HighTopic;title?:string}){
  const [elapsed,setElapsed]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [visible,setVisible]=useState(false);
  const [reduced,setReduced]=useState(false);
  const ref=useRef<HTMLElement>(null);
  const clock=useRef(0);
  const pending=useRef(false);
  const [activeTab,setActiveTab]=useState(true);

  useEffect(()=>{
    const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const prefers=!!media?.matches;
    setReduced(prefers);
    clock.current=0;
    setElapsed(0);setPlaying(!prefers);
    setVisible(false);
    const el=ref.current;
    if(!el)return;
    if(typeof IntersectionObserver==='undefined'){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>{
      setVisible(entries.some(entry=>entry.isIntersecting));
    },{threshold:0.08});
    observer.observe(el);
    return ()=>observer.disconnect();
  },[topic]);

  useEffect(()=>{
    const onVisibility=()=>setActiveTab(document.visibilityState!=='hidden');
    document.addEventListener('visibilitychange',onVisibility);
    onVisibility();
    return ()=>document.removeEventListener('visibilitychange',onVisibility);
  },[]);

  useEffect(()=>{
    if(!playing||!visible||!activeTab)return;
    let raf=0,last=0,lastRender=0;
    const run=(timestamp:number)=>{
      if(last===0){last=timestamp;lastRender=timestamp;}
      const dt=Math.min(90,timestamp-last);
      last=timestamp;
      clock.current=(clock.current+dt)%TOTAL_MS;
      if(timestamp-lastRender>=FRAME_MS){
        setElapsed(clock.current);lastRender=timestamp;
      }
      raf=window.requestAnimationFrame(run);
    };
    raf=window.requestAnimationFrame(run);
    return ()=>window.cancelAnimationFrame(raf);
  },[playing,visible,activeTab,topic]);

  const current=frame(topic,elapsed);
  const model=useMemo(()=>labs[topic].model(current.vals),[
    topic,current.vals.a,current.vals.b,current.vals.c,current.vals.t,current.vals.u
  ]);
  const jump=(index:number)=>{
    const at=clamp(index,0,2)*STAGE_MS+STAGE_MS*.87;
    clock.current=at;setElapsed(at);setPlaying(false);
  };
  const toggle=()=>{pending.current=true;setPlaying(v=>!v);};
  const replay=()=>{clock.current=0;setElapsed(0);pending.current=true;setPlaying(true);};
  const controlValue=current.focus?
    String(Number(current.vals[current.focus.key].toFixed(3))):'';
  const trulyMoving=playing&&visible&&activeTab;
  return <section ref={ref} className="high-motion" aria-label="고등 수학 개념 애니메이션"
    data-testid="high-concept-animation">
    <div className="high-motion-head">
      <div>
        <span className="high-motion-eyebrow">LIVE MATHEMATICAL ANIMATION</span>
        <h3>{title?title+' · 원리 애니메이션':'변화 과정으로 이해하기'}</h3>
      </div>
      <span className="high-motion-counter">{current.stage+1} / 3</span>
    </div>
    <div className="high-motion-stage">
      <svg viewBox="0 0 440 300" role="img"
        aria-label={model.aria+' · '+current.guide.title} className="middle-svg high-svg">
        <SceneView scene={model.scene}/>
      </svg>
      <div className="high-motion-progress" role="progressbar" aria-label="현재 단계 진행도"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(current.phase*100)}>
        <span style={{width:(current.phase*100)+'%'}}/>
      </div>
    </div>
    <div className="high-motion-narration">
      <strong>{current.guide.title}</strong>
      <p>{current.guide.description}</p>
      {current.focus&&<div className="high-motion-live-parameter" aria-live="off">
        <span className="high-motion-dot" aria-hidden="true"/>
        <b>{current.focus.label}</b><strong>{controlValue}</strong>
        <small>{trulyMoving?'시간에 따라 값과 그림이 변하고 있어요':'정지됨 · 재생을 눌러 보세요'}</small>
      </div>}
      <div className="high-motion-live-math"><span>현재 관계</span><MathLine text={model.formula}/></div>
      <div className="high-motion-live-value"><span>변화 결과</span><MathLine text={model.value}/></div>
    </div>
    <div className="high-motion-controls">
      <button type="button" onClick={()=>jump(current.stage-1)} disabled={current.stage===0}>
        ◀ 이전</button>
      <button type="button" onClick={toggle} aria-label={playing?'애니메이션 일시정지':'애니메이션 재생'}>
        {playing?'❚❚ 일시정지':'▶ 재생'}</button>
      <button type="button" onClick={replay}>↻ 처음부터 다시 보기</button>
      <button type="button" onClick={()=>jump(current.stage+1)} disabled={current.stage===2}>
        다음 ▶</button>
    </div>
    <p className="high-motion-footnote">
      {reduced?'자동 재생은 기기의 움직임 최소화 설정을 따릅니다. 원한다면 재생 버튼으로 시작할 수 있어요.':
        '3단계가 끝나면 자동으로 반복됩니다. 아래에서는 같은 수학 모형을 직접 조작할 수 있어요.'}
    </p>
  </section>;
}
