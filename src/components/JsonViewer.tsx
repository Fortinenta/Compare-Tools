import React, { useState, useMemo } from 'react';
import { JsonView, allExpanded, collapseAllNested, defaultStyles } from 'react-json-view-lite';
import 'react-json-view-lite/dist/index.css';
import { Wand2, Eraser, ChevronDown, ChevronRight, Copy, Check } from 'lucide-react';

const JsonViewer: React.FC = () => {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [expandAll, setExpandAll] = useState(true);
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => {
    if (!input.trim()) {
      setError(null);
      return null;
    }
    try {
      const result = JSON.parse(input.trim());
      setError(null);
      return result;
    } catch (e: any) {
      setError(e.message);
      return null;
    }
  }, [input]);

  const handleFormat = () => {
    if (!input.trim()) return;
    try {
      const formatted = JSON.stringify(JSON.parse(input.trim()), null, 2);
      setInput(formatted);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleClear = () => {
    setInput('');
    setError(null);
  };

  const handleCopy = async () => {
    if (!parsed) return;
    await navigator.clipboard.writeText(JSON.stringify(parsed, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = input ? input.split('\n').length : 0;
  const charCount = input.length;

  return (
    <div className="json-viewer-container">
      {/* Input Panel */}
      <div className="json-input-panel">
        <div className="json-input-toolbar">
          <span className="panel-label">JSON Input</span>
          <div className="toolbar-actions">
            <button onClick={handleFormat} title="Format JSON">
              <Wand2 size={15} /> Format
            </button>
            <button className="danger" onClick={handleClear} title="Clear">
              <Eraser size={15} /> Clear
            </button>
          </div>
        </div>
        <textarea
          className={`json-textarea ${error ? 'has-error' : parsed !== null ? 'has-success' : ''}`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Paste your JSON here, e.g. {"name": "John", "age": 30}'
          spellCheck={false}
        />
        <div className="json-input-footer">
          {error ? (
            <span className="error-badge">⚠ {error}</span>
          ) : parsed !== null ? (
            <span className="success-badge">✓ Valid JSON</span>
          ) : (
            <span className="neutral-badge">Paste JSON to preview</span>
          )}
          <span className="stats">{lineCount} lines · {charCount} chars</span>
        </div>
      </div>

      {/* Output / Tree Panel */}
      {parsed !== null && (
        <div className="json-output-panel">
          <div className="json-output-toolbar">
            <span className="panel-label">Tree View</span>
            <div className="toolbar-actions">
              <button onClick={() => setExpandAll(true)} title="Expand All">
                <ChevronDown size={15} /> Expand All
              </button>
              <button onClick={() => setExpandAll(false)} title="Collapse All">
                <ChevronRight size={15} /> Collapse All
              </button>
              <button onClick={handleCopy} title="Copy formatted JSON">
                {copied ? <><Check size={15} /> Copied!</> : <><Copy size={15} /> Copy</>}
              </button>
            </div>
          </div>
          <div className="json-tree-wrapper">
            <JsonView
              data={parsed}
              shouldExpandNode={expandAll ? allExpanded : collapseAllNested}
              style={defaultStyles}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default JsonViewer;
