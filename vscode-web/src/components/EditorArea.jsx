import React from 'react';
import Editor from '@monaco-editor/react';
import { X, FileCode, FileType, FileJson } from 'lucide-react';

export default function EditorArea({ files, activeFile, openFiles, onTabClick, onCloseTab, onCodeChange }) {
  
  const file = files[activeFile];

  return (
    <div className="editor-container">
      {/* Tabs */}
      <div className="tabs-header">
        {openFiles.map(fileName => (
          <div 
            key={fileName} 
            className={`tab ${activeFile === fileName ? 'active' : ''}`}
            onClick={() => onTabClick(fileName)}
          >
            {getIcon(files[fileName].language)}
            {fileName}
            <span className="close-icon" onClick={(e) => onCloseTab(e, fileName)}>
              <X size={14} />
            </span>
          </div>
        ))}
      </div>

      {/* Monaco Editor */}
      <div style={{ height: 'calc(100% - 35px)' }}>
        {activeFile ? (
          <Editor
            height="100%"
            theme="vs-dark"
            path={file.name}
            defaultLanguage={file.language}
            value={file.value}
            onChange={onCodeChange}
            options={{
              fontSize: 14,
              minimap: { enabled: true },
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        ) : (
          <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#555' }}>
            <div style={{ textAlign: 'center' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" alt="VS Code" width="100" style={{opacity: 0.1, marginBottom: 20}}/>
              <p>Select a file to start editing</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getIcon(lang) {
  switch(lang) {
    case 'html': return <FileType size={14} color="#e34c26" />;
    case 'css': return <FileType size={14} color="#563d7c" />;
    case 'javascript': return <FileCode size={14} color="#f1e05a" />;
    case 'json': return <FileJson size={14} color="#cbcb41" />;
    default: return <FileCode size={14} color="#ccc" />;
  }
}