# 引擎规格总览

> 这一组是引擎的规范原文——回答「引擎按什么规则运转」。想先学怎么用，从 [操作手册](/guide/) 开始。

## 规格文档

| 文档 | 内容 |
|------|------|
| [流水线定义](./pipeline-definition.md) | 阶段定义 / 门控语义 / 启动模式判定算法 / INDEX schema / 状态更新协议 |
| [Profile 契约](./profile-spec.md) | Profile manifest schema / 槽位绑定 / 激活机制 / 规则分层 / check 门禁 |
| [接入指南](./extension-guide.md) | 新项目七步 / 知识库编写规范 / slots 指引 / 新栈契约 / 历史恢复 |
| [执行方式适配](./workflow-adapter.md) | 工作流与多代理：能力探测、选择协议、ZCode / DSH 工作流轨、多代理轨 |
| [/profile 命令规格](./profile-command-spec.md) | /profile 命令完整规格（命令全文 / 骨架清单 / 激活序列 / mounts schema） |
| [发版规定](./releasing.md) | 引擎仓两条版本线、发版检查清单与失败恢复 |

## 相关入口

- [操作手册](/guide/)：面向使用者与维护者的 8 章手册（怎么用）
- [技术栈一览](/stacks)：来自独立栈仓 `ai-project-engine-stacks` 的 15 个官方/社区技术栈规范包
- [GitHub 仓库](https://github.com/xyztony999/ai-project-engine)：源码、状态索引与设计归档
