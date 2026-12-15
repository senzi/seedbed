# 芥子

一念为种，万象由生。

[seed.closeai.moe](https://seed.closeai.moe) 收录种子提示词。读完一颗种子，复制到 AI 对话中，从自己的需求出发继续探索。

## 本地运行

使用 Node.js 24，在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

修改内容后重启预览。单独执行 `npm run build` 可生成静态站点到 `dist/`。

## 维护与发布

- 在 [seeds.json](seeds.json) 维护理念和种子。新增条目、绘制图标及验收方法见 [AGENTS.md](AGENTS.md)。
- 运行 `npx wrangler login` 登录 Cloudflare，执行 `npm run deploy` 构建并发布。Worker 名称与域名见 [wrangler.jsonc](wrangler.jsonc)。
