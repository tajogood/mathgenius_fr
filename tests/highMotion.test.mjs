import test from 'node:test';
import assert from 'node:assert/strict';
import {HIGH_TOPICS,highCourses,highUnits} from '../src/high/curriculum.ts';
import {labs} from '../src/high/labs.ts';
import {createHighProblem} from '../src/high/problems.ts';
import {HIGH_MOTION_GUIDES} from '../src/high/motionGuides.ts';

test('all 81 registered high-school units including 8 electives have labs, problems and 3-scene motion',()=>{
  assert.equal(HIGH_TOPICS.length,81);
  assert.equal(highUnits.length,81);
  assert.equal(highCourses.length,13);
  assert.deepEqual(Object.keys(HIGH_MOTION_GUIDES).sort(),[...HIGH_TOPICS].sort());
  assert.deepEqual(Object.keys(labs).sort(),[...HIGH_TOPICS].sort());
  for(const topic of HIGH_TOPICS){
    const guide=HIGH_MOTION_GUIDES[topic];
    assert.equal(guide.length,3,topic);
    assert.ok(guide.every(f=>f.title.length>3&&f.description.length>12),topic);
    const p=createHighProblem(topic);
    assert.equal(p.topic,topic);
    assert.equal(p.choices.length,4,topic);
    assert.equal(p.choices.filter(choice=>choice===p.answer).length,1,topic);
  }
});

test('every frame of every high-school animation generates a meaningful valid mathematical scene',()=>{
  for(const topic of HIGH_TOPICS){
    const def=labs[topic];
    const current={a:0,b:0,c:0,t:0,u:0};
    for(const c of def.controls)current[c.key]=c.initial;
    for(const frame of HIGH_MOTION_GUIDES[topic]){
      Object.assign(current,frame.patch);
      for(const control of def.controls){
        const value=current[control.key];
        assert.ok(Number.isFinite(value),topic+' '+control.key);
        assert.ok(value>=control.min-1e-9&&value<=control.max+1e-9,topic+' '+control.key+'='+value);
        if(control.options)assert.ok(control.options.includes(value),topic+' '+control.key);
      }
      for(const toggle of def.toggles??[]){
        assert.ok(Number.isInteger(current[toggle.key]),topic+' '+toggle.key);
        assert.ok(current[toggle.key]>=0&&current[toggle.key]<toggle.options.length,topic+' '+toggle.key);
      }
      const model=def.model({...current});
      assert.ok(model.formula.length>0,topic+' formula');
      assert.ok(model.value.length>0,topic+' value');
      assert.ok(model.detail.length>0,topic+' detail');
      assert.ok(model.aria.length>0,topic+' aria');
      assert.ok(typeof model.scene.kind==='string',topic+' scene');
      assert.ok(!/\b(?:NaN|undefined|Infinity)\b/.test(model.formula+' '+model.value),topic+' invalid math');
    }
  }
});

test('zero-valued parameters are not silently changed to 1 in graphs',()=>{
  const vals={a:0,b:1,c:0,t:0,u:0};
  const trig=labs.trigGraph.model(vals);
  assert.match(trig.formula,/상수함수/);
  assert.equal(trig.scene.kind,'plot');
  assert.equal(trig.scene.fns[0].f(1.5),0);

  const rational=labs.rational.model({...vals,b:2,c:3});
  assert.match(rational.value,/정의되지 않음/);
  assert.equal(rational.scene.kind,'plot');
  assert.equal(rational.scene.fns[0].f(0),3);
  assert.ok(Number.isNaN(rational.scene.fns[0].f(2)));

  const exp=labs.expLogGraph.model({...vals,a:1});
  assert.match(exp.detail,/로그함수는 정의되지 않습니다/);

  const geometric=labs.geometric.model({...vals,a:2,b:0});
  assert.equal(geometric.scene.kind,'bars');
  assert.deepEqual(geometric.scene.bars.map(b=>b.value).slice(0,3),[2,0,0]);
});


test('new career and convergence electives have exactly the requested eight 2022-curriculum courses',()=>{
  const career=highCourses.filter(c=>c.kind==='진로 선택');
  const fusion=highCourses.filter(c=>c.kind==='융합 선택');
  assert.deepEqual(career.map(c=>c.name),['기하','미적분Ⅱ','경제 수학','인공지능 수학','직무 수학']);
  assert.deepEqual(fusion.map(c=>c.name),['수학과 문화','실용 통계','수학과제 탐구']);
  assert.equal([...career,...fusion].reduce((sum,c)=>sum+c.chapters.length,0),35);
  for(const course of [...career,...fusion]){
    assert.ok(course.chapters.length>=3,course.name);
    for(const chapter of course.chapters){
      assert.equal(chapter.concept.length,3,chapter.topic);
      assert.ok(chapter.action.length>6,chapter.topic);
      assert.ok(chapter.reason.length>6,chapter.topic);
    }
  }
});

test('representative elective calculations stay mathematically consistent',()=>{
  const p=labs.geoParabola.model({a:2,b:0,c:0,t:0,u:0});
  assert.match(p.formula,/4×2x/);

  const area=labs.inquiryMethods.model({a:30,b:5,c:0,t:0,u:0});
  assert.match(area.value,/2000/);

  const pixel=labs.aiImageMatrix.model({a:80,b:0,c:0,t:0,u:0});
  assert.equal(pixel.scene.kind,'pixels');
  assert.equal(pixel.scene.values[2][2],255);

  const space=labs.geoSpace.model({a:3,b:4,c:12,t:0,u:0});
  assert.equal(space.scene.kind,'space3d');
  assert.match(space.value,/13/);

  const zero=labs.aiTextVector.model({a:0,b:0,c:0,t:0,u:0});
  assert.match(zero.value,/정의되지 않음/);

  const one=labs.calcGeomSeries.model({a:1,b:0.5,c:0,t:0,u:0});
  assert.equal(one.scene.kind,'plot');
  assert.equal(one.scene.points.length,1);
  assert.ok(Number.isFinite(one.scene.points[0].y));
});
