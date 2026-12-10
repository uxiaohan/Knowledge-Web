<div align="center">

# 知识库导航 · Knowledge-Web

**聚合各类技能、职场、考证与兴趣资源，支持检索与一键直达**

纯静态 · 零依赖 · 一个 JSON 驱动全站

### [🔗 在线预览 · knowledge.vvhan.com](https://knowledge.vvhan.com)

[![知识库导航](https://img.shields.io/badge/在线预览-点击浏览-6366f1?style=for-the-badge&logo=cloudflare&logoColor=white)](https://knowledge.vvhan.com)

</div>

---

## 简介

这是一个由 AI 辅助整理、纯静态渲染的资源导航站。全部内容由一份 `catalog.json` 驱动：8 个一级分类、28 个二级分类、297 条资源条目，通过卡片网格 + 实时搜索 + 深浅色主题呈现。

站点没有后端、没有构建步骤、没有运行时依赖。`index.html` + `app.js` + `style.css` + `catalog.json` 四个文件放进任意静态托管即可上线。

> 仓库内的 `catalog.json` 是线上站点的完整数据：8 个一级分类、28 个二级分类、297 条资源，链接原样保留。换成自己的数据只需改这一个文件。

## 特性

| 能力 | 实现 |
|---|---|
| 卡片网格 | CSS Grid，`auto-fit` 断点 1/2/3/4 列 |
| 实时搜索 | 输入即过滤卡片，空结果的分类自动隐藏 |
| 深浅色主题 | `html[data-theme]` + 40 余个 CSS 变量，一键切换无闪烁 |
| 侧栏导航 | 一级分类 + 可展开的二级子分类，移动端抽屉式 |
| 图标系统 | 单文件 SVG Sprite（`<use>` 引用），506 个图标零请求开销 |
| 动效 | 极光背景、卡片扫光、渐变描边，全部 `prefers-reduced-motion` 降级 |

## 技术栈

- **HTML** — 语义化骨架，分类 section 由数据填充
- **Tailwind CSS v4** — 编译产物 `style.css`（含 `@property` / `@layer` 新语法）
- **原生 JS** — 无框架、无打包器，`app.js` 5238 字节
- **Inter** — 可变字体，7 个 unicode-range 分片按需加载

## 目录结构

```
.
├── index.html        # 页面骨架 + 侧栏导航
├── app.js            # 渲染 / 搜索 / 主题 / 侧栏交互
├── style.css         # Tailwind v4 编译产物 + 主题变量
├── catalog.json      # 全站数据（meta + data）
├── svg-sprite.svg    # 图标 Sprite
└── media/            # Inter 字体分片
```

## 快速开始

```bash
git clone https://github.com/uxiaohan/Knowledge-Web.git
cd Knowledge-Web
python3 -m http.server 8080
# 打开 http://localhost:8080
```

> `catalog.json` 走 `fetch`，必须用 HTTP 服务打开，`file://` 直接双击会被 CORS 拦截。

## 数据格式

```jsonc
{
  "meta": {
    // 图标元数据：key 为资源名称，决定卡片图标与渐变
    "公务员考试": { "icon": "palace", "grad": "from-amber-400 to-purple-500" }
  },
  "data": {
    "count": 297,
    "categories": [
      {
        "name": "职业证考",
        "icon": "🎓",
        "count": 6,
        "subs": [
          {
            "name": "职业证考",
            "items": [
              {
                "name": "公务员考试",      // 卡片标题
                "desc": "超全公考资源包",  // 卡片描述（两行截断）
                "cat": "certifications",  // 埋点用的分类标识
                "url": "https://example.com/xxx"  // 留空则渲染为不可点击的占位卡片
              }
            ]
          }
        ]
      }
    ]
  }
}
```

字段约定：

| 字段 | 说明 |
|---|---|
| `meta[].icon` | 对应 `svg-sprite.svg` 里的 `<symbol id>` |
| `meta[].grad` | Tailwind 渐变 class，决定图标底色 |
| `url` | 资源跳转地址；空字符串会降级为不可点击的占位卡片（`data-pending`） |
| `count` | 仅用于页面角标展示，不参与渲染逻辑 |

## 添加资源

1. 在目标二级分类的 `items` 里追加一条 `{ name, desc, cat, url }`
2. 在 `meta` 里补一条同名 key 的 `{ icon, grad }`（不补会走默认绿色的 `book1` 图标）
3. 同步该二级分类与其上级一级分类的 `count`

## 部署

**Cloudflare Pages**

```bash
npx wrangler pages deploy . --project-name=knowledge
```

**其他**：Vercel、Netlify、GitHub Pages、Nginx、对象存储静态托管，把四个文件和 `media/` 目录原样上传即可。无环境变量、无构建命令（Build command 留空，Output directory 填 `/`）。

## 说明

- 本站仅做链接聚合与检索，不存储、不代理任何第三方内容
- 图标来自 [Tabler Icons](https://tabler.io/icons)，字体为 Inter（OFL）

## License

[MIT](LICENSE)
