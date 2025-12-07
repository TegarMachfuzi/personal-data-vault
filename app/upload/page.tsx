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

export default function Upload() {
  const [files, setFiles] = useState<FileData[]>([]);
  const [token, setToken] = useState('');
  const [viewFile, setViewFile] = useState<FileData | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      router.push('/');
      return;
    }
    setToken(storedToken);
    loadFiles(storedToken);
  }, [router]);

  const loadFiles = async (authToken: string) => {
    try {
      const res = await fetch('/api/data', {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        const result = await res.json();
        setFiles(result.data || []);
      }
    } catch (error) {
      console.error('Failed to load files');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;
    
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is too large (max 5MB)`);
        continue;
      }
      
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const res = await fetch('/api/data', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              name: file.name,
              type: file.type,
              size: file.size,
              url: event.target?.result as string
            })
          });
          
          if (res.ok) {
            await loadFiles(token);
          } else {
            alert(`Failed to upload ${file.name}`);
          }
        } catch (error) {
          alert(`Error uploading ${file.name}`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteFile = async (id: string) => {
    try {
      const res = await fetch(`/api/data/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.ok) {
        await loadFiles(token);
      } else {
        alert('Failed to delete file');
      }
    } catch (error) {
      alert('Error deleting file');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return '🖼️';
    if (type.startsWith('video/')) return '🎥';
    if (type.startsWith('audio/')) return '🎵';
    if (type.includes('pdf')) return '📕';
    if (type.includes('word') || type.includes('document')) return '📄';
    if (type.includes('sheet') || type.includes('excel')) return '📊';
    if (type.includes('zip') || type.includes('rar')) return '📦';
    return '📎';
  };

  return (
    <Layout>
      <h2 className="text-3xl font-bold text-white mb-6">Upload Document</h2>
      
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 mb-6">
        <label className="block">
          <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center hover:border-purple-400 transition-all cursor-pointer">
            <div className="text-6xl mb-4">📤</div>
            <p className="text-white font-medium mb-2">Click to upload files</p>
            <p className="text-purple-300 text-sm">Images, PDFs, Documents (max 5MB per file)</p>
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              accept="*/*"
            />
          </div>
        </label>
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Your Files ({files.length})</h3>
        {files.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📁</div>
            <p className="text-purple-300">No files uploaded yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file) => (
              <div key={file.id} className="bg-white/5 rounded-xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all">
                {file.type.startsWith('image/') ? (
                  <img src={file.url} alt={file.name} className="w-full h-40 object-cover" />
                ) : (
                  <div className="w-full h-40 flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                    <span className="text-6xl">{getFileIcon(file.type)}</span>
                  </div>
                )}
                <div className="p-4">
                  <p className="text-white font-medium truncate mb-1">{file.name}</p>
                  <p className="text-purple-300 text-sm mb-3">{formatFileSize(file.size)}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewFile(file)}
                      className="flex-1 px-3 py-2 bg-blue-500/20 text-blue-300 rounded-lg text-sm hover:bg-blue-500/30 transition-all"
                    >
                      View
                    </button>
                    <a
                      href={file.url}
                      download={file.name}
                      className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm text-center hover:from-purple-600 hover:to-pink-600 transition-all"
                    >
                      Download
                    </a>
                    <button
                      onClick={() => deleteFile(file.id)}
                      className="px-3 py-2 bg-red-500/20 text-red-300 rounded-lg text-sm hover:bg-red-500/30 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* View Modal */}
      {viewFile && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setViewFile(null)}>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-white/20 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{viewFile.name}</h3>
                <p className="text-purple-300 text-sm">{formatFileSize(viewFile.size)}</p>
              </div>
              <button onClick={() => setViewFile(null)} className="text-white hover:text-red-300 text-2xl">✕</button>
            </div>
            <div className="p-6">
              {viewFile.type.startsWith('image/') ? (
                <img src={viewFile.url} alt={viewFile.name} className="w-full rounded-xl" />
              ) : viewFile.type.includes('pdf') ? (
                <iframe src={viewFile.url} className="w-full h-[70vh] rounded-xl bg-white" />
              ) : viewFile.type.startsWith('video/') ? (
                <video src={viewFile.url} controls className="w-full rounded-xl" />
              ) : viewFile.type.startsWith('audio/') ? (
                <audio src={viewFile.url} controls className="w-full" />
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">{getFileIcon(viewFile.type)}</div>
                  <p className="text-white mb-4">Preview not available for this file type</p>
                  <a
                    href={viewFile.url}
                    download={viewFile.name}
                    className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    Download to view
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
