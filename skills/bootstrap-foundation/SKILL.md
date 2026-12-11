---
name: bootstrap-foundation
description: 给一个项目补「开发地基」：一键验证命令、AGENTS.md、纠错台账、功能地图、PR 模板。在一个项目里第一次让 agent 开发前，或用户说「补地基」「配一下工作流」时使用。
---

# 补开发地基

目标：让仓库本身替人把关，agent 的错误尽量被机器检查拦住，而不是靠人逐行审。

## 步骤
1. 只读盘点，逐项回答在哪个路径，没有就写「没有」：
   - 规矩文件：AGENTS.md / CLAUDE.md / CONTRIBUTING.md
   - 一键验证命令：package.json 的 verify、Makefile 的 verify、scripts/verify.sh 等
   - docs/纠错台账.md
   - docs/功能地图.md
   - .github/pull_request_template.md
   把盘点结果给用户看，确认要补哪些再动手。
2. 新建分支（例如 agent/bootstrap-foundation），先跑一遍项目现有的测试和构建，记下基线。
3. 只补缺的，已有的不重写：
   - 验证命令：在项目现有脚本体系里加 verify，串起测试、构建、lint、类型检查。没有测试就先加一条最小冒烟测试，保证能跑通。需要文件长度门槛时，用本 skill 目录下 templates/scripts/ 里的 check-file-length.mjs + file-length.config.json，并把现有超长文件登记进白名单。
   - AGENTS.md：用本 skill 目录下的 templates/AGENTS.md，控制在 40 行以内，填上真实的技术栈、目录约定和 verify 命令。
   - docs/纠错台账.md：用 templates/docs/纠错台账.md，先放空表。若 git 历史里有明显的返工提交，可以回填几条，注明是回填。
   - docs/功能地图.md：参照 templates/docs/功能地图.md，从用户视角列出现有的页面、命令或接口，每项写怎么触发、预期看到什么、由什么覆盖。
   - PR 模板：用 templates/.github/pull_request_template.md 的六段模板；需要贡献规矩时参考 templates/CONTRIBUTING.md。
4. 跑 verify，必须全绿。
5. 一个 PR 交付，说明按六段写，附 verify 的完整输出。不自己合并，交给另一个人或 agent 复验。

## 不做的事
- 不升级依赖、不改 CI 配置（除非用户要求把 verify 挂进 CI）。
- 不为了凑检查去重构业务代码。
