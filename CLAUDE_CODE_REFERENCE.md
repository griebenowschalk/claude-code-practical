# Claude Code — Practical Reference

## What is Claude Code?

Claude Code is Anthropic's official AI coding assistant available as a CLI, desktop app, web app (claude.ai/code), and IDE extensions (VS Code, JetBrains). It can read, write, and edit files, run shell commands, search codebases, and reason across your entire project.

---

## Installation

```bash
npm install -g @anthropic-ai/claude-code
```

Run from any project directory:

```bash
claude
```

---

## CLI Flags & Startup Options

For all available flags, see the official docs.

| Command | Description |
|---------|-------------|
| `claude` | Start a new interactive session |
| `claude "my prompt"` | Start a new session with an initial prompt |
| `claude -p "my prompt"` | Send a one-shot prompt and quit (no ongoing session) |
| `claude -c` | Continue the most recent session |
| `claude --agent DocsExplorer` | Start a session with a custom agent instead of the default |
| `claude --allowedTools "Read" "Write"` | Skip the permission dialog for the specified tools |
| `claude --disallowedTools "Write"` | Remove specified tools from Claude's context entirely |
| `claude --dangerously-skip-permissions` | Skip ALL permission dialogs — use inside a container/VM only |
| `claude --append-system-prompt "..."` | Append an instruction to the default system prompt for this session |
| `claude --system-prompt "..."` | Replace the entire default system prompt with a custom one |
| `claude --model opus` | Set the default model for this session |
| `claude --permission-mode plan` | Start in plan mode (default is `"default"`) |
| `claude --remote "my prompt"` | Start a remote (web) session |

`--append-system-prompt` is a session-scoped alternative to instructions placed in `CLAUDE.md`.

---

## In-Session Commands

| Command | Description |
|---------|-------------|
| `/help` | List available commands and get usage help |
| `/model` | Choose the active model for the current session |
| `/clear` | Clear the session context window (start fresh) |
| `/compact` | Summarize and clear current context history |
| `/config` | Open the interactive settings menu |
| `/context` | View context window statistics and token usage |
| `/usage` | View usage remaining on your active plan |
| `/init` | Analyze the project and create an initial `CLAUDE.md` |
| `/mcp` | View and manage installed MCP servers |
| `/permissions` | View and update current permissions |
| `/rewind` | Undo to an earlier point in the conversation (same as ESC+ESC) |
| `/sandbox` | Enable the sandboxed Bash tool (filesystem + network isolation) |
| `/skills` | List available skills |
| `/statusline` | Configure the Claude Code status line |
| `/teleport` | Resume a remote Claude Code session |
| `/fast` | Toggle Fast mode (Claude Opus with faster output) |

### Running shell commands inline

Prefix any shell command with `!` to run it directly in the session:

```
! git log --oneline -10
! npm test
```

---

## Keyboard Shortcuts

Exact shortcuts may vary by platform and terminal. For the full list, see the official docs.

| Shortcut | Description |
|----------|-------------|
| `Shift+Enter` / `Option+Enter` / `Ctrl+J` | Insert a new line without submitting |
| `Shift+Tab` | Cycle through permission modes (`default` → `write permissions` → `plan`) |
| `Ctrl+C` | Cancel current input or generation |
| `Esc` | Cancel current generation (lets you inject a new prompt mid-task) |
| `Esc` `Esc` | Restore code to the state before the last Claude action |
| `Option+P` / `Alt+P` | Switch model (alternative to `/model`, works after typing a prompt) |
| `↑` / `↓` | Scroll through past messages |
| `←` / `→` | Cycle through options or questions |
| `Ctrl+O` | Toggle verbose output |
| `Ctrl+B` | Move current task to the background |
| `Ctrl+V` / `Cmd+V` / `Alt+V` | Insert text or image into the prompt |

---

## Models

| Model | ID |
|-------|----|
| Sonnet 4.6 (default) | `claude-sonnet-4-6` |
| Opus 4.8 | `claude-opus-4-8` |
| Haiku 4.5 | `claude-haiku-4-5-20251001` |

Switch models with `/model`, `Option+P` / `Alt+P` during a session, or `--model` at startup.

---

## Settings

Configure via `/config` interactively, or edit the settings files directly. For all available keys, see the official docs.

| Scope | File |
|-------|------|
| User (global) | `~/.claude/settings.json` |
| Project | `.claude/settings.json` |
| Local (non-Git) | `.claude/settings.local.json` |

Key settings:

```json
{
  "model": "opus",
  "alwaysThinkingEnabled": true,
  "permissions": {},
  "hooks": {},
  "env": {
    "MY_VAR": "value"
  }
}
```

| Key | Description |
|-----|-------------|
| `model` | Default model for new sessions |
| `alwaysThinkingEnabled` | Enable advanced thinking mode (on by default; disabling yields worse results) |
| `permissions` | Tool allow/deny rules applied to all sessions |
| `hooks` | Shell commands triggered by session events (file edit, session stop, etc.) |
| `env` | Environment variables injected into every session |

---

## Key Features

### File Operations
Claude Code can read, write, and edit files directly. It prefers targeted edits (diffs) over full rewrites, and will always read a file before editing it.

### Codebase Search
Ask broad questions like "where is X defined?" or "which files handle authentication?" and Claude Code will search across the repo using grep, find, and file reads.

### Bash / Shell Execution
Claude Code can run arbitrary shell commands — build tools, test runners, git operations, package managers, etc. Destructive or irreversible commands will prompt for confirmation first.

### Context Window (`/context`)
Shows a live breakdown of token usage across system prompt, tools, skills, and messages. The model has a 200k token context window; `/compact` summarizes old messages to reclaim space.

### Skills (`/skills`)
Built-in slash commands that extend Claude Code's capabilities:

| Skill | What it does |
|-------|-------------|
| `/run` | Launch the app and verify changes in a real browser/terminal |
| `/verify` | Run the app and confirm a specific change works |
| `/code-review` | Review current diff for bugs and improvements |
| `/simplify` | Refactor changed code for clarity and efficiency |
| `/security-review` | Security audit of pending branch changes |
| `/init` | Generate a `CLAUDE.md` for the project |
| `/review` | Review a pull request |
| `/schedule` | Set up recurring or one-time scheduled agents |
| `/loop` | Run a prompt or command on a recurring interval |
| `/update-config` | Modify `settings.json` (hooks, permissions, env vars) |
| `/find-skills` | Discover and install additional skills |

### MCP (Model Context Protocol)
MCP servers extend Claude Code with external tool integrations (Gmail, Google Drive, Calendar, databases, etc.). Tools are loaded on-demand to save context. View connected servers with `/mcp`.

### Hooks
Automate behaviors triggered by events (e.g., run a linter after every file edit, post a Slack message when Claude stops). Configured in `settings.json` via `/update-config`.

### Memory
Claude Code maintains persistent memory across sessions in `~/.claude/projects/<project>/memory/`. It stores user preferences, project context, and feedback so future sessions inherit prior knowledge.

### Agents / Subagents
Claude Code can spawn specialized subagents for independent or isolated tasks:

- **Explore** — fast read-only codebase search
- **Plan** — architecture and implementation planning
- **claude-code-guide** — questions about Claude Code itself
- **general-purpose** — multi-step research and execution

---

## Sandbox Environments (Safe Auto-Edit Mode)

Running Claude with `--dangerously-skip-permissions` removes all permission prompts so it can edit files unattended. This flag must always be used inside an isolation boundary — a container or VM — so that Claude's access is confined.

### Sandbox options at a glance

| Approach | Isolates | Docker required | Setup |
|----------|----------|-----------------|-------|
| Sandboxed Bash tool (`/sandbox`) | Bash commands only | No | Minimal |
| Sandbox runtime | Entire Claude process (Bash + file tools + MCP + hooks) | No | Low |
| Dev container | Full dev environment | Yes | Medium |
| Custom container | Full dev environment | Yes | Medium–high |
| Virtual machine | Full OS | No | High |

### Option 1 — Sandboxed Bash tool (no Docker, everyday use)

Enable the built-in per-command sandbox with `/sandbox`. It uses macOS Seatbelt or Linux bubblewrap to restrict filesystem and network access for every Bash command Claude runs. It does **not** cover file tools, MCP servers, or hooks.

Use this to reduce permission prompts during normal interactive work. It is not sufficient on its own for fully unattended runs.

### Option 2 — Sandbox runtime (no Docker, unattended)

The `@anthropic-ai/sandbox-runtime` package wraps the whole Claude Code process — including file tools, MCP servers, and hooks — in the same OS-level isolation as the Bash sandbox.

Configure `~/.srt-settings.json` first (allow write access to your project and `~/.claude`, and allow `api.anthropic.com`), then launch:

```bash
npx @anthropic-ai/sandbox-runtime claude
```

Add `--dangerously-skip-permissions` for fully unattended operation:

```bash
npx @anthropic-ai/sandbox-runtime claude --dangerously-skip-permissions
```

### Option 3 — Dev container (Docker, recommended for teams)

Add Claude Code to a dev container via the official feature. This is the recommended path for unattended / auto-edit work with `--dangerously-skip-permissions`.

**`.devcontainer/devcontainer.json`**

```json
{
  "image": "mcr.microsoft.com/devcontainers/base:ubuntu",
  "features": {
    "ghcr.io/anthropics/devcontainer-features/claude-code:1.0": {}
  },
  "mounts": [
    "source=claude-code-config,target=/home/node/.claude,type=volume"
  ],
  "containerEnv": {
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
    "DISABLE_AUTOUPDATER": "1"
  }
}
```

1. Open in VS Code → **Dev Containers: Rebuild Container**
2. Run `claude` in the integrated terminal to sign in
3. Launch with auto-edit mode:

```bash
claude --dangerously-skip-permissions
```

The flag is rejected when running as root — confirm `remoteUser` in `devcontainer.json` is a non-root account.

**Restricting network egress** (optional but recommended)

The [reference container](https://github.com/anthropics/claude-code/tree/main/.devcontainer) ships an `init-firewall.sh` script that blocks all outbound traffic except the domains Claude Code needs. Copy it into your own container for defense-in-depth when using `--dangerously-skip-permissions`.

### Option 4 — Custom Docker container

Run Claude Code in any Docker image with your own network policies and volume mounts:

```bash
docker run -it \
  -v "$(pwd)":/workspace \
  -w /workspace \
  -e ANTHROPIC_API_KEY \
  node:20 \
  npx @anthropic-ai/claude-code --dangerously-skip-permissions
```

### `--dangerously-skip-permissions` vs auto mode

| | `--dangerously-skip-permissions` | Auto mode |
|---|---|---|
| Permission prompts | None | None |
| Safety check | Container/VM boundary only | Classifier reviews each action |
| Isolation required | Yes — always use inside a container/VM | Recommended but not required |
| Use case | Fully unattended scripting | Unattended with action-level review |

To enable auto mode: set `permissions.mode` to `"auto"` in `settings.json`, or pass `--permission-mode auto` at startup.

> **Security note:** `--dangerously-skip-permissions` still allows Claude to modify any file in the mounted workspace and reach any domain the container's network policy allows. Pair it with network egress restrictions and avoid mounting host secrets (`~/.ssh`, cloud credentials) into the container.

---

## CLAUDE.md

Place a `CLAUDE.md` file at the project root to give Claude Code persistent, session-independent instructions — coding conventions, architecture notes, commands to avoid, preferred patterns. Generate one with `/init`.

---

## Tips

- Keep requests scoped — one task per message gets cleaner results.
- Use `/compact` when the conversation grows long to stay within context limits.
- Prefix shell commands with `!` instead of asking Claude to run them for you — faster and more direct.
- Add a `CLAUDE.md` early; it dramatically improves consistency across sessions.
- `/code-review` and `/verify` are most useful right before committing or opening a PR.
