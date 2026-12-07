# Ono-Sendai

An Omarchy theme for Ono-Sendai, the deck maker of William Gibson's Sprawl:
Case's Ono-Sendai Cyberspace 7 in *Neuromancer*. The ONO-SENDAI wordmark is the
one on the deck in preview footage of the *Neuromancer* TV adaptation, redrawn
here as vectors. Nothing is cut or traced from the footage.

It's an Ono-Sendai desktop, not a desktop decorated to look like Ono-Sendai.
Everything on it is something the deck would really show: no HUDs, no drawn
device fronts, buttons or indicator lights, no out-of-universe logos.

| Token | Colour | Role |
|---|---|---|
| `background` | `#0a0707` | deck black, faintly warm |
| `foreground` | `#e6d9d4` | warm off-white, so long reading isn't red on black |
| `accent`, `red` | `#e8261b` | Ono-Sendai red: borders, selection, focus, the mark |
| `bright_red` | `#ff5a4c` | errors and wrong passwords |
| `selection` | `#3b1411` | red-black |
| `muted` | `#64504b` | warm grey: dim text, bright black in terminals |

The other ANSI colours are muted so nothing competes with the red.

The theme is `colors.toml`, `hyprland.lua` (red border fading into black, rounded corners),
and `shell.*.toml` overrides (bar, controls, launcher, menu, lock, polkit,
notifications, popups, tooltip). On Omarchy 4.6 app icons are chosen separately
from the theme (`omarchy icons`), so the theme no longer sets an icon set. The
theme sets no transparency of its own: use Omarchy's settings (Appearance >
Windows > Window Opacity).

## The mark

The wordmark is drawn as lettering in `wallpaper.py` (heavy capitals, stems 24%
of the cap height), not set in a font, and rendered flat: Ono-Sendai red with
hard edges, the way the company's own artwork would be. The glow in the footage
is the camera's, so it isn't reproduced. The red traces and bars around the
wordmark in the footage are the deck's exterior art, so they stay on the deck.

The neon wallpapers are the exception, on purpose: lit signs, with the wordmark's
lettering as an outline. The OS emblem (a wireframe shell closing on a circuit
board) and the full logo's tagline are redrawn as vectors too.

## Backgrounds

Four 3840x2160 wallpapers on deck black. The first two are the wordmark alone:

1. `1-ono-sendai.png` (the default): flat Ono-Sendai red.
2. `2-ono-sendai-neon.png`: the same mark as a lit neon outline.
3. `3-ono-sendai-logo.png`: the full logo in neon, with the red light spilling out
   and fading to the plain ground before the screen's edges.
4. `4-ono-sendai-os.png`: the OS emblem alone and large, in neon.

Rendered by `wallpaper.py` (numpy, Pillow, rsvg-convert, ImageMagick);
regenerate with `python3 wallpaper.py` (or one: `python3 wallpaper.py
2-ono-sendai-neon`), then `omarchy theme refresh`. A wallpaper already on screen
updates the next time it loads. Switch between them with `omarchy theme bg next`.

## Boot splash and login

Omarchy 4.6 replaced Plymouth and SDDM with its own Quickshell boot splash and
greetd login screen. Both draw Omarchy's wordmark in the colors from
`colors.toml`: `splash_background`, `splash_foreground`, `splash_accent` and
`splash_error`, falling back to the desktop palette. This theme sets them to
deck black, warm off-white and Ono-Sendai red, so boot and login still belong to
the theme.

A theme can no longer supply the artwork for that screen. The old `unlock.png`,
`preview-unlock.png`, `sddm/` login theme and `plymouth-theme.hook` were removed
for 4.6; they are still in the git history if you need them for Omarchy 4.5 or
earlier. If one of those hooks is already installed, remove it so updates don't
try to run the deleted script:

```
rm -f ~/.config/omarchy/hooks/post-update.d/plymouth-theme.hook
```

## Screensaver and About

The terminal art is set in BigBlueTermPlus (the IBM PC's terminal lettering,
`BigBlueTermPlus Nerd Font Mono`), the deck's own text mode, rather than the
vector wordmark. The font is a bitmap on a 12-pixel grid, so each font pixel
becomes one square half-block cell: nothing traced or scaled.

`screensaver.txt` is ONO-SENDAI on one line, 78x5, for Omarchy's ttfx
screensaver. It's sized for a 1920x1080 laptop panel at 1.25 scale, where the
screensaver's fullscreen terminal (18 pt) is only 90 columns by 24 rows; the
limit is the size of that terminal.

`about.txt` is the logo beside the About (fastfetch) box, which allows 54x26
cells, so it's stacked, ONO over SENDAI, 46x11. About draws it in the
terminal's green; Omarchy has no setting for that.

Regenerate either with `python3 wallpaper.py screensaver` or
`python3 wallpaper.py about` (needs the font installed).

Omarchy keeps the screensaver and About art global
(`~/.config/omarchy/branding/`) and never reads it from a theme, so
`theme-branding` is a theme-set hook that copies the current theme's
`screensaver.txt` and `about.txt` into place and
restores the previous art when you switch to a theme without them. Install it
once:

```
omarchy hook install theme-set theme-branding
omarchy theme refresh
```

## Fish

`fish.theme` is fish's syntax highlighting in the same palette (fish 4.3+
format): commands in Ono-Sendai red, strings and separators in orange, comments
and autosuggestions in muted ink, a command that doesn't exist in bright red and
underlined. It has `[dark]` and `[unknown]` variants, identical.

Omarchy copies it to `~/.local/state/omarchy/current/theme/` with the rest of the
theme, so fish can follow whichever Omarchy theme is current. Link it once and
choose it from `config.fish`:

```
mkdir -p ~/.config/fish/themes
ln -s ~/.local/state/omarchy/current/theme/fish.theme ~/.config/fish/themes/omarchy.theme
```

```fish
# ~/.config/fish/config.fish
if status is-interactive; and test -f ~/.config/fish/themes/omarchy.theme
    fish_config theme choose omarchy
end
```

New shells pick it up; open ones keep their colours until restarted. A theme
without a `fish.theme` leaves fish on its defaults.

## Bash

`bash.theme` is the same palette for Omarchy's stock bash. Bash there has no
syntax highlighting, so fish's command and string colours have nowhere to go;
what carries over is everything bash does draw in colour:

- the starship prompt: Omarchy's `starship.toml` draws it all in ANSI cyan, and
  a starship palette repaints that cyan Ono-Sendai red in the prompt only (fish's
  `cwd`), leaving the prompt's layout to `~/.config/starship.toml`
- Tab completion: the common prefix in red, bold and underlined (fish's pager
  prefix)
- readline's active region (pasted text, the i-search match) on red-black, like
  fish's selection
- fzf (Ctrl-R history, Ctrl-T files, Alt-C directories) laid out like fish's
  pager: the matched part in red, the selected row on red-black, chrome in muted
  ink

Omarchy copies it to `~/.local/state/omarchy/current/theme/` with the rest of the
theme. `bash-theme.bash` reads it from there; source that once at the end of
`~/.bashrc`:

```bash
# ~/.bashrc, after Omarchy's rc
source ~/Work/ono-sendai-omarchy-theme/bash-theme.bash
```

`bash.theme` is parsed, never sourced, in `fish.theme`'s syntax: known keys only,
hex colours only. A theme can only supply colours, so the loader is safe with
themes you didn't write. The prompt goes through a copy of your `starship.toml`
with the palette added (`~/.cache/omarchy/starship-bash-theme.toml`, rewritten
when either file changes); a `starship.toml` that already picks a palette is
left alone. New shells pick it up; open ones keep their colours until
restarted. A theme without a `bash.theme` leaves bash on Omarchy's defaults.

## Atuin

`atuin.toml` is Atuin's search interface in the same palette, with its command
highlighting matching `fish.theme`: commands in Ono-Sendai red, strings in orange,
operators in yellow, comments and help text in muted ink. Durations are green for
a command that succeeded and bright red for one that failed. Atuin draws the
selected row in its error colour whatever the result, so that's bright red too.

Omarchy copies it to `~/.local/state/omarchy/current/theme/`, so Atuin can follow
whichever Omarchy theme is current. Link it once and choose it in Atuin's config:

```
mkdir -p ~/.atuin/themes
ln -s ~/.local/state/omarchy/current/theme/atuin.toml ~/.atuin/themes/omarchy.toml
```

```toml
# ~/.atuin/config.toml, under its existing [theme] heading
name = "omarchy"
```

Older installs keep both under `~/.config/atuin/` instead; `atuin doctor` warns if
that file is being ignored. The next search picks it up. A theme without an `atuin.toml` leaves Atuin with no
colours of its own.

## LazyVim

`neovim.lua` is the theme for Omarchy's Neovim (LazyVim). It is what Omarchy
would generate from `colors.toml` anyway, aether.nvim with this palette, plus
highlights retuned to match `fish.theme`: Ono-Sendai red for functions, titles,
borders and the cursor line number, bright red keywords, warm orange strings,
and red where aether would use blue. The status line keeps aether's own colours.

Nothing to install: Omarchy picks it up with the theme, and open Neovim windows
reload it on a theme switch. The palette in it is a copy of `colors.toml`, so
change both together.

## Claude Desktop

`claude-desktop.jsonc` is the same palette for claude-desktop-extra: black
backgrounds, off-white text, Ono-Sendai red for the Claude mark, links, buttons
and focus, orange as the secondary accent. The light variant is the same red on
a pale warm panel. Symlink it in, restart the app, and pick Ono-Sendai in
Settings → Extra → Themes:

```
mkdir -p ~/.config/Claude/themes.d
ln -s ~/Work/ono-sendai-omarchy-theme/claude-desktop.jsonc ~/.config/Claude/themes.d/ono-sendai.jsonc
```

From claude-desktop-extra 5.11492.5 the theme also carries an animated scene,
drawn behind Chat, Cowork and Code with the app's panels as frosted glass over
it. It's the matrix as the deck shows it, in vector line work: a red grid floor
creeping toward you, data structures in wireframe on the horizon (a stepped
pyramid among them), constellations of data above, and points of light running
out along the grid and round the structures. The light variant is the same
scene on the pale panel. It stops moving when the system asks for reduced
motion.

The scene is the `backdrop` line of `claude-desktop.jsonc`, written by
`claude-desktop-scene.py` (no dependencies); change the script and regenerate
with `python3 claude-desktop-scene.py`, never the line itself. The running app
only notices a change inside `themes.d`, so afterwards restart it or run
`touch -h ~/.config/Claude/themes.d/ono-sendai.jsonc`. To keep the palette
without the scene, turn backdrops off in Settings → Extra → Themes, or set
`"activeBackdrop": "off"` in `~/.config/Claude/claude-desktop-extra.jsonc`.

## Claude Code

`claude.json` is the theme for Claude Code's terminal interface. Omarchy 4.6
generates this file from `colors.toml` anyway; this is that theme with errors in
bright red rather than the accent, and permission prompts on the accent, so an
error never reads as ordinary chrome. Deck-black backgrounds, warm off-white
text, Ono-Sendai red for the mark, prompt border, permission prompts and rate
limit, and the red-black selection.

Omarchy stages a theme's `claude.json` instead of the one it would generate, and
copies it to `~/.claude/themes/omarchy.json` on every theme switch. Nothing to
install. Pick it once in Claude Code's `/theme` menu (it is listed as
`custom:omarchy`); running sessions retint without a restart. To set it
directly, put `"theme": "custom:omarchy"` in `~/.claude/settings.json`.

To use the theme outside an Omarchy desktop, symlink it in and pick it:

```
ln -s ~/Work/ono-sendai-omarchy-theme/claude.json ~/.claude/themes/ono-sendai.json
```

Then `/theme` → Ono-Sendai (`custom:ono-sendai`).

## OpenCode Desktop

`opencode-desktop-plugin/` is the same palette as a theme for OpenCode Desktop
2.4.5 and later: deck black, off-white text, Ono-Sendai red for buttons, focus
and links, code coloured like `fish.theme`. The light variant is the same red on
a pale warm panel.

It's an OpenCode plugin whose `gui-experimental.cjs` adds the theme to the
app's theme list. Since 2.4.5 the app colours markdown headings and list bullets
as plain text in every theme, so the plugin also adds a little CSS that puts
the red back, only while Ono-Sendai is the chosen theme.

Add the folder to `"plugins"` in `~/.config/opencode/opencode.json`, by its
absolute path (a path that isn't absolute is taken for an npm package):

```json
"plugins": [
  { "package": "/home/you/Work/ono-sendai-omarchy-theme/opencode-desktop-plugin" }
]
```

Restart the app and pick Ono-Sendai in Settings > Appearance > Theme. The theme
is written out in that file, in the app's own theme format
(`https://opencode.ai/desktop-theme.json`); edit it there.

The plugin GUI API is marked experimental, so a later release may stop loading
it; the app then falls back to its default theme. To remove the theme, take the
entry out of `"plugins"`. Moving or deleting this checkout without doing that
only leaves a "failed to load plugin" warning in OpenCode's log.

## Herdr Desktop

`herdr-desktop.json` is the same palette as a theme for the Herdr desktop app
(`herdr-app`): terminal colours as in Ghostty, deck-black panels, and
Ono-Sendai red for the focused pane, buttons and selection. Dark only. Symlink
it in and pick Ono-Sendai in Settings, or set `"theme": "ono-sendai"` in
`~/.config/herdr-app/settings.json`:

```
ln -s ~/Work/ono-sendai-omarchy-theme/herdr-desktop.json ~/.config/herdr-app/themes/ono-sendai.json
```

## Herdr

`herdr.toml` is the theme for Herdr in the terminal: Ono-Sendai red for the
active tab and the focused pane's border, and a sidebar divider you can see.
On Herdr's own `terminal` theme that divider is ANSI black, which here is the
background.

Herdr has no theme files, so paste the file's `[theme]` and `[theme.custom]`
tables over the `[theme]` block in `~/.config/herdr/config.toml`, then:

```
herdr config check && herdr server reload-config
```

It sets `accent`, which takes over from `accent` under `[ui]`.

## Cursor

Set up the Cursor Accent plugin so the pointer follows the theme (Ono-Sendai
red outline on deck black), recolouring on every theme switch and at login:

```
omarchy plugin add https://github.com/SmoothPixels/cursor-accent.git --enable && ~/.config/omarchy/plugins/io.github.smoothpixels.cursor-accent/tools/install-cursor-hook.sh
```

## Install

Symlink your checkout in. Don't use `omarchy theme install`: a theme cloned
straight into `~/.config/omarchy/themes` counts as a stranger's, and Omarchy
then ignores its `hyprland.lua`. A symlink to your own checkout doesn't.

```
ln -s ~/Work/ono-sendai-omarchy-theme ~/.config/omarchy/themes/ono-sendai
omarchy theme set ono-sendai
```

The wallpapers need no fonts. Omarchy 4.6's login screen uses its own fixed
Noto Sans Mono, not the theme's monospace font.

## License

Original work is [CC0 1.0](LICENSE). Anything owned by others stays under its
owners' terms, including the Ono-Sendai name and wordmark, the art rendered from
BigBlueTerm (CC BY-SA 4.0) and the parts adapted from Omarchy (MIT). See
[NOTICE.md](NOTICE.md).
