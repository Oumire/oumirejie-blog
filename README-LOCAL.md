# Oumirejie's Blog — Hexo 本地新站（未部署）

2026-12-30 本地搭建完成，**尚未部署、未改 DNS、现有 Blogger 博客未动**。

## 技术栈

- Hexo 8.1.2（Node v24 / npm 10）
- 主题：hexo-theme-butterfly 5.7.3
- 插件：hexo-generator-sitemap 3.0.1、hexo-generator-searchdb 1.5.0（本地搜索）、
  hexo-generator-feed 4.0.0（Atom）、hexo-wordcount 6.0.1、hexo-generator-alias 1.0.0（旧 URL 重定向）
  及 Hexo 自带 archive/category/tag/index 生成器

## 关键文件

| 路径 | 说明 |
|---|---|
| `_config.yml` | 站点配置：标题/副标题/描述、zh-CN、Asia/Shanghai、url、permalink、sitemap/search/feed |
| `_config.butterfly.yml` | Butterfly 主题配置：菜单、社交占位、打字机副标题、深色模式、GA、主题色、注入 |
| `source/_posts/welcome.md` | 欢迎文章（年终开启型），含旧 Blogger URL alias |
| `source/_posts/coming-*.md` | 大学日常/旅行/美食三个「栏目筹备中」占位帖（让分类页存在，可删可改） |
| `source/about/index.md` | 关于我 |
| `source/essay/index.md` + `source/_data/shuoshuo.yml` | 说说页与动态数据 |
| `source/link/index.md` + `source/_data/link.yml` | 友链页与友链数据（枫与凛、LemonPig） |
| `source/album/index.md` | 相册页（占位） |
| `source/categories/`、`source/tags/` | 分类/标签总览页 |
| `source/img/` | favicon.png / avatar.png（奶油底深蓝 O+新芽）、top.jpg / cover.jpg（自制海天图） |
| `source/css/custom.css`、`source/js/petals.js` | 蓝青+奶油配色、轻量飘落粒子（尊重 reduced-motion） |
| `public/` | `hexo generate` 产物（43 个文件，约 1.4MB） |

## URL 设计

- permalink：`:year/:month/:title/`，如欢迎文章 `/2026/12/welcome/`
- 旧 Blogger 文章 `/2026/12/ourirejies-blog.html` 通过 alias 生成重定向页跳到新 URL，SEO 权重可继承

## 构建与预览

```bash
cd ~/workspace/oumirejie-hexo
npm install        # 首次/换机器时
npx hexo clean
npx hexo generate  # 产物在 public/
npx hexo server -p 4000   # 本地预览 http://localhost:4000
```

写新文章：在 `source/_posts/` 新建 Markdown，front-matter 写 title/date/categories/tags/cover。
发说说：往 `source/_data/shuoshuo.yml` 追加一条（author/avatar/date/content）。

## 已配置

- 菜单：首页 / 分类（生活随记·大学日常·旅行·美食）/ 标签 / 归档 / 说说 / 相册 / 友链 / 关于
- 首页大图 + 打字机副标题、文章大图封面卡（index_layout 4）、侧边栏作者卡/公告/分类/标签/归档/站点信息
- 深色模式切换、PJAX、本地搜索、字数统计、飘落粒子
- SEO：sitemap.xml、atom.xml、OpenGraph（主题自带）、站点描述
- Google Analytics：G-X89JJB5X4F（已写入 Butterfly 配置，首页 HTML 已验证包含）

## 待办（部署前后）

1. **社交链接待填**：GitHub / X / LinkedIn 在 `_config.butterfly.yml` 的 `social:` 里暂为 `#`，用户提供主页后替换，不要编造。
2. **评论系统**：暂未启用。部署后接 Waline（需部署 Waline 服务端，如 Vercel + LeanCloud/Neon），在 Butterfly `comments.use: Waline` 并填 serverURL。
3. **部署**：推荐 Cloudflare Pages 或 GitHub Pages 托管 `public/`（或连接 Git 仓库自动构建：build command `npx hexo generate`，output `public`）。
4. **DNS 切换**：部署验证无误后，在 OLA.CV 把 www 的 CNAME 改到托管商目标，根域名按托管商要求加 A/ALIAS 或重定向到 www；切换前保留 Blogger 原记录截图以便回滚。注意：现有 Blogger 的两条 CNAME 和四条 A 记录在切换时才动。
5. **切换后**：Search Console 重新提交 sitemap.xml；确认 GA 实时数据；旧文章 alias 重定向抽查。
6. 占位帖（coming-*.md）有真实文章后可删除；相册页补照片；头像目前用 favicon 图，可换真人/吉祥物图。
