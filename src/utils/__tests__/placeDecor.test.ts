import { placeDecor } from '@/utils/placeDecor';

const always = () => 0;
const never = () => 0.99;

describe('placeDecor', () => {
  it('puts decor over two cells right above level ground', () => {
    expect(placeDecor(['~~~~', '##~~', '####'], always)).toEqual(['^>~~', '##^>', '####']);
  });

  it('counts ground with something hidden in it as seabed', () => {
    expect(placeDecor(['~~', 'Fm'], always)).toEqual(['^>', 'Fm']);
  });

  it('leaves the cells with a plant, a mine or a fish as they are', () => {
    expect(placeDecor(['*~M~1~', '######'], always)).toEqual(['*~M~1~', '######']);
  });

  it('skips a step in the seabed', () => {
    expect(placeDecor(['~~', '~#', '##'], always)).toEqual(['~~', '~#', '##']);
  });

  it('skips columns without ground or without a cell above it', () => {
    expect(placeDecor(['##', '~~'], always)).toEqual(['##', '~~']);
  });

  it('puts nothing when the chance misses', () => {
    expect(placeDecor(['~~~', '###'], never)).toEqual(['~~~', '###']);
  });

  it('does not change the given map', () => {
    const map = ['~~', '##'];

    placeDecor(map, always);

    expect(map).toEqual(['~~', '##']);
  });
});
