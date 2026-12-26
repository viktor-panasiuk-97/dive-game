import groundTypes from '@assets/ground_types.json';
import { LEVEL_CHARS } from '@/game/chars';

export type GroundType = keyof typeof groundTypes.types;

const TYPE_NAMES = Object.keys(groundTypes.types) as GroundType[];

/**
 * Ground type of every map cell (rows from top to bottom). A cell of another kind takes the type
 * of the nearest ground in its row, so hidden objects look like their surroundings.
 */
export function getGroundTypes(map: readonly string[]): GroundType[][] {
  return map.map((row) => {
    const types = Array.from(row, (char) => TYPE_NAMES.find((type) => LEVEL_CHARS[type] === char));

    return types.map((type, column) => {
      for (let distance = 0; !type && distance < types.length; distance++) {
        type = types[column - distance] ?? types[column + distance];
      }

      return type ?? 'ground';
    });
  });
}
