import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // src/content/projects/ 配下の Markdown を 1 ファイル = 1 エントリとして読み込む
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  // frontmatter の形。ビルド時に検証され、違反するとエラーになる
  // 関数形式にすると image() ヘルパーを受け取れる
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      tags: z.array(z.string()),
      techStack: z.array(z.string()),
      // 「2024年春」「2023-04 〜 2024-03」「2024 - Present」のような自由な書き方を許すため string
      term: z.string(),
      // 相対パス（例: ./sample-a.png）を書くと、存在チェックされ画像メタデータに変換される
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
    }),
});

// ここで export したものだけが getCollection('projects') で取得できる
export const collections = { projects };
