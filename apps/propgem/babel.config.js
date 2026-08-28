module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // NOTE: react-native-reanimated/plugin must always be listed as the VERY LAST plugin when enabled
    ],
  };
};

