# claude-mods

Mes plugins pour l'app desktop Claude Code.

| Plugin | Ce qu'il fait |
|---|---|
| [`session-labels`](plugins/session-labels) | Des labels colorés façon Linear sur les sessions, et un panneau pour retrouver les sessions par label |
| [`catppuccin-desktop`](plugins/catppuccin-desktop) | Le thème Catppuccin : Latte en mode clair, Mocha en mode sombre |

## Installer

Depuis un shell :

```bash
claude plugin marketplace add CharlesRA/claude-mods
claude plugin install session-labels@charlesra-mods
claude plugin install catppuccin-desktop@charlesra-mods
```

Dans l'app : **+** à côté de la zone de saisie, puis Plugins, Add marketplace, `CharlesRA/claude-mods`.

Un plugin installé s'active dans les sessions ouvertes ensuite.

## session-labels

- Au-dessus de la zone de saisie : les labels de la session, et **+ Label** pour en cocher ou en créer un.
- `/label review bug` ajoute ou retire des labels. Une virgule sépare les noms qui contiennent des espaces.
- `/labels` ouvre le panneau : filtrer les sessions par label, cliquer pour en ouvrir une, renommer, recolorer ou supprimer un label.
- Chaque label ajoute une pastille (🟣🔴) en tête du titre de la session, visible dans la barre latérale. Le panneau permet de les désactiver.

Limites :

- macOS et Claude Code 2.1.358 ou plus récent ; inactif dans le terminal.
- Si tu as renommé une session toi-même, l'app peut demander ton accord avant de changer son titre.
- Un label posé dans une session apparaît dans le panneau d'une autre à sa prochaine ouverture, ou à la fin du tour en cours.

## Développer

```bash
claude plugin validate plugins/session-labels
claude plugin test plugins/session-labels
```
