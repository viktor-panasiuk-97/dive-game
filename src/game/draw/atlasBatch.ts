import {
  BlendMode,
  FilterMode,
  MipmapMode,
  Skia,
  type SkCanvas,
  type SkImage,
  type SkPaint,
  type SkRect,
  type SkRSXform,
} from '@shopify/react-native-skia';

const SAMPLING = { filter: FilterMode.Linear, mipmap: MipmapMode.None };
/** Keeps linear filtering from reading the neighbor frames. */
const FRAME_INSET = 0.5; // image px

/** Read by `drawAtlas` like an `SkRSXform`, but can be reused without a native object. */
type Transform = { scos: number; ssin: number; tx: number; ty: number };

const frameRects = new WeakMap<SkImage, SkRect[]>();

/** Rect of the frame `index` in a sheet of equal frames, created once per image. */
export function getFrameRect(image: SkImage, index = 0, columns = 1, rows = 1) {
  let rects = frameRects.get(image);

  if (!rects) {
    rects = [];
    frameRects.set(image, rects);
  }

  let rect = rects[index];

  if (!rect) {
    const width = image.width() / columns;
    const height = image.height() / rows;

    rect = Skia.XYWHRect(
      (index % columns) * width + FRAME_INSET,
      Math.floor(index / columns) * height + FRAME_INSET,
      width - FRAME_INSET * 2,
      height - FRAME_INSET * 2,
    );
    rects[index] = rect;
  }

  return rect;
}

/** Sprites of one image queued to be drawn with a single `drawAtlas` call. */
export function createAtlasBatch() {
  const sources: SkRect[] = [];
  const transforms: Transform[] = [];
  const pool: Transform[] = [];

  return {
    /** Queues `source` of the image, `width` world px wide, with its top left corner at the canvas point, rotated by `angle` radians around its center. */
    add: (source: SkRect, left: number, top: number, width: number, angle = 0) => {
      const index = sources.length;
      const transform = (pool[index] ??= { scos: 1, ssin: 0, tx: 0, ty: 0 });

      const scale = width / source.width;
      const halfWidth = width / 2;
      const halfHeight = (source.height * scale) / 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      transform.scos = scale * cos;
      transform.ssin = scale * sin;
      transform.tx = left + halfWidth - cos * halfWidth + sin * halfHeight;
      transform.ty = top + halfHeight - sin * halfWidth - cos * halfHeight;
      sources.push(source);
      transforms.push(transform);
    },
    /** Draws the queued sprites in the order they were added and empties the batch. */
    draw: (canvas: SkCanvas, image: SkImage, paint: SkPaint) => {
      if (sources.length === 0) return;

      // The blend mode does nothing without per sprite colors; it's passed to reach `SAMPLING`
      canvas.drawAtlas(
        image,
        sources,
        transforms as unknown as SkRSXform[],
        paint,
        BlendMode.SrcOver,
        undefined,
        SAMPLING,
      );
      sources.length = 0;
      transforms.length = 0;
    },
  };
}
