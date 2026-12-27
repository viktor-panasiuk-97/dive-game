const SEGMENTS = 32;

export type TaperedArc = {
  center: number;
  innerRadius: number;
  startWidth: number;
  endWidth: number;
  progress: number; // 0–1
};

/** SVG path of a left half ring, bottom to top, widening from startWidth to endWidth. */
export function getTaperedArcPath({
  center,
  innerRadius,
  startWidth,
  endWidth,
  progress,
}: TaperedArc) {
  'worklet';

  const getWidth = (position: number) => startWidth + (endWidth - startWidth) * position;
  const getPoint = (position: number, radius: number) => {
    const angle = Math.PI / 2 + Math.PI * position;
    return `${center + radius * Math.cos(angle)} ${center + radius * Math.sin(angle)}`;
  };
  const positions = Array.from(
    { length: SEGMENTS + 1 },
    (_, index) => (index / SEGMENTS) * progress,
  );
  const outer = positions.map((position) => getPoint(position, innerRadius + getWidth(position)));
  const inner = positions.map((position) => getPoint(position, innerRadius)).reverse();
  const endCap = getWidth(progress) / 2;
  const startCap = startWidth / 2;

  return [
    `M ${outer.join(' L ')}`,
    `A ${endCap} ${endCap} 0 0 1 ${inner[0]}`,
    `L ${inner.join(' L ')}`,
    `A ${startCap} ${startCap} 0 0 1 ${outer[0]}`,
    'Z',
  ].join(' ');
}
