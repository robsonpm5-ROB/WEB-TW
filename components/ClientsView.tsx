
import React, { useState, useRef, useEffect } from 'react';
import { Client } from '../types';

interface ClientsViewProps {
  clients: Client[];
  onImportClients: (newClients: Client[]) => void;
  onUpdateClient: (updatedClient: Client) => void;
}

const ClientsView: React.FC<ClientsViewProps> = ({ clients, onImportClients, onUpdateClient }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [docType, setDocType] = useState<'CPF' | 'CNPJ'>('CNPJ');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.cnpj.includes(searchTerm)
  );

  const formatDocument = (value: string, type: 'CPF' | 'CNPJ') => {
    const raw = value.replace(/\D/g, '');
    if (type === 'CPF') {
      return raw
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
        .substring(0, 14);
    } else {
      return raw
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2')
        .substring(0, 18);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const lines = text.split('\n');
      const importedClients: Client[] = [];
      let dataStarted = false;

      lines.forEach((line) => {
        const columns = line.split(',').map(c => c.trim());
        if (columns.includes('Empresa') && columns.includes('CNPJ')) {
          dataStarted = true;
          return;
        }

        if (dataStarted && columns.length >= 5) {
          const name = columns[1];
          const cnpj = columns[2];
          const regime = columns[3];
          const level = columns[4];

          if (name && name !== 'Empresa') {
            importedClients.push({
              id: Math.random().toString(36).substr(2, 9),
              name: name,
              cnpj: cnpj || '',
              taxRegime: regime || 'Simples Nacional',
              level: level || 'Não definido',
              contactEmail: 'importado@sistema.com'
            });
          }
        }
      });

      if (importedClients.length > 0) {
        onImportClients(importedClients);
        alert(`${importedClients.length} clientes importados com sucesso!`);
      } else {
        alert('Nenhum dado válido encontrado no arquivo.');
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleEditClick = (client: Client) => {
    const rawValue = client.cnpj.replace(/\D/g, '');
    const detectedType = rawValue.length <= 11 ? 'CPF' : 'CNPJ';
    setDocType(detectedType);
    setEditingClient({ 
      ...client, 
      cnpj: formatDocument(client.cnpj, detectedType) 
    });
    setIsEditModalOpen(true);
  };

  const handleDocTypeChange = (newType: 'CPF' | 'CNPJ') => {
    setDocType(newType);
    if (editingClient) {
      setEditingClient({
        ...editingClient,
        cnpj: formatDocument(editingClient.cnpj, newType)
      });
    }
  };

  const handleDocumentInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (editingClient) {
      const formatted = formatDocument(e.target.value, docType);
      setEditingClient({ ...editingClient, cnpj: formatted });
    }
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClient) {
      onUpdateClient(editingClient);
      setIsEditModalOpen(false);
      setEditingClient(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-all">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Gerenciamento de Clientes</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Visualize e gerencie a base de dados das empresas e pessoas físicas</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".csv,.txt" className="hidden" />
          <button onClick={triggerUpload} className="flex-1 sm:flex-none border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold py-2.5 px-6 rounded-lg transition-all flex items-center justify-center gap-2">
            <span className="material-icons-outlined">upload_file</span>
            Importar CSV
          </button>
          <button className="flex-1 sm:flex-none bg-primary hover:bg-primary-hover text-white font-semibold py-2.5 px-6 rounded-lg shadow-md transition-all flex items-center justify-center gap-2">
            <span className="material-icons-outlined">add_business</span>
            Novo Cliente
          </button>
        </div>
      </div>

      <section className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text"
              placeholder="Buscar por nome ou documento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-primary focus:border-primary transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:text-primary transition-colors">
              <span className="material-icons-outlined">file_download</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Empresa / Pessoa</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Identificação</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Regime Tributário</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Nível</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredClients.length > 0 ? filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase">
                        {client.name.substring(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-white">{client.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{client.contactEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-slate-600 dark:text-slate-300 font-mono text-xs">{client.cnpj}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        {client.cnpj.replace(/\D/g, '').length <= 11 ? 'CPF' : 'CNPJ'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                      {client.taxRegime}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <span className="material-icons-outlined text-sm text-amber-500">trending_up</span>
                      {client.level}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEditClick(client)}
                        className="p-1.5 text-slate-400 hover:text-blue-500 transition-colors" 
                        title="Editar"
                      >
                        <span className="material-icons-outlined text-lg">edit</span>
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-red-500 transition-colors" title="Excluir">
                        <span className="material-icons-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                    Nenhum cliente encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal de Edição de Cliente */}
      {isEditModalOpen && editingClient && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <span className="material-icons-outlined text-primary">edit_note</span>
                Editar Cadastro: {editingClient.name}
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUpdateSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nome da Empresa / Nome Fantasia</label>
                  <input 
                    type="text" 
                    value={editingClient.name}
                    onChange={e => setEditingClient({...editingClient, name: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-primary dark:text-white transition-all"
                    required
                  />
                </div>

                {/* Seleção de Tipo de Documento */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase block">Tipo de Identificação</label>
                  <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
                    <button
                      type="button"
                      onClick={() => handleDocTypeChange('CNPJ')}
                      className={`px-6 py-2 rounded-md text-[10px] font-bold uppercase transition-all flex items-center gap-2 ${docType === 'CNPJ' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      <span className="material-icons-outlined text-sm">business</span>
                      CNPJ
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDocTypeChange('CPF')}
                      className={`px-6 py-2 rounded-md text-[10px] font-bold uppercase transition-all flex items-center gap-2 ${docType === 'CPF' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      <span className="material-icons-outlined text-sm">person</span>
                      CPF
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                    Número do {docType}
                  </label>
                  <input 
                    type="text" 
                    value={editingClient.cnpj}
                    maxLength={docType === 'CPF' ? 14 : 18}
                    placeholder={docType === 'CPF' ? '000.000.000-00' : '00.000.000/0000-00'}
                    onChange={handleDocumentInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2.5 px-4 text-sm font-mono focus:ring-2 focus:ring-primary dark:text-white transition-all"
                    required
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-[10px] text-slate-400 italic">Formato: {docType === 'CPF' ? '000.000.000-00' : '00.000.000/0000-00'}</p>
                    <p className="text-[10px] font-bold text-primary">{editingClient.cnpj.length} / {docType === 'CPF' ? 14 : 18}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Regime Tributário</label>
                  <select 
                    value={editingClient.taxRegime}
                    onChange={e => setEditingClient({...editingClient, taxRegime: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-primary dark:text-white transition-all"
                  >
                    <option value="Simples Nacional">Simples Nacional</option>
                    <option value="Lucro Presumido">Lucro Presumido</option>
                    <option value="Lucro Real">Lucro Real</option>
                    <option value="Isento / Pessoa Física">Isento / Pessoa Física</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nível de Atendimento</label>
                  <input 
                    type="text" 
                    value={editingClient.level}
                    onChange={e => setEditingClient({...editingClient, level: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-primary dark:text-white transition-all"
                    placeholder="Ex: Estratégico"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Email para Notificações</label>
                  <input 
                    type="email" 
                    value={editingClient.contactEmail || ''}
                    onChange={e => setEditingClient({...editingClient, contactEmail: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-primary dark:text-white transition-all"
                    placeholder="email@cliente.com"
                  />
                </div>
              </div>
              <div className="pt-6 flex gap-3 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold py-3 rounded-xl transition-all hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Descartar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                >
                  Atualizar Dados
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientsView;
