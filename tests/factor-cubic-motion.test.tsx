import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import FactorCubicMotion from '../src/high/FactorCubicMotion.tsx';

afterEach(()=>cleanup());

describe('공통수학1 삼차식 인수분해: 설명의 논리와 학습자의 직접 검증',()=>{
  it('근을 상수항의 약수에서 시도하고 나머지정리로 인수 여부를 판단한다',()=>{
    render(<FactorCubicMotion/>);
    expect(screen.getByTestId('factor-cubic-motion')).toBeTruthy();
    expect(screen.getByText(/최고차항 계수가 1인 다항식에서 정수근은 상수항/)).toBeTruthy();
    expect(screen.getByText('f(1) = 0이므로 (x−1)는 인수입니다.')).toBeTruthy();
    expect(screen.getByText(/f\(x\) = \(x−r\) × 몫 \+ f\(r\)/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'x = -1'}));
    expect(screen.getByText(/f\(-1\) = -24이므로/)).toBeTruthy();
    expect(screen.getByRole('button',{name:/이차식 인수분해/}).hasAttribute('disabled')).toBe(true);
    fireEvent.click(screen.getByRole('button',{name:'x = 2'}));
    expect(screen.getByText('f(2) = 0이므로 (x−2)는 인수입니다.')).toBeTruthy();
  });

  it('조립제법의 내려쓰기, 곱하기, 더하기를 한 계산씩 넘긴다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/조립제법/}));
    expect(screen.getByText(/나머지가 0이므로 f\(x\) = \(x−1\)\(x² − 5x \+ 6\)/)).toBeTruthy();
    expect(screen.getByText(/첫째 계수 1을 그대로 내려놓습니다/)).toBeTruthy();
    const next=screen.getByRole('button',{name:'조립제법 다음 계산'});
    for(let i=0;i<7;i++)fireEvent.click(next);
    expect(screen.getByText(/이므로 나머지는 0입니다/)).toBeTruthy();
    expect(screen.getByText('7 / 7')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'조립제법 이전 계산'}));
    expect(screen.getByText('6 / 7')).toBeTruthy();
  });

  it('이차식의 음수 부호를 학생이 먼저 추론한 다음 정답을 보여 준다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/이차식 인수분해/}));
    expect(screen.getByText(/합이 -5, 곱이 6인 두 수/)).toBeTruthy();
    expect(screen.queryByText('-2 + (-3) = -5')).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'2와 3'}));
    expect(screen.getByText(/합을 다시 확인해 보세요/)).toBeTruthy();
    expect(screen.queryByText('-2 + (-3) = -5')).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'-2와 -3'}));
    expect(screen.getByText('-2 + (-3) = -5')).toBeTruthy();
    expect(screen.getByText('(-2) × (-3) = 6')).toBeTruthy();
    expect(screen.getByText(/정답! -2 \+ \(-3\) = -5/)).toBeTruthy();
  });

  it('전개 계수를 하나씩 계산해 검산하고, 그래프는 선택적으로 연다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/검산/}));
    expect(screen.getByText('(x−1)(x−2)(x−3)')).toBeTruthy();
    expect(screen.getByText('-5 − (1) = -6')).toBeTruthy();
    expect(screen.getByText('6 − (1 × (-5)) = 11')).toBeTruthy();
    expect(screen.getByText('−(1 × 6) = -6')).toBeTruthy();
    expect(screen.getByText(/검산 성공!/)).toBeTruthy();
    fireEvent.click(screen.getByText(/그래프로 근 세 개 확인하기/));
    expect(screen.getByRole('img',{name:/세 근은 움직이지 않고/})).toBeTruthy();
  });

  it('두번째 예제는 오답 후보로 출발해 음수 근을 직접 찾아야 한다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:'예제 B'}));
    expect(screen.getByText(/f\(1\) = 6이므로/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'x = -1'}));
    expect(screen.getByText('f(-1) = 0이므로 (x+1)는 인수입니다.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:/검산/}));
    expect(screen.getByText('(x+1)(x−2)(x−4)')).toBeTruthy();
    expect(screen.getAllByText('x³ − 5x² + 2x + 8').length).toBeGreaterThan(0);
  });

  it('연습문제에 등장하는 세제곱 합·차 공식을 중간항 상쇄로 설명한다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByText(/확장 학습 · 세제곱 공식은 왜 성립할까요/));
    expect(screen.getByText('(x+2)(x²−2x+4) = x³+8')).toBeTruthy();
    expect(screen.getByText('x³ − 2x² + 4x + 2x² − 4x + 8')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'x³ − 8'}));
    expect(screen.getByText('(x−2)(x²+2x+4) = x³−8')).toBeTruthy();
    expect(screen.getByText('x³ + 2x² + 4x − 2x² − 4x − 8')).toBeTruthy();
  });
});
