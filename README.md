# claude-mods

Plugins for Claude Code. Each one has its own repository; this one presents them and installs them
from a single marketplace.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/CharlesRA/CharlesRA/main/assets/desk-dark.svg">
  <img src="https://raw.githubusercontent.com/CharlesRA/CharlesRA/main/assets/desk-light.svg" width="100%" alt="A drawing of a Claude Code session where each plugin outlines what it adds: session-labels in the sidebar, catppuccin-desktop around the window, pigment-cc in a reply, catppuccin-notifs above the message box, vibing-tv in a browser window and plan-card beside it">
</picture>

| | |
|---|---|
| [**session-labels**](https://github.com/CharlesRA/session-labels) | Linear-style labels for your sessions in the desktop app |
| [**catppuccin-desktop**](https://github.com/CharlesRA/catppuccin-desktop) | The Catppuccin theme for the desktop app, light and dark |
| [**catppuccin-notifs**](https://github.com/CharlesRA/catppuccin-notifs) | Notification cards in the desktop app when another session needs you |
| [**pigment-cc**](https://github.com/CharlesRA/pigment-cc) | The color behind every color code, in replies and file edits |
| [**plan-card**](https://github.com/CharlesRA/plan-card) | Your implementation plan as a card in the pull request |

[vibing-tv](https://github.com/CharlesRA/vibing-tv#install), also in the picture, installs from its own repository.

## Install

Add the marketplace once:

```bash
claude plugin marketplace add CharlesRA/claude-mods
```

Then install the plugins you want with the commands below. In the desktop app, it is **+** next to
the message box, then Plugins, Add marketplace, `CharlesRA/claude-mods`.

## [session-labels](https://github.com/CharlesRA/session-labels)

Label a session above the message box or with `/label`, see its color in the sidebar, and find
sessions by label in a pane.

<a href="https://github.com/CharlesRA/session-labels">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/CharlesRA/session-labels/main/docs/pane-dark.png">
    <img src="https://raw.githubusercontent.com/CharlesRA/session-labels/main/docs/pane-light.png" width="480" alt="The Labels pane: sessions with their state, last activity and labels">
  </picture>
</a>

```bash
claude plugin install session-labels@charlesra-mods
```

## [catppuccin-desktop](https://github.com/CharlesRA/catppuccin-desktop)

Latte in light mode, Mocha in dark mode: the interface, code highlighting, diffs and git states.

<a href="https://github.com/CharlesRA/catppuccin-desktop">
  <img src="https://raw.githubusercontent.com/CharlesRA/catppuccin-desktop/main/docs/preview.png" width="640" alt="A Claude Code session, half in Catppuccin Latte and half in Catppuccin Mocha">
</a>

```bash
claude plugin install catppuccin-desktop@charlesra-mods
```

## [catppuccin-notifs](https://github.com/CharlesRA/catppuccin-notifs)

A card above the message box when another session waits for you, fails or finishes. Open the session
in one click, or dismiss the card in all of them.

<a href="https://github.com/CharlesRA/catppuccin-notifs">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/CharlesRA/catppuccin-notifs/main/docs/cards-dark.png">
    <img src="https://raw.githubusercontent.com/CharlesRA/catppuccin-notifs/main/docs/cards-light.png" width="640" alt="Two cards above the message box: Claude is waiting for you in one session, a task is finished in another">
  </picture>
</a>

```bash
claude plugin install catppuccin-notifs@charlesra-mods
```

## [pigment-cc](https://github.com/CharlesRA/pigment-cc)

Paints each color code of a reply with its own color, and shows the colors before and after under a
file edit. CSS variables take the value they have in your project.

<a href="https://github.com/CharlesRA/pigment-cc">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/CharlesRA/pigment-cc/main/docs/reply-dark.png">
    <img src="https://raw.githubusercontent.com/CharlesRA/pigment-cc/main/docs/reply-light.png" width="640" alt="A reply from Claude where a hex code, a CSS variable and an hsl code are each painted with their own color">
  </picture>
</a>

```bash
claude plugin install pigment-cc@charlesra-mods
```

## [plan-card](https://github.com/CharlesRA/plan-card)

Turns the implementation plan you validated with Claude into a card that reviewers read in ten
seconds, right in the pull or merge request description.

<a href="https://github.com/CharlesRA/plan-card">
  <img src="https://raw.githubusercontent.com/CharlesRA/plan-card/main/docs/example.png" width="640" alt="A plan card: steps on a route map by area, technical choices, scope decisions and deviations">
</a>

```bash
claude plugin install plan-card@charlesra-mods
```

<sub>The images are drawings or examples with made-up data.</sub>

## License

[MIT](LICENSE). Each plugin has its own license file. Not affiliated with Anthropic.
