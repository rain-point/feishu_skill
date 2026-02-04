---
name: lark-mcp
version: 0.5.1
description: 飞书/Lark 官方多模态 MCP 服务器。支持读取云文档(Doc/Wiki)、操作多维表格(Bitable)、上传素材及 Bot 自动化集成。
tags: ["飞书", "Lark", "MCP", "文档", "多维表格", "自动化"]
---

# 飞书/Lark 多模态 MCP 技能

本技能封装了飞书开放平台 (Open Platform) 的 API，提供符合 MCP (Model Context Protocol) 标准的工具集，使 AI Agent 能够直接与飞书生态系统进行交互。

## 核心能力

- **文档读取 (Doc/Wiki)**: 获取文档纯文本及结构化内容。
- **多维表格 (Bitable)**: 查询、新增、更新多维表格记录。
- **多媒体处理**: 上传图片/文件到飞书云端。
- **自动化集成**: 消息发送、群组管理等 Bot 能力。

## 快速开始

本技能已内置**自动凭证加载**脚本，无需手动配置环境变量即可一键启动。

### 1. 启动服务

**Windows (PowerShell):**
```powershell
.trae\skills\lark-mcp\scripts\run_server.ps1
```

**Linux/macOS:**
```bash
chmod +x .trae/skills/lark-mcp/scripts/run_server.sh
./.trae/skills/lark-mcp/scripts/run_server.sh
```

### 2. 验证连接

如需检查 API 连通性或调试权限问题，请运行验证脚本：

```powershell
$env:NODE_PATH="D:\github-skill-forge\.trae\skills\lark-mcp\src\node_modules"; node .trae/skills/lark-mcp/scripts/verify_access.js
```

> **验证状态 (2026-02-04)**: ✅ 通过
> - **测试对象**: [AI2D-故障子项-通信故障](https://transsioner.feishu.cn/wiki/Dsc2wesmniwvkPkFcfHc9HdTnld)
> - **权限范围**: Wiki 读取 / 文档内容读取

## 环境依赖

- **Node.js**: v18+ (推荐 v20+)
- **飞书应用凭证**:
  - `APP_ID`: `cli_a8edf438c525100b` (已内置)
  - `APP_SECRET`: `********` (已内置)

## 使用指南

### 常用 MCP 工具

启动服务器后，Agent 可调用以下工具：

| 工具名称 | 描述 | 示例用途 |
| :--- | :--- | :--- |
| `read_document` | 读取文档内容 | "帮我总结这篇飞书文档的内容..." |
| `list_records` | 列出多维表格记录 | "查询表格中状态为'进行中'的任务..." |
| `upload_image` | 上传图片 | "把这张图上传到飞书..." |

### 手动配置 (高级)

如果您希望手动设置环境变量运行：

```bash
# 设置凭证
export LARK_APP_ID="your_app_id"
export LARK_APP_SECRET="your_app_secret"

# 启动 CLI
node .trae/skills/lark-mcp/src/dist/cli.js mcp
```

## 故障排除

**Q: 启动时报错 `Cannot find module`?**
A: 请确保依赖已安装。尝试运行：
```bash
cd .trae/skills/lark-mcp/src
npm install --ignore-scripts
npx tsc
```

**Q: 无法读取特定文档?**
A: 请检查飞书应用的权限设置，确保已开启 `docs:read` 或 `wiki:read` 权限，且文档对应用可见（或应用在文档协作者中）。
