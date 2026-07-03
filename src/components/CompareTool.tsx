import React, { useState } from 'react';
import ReactDiffViewer, { DiffMethod } from 'react-diff-viewer-continued';
import { format as formatSql } from 'sql-formatter';
import * as prettier from 'prettier/standalone';
import * as parserBabel from 'prettier/plugins/babel';
import * as parserEstree from 'prettier/plugins/estree';
import * as parserHtml from 'prettier/plugins/html';
import * as parserYaml from 'prettier/plugins/yaml';
import * as parserMarkdown from 'prettier/plugins/markdown';
// @ts-ignore
import * as parserXml from '@prettier/plugin-xml';
import { Columns2, Eraser, Wand2 } from 'lucide-react';

const CompareTool: React.FC = () => {
  const [oldValue, setOldValue] = useState('');
  const [newValue, setNewValue] = useState('');
  const [showDiff, setShowDiff] = useState(false);

  const detectAndFormat = async (value: string): Promise<string> => {
    const trimmedValue = value.trim();
    if (!trimmedValue) return value;

    // 1. Try JSON
    try {
      const parsed = JSON.parse(trimmedValue);
      return JSON.stringify(parsed, null, 2);
    } catch (e) {
      /* Not JSON */
    }

    // 2. Try XML
    if (trimmedValue.startsWith('<?xml') || (trimmedValue.startsWith('<') && !trimmedValue.toLowerCase().startsWith('<!doctype html') && !trimmedValue.toLowerCase().startsWith('<html'))) {
      try {
        return await prettier.format(trimmedValue, {
          parser: 'xml',
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          plugins: [parserXml as any],
          printWidth: 80,
        });
      } catch (e) {
        /* Failed XML, try HTML next */
      }
    }

    // 3. Try SQL
    const sqlKeywords = /^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|WITH|MERGE|USE|GRANT|REVOKE|BEGIN|COMMIT|ROLLBACK)/i;
    if (sqlKeywords.test(trimmedValue)) {
      try {
        return formatSql(trimmedValue, { language: 'sql' });
      } catch (e) {
        /* SQL format failed */
      }
    }

    // 4. Try YAML
    if (trimmedValue.startsWith('---') || (trimmedValue.includes(': ') && !trimmedValue.includes('{'))) {
      try {
        return await prettier.format(trimmedValue, {
          parser: 'yaml',
          plugins: [parserYaml],
        });
      } catch (e) {
        /* Not YAML */
      }
    }

    // 5. Try HTML/CSS/JS/Markdown via Prettier
    try {
      if (trimmedValue.toLowerCase().startsWith('<!doctype html') || trimmedValue.toLowerCase().startsWith('<html')) {
        return await prettier.format(trimmedValue, {
          parser: 'html',
          plugins: [parserHtml],
        });
      }
      
      if (trimmedValue.startsWith('# ') || trimmedValue.startsWith('- ') || trimmedValue.startsWith('* ')) {
        return await prettier.format(trimmedValue, {
          parser: 'markdown',
          plugins: [parserMarkdown],
        });
      }

      // Default to JS/Babel if it looks like code
      return await prettier.format(trimmedValue, {
        parser: 'babel',
        plugins: [parserBabel, parserEstree],
      });
    } catch (e) {
      console.error('Final auto-format attempt failed:', e);
      return value; 
    }
  };

  const handleFormat = async (side: 'old' | 'new') => {
    if (side === 'old') {
      const formatted = await detectAndFormat(oldValue);
      setOldValue(formatted);
    } else {
      const formatted = await detectAndFormat(newValue);
      setNewValue(formatted);
    }
  };

  const clearAll = () => {
    setOldValue('');
    setNewValue('');
    setShowDiff(false);
  };

  return (
    <div className="compare-container">
      <div className="toolbar">
        <button onClick={() => handleFormat('old')} title="Auto Format (Left)">
          <Wand2 size={16} /> Auto Format Left
        </button>
        <button onClick={() => handleFormat('new')} title="Auto Format (Right)">
          <Wand2 size={16} /> Auto Format Right
        </button>
        <button className="primary" onClick={() => setShowDiff(!showDiff)}>
          <Columns2 size={16} /> {showDiff ? 'Hide Comparison' : 'Compare Text'}
        </button>
        <button className="danger" onClick={clearAll}>
          <Eraser size={16} /> Clear All
        </button>
      </div>

      <div className="info-bar">
        <span>Auto-detect: SQL, JSON, XML, YAML, JS, HTML, Markdown</span>
      </div>

      {!showDiff ? (
        <div className="text-editors">
          <div className="editor-pane">
            <label>Original Text</label>
            <textarea
              value={oldValue}
              onChange={(e) => setOldValue(e.target.value)}
              placeholder="Paste text here..."
            />
          </div>
          <div className="editor-pane">
            <label>Changed Text</label>
            <textarea
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Paste modified text here..."
            />
          </div>
        </div>
      ) : (
        <div className="diff-viewer">
          <ReactDiffViewer
            oldValue={oldValue}
            newValue={newValue}
            splitView={true}
            compareMethod={DiffMethod.WORDS}
            leftTitle="Original"
            rightTitle="Modified"
          />
        </div>
      )}
    </div>
  );
};

export default CompareTool;
