const path = require('path');
const { DefinePlugin } = require('webpack');
const CompressionPlugin = require('compression-webpack-plugin');
const { version } = require('./package.json');
//const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
    entry: './src/index.ts',
    plugins: [
        //new BundleAnalyzerPlugin(),
        new CompressionPlugin(),
        // #797: `PGNV.version`, see src/index.ts
        new DefinePlugin({ __PGNV_VERSION__: JSON.stringify(version) }),
    ],
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'lib'),
        publicPath: '/lib/',
        library: 'PGNV',
        libraryTarget: 'umd',
        globalObject: 'this', // Ensures compatibility across environments
        clean: true // Remove old files of the output directory before a build
    },
    resolve: {
        extensions: ['.ts', '.js'],
        alias: {
            '@fortawesome/fontawesome-svg-core': path.resolve(__dirname, 'node_modules/@fortawesome/fontawesome-svg-core'),
            '@fortawesome/free-solid-svg-icons': path.resolve(__dirname, 'node_modules/@fortawesome/free-solid-svg-icons'),
        }
    },
    module: {
        rules: [
            {
                test: /\.ts/,
                use: 'ts-loader',
                exclude: /node_modules/
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|jpg|gif|svg)$/,
                type: 'asset/inline'
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/,
                type: 'asset/inline'
            },
        ],
    },
};
