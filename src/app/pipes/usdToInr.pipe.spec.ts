import { UsdToInrPipe  } from './usdToInr.pipe';

describe('CurrencyPipe', () => {
  it('create an instance', () => {
    const pipe = new UsdToInrPipe();
    expect(pipe).toBeTruthy();
  });
});
