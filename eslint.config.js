const {defineConfig} = require('eslint/config');
const rn = require('@react-native/eslint-config');

module.exports = defineConfig([...rn, {ignores: ['android/.gradle/*', 'node_modules/*']}]);
