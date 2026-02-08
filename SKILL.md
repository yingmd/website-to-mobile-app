---
name: PakePlus Mobile App Packager
description: 将任意网站、HTML、Vue、React 等项目封装成轻量级（小于 5M）多端桌面应用和手机应用，支持 Android 和 iOS。使用 Rust Tauri 构建，比 Electron 更小更快。
---

# PakePlus Mobile App Packager

## 概述

PakePlus 是一个强大的工具，可将任意网站、HTML、Vue、React 等项目封装成轻量级（小于 5M）多端桌面应用和手机应用，支持 Android 和 iOS。它基于 Rust Tauri 构建，比 Electron 更小更快。

## 核心功能

- 📱 支持 Android 和 iOS 移动应用封装
- 💎 体积小巧，小于 5M，比 Electron 小约 20 倍
- 🚀 基于 Rust Tauri 构建，启动速度快约 10 倍
- 📦 内置丰富功能，支持快捷键、沉浸式窗口和极简定制
- 🌐 支持静态文件打包，可直接拖入 Vue/React 编译后的 dist 文件夹
- 🔧 支持本地打包，无需安装复杂依赖
- 🛠 支持在 JS 脚本中调用系统级 API，如下载文件/执行命令/打开新窗口等
- 🐞 支持调试模式，方便在预览或发布过程中发现和消除错误

## 应用场景

1. 将现有网站快速转化为移动应用，提升用户体验
2. 将 Vue/React 项目封装为桌面应用，无需购买服务器
3. 将 Cocos 游戏或 Unity 项目构建为跨平台客户端
4. 隐藏网站地址，防止随意分享或爬虫抓取内容
5. 为公司内部平台创建专用客户端，限制访问
6. 通过注入 JS 实现自动化和自定义功能
7. 通过 JS 屏蔽网站广告

## 使用指南

### 方法一：使用本地打包（推荐）

1. **下载 PacBao 客户端**
   - 从 [GitHub 发布页](https://github.com/Sjj1024/PakePlus/releases) 下载最新版本
   - 双击安装并运行应用

2. **创建新项目**
   - 打开 PacBao 应用
   - 选择「本地打包」选项
   - 点击「创建新项目」

3. **配置项目**
   - **项目名称**：输入应用名称
   - **网站地址**：输入要封装的网站 URL
   - **应用图标**：可选，上传应用图标
   - **窗口设置**：根据需要配置窗口大小和行为
   - **自定义 JS**：可选，输入要注入的自定义 JavaScript 代码

4. **开始打包**
   - 点击「开始打包」按钮
   - 等待打包完成（约 30 秒）
   - 打包完成后，应用会自动生成并保存到指定位置

### 方法二：使用 GitHub Token 打包

1. **获取 GitHub Token**
   - 登录 GitHub 账号
   - 进入「Settings」→「Developer settings」→「Personal access tokens」
   - 点击「Generate new token」
   - 选择必要的权限：
     - `repo`：用于 Fork 模板仓库
     - `actions`：用于管理 GitHub Actions
   - 生成并复制 Token

2. **配置 PacBao**
   - 打开 PacBao 应用
   - 在设置中粘贴 GitHub Token
   - 点击「验证 Token」

3. **创建并配置项目**
   - 点击「创建新项目」
   - 填写项目信息（同本地打包）
   - 选择「使用 GitHub Actions 打包」

4. **开始打包**
   - 点击「开始打包」按钮
   - 等待 GitHub Actions 完成打包（约几分钟）
   - 打包完成后，可在 GitHub 仓库中下载构建结果

## 高级功能

### 静态文件打包

1. **准备静态文件**
   - 编译 Vue/React 项目，生成 dist 文件夹
   - 或准备好 HTML 文件和相关资源

2. **配置打包**
   - 在 PacBao 应用中选择「静态文件打包」
   - 选择编译后的 dist 文件夹或 index.html 文件
   - 填写其他项目信息

3. **开始打包**
   - 点击「开始打包」按钮
   - 等待打包完成

### 自定义 JavaScript 注入

通过注入自定义 JS 代码，可以实现以下功能：

- 屏蔽网站广告
- 自动登录
- 自定义界面
- 实现自动化操作

**示例：屏蔽广告**

```javascript
// 屏蔽广告元素
setInterval(() => {
  const ads = document.querySelectorAll('.ad, .advertisement, .adsense');
  ads.forEach(ad => ad.remove());
}, 1000);
```

**示例：自动登录**

```javascript
// 自动填充登录表单
window.addEventListener('load', () => {
  const usernameInput = document.querySelector('input[name="username"]');
  const passwordInput = document.querySelector('input[name="password"]');
  const loginButton = document.querySelector('button[type="submit"]');
  
  if (usernameInput && passwordInput && loginButton) {
    usernameInput.value = 'your_username';
    passwordInput.value = 'your_password';
    // 登录按钮点击
    // loginButton.click();
  }
});
```

## 注意事项

1. **合法性**：请合法使用本工具，不要用于打包非法软件
2. **GitHub Token**：使用 GitHub Token 打包时，会自动为项目点赞，编译结果会被统计以改进项目
3. **存储**：使用 GitHub Token 打包的资源会存储在您自己的 GitHub 开源仓库中，任何人都可以查看
4. **用途**：打包仅用于个人使用，不应传播或用于商业目的
5. **依赖**：本地打包无需安装复杂依赖，操作简单方便

## 常见问题

### 打包失败怎么办？

- 检查网络连接
- 确保网站地址可访问
- 检查 GitHub Token 权限是否正确
- 尝试使用本地打包方式

### 应用启动后白屏怎么办？

- 检查网站地址是否正确
- 检查网络连接
- 尝试添加自定义 JS 代码，延迟加载或处理重定向

### 如何定制应用图标？

- 在项目配置中上传 PNG 格式的图标文件
- 建议图标尺寸为 512x512 像素

## 技术细节

### 构建原理

PakePlus 使用以下技术栈：

- **前端**：HTML、CSS、JavaScript
- **后端**：Rust、Tauri
- **移动应用**：使用原生框架打包 Android 和 iOS 应用

### 性能优势

- **体积小**：小于 5M，比 Electron 小约 20 倍
- **启动快**：基于 Rust 构建，启动速度快约 10 倍
- **资源占用低**：内存和 CPU 占用明显低于 Electron 应用

## 相关资源

- **官方网站**：[PacBao Web](https://ppofficial.netlify.app)
- **使用指南**：[PacBao Guide](https://ppofficial.netlify.app/guide)
- **GitHub 仓库**：[Sjj1024/PakePlus](https://github.com/Sjj1024/PakePlus)
- **发布页**：[GitHub Releases](https://github.com/Sjj1024/PakePlus/releases)

## 技术支持

如果遇到任何问题，欢迎加入技术社区寻求帮助。

- **GitHub Issues**：[提交问题](https://github.com/Sjj1024/PakePlus/issues)
- **Discord**：技术社区（待补充）

## 许可证

PakePlus 是一个 MIT 许可的开源项目，其持续开发完全由这些出色的支持者支持。如果您想加入他们，请考虑赞助 PakePlus 的开发。