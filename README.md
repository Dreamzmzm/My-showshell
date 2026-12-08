# 你的名字 · 手绘涂鸦个人站

一个四页的静态个人网站，用来放 Unity 作品、小游戏和成长记录。

- `index.html` — 首页 / 个人信息
- `works.html` — 作品页（点封面看视频，附 GitHub / B 站链接）
- `games.html` — 游戏页（介绍 + 试玩链接）
- `end.html` — 旅程页（成长时间线 + 联系方式 + 简历）

整体是手绘、纸张、胶带和便签的剪贴簿风格。没有外部依赖，双击 `index.html` 就能打开。

---

## 现在是「空框架」

`js/config.js` 里的 `works` / `games` / `timeline` 都是空数组，
页面上会显示虚线占位卡片，提示这一格还空着。
有作品之后，照着 `config.js` 里的注释模板往数组里加一项，页面自动长出卡片，
筛选按钮、计数、时间线节点都不需要另外配置。

---

## 1. 改内容只动一个文件

所有名字、简介、作品、游戏、时间线都集中在：

```text
js/config.js
```

```js
name: "你的名字",
role: "Unity 爱好者 · 独立游戏开发中",
intro: "……",
about: ["第一段……", "第二段……"],
location: "中国 · 你的城市",
nowDoing: "正在做……",
status: "开放合作中",
email: "hello@yourname.com",
resume: "assets/resume.pdf",   // 留空则显示「简历还没上传」
```

社交按钮在 `socials` 里，填上 `url` 就是可点击的新标签页链接；留空时点击会弹一句提示：

```js
socials: [
  { label: "Bilibili", short: "B 站", icon: "video", url: "https://space.bilibili.com/你的ID" },
  { label: "GitHub", short: "GitHub", icon: "github", url: "https://github.com/你的ID" },
  { label: "itch.io", short: "itch.io", icon: "game", url: "https://你的名字.itch.io" }
]
```

---

## 2. 换头像

直接替换 `assets/avatar.svg`（保留文件名即可）。
也可以换成 `avatar.jpg`，然后改 `index.html` 里的 `<img src="assets/avatar.svg">`。
建议 4:5 竖图，拍立得会更好看。

---

## 3. 添加作品（第二页）

`config.js` 的 `works` 数组，一项一张卡片：

```js
{
  title: "作品名",
  en: "WORK NAME",
  category: "特效",          // 同名 category 自动汇总成筛选按钮
  year: "2026",
  duration: "00:18",
  desc: "一两句话介绍。",
  tags: ["Unity", "VFX Graph"],
  art: "fire",               // 不填 cover 时用的手绘封面
  palette: ["#3B1F2B", "#7A2E2E", "#F5E6C8", "#F2A93B"],
  video: "assets/videos/xxx.mp4",   // 本地视频
  bilibili: "BV1xx411c7mD",        // 或者 B 站 BV 号（贴完整链接也行）
  github: "https://github.com/你/项目名",
  cover: "",                 // 自定义封面图，16:10 最佳
  link: ""                   // 可选，其他补充链接
}
```

点开卡片弹窗里，底部会按填了的内容显示按钮：**GitHub 仓库**（主按钮）、**去 B 站看**、**更多细节**。
视频优先级：本地 `video` > B 站嵌入 > 只有封面。
三个视频字段都空时，弹窗里显示「视频还没放上来」。

`art` 可选值：`fire` / `portal` / `rain` / `ink` / `ocean` / `candy` / `paper` / `mail` / `store` / `bubble` / `star`

封面建议放 `assets/covers/`，视频放 `assets/videos/`。

---

## 4. 添加小游戏（第三页）

`config.js` 的 `games` 数组：

```js
{
  title: "游戏名",
  en: "GAME NAME",
  year: "2026",
  desc: "一两句话介绍玩法。",
  tags: ["2D", "解谜"],
  platform: "WebGL",
  status: "playable",        // playable 可玩 / wip 制作中
  url: "https://你的游戏地址",  // 试玩链接
  github: "",                // 可选，源码仓库
  cover: "",
  art: "paper",
  palette: ["#3B2A22", "#8A573B", "#FBEFD9", "#F2B63C"]
}
```

- 第一项会自动变成大号推荐卡。
- 填了 `github` 会多一个「源码」按钮。

---

## 5. 成长时间线（第四页）

`config.js` 的 `timeline` 数组，从早到晚写：

```js
{
  year: "2024",
  tag: "起点",               // 小标签，可选
  title: "第一次打开 Unity",
  desc: "发生了什么、学到了什么、卡在哪里。",
  cover: "",                 // 可选配图
  link: "",                  // 可选链接
  linkLabel: "看看相关的东西" // 可选，链接文字
}
```

页面下方是明信片联系方式和简历下载按钮，邮箱填在 `email`，简历填在 `resume`。

---

## 6. 本地预览

### 最省事：双击 `启动网站.bat`

自动开本地服务器并打开浏览器，浏览完关掉黑色命令行窗口即可。

### 或者直接双击 `index.html`

普通浏览够用。但要用 B 站嵌入播放器，建议用上面的本地服务器方式。

### 手动启动

```bash
cd "D:/my showrell"
python -m http.server 8000
```

然后打开 <http://localhost:8000/>。

---

## 7. 部署

纯静态站，拖到任何静态托管都行：GitHub Pages / Cloudflare Pages / Netlify / Vercel / 自己的服务器。
上传时保持目录结构不变。作品视频较大的话，建议传到 B 站再用 `bilibili` 字段嵌入，网页会轻很多。

---

## 8. 想改风格

主要视觉变量在 `css/style.css` 最上方：

```css
:root {
  --paper: #f8f1df;   /* 纸张底色 */
  --ink: #2b2721;     /* 墨色 */
  --red: #c23f2a;     /* 手写批注红 */
  --yellow: #f2b63c;  /* 荧光笔黄 */
  --font-hand: ...;   /* 标题字 */
}
```

标题优先用系统里的手写字体（Ink Free / Segoe Print / 楷体）。想更统一的话，可以找一款中文手写字体转成 `woff2` 用 `@font-face` 引入。

---

## 9. 文件结构

```text
.
├── index.html
├── works.html
├── games.html
├── end.html
├── css/
│   └── style.css
├── js/
│   ├── config.js     ← 主要改这里
│   └── site.js
└── assets/
    ├── avatar.svg
    ├── favicon.svg
    ├── videos/       ← 放本地 MP4
    └── covers/       ← 放自定义封面
```

祝你玩得开心，记得给作品留一点空白和呼吸感。
