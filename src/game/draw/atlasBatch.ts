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

// Same as drawImageRect: linear filtering would bleed the neighbor tiles of a sheet into the edges
const SAMPLING = { filter: FilterMode.Nearest, mipmap: MipmapMode.None };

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
      (index % columns) * width,
      Math.floor(index / columns) * height,
      width,
      height,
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
    /** Queues `source` of the image, `width` world px wide, with its top left corner at the canvas point. */
    add: (source: SkRect, left: number, top: number, width: number) => {
      const index = sources.length;
      const transform = (pool[index] ??= { scos: 1, ssin: 0, tx: 0, ty: 0 });

      transform.scos = width / source.width;
      transform.tx = left;
      transform.ty = top;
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
