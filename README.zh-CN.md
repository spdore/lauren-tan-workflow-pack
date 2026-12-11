# Lauren Tan 可信开发工作流包

[English](README.md)

一套面向编码 agent 的工作流，包含三个技能和一组仓库模板。它参考 Lauren Tan 的工程实践，强调小范围 PR、可复跑的验证，以及用自动化检查拦住反复出现的问题。

## 技能

| 技能 | 适用场景 |
| --- | --- |
| [`bootstrap-foundation`](skills/bootstrap-foundation/SKILL.md) | 补齐一键验证命令、仓库规则、纠错台账、功能地图和 PR 模板。 |
| [`correct-to-gate`](skills/correct-to-gate/SKILL.md) | 把审查打回或反复出现的问题变成自动化检查，并验证它能拦住原来的错误。 |
| [`independent-review`](skills/independent-review/SKILL.md) | 由独立复验者重新运行验证，亲自走一遍受改动影响的流程，再给出验收结论。 |

技能正文和模板均为简体中文。[工作流规则](rules/workflow.zh-CN.md) 还说明了各环节的要求和多 agent 的分工。

## 安装

```sh
git clone https://github.com/spdore/lauren-tan-workflow-pack.git
cd lauren-tan-workflow-pack
```

Codex 用户将三个技能目录复制到个人技能目录。

```sh
mkdir -p ~/.agents/skills
cp -R skills/* ~/.agents/skills/
```

Claude Code 用户使用对应的个人技能目录。

```sh
mkdir -p ~/.claude/skills
cp -R skills/* ~/.claude/skills/
```

如果希望规则在各项目中默认生效，把 [工作流规则](rules/workflow.zh-CN.md) 的正文合并到 `~/.codex/AGENTS.md` 或 `~/.claude/CLAUDE.md`。如果只想用于一个仓库，就合并到该仓库的 `AGENTS.md` 或 `CLAUDE.md`。

## 使用流程

1. 在项目中调用 Codex 的 `$bootstrap-foundation` 或 Claude Code 的 `/bootstrap-foundation`。技能会盘点项目，使用[自带模板](skills/bootstrap-foundation/templates/)补齐缺项。
2. 每个 PR 聚焦一件事。运行项目的一键验证命令，并记录结果。
3. 请独立复验者用 `independent-review` 复跑检查，亲自走一遍受影响的用户流程。
4. 用 `correct-to-gate` 把重复出现的问题变成项目可复跑的检查。

## 许可

[MIT](LICENSE)
