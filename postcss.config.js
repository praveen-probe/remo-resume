// Ensure PostCSS is discoverable as `postcss.config.js` for build tools
module.exports = require('./postcss.config.cjs');
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};
