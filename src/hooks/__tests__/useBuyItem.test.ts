import { SHOP_ITEMS } from '@/constants/shopItems';
// The mocks make it a plain function, so it is called without rendering
import { useBuyItem as readBuy } from '@/hooks/useBuyItem';

let mockQuantity: number | null = null;
const mockProfile = { credits: 0, spendCredits: jest.fn(() => true) };
const mockInventory = { addItems: jest.fn() };

jest.mock('react', () => ({
  useState: (initial: number) => [mockQuantity ?? initial, (next: number) => (mockQuantity = next)],
}));
jest.mock('@/store', () => ({
  useProfileStore: (selector: (state: typeof mockProfile) => unknown) => selector(mockProfile),
  useInventoryStore: (selector: (state: typeof mockInventory) => unknown) =>
    selector(mockInventory),
}));

const { price } = SHOP_ITEMS.dynamite;
const render = () => readBuy('dynamite');

describe('useBuyItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockQuantity = null;
    mockProfile.credits = price * 3;
  });

  it('starts with one item', () => {
    expect(render()).toMatchObject({ quantity: 1, total: price, canBuy: true });
  });

  it('buys the chosen number and goes back to one', () => {
    render().changeQuantity(3);
    render().buy();

    expect(mockProfile.spendCredits).toHaveBeenCalledWith(price * 3);
    expect(mockInventory.addItems).toHaveBeenCalledWith('dynamite', 3);
    expect(render().quantity).toBe(1);
  });

  it.each([0, 4])('cannot buy %i items', (quantity) => {
    render().changeQuantity(quantity);
    render().buy();

    expect(render().canBuy).toBe(false);
    expect(mockProfile.spendCredits).not.toHaveBeenCalled();
    expect(mockInventory.addItems).not.toHaveBeenCalled();
  });
});
