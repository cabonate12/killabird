# 杀死一只歌唱的飞鸟

[浏览网站](https://killabird.pages.dev/) · [公开数据与档案](https://killabird.pages.dev/datasets.html) · [视频](https://killabird.pages.dev/films.html)

本项目按时间整理 2026 年 12 月 14 日至 15 日围绕许飞、厉娜的公开讨论。主样本包含 4,641 条发言，来自 2,898 个平台账号。前情与补充检索另列。转发、评论、截图与原帖的证据性质不同。样本中的首见时间不能代表全网首发时间。

## 复核

- [主时间线](public/records.csv)与[记录数据](public/events.json)按平台记录去重。账号编号仅用于本项目，不跨平台合并。
- [采集范围](public/coverage.json)、[调用统计](public/methodCounts.json)、[分类依据](public/decisions.json)和[历史发言统计](public/cohort-totals.json)说明样本范围和分类口径。
- [发言关系](public/relations.json)、[截图与复本](public/proofs/)和[编辑记录](public/versions/)可用于复核。部分材料为网友转载，部分由接口记录重新排版，页面分别标注。
- [脱敏采集档案](archive/)包含 3,206 个接口请求的记录及 278 份补充来源。运行 `python3 archive/verify.py` 可核对主样本与来源。原始回包、登录资料和私有研究缓存保留在本地。请勿利用公开记录骚扰发言者。

## 本地运行

使用 Node.js 22.12 或更高的兼容版本。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

构建产物为纯静态的 `dist/` 目录，包含页面、数据、图片和音视频。使用 Wrangler 直接上传即可，无需后端、数据库、Pages Functions 或运行时密钥。

```sh
npx wrangler pages deploy dist --project-name killabird --branch main
```

测试使用 Python、Playwright 和 Chromium。已包含成片，普通构建无需重新渲染。若需在 Linux 下重建短片，另需 FFmpeg 与中文字体。

```sh
python -m playwright install chromium
python test.py
python film/cut.py stills
python film/cut.py
```

第三方帖文与配图的权利归原权利人。字体许可见 [OFL.txt](public/OFL.txt)。
