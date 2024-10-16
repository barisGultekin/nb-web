const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require("dotenv-webpack");

module.exports = {
    entry: "./src/index.js",
    output: {
        path: path.join(__dirname, "/dist"),
        filename: "bundle.js",
        publicPath: "/",
    },
    devServer: {
        port: 3010,
        historyApiFallback: true,
        watchFiles: ["src/**/*"],
        client: {
            overlay: true,
        },
    },
    devtool: "cheap-module-source-map",
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                },
            },
            {
                test: /\.scss$/,
                use: ["style-loader", "css-loader", "sass-loader"],
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.(png|jpe?g|gif|svg|webp)$/,
                use: [
                    {
                        loader: "file-loader",
                        options: {
                            name: "[name].[hash].[ext]",
                            outputPath: "assets/images",
                        },
                    },
                ],
            },
            {
                enforce: "pre",
                test: /\.js$/,
                exclude: /node_modules\/(@vis.gil\/react-google-maps)/,
                loader: "source-map-loader",
            },
        ],
    },
    resolve: {
        extensions: [".js", ".jsx"],
        alias: {
            src: path.resolve(__dirname, "src"),
        },
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html",
        }),
        new Dotenv(),
    ],
};
