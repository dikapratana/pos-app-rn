// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Pastikan transformer & resolver sudah ada (kadang undefined di Expo baru)
config.transformer = config.transformer || {};
config.resolver = config.resolver || {};

// Integrasi NativeWind
module.exports = withNativeWind(config, {
  input: "./global.css",
});
