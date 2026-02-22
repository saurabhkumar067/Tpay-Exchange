/* eslint-env node */
// .eslintrc.js
module.exports = {
  extends: [
    // keep your current extends (e.g. 'react-app') and add:
    'plugin:jsx-a11y/recommended'
  ],
  plugins: ['jsx-a11y'],
  rules: {
    // tweak rules if needed; start with recommended rules then relax if false positives
    // 'jsx-a11y/anchor-is-valid': 'off' // example override
  }
};
