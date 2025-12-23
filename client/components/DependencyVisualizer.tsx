
import React, { useMemo } from 'react';
import { Module } from '../types';

interface Props {
  modules: Module[];
  selectedModuleId: string | null;
  onSelectModule: (id: string) => void;
}

const DependencyVisualizer: React.FC<Props> = ({ modules, selectedModuleId, onSelectModule }) => {
  const selectedModule = modules.find(m => m.id === selectedModuleId);

  // Advanced dependency tracing logic
  const ecosystem = useMemo(() => {
    if (!selectedModuleId) return null;

    const directUp = new Set<string>(); // Modules this depends on
    const directDown = new Set<string>(); // Modules depending on this
    const indirectUp = new Set<string>(); // Chained requirements
    const indirectDown = new Set<string>(); // Chained impacts

    // 1. Direct Upstream
    selectedModule?.dependencies.forEach(id => directUp.add(id));

    // 2. Direct Downstream
    modules.filter(m => m.dependencies.includes(selectedModuleId)).forEach(m => directDown.add(m.id));

    // 3. Indirect Upstream (Recursive Search)
    const traceUp = (ids: string[]) => {
      const nextBatch: string[] = [];
      ids.forEach(id => {
        const mod = modules.find(m => m.id === id);
        mod?.dependencies.forEach(depId => {
          if (!directUp.has(depId) && !indirectUp.has(depId) && depId !== selectedModuleId) {
            indirectUp.add(depId);
            nextBatch.push(depId);
          }
        });
      });
      if (nextBatch.length > 0) traceUp(nextBatch);
    };
    traceUp(Array.from(directUp));

    // 4. Indirect Downstream (Recursive Search)
    const traceDown = (ids: string[]) => {
      const nextBatch: string[] = [];
      ids.forEach(id => {
        modules.filter(m => m.dependencies.includes(id)).forEach(m => {
          if (!directDown.has(m.id) && !indirectDown.has(m.id) && m.id !== selectedModuleId) {
            indirectDown.add(m.id);
            nextBatch.push(m.id);
          }
        });
      });
      if (nextBatch.length > 0) traceDown(nextBatch);
    };
    traceDown(Array.from(directDown));

    return { directUp, directDown, indirectUp, indirectDown };
  }, [selectedModuleId, modules, selectedModule]);

  if (!selectedModuleId || !selectedModule || !ecosystem) {
    return (
      <div className="bg-white p-8 rounded-xl border border-slate-200 text-center">
        <p className="text-slate-500 italic">Select a module above to visualize its ecosystem dependencies.</p>
      </div>
    );
  }

  const renderModuleNode = (id: string, type: 'direct-up' | 'direct-down' | 'indirect-up' | 'indirect-down') => {
    const mod = modules.find(m => m.id === id);
    if (!mod) return null;

    const label = {
      'direct-up': 'NEEDS',
      'direct-down': 'AFFECTS',
      'indirect-up': 'INDIRECT REQ',
      'indirect-down': 'INDIRECT IMPACT'
    }[type];

    const styles = {
      'direct-up': 'border-blue-400 bg-blue-50 text-blue-700',
      'direct-down': 'border-emerald-400 bg-emerald-50 text-emerald-700',
      'indirect-up': 'border-slate-300 bg-slate-50 text-slate-500 border-dotted opacity-75',
      'indirect-down': 'border-slate-300 bg-slate-50 text-slate-500 border-dotted opacity-75'
    }[type];

    return (
      <div 
        key={id}
        onClick={() => onSelectModule(id)}
        className={`p-3 rounded-lg border-2 transition-all cursor-pointer hover:scale-105 hover:shadow-md ${styles} w-36 text-center shrink-0`}
      >
        <p className="text-[8px] font-black uppercase tracking-tighter mb-1 opacity-60">{label}</p>
        <p className="text-[10px] font-bold leading-tight">{mod.name}</p>
      </div>
    );
  };

  const hasAny = ecosystem.directUp.size > 0 || ecosystem.directDown.size > 0 || ecosystem.indirectUp.size > 0 || ecosystem.indirectDown.size > 0;

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-xl font-black flex items-center gap-3">
          <span className="w-2.5 h-8 bg-indigo-600 rounded-full"></span>
          Dependency Ecosystem
        </h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-400">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span> Upstream
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Downstream
          </div>
        </div>
      </div>
      
      <div className="relative flex flex-col items-center gap-12">
        {/* Upstream Container */}
        {(ecosystem.directUp.size > 0 || ecosystem.indirectUp.size > 0) && (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
              {/* Fix: Cast to string[] to resolve 'unknown' type assignment error to 'id' in map */}
              {(Array.from(ecosystem.indirectUp) as string[]).map(id => renderModuleNode(id, 'indirect-up'))}
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
              {/* Fix: Cast to string[] to resolve 'unknown' type assignment error to 'id' in map */}
              {(Array.from(ecosystem.directUp) as string[]).map(id => renderModuleNode(id, 'direct-up'))}
            </div>
            <div className="h-8 w-px bg-gradient-to-t from-indigo-500 to-transparent"></div>
          </div>
        )}

        {/* Central CORE Node */}
        <div className="z-10 bg-indigo-600 text-white p-6 rounded-2xl shadow-2xl w-56 text-center border-4 border-indigo-200 ring-8 ring-indigo-50">
          <p className="font-black text-[9px] uppercase tracking-[0.2em] mb-2 opacity-80">SELECTED CORE</p>
          <p className="text-lg font-black leading-tight">{selectedModule.name}</p>
        </div>

        {/* Downstream Container */}
        {(ecosystem.directDown.size > 0 || ecosystem.indirectDown.size > 0) && (
          <div className="flex flex-col items-center gap-4">
            <div className="h-8 w-px bg-gradient-to-b from-indigo-500 to-transparent"></div>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
              {/* Fix: Cast to string[] to resolve 'unknown' type assignment error to 'id' in map */}
              {(Array.from(ecosystem.directDown) as string[]).map(id => renderModuleNode(id, 'direct-down'))}
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
              {/* Fix: Cast to string[] to resolve 'unknown' type assignment error to 'id' in map */}
              {(Array.from(ecosystem.indirectDown) as string[]).map(id => renderModuleNode(id, 'indirect-down'))}
            </div>
          </div>
        )}

        {!hasAny && (
          <div className="p-10 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 w-full max-w-md">
            <p className="text-slate-400 text-sm font-medium">This module operates as a standalone strategic component with no direct technical dependencies mapped.</p>
          </div>
        )}
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-100 flex gap-4">
          <span className="text-2xl">🔗</span>
          <div>
            <p className="font-black text-indigo-900 mb-1 text-xs uppercase tracking-wide">Strategic Integration</p>
            <p className="text-indigo-700 text-xs leading-relaxed font-medium">
               Chained dependencies show the "Ripple Effect". A failure in an upstream module will eventually impact downstream expert-level operations.
            </p>
          </div>
        </div>
        <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-4">
          <span className="text-2xl">🇮🇳</span>
          <div>
            <p className="font-black text-emerald-900 mb-1 text-xs uppercase tracking-wide">Indian Context</p>
            <p className="text-emerald-700 text-xs leading-relaxed font-medium">
              For Indian MSMEs, these links ensure that data flow from Procurement to Finance automates GST Input Tax Credit (ITC) reconciliation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DependencyVisualizer;
