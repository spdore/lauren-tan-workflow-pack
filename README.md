# Lauren Tan Workflow Pack

[简体中文](README.zh-CN.md)

Three skills and a set of repository templates for working with coding agents. The workflow draws on Lauren Tan’s engineering practices. It favors small pull requests, verification that a reviewer can repeat, and automated checks that catch recurring mistakes.

## Skills

| Skill | When to use it |
| --- | --- |
| [`bootstrap-foundation`](skills/bootstrap-foundation/SKILL.md) | Set up a single verification command, repository guidance, a correction log, a feature map, and a pull request template. |
| [`correct-to-gate`](skills/correct-to-gate/SKILL.md) | Turn a review finding or a recurring mistake into an automated check, then verify that it catches the original failure. |
| [`independent-review`](skills/independent-review/SKILL.md) | Have a separate reviewer rerun verification and exercise the affected workflows before accepting a change. |

The skill instructions and templates are in Simplified Chinese. The [workflow rules](rules/workflow.zh-CN.md) cover when to use them and how to divide responsibilities across agents.

## Install

```sh
git clone https://github.com/spdore/lauren-tan-workflow-pack.git
cd lauren-tan-workflow-pack
```

For Codex, copy the three skill folders into your user skills directory.

```sh
mkdir -p ~/.agents/skills
cp -R skills/* ~/.agents/skills/
```

For Claude Code, use its personal skills directory.

```sh
mkdir -p ~/.claude/skills
cp -R skills/* ~/.claude/skills/
```

For persistent guidance, merge the main section of the [workflow rules](rules/workflow.zh-CN.md) into your user-level `~/.codex/AGENTS.md` or `~/.claude/CLAUDE.md`. To apply the rules to one repository, merge them into its `AGENTS.md` or `CLAUDE.md`.

## Use the workflow

1. In your project, invoke `$bootstrap-foundation` in Codex or `/bootstrap-foundation` in Claude Code. The skill audits the project and uses its [bundled templates](skills/bootstrap-foundation/templates/) to fill gaps.
2. Keep each pull request focused. Run the project’s verification command and record the results.
3. Ask a separate reviewer to use `independent-review` to rerun the checks and exercise the affected user flows.
4. Use `correct-to-gate` to turn recurring findings into checks the project can run again.

## License

[MIT](LICENSE)
