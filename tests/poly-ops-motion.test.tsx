import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import PolyOpsMotion from '../src/high/PolyOpsMotion.tsx';

afterEach(()=>cleanup());

describe('공통수학1: 분배법칙과 넓이가 정확히 대응하는 애니메이션',()=>{
  it('하나의 넓이 모형을 유지하며 네 설명 단계와 재생을 탐색한다',()=>{
    render(<PolyOpsMotion title="다항식의 연산"/>);
    expect(screen.getByTestId('high-poly-ops-motion')).toBeTruthy();
    expect(screen.getByText('가로 × 세로가 바로 넓이예요')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:/네 부분 계산/}));
    expect(screen.getByText('모든 부분을 빠짐없이 곱해요')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:/x항 정리/}));
    expect(screen.getByText('두 x항을 하나로 정리해요')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:/직접 확인/}));
    expect(screen.getByText('길이를 바꾸어도 식은 언제나 같아요')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'처음부터'}));
    expect(screen.getByText('가로 × 세로가 바로 넓이예요')).toBeTruthy();
  });
  it('각 영역을 선택했을 때 정확한 곱셈을 설명한다',()=>{
    render(<PolyOpsMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/네 부분 계산/}));
    const pq=screen.getAllByRole('button',{name:'6 영역 보기'});
    fireEvent.click(pq[pq.length-1]);
    expect(screen.getByText('2 × 3 = 6')).toBeTruthy();
    expect(screen.getByText(/상수끼리 곱한 부분은 6칸/)).toBeTruthy();
    const px=screen.getAllByRole('button',{name:'2x 영역 보기'});
    fireEvent.click(px[px.length-1]);
    expect(screen.getByText('2 × x = 2x')).toBeTruthy();
  });
  it('실제 가로·세로와 분배법칙의 값이 늘 동일하다',()=>{
    render(<PolyOpsMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/직접 확인/}));
    expect(screen.getByText('(x + 2)(x + 3) = x² + 2x + 3x + 6')).toBeTruthy();
    expect(screen.getByText('= x² + 5x + 6')).toBeTruthy();
    fireEvent.change(screen.getByRole('slider',{name:'가로 추가 길이'}),{target:{value:'4'}});
    expect(screen.getByText('(x + 4)(x + 3) = x² + 4x + 3x + 12')).toBeTruthy();
    expect(screen.getByText('= x² + 7x + 12')).toBeTruthy();
    fireEvent.change(screen.getByRole('slider',{name:'x의 길이'}),{target:{value:'4'}});
    expect(screen.getByText(/\(4\+4\)\(4\+3\) = 56/)).toBeTruthy();
    expect(screen.getByText(/16\+16\+12\+12 = 56/)).toBeTruthy();
  });
});
