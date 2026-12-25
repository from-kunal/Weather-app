import path from "node:path";

export default {
  entry: {
    app: "./src/index.html",
  },
  experiments: {
    html: true,
    css: true,
  },
  output: {
    filename: "main.js",
    htmlFilename: "index.html",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
      },
    ],
  },
};
