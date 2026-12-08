/* =========================================================
   内容配置
   ---------------------------------------------------------
   全站内容都在这个文件里，页面本身不用改。
   现在是「空框架」状态：works / games / timeline 都是空数组，
   页面上会显示占位卡片。等有作品了，照着下面的模板往里加。

   · 名字 / 简介 / 联系方式 / 简历
   · works    作品（视频 + GitHub + B 站）
   · games    小游戏（跳转链接）
   · timeline 第四页的成长时间线
   ========================================================= */

window.SITE = {
  /* ---------------- 基本资料 ---------------- */
  name: "你的名字",
  handle: "YOUR NAME",
  role: "Unity 爱好者 · 独立游戏开发中",
  intro:
    "一句话介绍你自己：你在做什么、喜欢做什么、想找什么样的机会。",
  about: [
    "第一段：你是谁、在学什么、平时把时间花在哪里。",
    "第二段：你在练什么方向（特效 / 小游戏 / 技术美术），最近在琢磨什么。",
    "第三段：一句收尾，欢迎别人来找你聊。"
  ],
  location: "中国 · 你的城市",
  nowDoing: "正在做……",
  status: "开放合作中，欢迎来聊",
  tools: ["Unity", "C#", "VFX Graph", "Shader Graph", "Blender", "Aseprite"],

  /* ---------------- 联系方式 ---------------- */
  email: "",
  /* 简历 PDF：把文件放到 assets/resume.pdf，然后填 "assets/resume.pdf"。
     留空时，页面上会显示一个「简历还没上传」的按钮。 */
  resume: "",
  socials: [
    { label: "Bilibili", short: "B 站", icon: "video", url: "" },
    { label: "GitHub", short: "GitHub", icon: "github", url: "" },
    { label: "itch.io", short: "itch.io", icon: "game", url: "" }
  ],

  /* -------------------------------------------------------
     作品（第二页）
     每一项就是一张作品卡。视频 / 链接都可以先留空。
     video    : 本地视频路径，例如 "assets/videos/wildfire.mp4"
     bilibili : B 站 BV 号或完整链接，例如 "BV1xx411c7mD"
     github   : 仓库地址，例如 "https://github.com/你/项目名"
     cover    : 封面图路径，例如 "assets/covers/wildfire.jpg"（不填则用手绘封面）
     link     : 可选，其他补充链接
     art      : 不填 cover 时使用的手绘封面，可选 fire / portal / rain / ink /
                ocean / candy / paper / mail / store / bubble / star
     ------------------------------------------------------- */
  works: [
    /*
    {
      title: "作品名",
      en: "WORK NAME",
      category: "特效",
      year: "2026",
      duration: "00:18",
      desc: "一两句话讲这个作品做了什么、想解决什么问题。",
      tags: ["Unity", "VFX Graph"],
      art: "fire",
      palette: ["#3B1F2B", "#7A2E2E", "#F5E6C8", "#F2A93B"],
      video: "",
      bilibili: "",
      github: "",
      cover: "",
      link: ""
    }
    */
  ],

  /* -------------------------------------------------------
     小游戏（第三页）
     status : "playable" 可玩 / "wip" 制作中
     url    : 游戏地址（WebGL、itch.io 或下载页）
     github : 可选，源码仓库
     ------------------------------------------------------- */
  games: [
    /*
    {
      title: "游戏名",
      en: "GAME NAME",
      year: "2026",
      desc: "一两句话介绍玩法。",
      tags: ["2D", "解谜"],
      platform: "WebGL",
      status: "playable",
      url: "",
      github: "",
      cover: "",
      art: "paper",
      palette: ["#3B2A22", "#8A573B", "#FBEFD9", "#F2B63C"]
    }
    */
  ],

  /* -------------------------------------------------------
     成长时间线（第四页）
     从早到晚按顺序写，最新的放最后。
     cover : 可选，配图
     link  : 可选，相关链接（作品页 / 仓库 / 文章）
     ------------------------------------------------------- */
  timeline: [
    /*
    {
      year: "2024",
      tag: "起点",
      title: "第一次打开 Unity",
      desc: "发生了什么、学到了什么、卡在哪里。",
      cover: "",
      link: ""
    }
    */
  ]
};
