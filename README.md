# claude-mods

My plugins for Claude Code. Each one has its own repository; this one presents them and installs them all from one marketplace.

## [session-labels](https://github.com/CharlesRA/session-labels)

Linear-style colored labels for your sessions in the desktop app. Label a session above the message box or with `/label`, see its dots in the sidebar, and find sessions by label in a pane.

```
🟣🔴 Task detail            ● Review  ● Bug   [+ Label]
🟢 Catppuccin theme
```

```bash
claude plugin install session-labels@charlesra-mods
```

## [catppuccin-desktop](https://github.com/CharlesRA/catppuccin-desktop)

The Catppuccin theme for the desktop app: Latte in light mode, Mocha in dark mode. It covers the interface, code highlighting and git colors.

```bash
claude plugin install catppuccin-desktop@charlesra-mods
```

## [plan-card](https://github.com/CharlesRA/plan-card)

Turns the implementation plan you validated with Claude into a card that reviewers read in ten seconds, right in the merge or pull request description.

```bash
claude plugin install plan-card@charlesra-mods
```

## Install

Add the marketplace once, then install the plugins you want with the commands above:

```bash
claude plugin marketplace add CharlesRA/claude-mods
```

In the desktop app: **+** next to the message box, then Plugins, Add marketplace, `CharlesRA/claude-mods`.
