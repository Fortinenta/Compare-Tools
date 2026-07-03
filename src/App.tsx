import { useState } from 'react';
import CompareTool from './components/CompareTool';
import JsonViewer from './components/JsonViewer';
import MarkdownPreview from './components/MarkdownPreview';
import './App.css';

type Tab = 'compare' | 'json-viewer' | 'md-preview';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('compare');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Compare Tool</h1>
        <p>Compare and format your SQL queries or any text blocks.</p>
      </header>

      <nav className="tab-nav">
        <button
          className={`tab-btn ${activeTab === 'compare' ? 'active' : ''}`}
          onClick={() => setActiveTab('compare')}
        >
          ⇄ Text Compare
        </button>
        <button
          className={`tab-btn ${activeTab === 'json-viewer' ? 'active' : ''}`}
          onClick={() => setActiveTab('json-viewer')}
        >
          &#123;&#125; JSON Viewer
        </button>
        <button
          className={`tab-btn ${activeTab === 'md-preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('md-preview')}
        >
          &#35; MD Preview
        </button>
      </nav>

      <main>
        {activeTab === 'compare' && <CompareTool />}
        {activeTab === 'json-viewer' && <JsonViewer />}
        {activeTab === 'md-preview' && <MarkdownPreview />}
      </main>

      <footer>
        <p>&copy; 2026 Fort</p>
      </footer>
    </div>
  );
}

export default App;
