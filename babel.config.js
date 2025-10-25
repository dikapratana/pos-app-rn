// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    // TIDAK perlu menambahkan 'react-native-reanimated/plugin' karena Expo sudah mengurusnya.
  };
};