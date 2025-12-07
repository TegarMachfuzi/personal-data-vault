'use client';

import { useRouter, usePathname } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
      
      <div className="relative w-64 bg-white/5 backdrop-blur-md border-r border-white/10 p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            🔐 <span>Data Vault</span>
          </h1>
          <p className="text-purple-300 text-xs mt-1">Secure Storage</p>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => router.push('/dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              pathname === '/dashboard'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-purple-200 hover:bg-white/10'
            }`}
          >
            <span className="text-xl">📊</span>
            <span className="font-medium">Dashboard Audit</span>
          </button>
          
          <button
            onClick={() => router.push('/upload')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              pathname === '/upload'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-purple-200 hover:bg-white/10'
            }`}
          >
            <span className="text-xl">📤</span>
            <span className="font-medium">Upload Document</span>
          </button>
          
          <button
            onClick={() => router.push('/access')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              pathname === '/access'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-purple-200 hover:bg-white/10'
            }`}
          >
            <span className="text-xl">🔑</span>
            <span className="font-medium">Kelola Akses</span>
          </button>
        </nav>

        <button 
          onClick={logout} 
          className="absolute bottom-6 left-6 right-6 px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center gap-2"
        >
          <span>🚪</span> Sign Out
        </button>
      </div>

      <div className="relative flex-1 p-6 overflow-auto">
        {children}
      </div>
    </div>
  );
}
