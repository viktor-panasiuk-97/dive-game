import { placeDecor } from '@/utils/placeDecor';

const always = () => 0;
const never = () => 0.99;

describe('placeDecor', () => {
  it('puts decor right above the top ground of a column', () => {
    expect(placeDecor(['~~~', '~#~', '###', '###'], always)).toEqual(['~^~', '^#^', '###', '###']);
  });

  it('counts ground with something hidden in it as seabed', () => {
    expect(placeDecor(['~~~', 'FZm'], always)).toEqual(['^^^', 'FZm']);
  });

  it('leaves the cells with a plant, a mine or a fish as they are', () => {
    expect(placeDecor(['*M1', '###'], always)).toEqual(['*M1', '###']);
  });

  it('skips a column without ground or without a cell above it', () => {
    expect(placeDecor(['#~', '#~'], always)).toEqual(['#~', '#~']);
  });

  it('puts nothing when the chance misses', () => {
    expect(placeDecor(['~~~', '###'], never)).toEqual(['~~~', '###']);
  });

  it('does not change the given map', () => {
    const map = ['~', '#'];

    placeDecor(map, always);

    expect(map).toEqual(['~', '#']);
  });
});
