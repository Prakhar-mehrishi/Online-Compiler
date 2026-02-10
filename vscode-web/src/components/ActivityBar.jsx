import React from 'react';
import { Files, Search, GitGraph, Box, Settings } from 'lucide-react';

export default function ActivityBar() {
  return (
    <div className="activity-bar">
      <div className="activity-icon active"><Files size={24} color="#fff" /></div>
      <div className="activity-icon"><Search size={24} color="#fff" /></div>
      <div className="activity-icon"><GitGraph size={24} color="#fff" /></div>
      <div className="activity-icon"><Box size={24} color="#fff" /></div>
      <div style={{ marginTop: 'auto' }} className="activity-icon">
        <Settings size={24} color="#fff" />
      </div>
    </div>
  );
}