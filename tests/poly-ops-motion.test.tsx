import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import PolyOpsMotion from '../src/high/PolyOpsMotion.tsx';

afterEach(()=>cleanup());

describe('공통수학1 다항식의 연산: 실제 계산이 보이는 네 장면',()=>{
  it('동류항 계산에서 x²항, x항, 상수항을 구분하고 뺄셈으로 변경할 수 있다',()=>{
    render(<PolyOpsMotion title="다항식의 연산"/>);
    expect(screen.getByTestId('high-poly-ops-motion')).toBeTruthy();
    expect(screen.getByText('같은 차수의 항끼리 계산')).toBeTruthy();
    expect(screen.getByText('= 3x²+5x+3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'x제곱항 계산 보기'}));
    expect(screen.getByText(/x²항: 2\+1=3/)).toBeTruthy();
    fireEvent.click(screen.getByLabelText('뺄셈으로 비교'));
    expect(screen.getByText('= x²+x−1')).toBeTruthy();
    expect(screen.getByText(/x²항: 2−1=1/)).toBeTruthy();
  });
  it('곱셈은 네 면적의 실제 곱을 제시하고 영역을 누르면 이유를 설명한다',()=>{
    render(<PolyOpsMotion/>);
    fireEvent.click(screen.getByRole('button',{name:'2. 분배법칙'}));
    expect(screen.getByText('(x+2)(x+3) = x²+5x+6')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'6 영역 선택'}));
    expect(screen.getByText(/2×3 = 6/)).toBeTruthy();
    fireEvent.change(screen.getByRole('slider',{name:'첫 번째 상수 p'}),{target:{value:'4'}});
    expect(screen.getByText('(x+4)(x+3) = x²+7x+12')).toBeTruthy();
  });
  it('두 x항을 면적으로 합치고 곱셈의 역인 나눗셈에서 몫과 나머지를 구한다',()=>{
    render(<PolyOpsMotion/>);
    fireEvent.click(screen.getByRole('button',{name:'3. 동류항 정리'}));
    expect(screen.getByText('x²+2x+3x+6 = x²+5x+6')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'4. 나눗셈'}));
    expect(screen.getByText('몫: x+3 · 나머지: 0')).toBeTruthy();
    fireEvent.change(screen.getByRole('slider',{name:'나머지 r'}),{target:{value:'2'}});
    expect(screen.getByText('x²+5x+8 = (x+2)(x+3) + 2')).toBeTruthy();
    expect(screen.getByText('몫: x+3 · 나머지: 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'↻ 처음부터 다시 보기'}));
    expect(screen.getByText('같은 차수의 항끼리 계산')).toBeTruthy();
  });
});
