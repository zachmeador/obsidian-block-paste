# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Purpose
This is an Obsidian plugin that automatically adds `>` to the beginning of each line when pasting multi-line text into a line that starts with `>` (block quote formatting).

## Obsidian Plugin Development

### Setup Commands
```bash
# Install dependencies
npm install

# Build the plugin
npm run build

# Development build with watch mode
npm run dev

# Build for production
npm run build
```

### Plugin Structure
- `main.ts` - Main plugin file containing the plugin class and paste handler logic
- `manifest.json` - Plugin metadata required by Obsidian
- `styles.css` - Optional styling (if needed)
- `package.json` - Node.js dependencies and build scripts

### Key Implementation Details
1. The plugin should override the paste event in Obsidian's editor
2. Detect if the cursor is on a line starting with `>`
3. If pasting multi-line text, prepend `>` to each new line
4. Preserve the original indentation and spacing after the `>`

### Testing
- Manual testing: Copy the built plugin files to `.obsidian/plugins/block-paste/` in an Obsidian vault
- Enable the plugin in Obsidian settings
- Test by pasting multi-line text into a line starting with `>`

### Obsidian API Notes
- Use `Editor` interface for handling paste events
- Access editor through `this.app.workspace.activeLeaf.view.editor`
- Use `registerDomEvent` or `registerCodeMirror` for paste event handling