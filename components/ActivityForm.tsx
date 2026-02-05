
import React, { useState } from 'react';
import { Activity, ActivityStatus } from '../types';

interface ActivityFormProps {
  onAddActivity: (activity: Omit<Activity, 'id' | 'date' | 'company'>) => void;
}

const ActivityForm: React.FC<ActivityFormProps> = ({ onAddActivity }) => {
  const [formData, setFormData] = useState({
    collaborator: 'IZABELLA',
    sector: '',
    description: '',
    estimatedTime: '',
    workedTime: '',
    observations: '',
    status: ActivityStatus.IN_PROGRESS
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFormData({
      collaborator: 'IZABELLA',
      sector: '',
      description: '',
      estimatedTime: '',
      workedTime: '',
      observations: '',
      status: ActivityStatus.IN_PROGRESS
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.sector) return;

    onAddActivity({
      sector: formData.sector,
      description: formData.description,
      estimatedTime: formData.estimatedTime || '00:00',
      workedTime: formData.workedTime || '00:00',
      status: formData.status,
      observations: formData.observations
    });
    
    // Reset relevant fields
    setFormData(prev => ({
      ...prev,
      description: '',
      estimatedTime: '',
      workedTime: '',
      observations: ''
    }));
  };

  return (
    <section className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-2">
        <span className="material-icons-outlined text-primary text-xl">history_edu</span>
        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Lançamento de Atividade</h2>
      </div>
      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <div className="flex flex-col gap-1.5 md:col-span-1">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Colaborador</label>
            <input 
              name="collaborator"
              value={formData.collaborator}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              type="text" 
            />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-1">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Setor</label>
            <input 
              name="sector"
              value={formData.sector}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              placeholder="Ex: Financeiro" 
              type="text" 
            />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Atividade</label>
            <input 
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              placeholder="Descrição da tarefa" 
              type="text" 
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Tempo Est. (h)</label>
            <input 
              name="estimatedTime"
              value={formData.estimatedTime}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              placeholder="0.00" 
              type="text" 
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Trabalhado (h)</label>
            <input 
              name="workedTime"
              value={formData.workedTime}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2" 
              placeholder="0.00" 
              type="text" 
            />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-6">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">Observações</label>
            <textarea 
              name="observations"
              value={formData.observations}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-primary focus:border-primary transition-all text-sm py-2 px-3" 
              placeholder="Informações adicionais..." 
              rows={2}
            ></textarea>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 dark:border-slate-700 pt-6">
          <button 
            type="submit"
            className="bg-primary hover:bg-primary-hover text-white font-semibold py-2.5 px-8 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <span className="material-icons-outlined text-xl">save</span>
            Salvar Atividade
          </button>
          <button 
            type="button"
            className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-2.5 px-6 rounded-lg transition-all flex items-center gap-2"
          >
            <span className="material-icons-outlined text-xl">schedule</span>
            Horas do dia
          </button>
          <button 
            type="button"
            onClick={handleClear}
            className="border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold py-2.5 px-6 rounded-lg transition-all flex items-center gap-2"
          >
            <span className="material-icons-outlined text-xl">delete_sweep</span>
            Limpar Formulário
          </button>
        </div>
      </form>
    </section>
  );
};

export default ActivityForm;
