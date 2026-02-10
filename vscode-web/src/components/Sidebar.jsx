import React from 'react';
import { FileCode, FileJson, FileType, ChevronDown, MoreHorizontal } from 'lucide-react';

export default function Sidebar({ files, activeFile, onFileSelect }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span>Explorer</span>
        <MoreHorizontal size={16} />
      </div>
      <div className="sidebar-header" style={{ cursor: 'pointer' }}>
        <span><ChevronDown size={14} style={{ marginRight: 5 }} /> MY-PROJECT</span>
      </div>
      
      {Object.keys(files).map((fileName) => (
        <div 
          key={fileName} 
          className={`file-item ${activeFile === fileName ? 'active' : ''}`}
          onClick={() => onFileSelect(fileName)}
        >
          {getIcon(files[fileName].language)}
          {fileName}
        </div>
      ))}
    </div>
  );
}

function getIcon(lang) {
  switch(lang) {
    case 'html': return <FileType size={16} color="#e34c26" />;
    case 'css': return <FileType size={16} color="#563d7c" />;
    case 'javascript': return <FileCode size={16} color="#f1e05a" />;
    case 'json': return <FileJson size={16} color="#cbcb41" />;
    default: return <FileCode size={16} color="#ccc" />;
  }
}