
import React from 'react';
import { KPI } from '../types';

interface Props {
  kpis: KPI[];
}

const KPICard: React.FC<Props> = ({ kpis }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {kpis.map((kpi, index) => (
        <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-indigo-600 uppercase tracking-wider text-xs">{kpi.name}</h4>
            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
              <span className="text-indigo-600 font-bold text-xs">#{index + 1}</span>
            </div>
          </div>
          <p className="text-slate-900 font-semibold mb-3 leading-tight">{kpi.value}</p>
          <div className="pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-500 leading-relaxed">
              <span className="font-bold text-slate-700">ERP Impact:</span> {kpi.explanation}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICard;
