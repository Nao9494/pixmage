# Pixmage

[中文](README.md) | **English**

> **Fan-made, unofficial and non-commercial.** Pixmage is not affiliated with, endorsed by or sponsored by Anthropic. Clawd is Anthropic's character; this is a fan work made out of affection. If the rights holder asks, we will take it down at once: please open an issue.

![Clawd defeating monsters](docs/battle_en.gif)

A little pixel world above the Claude Code prompt. Every tool call brings a monster: when the call succeeds, Clawd the wizard casts the matching spell and defeats it; when a permission is refused, Clawd raises a honeycomb ward. Defeated monsters give XP and levels, and every conversation on the same computer shares one save. A black cat keeps Clawd company: it sleeps nearby, wakes up to work alongside when Claude starts a subagent, and pounces when the subagent finishes.

## Install

Made for the Code tab of the Claude desktop app.

Sound and music play on **macOS** only: Claude Code has no audio player on Windows or Linux. Everything else works there.

```bash
git clone https://github.com/Nao9494/pixmage ~/.claude/skills/pixmage
```

Or install it from its marketplace, inside Claude Code (2.1.275 or later):

```
/plugin install pixmage --marketplace Nao9494/pixmage
```

Open a new conversation and type `/pixmage`.

**Where you put it decides which conversations see it:**

| Scope | Install location |
|---|---|
| All conversations (recommended) | `~/.claude/skills/pixmage` |
| One project only | `your-project/.claude/skills/pixmage`; only conversations opened in that folder load it |

- Do not put it in `~/.claude/dev-mods/`. That is developer mode's scratch folder for a single conversation: other conversations cannot see it, and it may be cleared later.
- Signing in with a Claude account or through a third-party gateway (such as LiteLLM) makes no difference to the location.
- If your company sets `CLAUDE_CONFIG_DIR`, use that path instead of `~/.claude`.

## How it works

### Monsters

Each tool Claude uses brings its own monster, and Clawd answers each with a different spell:

![The four monsters](docs/monsters.png)

| Monster | What Claude is doing | Clawd's spell | XP |
|---|---|---|---|
| Slime (green, blue, teal or pink) | Running a command, or any other tool | Fireball | 1 |
| Bat | Reading files, searching code | Lightning | 1 |
| Mushroom | Editing or writing files | Frost | 1 |
| Ghost | Searching the web, external tools (MCP) | Holy light | 2 |

- **A tool fails**: the monster runs away, and no XP.
- **A permission is refused**: Clawd raises a honeycomb ward.
- **Levels**: level N needs N × 5 XP to go up. Levelling up has its own sound and sparkle.
- **Subagents** bring no monster. The black cat wakes up to work alongside, pounces when the subagent finishes, and a success is worth 5 XP.
- **One save** is shared by every conversation on the computer.
- **The castle grows**: at levels 5, 10, 20, 35 and 50 the tent becomes a hut, a watchtower, a castle, a grand castle and finally a golden palace, with a big fireworks show each time.

### Clawd's looks and moves

- **The hat** follows the model: a cloth cap for Haiku, a blue hat for Sonnet, a purple hat for Opus, a crown for Fable.
- **The wand** follows the thinking effort, five kinds from low to max; the max one glows.
- **A new conversation**: Clawd stretches.
- **You send a message**: Clawd unrolls a scroll to read it.
- **Waiting for your permission**: a "!" pops up over Clawd, so you know a decision is waiting.
- **Compacting**: Clawd packs things into a box.
- **When idle**, Clawd takes turns reading, teasing the cat with the wand, drinking tea, letting the cat rub against him, practising magic and playing with a fairy, then naps with the cat.
- **Click things**: Clawd, the cat and the castle each react.

### The message row

Switched with "Footer" on the settings page:
- **To-do** (default): the item Claude is working on, such as "Writing the tests (1/3)".
- **Scribe**: at the end of each turn, Haiku sums up the progress in one line. This uses a little of your usage.
- **Off**: no message row, so the picture is shorter. Messages pop up at the bottom right instead.

### Picture size

Two ways to make it smaller (click what the red boxes show):

![Two ways to make it smaller](docs/sizes_en.png)

- **① No message row**: set "Footer" to "Off" on the settings page. Clawd and the monsters stay; only the line of words goes.
- **② Status bar only**: click the "−" at the top right. Click the "+" at the bar's right end to put it back as it was.
  - While it is this small, the monster and spell sounds stop; only the music and the focus timer's chime play.
  - To change settings, click "+" first.

### The status bar

- Level and XP.
- 5-hour and 7-day usage, with their reset times. Click a reset time to change its format.
- CTX: how full this conversation is.
- The number by the cat: subagents running.
- Hourglass: click to start a 25-minute focus timer, click again to stop. It rings when time is up.

If you use Claude through LiteLLM, 5H and 7D become this month's budget (MON) and today's spend (TODAY). Click MON to show a percent, spent/max, or the amount left; click TODAY to show today's spend, a per-day allowance, or the reset date.

### Settings (the gear, top right)

![Settings](docs/settings_en.png)

- Music and sound volume; the speaker key mutes.
- Music: the left key switches between repeat-one and shuffle; click the title for the next track.
- The message row mode (or off), and the 5H and 7D time formats (MON and TODAY in LiteLLM mode).
- Auto-compact window: the settings page's slider, from Auto up to 1M in 100K steps, runs `/autocompact` for you when you let go. For any other number (e.g. `555555`), use `/pixmage window` below. It is the same setting as the app's auto-compact window (Context panel, top right).
- CTX is measured the way the app's Context panel measures it; click CTX to show the compact window instead (e.g. `400K`).
- Language: 中文, English, 日本語.
- Display: power saving, standard, smooth.

### Commands

- `/pixmage`, `/pixmage off`: show or hide the picture.
- `/pixmage sound on|off`: sound effects.
- `/pixmage clock 24|12|left`: the 5H reset time format.
- `/pixmage window 555555`, `/pixmage window auto`: set the auto-compact window (the same as `/autocompact`).
- `/pixmage castle 50`: preview the castle at any level (this conversation only; your save is unchanged). `/pixmage castle` puts it back.
- `/pixmage phone on|off`: phone sync, see the next section.

## Phone widget

The Claude app can make Home Screen widgets on iPhone and Android. Pixmage can sync its save there, so the Clawd on your phone levels up with the one on your computer.

1. Install the [GitHub CLI](https://cli.github.com/) on the computer and sign in: `gh auth login`.
2. In Claude Code, type `/pixmage phone on`. Pixmage makes a **secret gist** and replies with its address.
3. In the Claude app on your phone, make the widget with the prompt in [docs/phone-widget-prompt.md](docs/phone-widget-prompt.md), pasting in that address.

- The gist holds only level, XP, kills, castle stage and the time of the last update: no file names, chats or project names.
- A secret gist is not listed or searchable, but anyone with the address can read it.
- The save goes up only when it changes, at most once a minute. The widget refreshes about every 30 minutes; the phone decides exactly when.
- The upload uses `gh`'s own sign-in: Pixmage never sees a token.

## Your own music

Put MP3 files in `music/`. Shorter titles go in `music/titles.json`.

## Licences and credits

- **Code**: MIT (`LICENSE`).
- **Font**: Fusion Pixel Font, SIL OFL 1.1 (`fonts/`).
- **Sound effects**: synthesized, plus CC0 effects by Juhani Junkala (`sounds/CREDITS.txt`).
- **Music**: six CC0 tracks by Holizna (`music/CREDITS.txt`).
- **Clawd**: Anthropic's character; see the note at the top.
