
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CompanyInfo from './components/CompanyInfo';
import ActivityForm from './components/ActivityForm';
import ActivityTable from './components/ActivityTable';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import ClientsView from './components/ClientsView';
import UsersView from './components/UsersView';
import { Activity, ActivityStatus, CompanyInfoState, Client, User } from './types';

const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: '1',
    company: 'TEAM',
    sector: 'Fiscal',
    description: 'Apuração mensal ICMS',
    estimatedTime: '02:00',
    workedTime: '02:15',
    status: ActivityStatus.COMPLETED,
    observations: 'Entrega antecipada',
    date: new Date().toISOString()
  }
];

const INITIAL_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'TEAM',
    cnpj: '00.000.000/0000-00',
    taxRegime: 'Simples Nacional',
    level: 'Nível operacional',
    contactEmail: 'contato@team.com'
  }
];

const INITIAL_USERS: User[] = [
  {
    id: '1',
    name: 'Izabella Silva',
    email: 'izabella@teamwork.com',
    role: 'admin',
    status: 'active',
    lastLogin: new Date().toISOString()
  }
];

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'clients' | 'users'>('dashboard');
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  
  const [companyInfo, setCompanyInfo] = useState<CompanyInfoState>({
    name: 'TEAM',
    cnpj: '00.000.000/0000-00',
    taxRegime: 'Simples Nacional',
    level: 'Nível operacional'
  });

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAddActivity = (newActivity: Omit<Activity, 'id' | 'date' | 'company'>) => {
    const activity: Activity = {
      ...newActivity,
      id: Math.random().toString(36).substr(2, 9),
      company: companyInfo.name,
      date: new Date().toISOString()
    };
    setActivities([activity, ...activities]);
  };

  const handleImportClients = (newClients: Client[]) => {
    setClients(prev => {
      const existingCnpjs = new Set(prev.map(c => c.cnpj));
      const uniqueNewClients = newClients.filter(c => !existingCnpjs.has(c.cnpj));
      return [...prev, ...uniqueNewClients];
    });
  };

  const handleUpdateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(client => client.id === updatedClient.id ? updatedClient : client));
    
    // Se a empresa editada for a atual no dashboard, atualiza os campos lá também
    if (companyInfo.name === updatedClient.name || companyInfo.cnpj === updatedClient.cnpj) {
      setCompanyInfo({
        name: updatedClient.name,
        cnpj: updatedClient.cnpj,
        taxRegime: updatedClient.taxRegime,
        level: updatedClient.level
      });
    }
  };

  const handleRegisterUser = (newUser: Omit<User, 'id'>) => {
    const user: User = {
      ...newUser,
      id: Math.random().toString(36).substr(2, 9)
    };
    setUsers([...users, user]);
  };

  const handleLogin = (password: string) => {
    if (password === 'admin') {
      setCurrentUser(users[0]);
      setIsAuthenticated(true);
    } else {
      const commonUser: User = {
        id: 'temp',
        name: 'Colaborador',
        email: 'user@teamwork.com',
        role: 'user',
        status: 'active'
      };
      setCurrentUser(commonUser);
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode} 
        userName={currentUser?.name || "Usuário"}
        userRole={currentUser?.role === 'admin' ? "Administrador" : "Colaborador"}
        isAdmin={currentUser?.role === 'admin'}
        onLogout={handleLogout}
        currentView={currentView}
        onNavigate={setCurrentView}
      />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full p-4 sm:p-6 space-y-6">
        {currentView === 'dashboard' && (
          <>
            <CompanyInfo info={companyInfo} setInfo={setCompanyInfo} clients={clients} />
            <ActivityForm onAddActivity={handleAddActivity} />
            <ActivityTable activities={activities} />
          </>
        )}
        
        {currentView === 'clients' && (
          <ClientsView 
            clients={clients} 
            onImportClients={handleImportClients} 
            onUpdateClient={handleUpdateClient}
          />
        )}

        {currentView === 'users' && currentUser?.role === 'admin' && (
          <UsersView users={users} onAddUser={handleRegisterUser} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
