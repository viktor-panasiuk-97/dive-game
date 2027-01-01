const { testMatch, ...config } = require('./jest.config');

module.exports = { ...config, testRegex: 'Snapshots\\.test\\.ts$' };
