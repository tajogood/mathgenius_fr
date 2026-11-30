import {useState} from 'react';

/** A browser-local inquiry notebook. The student's open-ended work is not
 * scored by the multiple-choice practice or sent to any external service. */
export default function InquiryNotebook({chapterId,title}:{chapterId:string;title:string}){
  const key='mathgenius.high.inquiry.'+chapterId;
  const init=()=>{
    try{
      const value=JSON.parse(localStorage.getItem(key)||'null');
      if(value&&typeof value==='object'){
        return {question:String(value.question||''),method:String(value.method||''),
          observations:String(value.observations||''),reflection:String(value.reflection||'')};
      }
    }catch{/* storage not accessible */}
    return {question:'',method:'',observations:'',reflection:''};
  };
  const [notes,setNotes]=useState(init);
  const [saved,setSaved]=useState(false);
  const save=()=>{
    try{localStorage.setItem(key,JSON.stringify(notes));setSaved(true);}
    catch{setSaved(false);}
  };
  const fields=[
    {key:'question',label:'탐구 질문·가설',placeholder:'무엇을 바꾸고 어떤 결과를 측정할지 적어 보세요.'},
    {key:'method',label:'실험 방법과 통제 변인',placeholder:'바꿀 변수, 고정할 조건, 측정 방법을 적어 보세요.'},
    {key:'observations',label:'자료·계산 과정·관찰 결과',placeholder:'실제 측정값과 모형의 예상값, 표로 정리한 결과를 기록하세요.'},
    {key:'reflection',label:'결론·오차 원인·한계',placeholder:'처음 가설과 맞는지, 예상과 다른 이유와 개선점을 적으세요.'}
  ] as const;
  return <section className="high-inquiry-notebook" aria-label="수학과제 탐구 기록장">
    <header><span>PROJECT WORKBOOK</span><h3>{title} · 나의 수학 탐구 기록</h3>
      <p>위 학습 화면에서 수학 모형의 값을 바꾼 뒤, 아래에 실제 탐구 내용을 기록하세요.
        객관식 정답과 별개로 생각·관찰·근거를 남기는 활동입니다.</p></header>
    <div className="high-inquiry-fields">
      {fields.map(f=><label key={f.key}>{f.label}
        <textarea rows={3} value={notes[f.key]} placeholder={f.placeholder}
          onChange={e=>{setNotes(p=>({...p,[f.key]:e.target.value}));setSaved(false);}}/>
      </label>)}
    </div>
    <div className="high-inquiry-actions">
      <button type="button" onClick={save}>이 브라우저에 탐구 기록 저장</button>
      <span aria-live="polite">{saved?'이 기기에 저장했습니다. 다른 기기에는 동기화되지 않습니다.':
        '저장 버튼을 누르면 이 브라우저에만 기록됩니다.'}</span>
    </div>
  </section>;
}
