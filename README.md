# Portfolio

エンジニア negi524 のポートフォリオサイトです。
公開URL: https://negi524.github.io/portfolio/

## 技術スタック

- [Astro](https://astro.build/) 5.x（純粋な Astro コンポーネントのみ。静的出力）
- [Tailwind CSS](https://tailwindcss.com/) v4（`@tailwindcss/vite` 経由）
- [astro-icon](https://github.com/natemoo-re/astro-icon) + `@iconify-json/mdi`
- TypeScript（`astro/tsconfigs/strict`）
- ESLint（flat config）/ Prettier
- パッケージマネージャー: pnpm 10.28.0 / Node.js 26.15.0（`mise.toml` で管理）

## ページ構成

| パス      | ファイル                | 内容                                           |
| :-------- | :---------------------- | :--------------------------------------------- |
| `/`       | `src/pages/index.astro` | Hero・About・スキル概要・経歴                  |
| `/skills` | `src/pages/skills.astro` | カテゴリ別のスキル一覧                         |

コンテンツ（ナビゲーション・スキル・経歴）は `src/static/constants.ts` に集約しています。

## ディレクトリ構成

```text
/
├── .github/workflows/pull_request.yml  # PR 用 CI
├── docs/                               # ビルド成果物（GitHub Pages 公開用・コミット対象）
├── public/                             # 静的ファイル（favicon, robots.txt）
├── src/
│   ├── assets/
│   ├── components/SectionHeader.astro
│   ├── layouts/
│   │   ├── Layout.astro                # HTML ラッパー（head・グローバル CSS）
│   │   └── BaseLayout.astro            # ヘッダー・フッター付き共通レイアウト
│   ├── pages/                          # ファイルベースルーティング
│   ├── static/constants.ts             # ナビ・スキル・経歴データ
│   ├── styles/global.css               # Tailwind のエントリ
│   └── types.ts                        # 型定義
├── astro.config.mjs
└── mise.toml
```

## セットアップ

```sh
mise install   # 任意: Node.js / pnpm を mise で用意する場合
pnpm install
pnpm dev       # http://localhost:4321/portfolio/
```

## コマンド

| コマンド                | 内容                                              |
| :---------------------- | :------------------------------------------------ |
| `pnpm dev`              | 開発サーバーを起動（`localhost:4321`）            |
| `pnpm build`            | 本番ビルドを `./docs/` に出力                     |
| `pnpm preview`          | ビルド結果をローカルでプレビュー                  |
| `pnpm lint`             | ESLint チェック（`src/**/*.{js,ts,astro}`）       |
| `pnpm lint:fix`         | ESLint の自動修正                                 |
| `pnpm format`           | Prettier で整形                                   |
| `pnpm format:check`     | Prettier の整形チェック                           |
| `pnpm astro check`      | 型チェック                                        |

## デプロイ・CI

- GitHub Pages で公開しています。`astro.config.mjs` で `site: https://negi524.github.io`、`base: /portfolio`、`outDir: ./docs` を設定しており、ビルド成果物（`docs/`）をコミットして公開します。
- 内部リンクや静的ファイルのパスには `import.meta.env.BASE_URL` を付けてください。
- PR（対象: `main`）では GitHub Actions が以下を実行します。
  - `build_check`: `pnpm lint` → `pnpm format:check` → `pnpm build`
  - `tag_check`: `package.json` の `version` から `v<version>` タグを作成できるか検証（既存タグと重複すると失敗）
- リリース相当の変更では `package.json` のバージョンを更新してください。

```sh
pnpm version minor --no-git-tag-version
```
