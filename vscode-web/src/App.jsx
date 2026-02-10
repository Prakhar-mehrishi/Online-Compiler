import React, { useState } from 'react';
import './styles/main.css';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import EditorArea from './components/EditorArea';
import StatusBar from './components/StatusBar';

const initialFiles = {
  'index.html': { name: 'index.html', language: 'html', value: '\n<html>\n  <body>\n    <h1>Hello World</h1>\n  </body>\n</html>' },
  'styles.css': { name: 'styles.css', language: 'css', value: 'body {\n  background: #1e1e1e;\n  color: #fff;\n}' },
  'script.js': { name: 'script.js', language: 'javascript', value: 'console.log("Hello from the browser!");' },
  'package.json': { name: 'package.json', language: 'json', value: '{\n  "name": "vscode-web",\n  "version": "1.0.0"\n}' }
};

export default function App() {
  const [files, setFiles] = useState(initialFiles);
  const [activeFile, setActiveFile] = useState('script.js');
  const [openFiles, setOpenFiles] = useState(['script.js', 'index.html']);

  const handleFileSelect = (fileName) => {
    if (!openFiles.includes(fileName)) {
      setOpenFiles([...openFiles, fileName]);
    }
    setActiveFile(fileName);
  };

  const handleCloseTab = (e, fileName) => {
    e.stopPropagation();
    const newOpenFiles = openFiles.filter(f => f !== fileName);
    setOpenFiles(newOpenFiles);
    if (activeFile === fileName) {
      setActiveFile(newOpenFiles.length > 0 ? newOpenFiles[newOpenFiles.length - 1] : null);
    }
  };

  const handleCodeChange = (value) => {
    if (activeFile) {
      setFiles({ ...files, [activeFile]: { ...files[activeFile], value } });
    }
  };

  return (
    <div className="app-container">
      <ActivityBar />
      <div className="main-content">
        <Sidebar files={files} activeFile={activeFile} onFileSelect={handleFileSelect} />
        <EditorArea 
          files={files} 
          activeFile={activeFile} 
          openFiles={openFiles} 
          onTabClick={setActiveFile} 
          onCloseTab={handleCloseTab}
          onCodeChange={handleCodeChange}
        />
      </div>
      <StatusBar />
    </div>
  );
}