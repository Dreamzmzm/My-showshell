把 Unity 导出的特效视频放在这个文件夹。

推荐格式：
- MP4（H.264 编码）
- 1920×1080 或 1280×720
- 10–20 Mbps 左右，单个文件尽量控制在 20 MB 以内

然后在 js/config.js 的 works 数组里填写：
  video: "assets/videos/你的文件名.mp4"

较大的视频更建议上传 B 站，再填写：
  bilibili: "BV1xxxxxxxxx"
