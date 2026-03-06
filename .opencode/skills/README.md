# Skills Release Guide

This directory contains reusable skills for the Genius Invokation MCP workflow.

## Structure

- One skill per folder.
- Required file: `SKILL.md`.
- Optional files: `references/*`, examples, migration notes.

## Naming

- Folder: `genius-invokation-<topic>`
- Skill name in YAML frontmatter should match folder intent.

## Versioning

Use date-based tags for skills bundle release:

- `skills-vYYYYMMDD`

When a skill behavior depends on MCP tool contract changes, update this file and link the matching MCP version in `packages/mcp/COMPATIBILITY.md`.

## Compatibility Notes

For each new or changed skill, record:

- Required MCP tools.
- Assumed game version range.
- Any strict prompt or schema expectations.

## Contribution Checklist

1. Keep `SKILL.md` focused and non-redundant.
2. Avoid references to private file paths or machine-specific setup.
3. Confirm examples match current MCP tool names.
4. Add migration notes when replacing an old skill.
