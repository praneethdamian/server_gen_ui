const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Set project root back to mobile app directory
config.projectRoot = __dirname;

// For pnpm workspace
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(__dirname, '../../node_modules'),
];

// Configure watch folders for workspace
config.watchFolders = [
  path.resolve(__dirname, '../../packages'),
];

module.exports = config;