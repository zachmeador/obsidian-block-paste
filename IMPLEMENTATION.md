# IMPLEMENTATION.md

## Overview
This document outlines the implementation details for an Obsidian plugin that automatically adds `>` to the beginning of each line when pasting multi-line text into a line that starts with `>`.

## Core API Components

### 1. Paste Event Handler
Obsidian provides a specific event handler for paste events:

```typescript
this.registerEvent(
  this.app.workspace.on('editor-paste', (evt: ClipboardEvent, editor: Editor, info: MarkdownView | MarkdownFileInfo) => {
    // Handle paste event here
  })
);
```

Key parameters:
- `evt`: ClipboardEvent - The native clipboard event
- `editor`: Editor - The editor instance  
- `info`: MarkdownView | MarkdownFileInfo - Information about the current view/file

### 2. Editor API Methods
The Editor class provides a common interface between CodeMirror 5 and CodeMirror 6:

```typescript
// Get current cursor position
const cursor = editor.getCursor();

// Get the content of a specific line (0-indexed)
const lineContent = editor.getLine(cursor.line);

// Replace text at a specific position
editor.replaceRange(newText, from, to);
```

### 3. Event Handling Best Practices
- Use `evt.preventDefault()` to indicate you've handled the event
- Check `evt.defaultPrevented` before handling to avoid conflicts with other plugins
- Return early if another plugin has already handled the event

## Implementation Strategy

### Step 1: Detect Block Quote Context
```typescript
const cursor = editor.getCursor();
const currentLine = editor.getLine(cursor.line);
const isInBlockQuote = currentLine.trimStart().startsWith('>');
```

### Step 2: Get Clipboard Content
```typescript
const clipboardData = evt.clipboardData;
const pastedText = clipboardData?.getData('text/plain');
```

### Step 3: Process Multi-line Text
```typescript
if (isInBlockQuote && pastedText && pastedText.includes('\n')) {
  evt.preventDefault();
  
  // Split text into lines and add > prefix
  const lines = pastedText.split('\n');
  const processedLines = lines.map(line => '> ' + line);
  const processedText = processedLines.join('\n');
  
  // Insert the processed text
  editor.replaceRange(processedText, cursor);
}
```

### Step 4: Handle Edge Cases
1. **Preserve Indentation**: Detect the indentation level of the current line
2. **Empty Lines**: Handle empty lines in the pasted content appropriately
3. **Nested Block Quotes**: Support multiple levels of block quotes (e.g., `>> `)

## Complete Implementation Example

```typescript
import { Plugin, Editor, MarkdownView, MarkdownFileInfo } from 'obsidian';

export default class BlockPastePlugin extends Plugin {
  onload() {
    this.registerEvent(
      this.app.workspace.on('editor-paste', this.handlePaste.bind(this))
    );
  }

  handlePaste(evt: ClipboardEvent, editor: Editor, info: MarkdownView | MarkdownFileInfo) {
    // Check if event was already handled
    if (evt.defaultPrevented) return;

    const cursor = editor.getCursor();
    const currentLine = editor.getLine(cursor.line);
    
    // Extract the block quote prefix (handles >, >>, >>> etc.)
    const blockQuoteMatch = currentLine.match(/^(\s*>+\s*)/);
    if (!blockQuoteMatch) return;

    const blockQuotePrefix = blockQuoteMatch[1];
    const pastedText = evt.clipboardData?.getData('text/plain');

    if (pastedText && pastedText.includes('\n')) {
      evt.preventDefault();

      // Process each line
      const lines = pastedText.split('\n');
      const processedLines = lines.map((line, index) => {
        // For empty lines, just add the prefix without extra space
        if (line.trim() === '') {
          return blockQuotePrefix.trimEnd();
        }
        return blockQuotePrefix + line;
      });

      const processedText = processedLines.join('\n');
      editor.replaceRange(processedText, cursor);
    }
  }
}
```

## Testing Considerations

1. **Single vs Multi-line**: Ensure single-line pastes are not affected
2. **Different Block Quote Levels**: Test with >, >>, >>> prefixes
3. **Mixed Content**: Test with text containing empty lines, code blocks, lists
4. **Cursor Position**: Test pasting at different positions within a block quote
5. **Performance**: Test with large blocks of text

## Alternative Approaches

### Using CodeMirror 6 Extensions
For more advanced control, you can register a CodeMirror 6 extension:

```typescript
this.registerEditorExtension(EditorView.domEventHandlers({
  paste: (event, view) => {
    // Handle paste event with CodeMirror 6 API
  }
}));
```

### Command-based Approach
Instead of automatically detecting context, provide a command:

```typescript
this.addCommand({
  id: 'paste-as-blockquote',
  name: 'Paste as block quote',
  editorCallback: (editor: Editor) => {
    // Get clipboard content and format as block quote
  }
});
```

## References

- [Obsidian API Documentation](https://docs.obsidian.md/)
- [Paste Mode Plugin](https://github.com/jglev/obsidian-paste-mode) - Comprehensive paste handling example
- [Paste Quote Plugin](https://github.com/brokensandals/obsidian-paste-quote-plugin) - Quote formatting example
- [Editor API Reference](https://docs.obsidian.md/Plugins/Editor/Editor)