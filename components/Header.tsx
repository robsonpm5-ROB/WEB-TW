
import React, { useState, useRef, useEffect } from 'react';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  userName: string;
  userRole: string;
  isAdmin: boolean;
  onLogout: () => void;
  currentView: 'dashboard' | 'clients' | 'users';
  onNavigate: (view: 'dashboard' | 'clients' | 'users') => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isDarkMode, 
  toggleDarkMode, 
  userName, 
  userRole, 
  isAdmin,
  onLogout,
  currentView,
  onNavigate
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <span className="material-icons-outlined text-white text-2xl">groups</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white uppercase">Teamwork</h1>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 h-full">
          <nav className="hidden lg:flex items-center gap-2 h-full">
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`px-4 h-full text-sm font-semibold transition-all border-b-2 flex items-center ${
                currentView === 'dashboard' 
                ? 'text-primary border-primary' 
                : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-primary'
              }`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => onNavigate('clients')}
              className={`px-4 h-full text-sm font-semibold transition-all border-b-2 flex items-center ${
                currentView === 'clients' 
                ? 'text-primary border-primary' 
                : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-primary'
              }`}
            >
              Clientes
            </button>
            {isAdmin && (
              <button 
                onClick={() => onNavigate('users')}
                className={`px-4 h-full text-sm font-semibold transition-all border-b-2 flex items-center ${
                  currentView === 'users' 
                  ? 'text-primary border-primary' 
                  : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-primary'
                }`}
              >
                Usuários
              </button>
            )}
            <button className="px-4 h-full text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary transition-colors border-b-2 border-transparent">
              Relatórios
            </button>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4 border-l border-slate-200 dark:border-slate-700 pl-4 sm:pl-6 relative" ref={menuRef}>
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none"
              aria-label="Toggle theme"
            >
              <span className="material-icons-outlined text-slate-600 dark:text-slate-300">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold leading-none dark:text-white">{userName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{userRole}</p>
              </div>
              
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center border-2 border-primary overflow-hidden shrink-0 hover:ring-4 hover:ring-primary/10 transition-all focus:outline-none"
              >
                <img 
                  alt="User avatar" 
                  className="w-full h-full object-cover"
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=3b82f6&color=fff`} 
                />
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 top-14 w-56 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-800 py-2 z-[100] animate-in fade-in zoom-in duration-200 origin-top-right">
                  <div className="px-4 py-3 border-b border-slate-50 dark:border-slate-800 mb-2 sm:hidden">
                    <p className="text-sm font-semibold dark:text-white">{userName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{userRole}</p>
                  </div>
                  
                  <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors">
                    <span className="material-icons-outlined text-lg">person</span>
                    Meu Perfil
                  </button>
                  {isAdmin && (
                    <button onClick={() => { onNavigate('users'); setIsMenuOpen(false); }} className="w-full px-4 py-2.5 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors">
                      <span className="material-icons-outlined text-lg">manage_accounts</span>
                      Gestão de Acesso
                    </button>
                  )}
                  <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors">
                    <span className="material-icons-outlined text-lg">settings</span>
                    Configurações
                  </button>
                  
                  <div className="h-px bg-slate-100 dark:bg-slate-800 my-2"></div>
                  
                  <button 
                    onClick={onLogout}
                    className="w-full px-4 py-2.5 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-3 transition-colors"
                  >
                    <span className="material-icons-outlined text-lg">logout</span>
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
