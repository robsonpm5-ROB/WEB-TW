
import React, { useState, useRef, useEffect } from 'react';
import { CompanyInfoState, Client } from '../types';

interface CompanyInfoProps {
  info: CompanyInfoState;
  setInfo: (info: CompanyInfoState) => void;
  clients: Client[];
}

const CompanyInfo: React.FC<CompanyInfoProps> = ({ info, setInfo, clients }) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInfo({ ...info, name: value });

    if (value.length > 0) {
      const filtered = clients.filter(client =>
        client.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredClients(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSelectClient = (client: Client) => {
    setInfo({
      name: client.name,
      cnpj: client.cnpj,
      taxRegime: client.taxRegime,
      level: client.level
    });
    setShowSuggestions(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  };

  return (
    <section className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-2">
        <span className="material-icons-outlined text-primary text-xl">business</span>
        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Informações da Empresa</h2>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Empresa com Autocomplete */}
          <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Empresa</label>
            <div className="relative">
              <input 
                name="name"
                value={info.name}
                onChange={handleNameChange}
                onFocus={() => info.name.length > 0 && setShowSuggestions(true)}
                className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
                placeholder="Digite para buscar..." 
                type="text" 
                autoComplete="off"
              />
              {showSuggestions && filteredClients.length > 0 && (
                <div className="absolute z-[60] left-0 right-0 mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
                  {filteredClients.map((client) => (
                    <button
                      key={client.id}
                      type="button"
                      onClick={() => handleSelectClient(client)}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex flex-col border-b last:border-0 border-slate-50 dark:border-slate-800"
                    >
                      <span className="text-sm font-semibold text-slate-800 dark:text-white">{client.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">{client.cnpj}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">CNPJ</label>
            <input 
              name="cnpj"
              value={info.cnpj}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              placeholder="00.000.000/0000-00" 
              type="text" 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Regime Tributário</label>
            <select 
              name="taxRegime"
              value={info.taxRegime}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2"
            >
              <option value="Simples Nacional">Simples Nacional</option>
              <option value="Lucro Presumido">Lucro Presumido</option>
              <option value="Lucro Real">Lucro Real</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Nível</label>
            <input 
              name="level"
              value={info.level}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              placeholder="Nível operacional" 
              type="text" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyInfo;
