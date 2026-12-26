const preset = require('jest-expo/jest-preset');

module.exports = {
  ...preset,
  // The engine package ships ES modules
  transformIgnorePatterns: preset.transformIgnorePatterns.map((pattern) =>
    pattern.replace('(?!(', '(?!(@viktor-panasiuk-97/react-game-engine|'),
  ),
  moduleNameMapper: {
    ...preset.moduleNameMapper,
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@assets/(.*)$': '<rootDir>/assets/$1',
    '^@engine/(.*)$': '<rootDir>/node_modules/@viktor-panasiuk-97/react-game-engine/dist/$1',
  },
};
