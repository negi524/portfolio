# CLAUDE.md

このファイルは、Claude Code (claude.ai/code) がこのリポジトリで作業する際のガイダンスを提供します。

## プロジェクト概要

Astro 5.x で構築されたエンジニアのポートフォリオサイトです。純粋な Astro コンポーネント（React/Vue/Svelte なし）を使用し、TypeScript は strict モードで動作します。スタイリングは Tailwind CSS v4（`@tailwindcss/vite`）、アイコンは `astro-icon`（`mdi`）を使用します。GitHub Pages（`https://negi524.github.io/portfolio`）で公開しています。

## 開発コマンド

```bash
# 開発
pnpm dev              # localhost:4321 で開発サーバーを起動
pnpm build            # 本番用サイトを ./dist/ にビルド
pnpm preview          # 本番ビルドをローカルでプレビュー

# コード品質
pnpm lint             # すべての .js/.ts/.astro ファイルに対して ESLint チェックを実行
pnpm lint:fix         # ESLint の問題を自動修正
pnpm format           # Prettier でコードをフォーマット
pnpm format:check     # Prettier のフォーマットチェック（CI で実行）

# Astro CLI
pnpm astro check      # TypeScript の型チェックを実行
pnpm astro add        # Astro インテグレーションを追加
```

## ページ構成と設計意図

現在実装済みのページは `/`・`/skills`・`/projects`・`/projects/[slug]` です。

### `/` - トップページ（`src/pages/index.astro`）
**目的**: 訪問者に全体像を素早く伝え、詳細ページへ誘導する

**コンテンツ構成**:
- Hero セクション（名前・肩書き・SNSリンク）
- About セクション（簡潔な自己紹介）
- スキル概要（`SKILLS_DATA` の先頭2カテゴリ。`/skills` へのリンクあり）
- 経歴（`EXPERIENCE_DATA`）

**実装時の注意**:
- 「書く内容が少ない」という前提で、ミニマルなデザインを採用
- Aboutページは作成せず、トップページに統合して情報を集約
- 情報量を抑え、スカスカに見えないようレイアウトを工夫する

### `/skills` - 技術スキルまとめ（`src/pages/skills.astro`）
**目的**: 保有スキルを体系的に整理して提示

**コンテンツ構成**: `SKILLS_DATA` のカテゴリごとに表示（Frontend / Backend / Architecture / LLM / AI / Infrastructure / DevOps / Tools。最新は `src/static/constants.ts` を参照）

**実装時の注意**: カテゴリ整理が前提。視覚的に分かりやすい構造が必要

### `/projects` - プロジェクト一覧（`src/pages/projects/index.astro`）
**目的**: 携わったプロジェクトをカード形式で一覧表示する

**コンテンツ構成**: Content Collections の `projects` を `getCollection` で取得。カードに期間・タイトル・概要・タグ・サムネイルを表示し、`/projects/[slug]/` へリンクする。表示順は `id` 昇順。

### `/projects/[slug]` - プロジェクト詳細（`src/pages/projects/[slug].astro`）
**目的**: 1 プロジェクトの詳細（課題・解決策・成果など）を表示する

**実装時の注意**: `getStaticPaths` でコレクションの全エントリから静的生成する。本文は `render()` が返す `<Content />` で描画する。Markdown の子要素は Tailwind の preflight で装飾が消えているため、本文を包む `<div>` に `[&_h2]:...` 形式で指定している（使う要素が増えたら指定を追加するか、`@tailwindcss/typography` の導入を検討する）。

### プロジェクトの追加方法
`src/content/projects/<slug>.md` を追加するだけで、一覧と詳細ページが生成される（ファイル名が URL の slug になる）。
- frontmatter は `src/content.config.ts` のスキーマに従う（`title` / `summary` / `tags` / `techStack` / `term` は必須、`thumbnail` / `thumbnailAlt` は任意）。`term` は自由な書式の文字列（例: `2023-04 〜 2024-03`）。
- `thumbnail` は Markdown からの相対パス（例: `./foo.png`）で書き、画像は同じディレクトリに置く。存在しない場合はビルドエラーになる。
- 本文は自由な Markdown でスキーマの検証対象外。見出しは `## 課題` → `## 解決策` → `## 成果` の順を基本とする。
- 現在の `sample-*` は動作確認用の架空データ。実データを追加する際に差し替える。

## アーキテクチャ

### ルーティング
- **ファイルベースルーティング**: `src/pages/` 内のファイルが自動的にルートになる
- `astro.config.mjs` で `base: '/portfolio'` を設定しているため、内部リンク・静的ファイルは `${import.meta.env.BASE_URL}` を付けて参照する（例: `${import.meta.env.BASE_URL}/skills`）

### レイアウトパターン
- `src/layouts/Layout.astro`: HTML ラッパー（`<head>`、`lang="ja"`、`global.css` の読み込み）
- `src/layouts/BaseLayout.astro`: `Layout` をラップし、ヘッダー（デスクトップ/モバイルナビ）・フッターを提供する。各ページはこれを使い、`<slot />` にコンテンツを注入
- モバイルメニューの開閉は `BaseLayout.astro` 内の `<script>`（`aria-expanded` 切替）で実装

### コンポーネント構造
- すべてのコンポーネントは純粋な Astro（`.astro` ファイル）。現状は `src/components/SectionHeader.astro`
- フロントマター構文: ファイル上部の `---` デリミタ間にコードを記述
- スタイルは Tailwind のユーティリティクラスが基本。コンポーネント固有の CSS は `<style>` タグを使用
- グローバル CSS は `src/styles/global.css`（`@import "tailwindcss";` のみ）

### データ管理
- `src/static/constants.ts`: `SKILLS_DATA`（`Skill` ユニオン型でスキル名を制約）、`EXPERIENCE_DATA`
- `src/types.ts`: `Experience` の型定義
- `src/content.config.ts`: Content Collections の定義（`projects` コレクション。`glob` ローダーと Zod スキーマ）。コンテンツ本体は `src/content/projects/*.md`
- 型は `astro dev` / `astro check` / `astro build` の実行時（または `pnpm astro sync`）に `.astro/types.d.ts` へ生成される。ビルドは不要

### TypeScript 設定
- Astro の **strict プリセット**を使用（`astro/tsconfigs/strict`）
- `.astro/types.d.ts` に型定義が自動生成される（git 管理外）
- 独立した `.ts` ファイルは `src/static/constants.ts`・`src/types.ts`・`src/content.config.ts`

### Lint / Format
- ESLint（flat config: `eslint.config.js`、astro / jsx-a11y / prettier）、Prettier（`.prettierrc`: シングルクォート、`prettier-plugin-astro`、`prettier-plugin-tailwindcss`）
- 対象は `src/**/*.{js,ts,astro}`

### ビルド・デプロイ・CI
- 成果物は `./docs/` に出力され、**コミット対象**（GitHub Pages を `docs/` から配信）。ページ変更後は `pnpm build` を実行して `docs/` を更新する
- `.github/workflows/pull_request.yml`（`main` 向け PR）:
  - `build_check`: `pnpm lint` → `pnpm format:check` → `pnpm build`
  - `tag_check`: `package.json` の `version` が未使用のタグであることを確認。リリース相当の変更では `version` を上げる（`pnpm version minor --no-git-tag-version` など）
- 画像最適化（`astro:assets` の `<Image />`）は `sharp` を使う。pnpm は依存が厳格なため、`sharp` を直接の依存として追加している（未追加だと `pnpm build` が `Could not find Sharp` で失敗する。dev では気づけない）
- Node.js 26.15.0 / pnpm 10.28.0 に固定（`package.json` の `engines`・`mise.toml`・CI の matrix を揃えて更新する）

## デザインシステム

### カラーパレット
プロジェクト全体で統一されたカラーパレットを使用します（TailwindCSS）：

- **Base（背景）**: `gray-50`
  - ページ全体の背景色、カードの背景など
- **Main（メインテキスト）**: `gray-800`
  - 見出し、主要なテキストコンテンツ
- **Accent（アクセント）**: `gray-600`
  - 補助的なテキスト、ボーダー、アイコンなど
  - ホバー時: `gray-700`

**使用例**:
```astro
<main class="bg-gray-50">
  <h1 class="text-gray-800">見出し</h1>
  <p class="text-gray-600">テキスト</p>
  <button class="text-gray-600 hover:text-gray-700">ボタン</button>
</main>
```

## プロジェクトの状態

- **日本語化対応**: コンテンツ（説明文など）は日本語。見出しやラベルなどの UI 要素は英語表記。
- 静的出力のみ（SSR は未設定）
- `.mcp.json` で `astro-docs` MCP サーバー（Astro 公式ドキュメント）を設定済み
- `z/` ディレクトリは AI エージェント専用（`.gitignore` 対象、リポジトリには存在しない場合あり）。複数ステップのタスクは、ここに実行計画を書き出し、ステータスをチェックしながら進める。
- `cline_docs/` ディレクトリは AI エージェント（Cline）の Memory Bank 用（同じく `.gitignore` 対象）。
