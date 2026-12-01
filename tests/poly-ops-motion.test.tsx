import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import PolyOpsMotion from '../src/high/PolyOpsMotion.tsx';

afterEach(()=>cleanup());

describe('공통수학1 다항식의 연산 전용 움직임',()=>{
  it('동류항 타일, 네 영역 분배, 두 ab 결합, 길이 변화의 네 장면을 차례로 보여준다',()=>{
    render(<PolyOpsMotion title="다항식의 연산"/>);
    expect(screen.getByTestId('high-poly-ops-motion')).toBeTruthy();
    expect(screen.getByText('① 동류항끼리만 더해요')).toBeTruthy();
    const next=()=>fireEvent.click(screen.getByRole('button',{name:'다음 ▶'}));
    next();expect(screen.getByText('② 곱셈을 네 영역으로 나누어요')).toBeTruthy();
    next();expect(screen.getByText('③ 같은 ab를 합쳐 2ab로 만들어요')).toBeTruthy();
    next();expect(screen.getByText('④ a와 b를 바꿔도 공식은 같아요')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'↻ 처음부터 다시 보기'}));
    expect(screen.getByText('① 동류항끼리만 더해요')).toBeTruthy();
  });
});
