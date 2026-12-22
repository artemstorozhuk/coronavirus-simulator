"use strict";

module.exports = {
  devtool: "inline-source-map",
  entry: "./src/app.ts",
  watch: true,
  module: {
    rules: [
      {
        test: /\.ts?$/,
        loader: "ts-loader"
      }
    ]
  },
  resolve: {
    extensions: [".ts", ".js"]
  }
};
