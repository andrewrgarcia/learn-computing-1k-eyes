const fs = require('fs');
const path = require('path');

module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  // attempts/ appears with the first `pnpm new-pass`; Jest refuses a root that doesn't exist yet.
  roots: ['<rootDir>/react', ...(fs.existsSync(path.join(__dirname, 'attempts')) ? ['<rootDir>/attempts'] : [])],
};
