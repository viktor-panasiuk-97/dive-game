import type { ReactElement, ReactNode } from 'react';
import { type StyleProp, StyleSheet, type ViewStyle } from 'react-native';

import { Card } from '@/components/Card';
// The mocks make it a plain function, so it is called without rendering
import { ModalWindow as renderWindow } from '@/components/ModalWindow';

type Element = ReactElement<{
  children?: ReactNode;
  solid?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

jest.mock('@engine/ui/ModalHost', () => ({ useModalPortal: (node: ReactNode) => node }));
jest.mock('@engine/ui/UiScaleView', () => ({ UiScaleView: 'UiScaleView' }));

const findCard = (element: Element): Element =>
  element.type === Card ? element : findCard(element.props.children as Element);

const background = (solid?: boolean) => {
  const view = Card({ children: null, solid }) as Element;

  return StyleSheet.flatten(view.props.style)?.backgroundColor;
};

describe('ModalWindow', () => {
  it('uses a solid card', () => {
    const window = renderWindow({ children: null, onBack: jest.fn() }) as unknown as Element;

    expect(findCard(window).props.solid).toBe(true);
  });
});

describe('Card', () => {
  it('is translucent unless solid', () => {
    expect(background()).toBe('rgba(36, 112, 163, 0.5)');
    expect(background(true)).toBe('rgb(36, 112, 163)');
  });
});
