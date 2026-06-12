# 黄琦 / 77 个人网站素材整理包

这个文件夹已按网站开发使用方式整理好，可直接放进 React + Vite 项目中使用。

## 推荐放置方式

把本包里的 `public/assets` 文件夹复制到你的网站项目根目录下，最终结构应类似：

```text
huangqi-portfolio-site/
  public/
    assets/
      profile/
      cases/
      capabilities/
      icons/
      pdf/
      source-pages/
  src/
  package.json
```

把 `data/cases.ts` 复制到项目的 `src/data/cases.ts`，用于统一管理案例数据和图片路径。

## 文件夹说明

- `public/assets/profile/`：首页和联系区可用的手绘元素、风格参考图。
- `public/assets/cases/`：6 个核心案例，每个案例包含 `cover.jpg` 和若干详情图。
- `public/assets/capabilities/`：四大能力对应的参考页。
- `public/assets/source-pages/`：PDF 全部 18 页的图片版本，方便后续继续裁剪或替换。
- `public/assets/pdf/`：原始作品集 PDF，可用于“下载作品集 PDF”按钮。
- `data/cases.ts`：可直接给 Codex / React 项目使用的案例数据。
- `assets-manifest.json`：素材清单。
- `site-copy.md`：网站核心文案。

## 给 Codex 的提示

请使用 `src/data/cases.ts` 中的 `cases` 和 `capabilities` 数据渲染网站的 Capabilities & Cases 版块。图片路径以 `/assets/...` 开头，对应 Vite 项目中的 `public/assets` 目录。

桌面端：hover 到能力卡片时出现案例缩略图；点击案例打开 Modal。  
手机端：直接展示案例缩略图，点击打开 Modal。

## 案例映射

1. `anker-anxincharge`：Anker 安心充，对应产品概念。
2. `soundcore-feiyue`：soundcore 飞跃，对应产品概念。
3. `soundcore-liangbo`：soundcore × 梁博，对应创意策划 / 内容统筹。
4. `anker-new-year-film`：Anker 2021 新年片，对应创意策划。
5. `anker-wanghedi`：Anker × 王鹤棣，对应内容统筹。
6. `anker-detail-optimization`：Anker 详情页转化率提升，对应 SOP 流程优化。

## 注意

当前图片主要是从 PDF 页面中整理和裁切出来的第一版网站素材，适合先搭建网站结构和交互。后续如果有更高清的项目原图，可以直接替换同名文件，代码路径不用改。
