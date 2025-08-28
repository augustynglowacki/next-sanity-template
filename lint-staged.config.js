module.exports = {
  "apps/frontend/**/*.+(ts|tsx|js|jsx)": [
    (files) => {
      const path = require('path');
      const frontendFiles = files
        .map((f) => path.relative('apps/frontend', f))
        .filter((rel) => rel && !rel.startsWith('..'))
        .map((rel) => `"${rel}"`)
        .join(' ');
      return frontendFiles
        ? `pnpm -C apps/frontend exec eslint --config eslint.config.mjs --fix ${frontendFiles}`
        : 'echo "No frontend files to lint"';
    },
  ],
  "apps/frontend/**/*.+(ts|tsx|js|jsx|css|json)": [
    (files) => {
      const path = require('path');
      const frontendFiles = files
        .map((f) => path.relative('apps/frontend', f))
        .filter((rel) => rel && !rel.startsWith('..'))
        .map((rel) => `"${rel}"`)
        .join(' ');
      return frontendFiles
        ? `pnpm -C apps/frontend exec prettier --write ${frontendFiles}`
        : 'echo "No frontend files to format"';
    },
  ],
};
