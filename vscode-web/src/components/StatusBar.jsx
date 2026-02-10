import React from 'react';
import { GitBranch, Bell, Check } from 'lucide-react';

export default function StatusBar() {
  return (
    <div className="status-bar">
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
          <GitBranch size={12} /> main*
        </div>
        <div>0 errors, 0 warnings</div>
      </div>
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <div>Ln 12, Col 42</div>
        <div>UTF-8</div>
        <div>Javascript</div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Check size={12} />
          <Bell size={12} />
        </div>
      </div>
    </div>
  );
}