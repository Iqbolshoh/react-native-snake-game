// Metro bundler sozlamasi — WAV faylini asset sifatida qo'llab-quvvatlash
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Default'ga wav va boshqa audio kengaytmalar qo'shamiz
config.resolver.assetExts = [
  ...config.resolver.assetExts,
  'wav',
  'mp3',
  'm4a',
  'ogg',
];

module.exports = config;
