import React, { useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import { Eraser, Copy, Check, Eye, Code2 } from 'lucide-react';

const SAMPLE_MD = `# Markdown Preview

Write your markdown on the **left**, see the preview on the **right**.

## Features
- **Bold**, *italic*, ~~strikethrough~~
- \`inline code\`
- [Links](https://example.com)
- Tables, task lists, and more (GFM)

## Code Block
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Table
| Name  | Role     | Status |
|-------|----------|--------|
| Alice | Dev      | ✅ Active |
| Bob   | Designer | ✅ Active |

## Task List
- [x] Create markdown preview
- [x] Syntax highlighting
- [ ] Export to HTML
`;

const MarkdownPreview: React.FC = () => {
  const [input, setInput] = useState(SAMPLE_MD);
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<'split' | 'preview' | 'source'>('split');

  const handleClear = () => setInput('');

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [input]);

  const lineCount = input ? input.split('\n').length : 0;
  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;

  return (
    <div className="md-container">
      {/* Toolbar */}
      <div className="md-toolbar">
        <span className="panel-label">Markdown Preview</span>
        <div className="toolbar-actions">
          <div className="view-toggle">
            <button
              className={view === 'source' ? 'active' : ''}
              onClick={() => setView('source')}
              title="Source only"
            >
              <Code2 size={15} /> Source
            </button>
            <button
              className={view === 'split' ? 'active' : ''}
              onClick={() => setView('split')}
              title="Split view"
            >
              ⇄ Split
            </button>
            <button
              className={view === 'preview' ? 'active' : ''}
              onClick={() => setView('preview')}
              title="Preview only"
            >
              <Eye size={15} /> Preview
            </button>
          </div>
          <button onClick={handleCopy} title="Copy markdown">
            {copied ? <><Check size={15} /> Copied!</> : <><Copy size={15} /> Copy</>}
          </button>
          <button className="danger" onClick={handleClear} title="Clear">
            <Eraser size={15} /> Clear
          </button>
        </div>
      </div>

      {/* Editor + Preview */}
      <div className={`md-body ${view}`}>
        {(view === 'source' || view === 'split') && (
          <div className="md-editor-pane">
            <div className="md-pane-header">
              <span>Editor</span>
              <span className="stats">{lineCount} lines · {wordCount} words</span>
            </div>
            <textarea
              className="md-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your Markdown here..."
              spellCheck={false}
            />
          </div>
        )}

        {(view === 'preview' || view === 'split') && (
          <div className="md-preview-pane">
            <div className="md-pane-header">
              <span>Preview</span>
            </div>
            <div className="md-rendered">
              {input.trim() ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight]}
                >
                  {input}
                </ReactMarkdown>
              ) : (
                <p className="md-empty">Nothing to preview yet. Start typing on the left.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarkdownPreview;
