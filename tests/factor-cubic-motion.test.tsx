import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import FactorCubicMotion from '../src/high/FactorCubicMotion.tsx';

afterEach(()=>cleanup());

describe('공통수학1 삼차식 인수분해: 근의 이동 대신 계산 원리',()=>{
  it('f(a)=0일 때만 인수로 인정하고 0이 아닌 나머지도 직접 확인한다',()=>{
    render(<FactorCubicMotion/>);
    expect(screen.getByTestId('factor-cubic-motion')).toBeTruthy();
    expect(screen.getByText('f(1) = 0이므로 (x−1)는 인수입니다.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'x = 0'}));
    expect(screen.getByText(/f\(0\) = -6이므로/)).toBeTruthy();
    expect(screen.getByRole('button',{name:/이차식 인수분해/}).hasAttribute('disabled')).toBe(true);
    fireEvent.click(screen.getByRole('button',{name:'x = 2'}));
    expect(screen.getByText('f(2) = 0이므로 (x−2)는 인수입니다.')).toBeTruthy();
  });
  it('조립제법이 실제 이차식의 계수와 나머지를 계산한다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/조립제법/}));
    expect(screen.getByText(/나머지가 0이므로 f\(x\) = \(x−1\)\(x² − 5x \+ 6\)/)).toBeTruthy();
    expect(screen.getByText(/첫째 계수 1을 그대로/)).toBeTruthy();
  });
  it('이차식의 합·곱과 인수 세 개를 연결해 검산하고 마지막에 고정된 그래프를 보여준다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:/이차식 인수분해/}));
    expect(screen.getByText('2 + 3 = 5')).toBeTruthy();
    expect(screen.getByText('2 × 3 = 6')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:/검산/}));
    expect(screen.getByText('(x−1)(x−2)(x−3)')).toBeTruthy();
    expect(screen.getAllByText('x³ − 6x² + 11x − 6').length).toBeGreaterThan(0);
    expect(screen.getByRole('img',{name:/세 근은 움직이지 않고/})).toBeTruthy();
  });
  it('두번째 예제에서는 음의 근과 다른 삼차식도 동일한 절차로 확인한다',()=>{
    render(<FactorCubicMotion/>);
    fireEvent.click(screen.getByRole('button',{name:'예제 B'}));
    expect(screen.getByText('f(-1) = 0이므로 (x+1)는 인수입니다.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:/검산/}));
    expect(screen.getByText('(x+1)(x−2)(x−4)')).toBeTruthy();
    expect(screen.getAllByText('x³ − 5x² + 2x + 8').length).toBeGreaterThan(0);
  });
});
