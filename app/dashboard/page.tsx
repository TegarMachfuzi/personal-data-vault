'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '../components/Layout';

interface FileData {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedAt: string;
}

export default function Dashboard() {
  const [files, setFiles] = useState<FileData[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }
    loadFiles(token);
    
    const interval = setInterval(() => loadFiles(token), 2000);
    return () => clearInterval(interval);
  }, [router]);

  const loadFiles = async (token: string) => {
    try {
      const res = await fetch('/api/data', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const result = await res.json();
        setFiles(result.data || []);
      }
    } catch (error) {
      console.error('Failed to load files');
    }
  };

  const getTotalSize = () => {
    const total = files.reduce((sum, file) => sum + file.size, 0);
    if (total < 1048576) return (total / 1024).toFixed(1) + ' KB';
    return (total / 1048576).toFixed(1) + ' MB';
  };

  const getFileTypeCount = (type: string) => {
    return files.filter(f => f.type.startsWith(type)).length;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return '🖼️';
    if (type.startsWith('video/')) return '🎥';
    if (type.startsWith('audio/')) return '🎵';
    if (type.includes('pdf')) return '📕';
    if (type.includes('word') || type.includes('document')) return '📄';
    if (type.includes('sheet') || type.includes('excel')) return '📊';
    return '📎';
  };

  return (
    <Layout>
      <h2 className="text-3xl font-bold text-white mb-6">Dashboard Audit</h2>
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
          <div className="text-4xl mb-2">📁</div>
          <div className="text-2xl font-bold text-white">{files.length}</div>
          <div className="text-purple-300 text-sm">Total Files</div>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
          <div className="text-4xl mb-2">🖼️</div>
          <div className="text-2xl font-bold text-white">{getFileTypeCount('image/')}</div>
          <div className="text-purple-300 text-sm">Images</div>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
          <div className="text-4xl mb-2">📄</div>
          <div className="text-2xl font-bold text-white">{getFileTypeCount('application/')}</div>
          <div className="text-purple-300 text-sm">Documents</div>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
          <div className="text-4xl mb-2">💾</div>
          <div className="text-2xl font-bold text-white">{getTotalSize()}</div>
          <div className="text-purple-300 text-sm">Storage Used</div>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {files.length === 0 ? (
            <p className="text-purple-300">No activity yet</p>
          ) : (
            files.slice().reverse().slice(0, 10).map((file) => (
              <div key={file.id} className="p-4 bg-white/5 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-all">
                <span className="text-3xl">{getFileIcon(file.type)}</span>
                <div className="flex-1">
                  <p className="text-white font-medium">{file.name}</p>
                  <p className="text-purple-300 text-sm">{formatDate(file.uploadedAt)}</p>
                </div>
                <span className="text-purple-300 text-sm">{(file.size / 1024).toFixed(1)} KB</span>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
