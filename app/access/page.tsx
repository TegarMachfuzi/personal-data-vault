'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '../components/Layout';

interface FileData {
  id: number;
  name: string;
}

interface AccessData {
  id: number;
  fileId: number;
  permission: string;
  grantedAt: string;
  file: FileData;
  user: { id: number; email: string; name: string | null };
}

export default function Access() {
  const [files, setFiles] = useState<FileData[]>([]);
  const [access, setAccess] = useState<AccessData[]>([]);
  const [token, setToken] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      router.push('/');
      return;
    }
    setToken(storedToken);
    loadData(storedToken);
  }, [router]);

  const loadData = async (authToken: string) => {
    try {
      const [filesRes, accessRes] = await Promise.all([
        fetch('/api/data', { headers: { 'Authorization': `Bearer ${authToken}` } }),
        fetch('/api/access', { headers: { 'Authorization': `Bearer ${authToken}` } })
      ]);
      if (filesRes.ok) {
        const result = await filesRes.json();
        setFiles(result.data || []);
      }
      if (accessRes.ok) {
        const result = await accessRes.json();
        setAccess(result.data || []);
      }
    } catch (error) {
      console.error('Failed to load data');
    }
  };

  const grantAccess = async () => {
    if (!selectedFile || !userEmail) {
      alert('Please select a file and enter user email');
      return;
    }

    try {
      const res = await fetch('/api/access', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ fileId: parseInt(selectedFile), userEmail, permission: 'read' })
      });

      if (res.ok) {
        setShowModal(false);
        setSelectedFile('');
        setUserEmail('');
        await loadData(token);
      } else {
        const result = await res.json();
        alert(result.error || 'Failed to grant access');
      }
    } catch (error) {
      alert('Error granting access');
    }
  };

  const revokeAccess = async (id: number) => {
    if (!confirm('Revoke access?')) return;

    try {
      const res = await fetch(`/api/access/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        await loadData(token);
      } else {
        alert('Failed to revoke access');
      }
    } catch (error) {
      alert('Error revoking access');
    }
  };

  return (
    <Layout>
      <h2 className="text-3xl font-bold text-white mb-6">Access Management</h2>
      
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Granted Access</h3>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            + Grant Access
          </button>
        </div>

        {access.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔐</div>
            <p className="text-purple-300">No access granted yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {access.map((item) => (
              <div key={item.id} className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    {item.user.email[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="text-white font-medium">{item.user.name || item.user.email}</div>
                    <div className="text-purple-300 text-sm">📄 {item.file.name} • {item.permission}</div>
                  </div>
                </div>
                <button
                  onClick={() => revokeAccess(item.id)}
                  className="px-3 py-1 bg-red-500/20 text-red-300 rounded-lg text-sm hover:bg-red-500/30 transition-all"
                >
                  Revoke
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-semibold text-white mb-4">Grant Access</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-purple-300 text-sm mb-2">Select File</label>
                <select
                  value={selectedFile}
                  onChange={(e) => setSelectedFile(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="">Choose a file...</option>
                  {files.map((file) => (
                    <option key={file.id} value={file.id}>{file.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-purple-300 text-sm mb-2">User Email</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={grantAccess}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  Grant
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
