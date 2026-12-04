# portfolio

[![CI](https://github.com/tomo1227/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/tomo1227/portfolio/actions/workflows/ci.yml) [![CodeQL](https://github.com/tomo1227/portfolio/actions/workflows/code_ql.yml/badge.svg)](https://github.com/tomo1227/portfolio/actions/workflows/code_ql.yml)
 [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)  

ポートフォリオサイトのリポジトリ

https://tomokiota.vercel.app/

トップページのアニメーションは CSS で実装しています。端末で「視差効果を減らす」など、動きを抑える設定を有効にしている場合は、写真や文章を静止した状態で表示します。

## Dev Container

VS Code の Dev Containers で開くと、起動時に `project` で `pnpm install --frozen-lockfile` が実行されます。
APM はイメージのビルド時に `/usr/local` にインストールされます。
