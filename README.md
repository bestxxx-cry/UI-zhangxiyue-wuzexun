# Playhandoff 运动员训练工作流网页原型 — 归档说明

> 生成时间：2026-12-11
> 目标仓库：`bestxxx-cry/UI-zhangxiyue-wuzexun`（Public，默认分支 `main`）
> 协作者：`EliainGoth`（已发出邀请，等待接受）
> 当前状态：GitHub MCP 连接为只读，建仓 / 写文件 / fork 均返回 403，故需手动上传本文件夹内容。

## 仓库内容规划

```
UI-zhangxiyue-wuzexun/
├── README.md                                ← 本文件
├── 任务清单-Playhandoff网页.md                ← 哪里要改 / 哪里不改
├── athlete-flow-runway-261210初始版.html      ← 初始版原始备份
├── athlete-flow-runway-261211v1.html          ← v1：导航栏加日期
├── athlete-flow-runway-261211v2.html          ← v2：15 条动态横线＋放大（废弃方向）
├── athlete-flow-runway-261211v3.html          ← v3：凸起折叠＋4 条线（方向不对）
├── athlete-flow-runway-261211v4.html          ← v4：二维内凹＋文字透视＋横线反向（当前版，未验收）
└── tools/
    └── rebuild_versions.js                   ← 历史版本重建脚本
```

## 版本说明

| 版本 | 内容 | 状态 |
|---|---|---|
| 261210 初始版 | 电光蓝跑道原始版本 | 原始备份，未改动 |
| 261211v1 | 加导航栏日期 | 完成 |
| 261211v2 | 传送带首版：15 条动态横线，仍带随页面放大效果 | 已废弃的方向 |
| 261211v3 | 顶部凸起折叠＋4 条履带线，去掉放大 | 方向不对，已废弃 |
| 261211v4 | 二维内凹曲线＋文字透视＋横线反向 | 当前工作版，未通过验收 |

> v1–v3 是依据对话记录**重建**的中间版本，不是当时的原始快照。
> v4 与本地当前文件 `athlete-flow-runway.html` 逐字节一致。

## 最简上传步骤

1. 打开仓库：<https://github.com/bestxxx-cry/UI-zhangxiyue-wuzexun>
2. 点 `Add file` → `Upload files`
3. 把本文件夹里的 **全部 8 个条目**（含 `tools/` 子文件夹）拖进去
4. Commit message 填：`Archive Playhandoff runway prototype versions and task list`
5. 点 `Commit changes`

## 任务清单要点

- **强制保留**：底部滚轴、文字跟随鼠标视差、现有字体与颜色、导航栏日期、六页工作流结构
- **最高优先级（未解决）**：跑道要做成「整个页面顶部沿屏幕纵深内凹」的三维效果 + 传送带式表面滚动 + 字体透视 + 横线方向按演示修正；不要二维凹线、不要凸起折叠、不要密集横线、不要随页面放大
- 待办第 3～7 项：daily check 加摄像头 / agent 实时数据流＋code 窗口 / 新用户确认页复制 todolist / 登录板块 / Playhandoff intro 与首访逻辑

详细逐条要求见 `任务清单-Playhandoff网页.md`。

## 恢复自动写入（可选）

若要让我以后直接建仓、上传、加协作者，需要在 WorkBuddy 中重新授权 GitHub 连接器并勾选仓库读写（repo）权限。当前只读授权下所有写操作均返回 403。
