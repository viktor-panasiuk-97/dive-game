import type { ReactElement } from 'react';

// The mocks make it a plain function, so it is called without rendering
import { QuantitySelector as renderSelector } from '@/components/QuantitySelector/QuantitySelector';

type Arrow = ReactElement<{ disabled: boolean; onPress: () => void }>;
type Input = ReactElement<{
  value: string;
  maxLength: number;
  onChangeText: (text: string) => void;
}>;

jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
jest.mock('react-native', () => ({
  View: 'View',
  TextInput: 'TextInput',
  StyleSheet: { create: (styles: object) => styles },
}));
jest.mock('@/components/ChevronButton', () => ({ ChevronButton: 'ChevronButton' }));

const onChange = jest.fn();

const render = (value: number, max = 12) => {
  const element = renderSelector({ value, max, accessibilityLabel: 'quantity', onChange });
  const [less, input, more] = (element as ReactElement<{ children: [Arrow, Input, Arrow] }>).props
    .children;

  return { less: less.props, input: input.props, more: more.props };
};

describe('QuantitySelector', () => {
  beforeEach(() => jest.clearAllMocks());

  it('steps by one with the arrows', () => {
    render(5).less.onPress();
    render(5).more.onPress();

    expect(onChange.mock.calls).toEqual([[4], [6]]);
  });

  it('disables the arrows at the limits', () => {
    expect(render(1).less.disabled).toBe(true);
    expect(render(1).more.disabled).toBe(false);
    expect(render(12).less.disabled).toBe(false);
    expect(render(12).more.disabled).toBe(true);
  });

  it('keeps only the digits of a typed number', () => {
    render(1).input.onChangeText('1,');

    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('caps a typed number at the maximum', () => {
    render(1).input.onChangeText('99');

    expect(onChange).toHaveBeenCalledWith(12);
    expect(render(1).input.maxLength).toBe(2);
  });

  it('shows an empty field for a cleared number', () => {
    render(1).input.onChangeText('');

    expect(onChange).toHaveBeenCalledWith(0);
    expect(render(0).input.value).toBe('');
  });
});
