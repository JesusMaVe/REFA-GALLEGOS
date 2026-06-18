module.exports = {
  spec: ['tests/**/*.test.js'],
  require: ['tests/_global-hooks.js'],
  timeout: 60000,
  ui: 'bdd',
  reporter: 'spec',
  exit: true,
};