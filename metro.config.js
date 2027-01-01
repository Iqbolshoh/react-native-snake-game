// Metro bundler config: accept WAV (and other audio) files as assets
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add wav and other audio extensions to the default asset list
config.resolver.assetExts = [
  ...config.resolver.assetExts,
  'wav',
  'mp3',
  'm4a',
  'ogg',
];

module.exports = config;
