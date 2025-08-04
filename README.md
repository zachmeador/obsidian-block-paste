# Obsidian Block Paste Plugin

Automatically formats pasted multi-line text with block quote prefixes when pasting into block quotes. Dirt simple.

## Usage

1. Create a block quote in your note by starting a line with `>`
2. Copy any multi-line text
3. Paste into the block quote line - each line will automatically get the block quote prefix

### Example

Old behavior:

```
>Start a quote block line, paste your text. All good until you
have a line break
```

Extension behavior:

```
>Start a quote block line, paste your text. Now it's fine if
>there's line breaks
```

## Installation

### Manual Installation
1. Download the latest release
2. Extract the files to `.obsidian/plugins/block-paste/` in your vault
3. Enable the plugin in Obsidian Settings → Community Plugins

### Development

`cp -R ../obsidian-block-paste ../PKM/obsidian/main/.obsidian/plugins`

```bash
npm install
npm run build
```

Copy `main.js` and `manifest.json` to your plugins folder and enable in Obsidian.

## License

MIT