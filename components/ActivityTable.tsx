
import React from 'react';
import { Activity, ActivityStatus } from '../types';

interface ActivityTableProps {
  activities: Activity[];
}

const ActivityTable: React.FC<ActivityTableProps> = ({ activities }) => {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-icons-outlined text-primary text-xl">list_alt</span>
          <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Atividades Recentes</h2>
        </div>
        <div className="flex gap-2">
          <button className="p-1.5 text-slate-400 hover:text-primary transition-colors focus:outline-none">
            <span className="material-icons-outlined">filter_list</span>
          </button>
          <button className="p-1.5 text-slate-400 hover:text-primary transition-colors focus:outline-none">
            <span className="material-icons-outlined">download</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Empresa</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Setor</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Atividade</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Tempo Est.</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Tempo Trab.</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Observações</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {activities.map((activity) => (
              <tr key={activity.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4 font-medium dark:text-white">{activity.company}</td>
                <td className="px-6 py-4 dark:text-slate-300">{activity.sector}</td>
                <td className="px-6 py-4 dark:text-slate-300">{activity.description}</td>
                <td className="px-6 py-4 dark:text-slate-300">{activity.estimatedTime}</td>
                <td className="px-6 py-4 font-semibold text-primary">{activity.workedTime}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    activity.status === ActivityStatus.COMPLETED 
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' 
                      : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                  }`}>
                    {activity.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500 dark:text-slate-400 max-w-xs truncate">
                  {activity.observations}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="p-1 text-slate-400 hover:text-primary transition-colors focus:outline-none">
                    <span className="material-icons-outlined text-lg">edit</span>
                  </button>
                </td>
              </tr>
            ))}
            {/* Empty rows representation if data is small, to match visual from screenshot */}
            <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-slate-300 dark:text-slate-600">...</td>
              <td className="px-6 py-4 text-center text-slate-300 dark:text-slate-600">...</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 transition-colors">
        <p>Mostrando {activities.length} de {activities.length + 10} registros</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Anterior</button>
          <button className="px-3 py-1 border border-primary text-primary rounded bg-primary/5 font-semibold">1</button>
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">2</button>
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Próximo</button>
        </div>
      </div>
    </section>
  );
};

export default ActivityTable;
