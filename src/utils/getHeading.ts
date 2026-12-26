/** The one axis the submarine points along: the pad's stronger one, else its last side. */
export function getHeading(direction: { x: number; y: number }, side: 1 | -1) {
  if (Math.abs(direction.y) > Math.abs(direction.x)) {
    return { x: 0, y: direction.y > 0 ? 1 : -1 } as const;
  }

  return { x: side, y: 0 } as const;
}
