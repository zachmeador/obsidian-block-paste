import { Plugin, Editor, MarkdownView, MarkdownFileInfo } from 'obsidian';

export default class BlockPastePlugin extends Plugin {
  onload() {
    this.registerEvent(
      this.app.workspace.on('editor-paste', this.handlePaste.bind(this))
    );
  }

  handlePaste(evt: ClipboardEvent, editor: Editor, info: MarkdownView | MarkdownFileInfo) {
    if (evt.defaultPrevented) return;

    const cursor = editor.getCursor();
    const currentLine = editor.getLine(cursor.line);
    
    const blockQuoteMatch = currentLine.match(/^(\s*>+\s*)/);
    if (!blockQuoteMatch) return;

    const blockQuotePrefix = blockQuoteMatch[1];
    const pastedText = evt.clipboardData?.getData('text/plain');

    if (pastedText && this.hasMultipleLines(pastedText)) {
      evt.preventDefault();

      const lines = this.splitLines(pastedText);
      const processedLines = lines.map((line, index) => {
        if (index === 0) {
          return line;
        }
        if (line.trim() === '') {
          return blockQuotePrefix.trimEnd();
        }
        return blockQuotePrefix + line;
      });

      const processedText = processedLines.join('\n');
      editor.replaceRange(processedText, cursor);
    }
  }

  private hasMultipleLines(text: string): boolean {
    return /\r\n|\r|\n/.test(text);
  }

  private splitLines(text: string): string[] {
    return text.split(/\r\n|\r|\n/);
  }
}