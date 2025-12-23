
import React, { useState, useMemo } from 'react';
import { INDUSTRIES } from './constants';
import { Industry, AppState, Module } from './types';
import DependencyVisualizer from './components/DependencyVisualizer';
import KPICard from './components/KPICard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    selectedIndustryId: INDUSTRIES[0].id,
    selectedModuleId: INDUSTRIES[0].modules[0].id,
  });

  const selectedIndustry = useMemo(() => 
    INDUSTRIES.find(i => i.id === state.selectedIndustryId) || INDUSTRIES[0]
  , [state.selectedIndustryId]);

  const selectedModule = useMemo(() => 
    selectedIndustry.modules.find(m => m.id === state.selectedModuleId) || selectedIndustry.modules[0]
  , [selectedIndustry, state.selectedModuleId]);

  const handleIndustrySelect = (id: string) => {
    const industry = INDUSTRIES.find(i => i.id === id);
    setState({
      selectedIndustryId: id,
      selectedModuleId: industry?.modules[0]?.id || null
    });
  };

  const handleModuleSelect = (id: string) => {
    setState(prev => ({ ...prev, selectedModuleId: id }));
  };

  const getPhaseColor = (phase: number) => {
    switch (phase) {
      case 1: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 2: return 'bg-amber-100 text-amber-700 border-amber-200';
      case 3: return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Sales': return '💰';
      case 'Marketing': return '📢';
      case 'Finance': return '📊';
      case 'Operations': return '⚙️';
      case 'Workforce': return '📍';
      case 'HR': return '👥';
      case 'HRMS': return '👤';
      case 'Logistics': return '🚛';
      case 'Compliance': return '📜';
      case 'Maintenance': return '🛠️';
      case 'Procurement': return '🤝';
      case 'LossPrevention': return '🛡️';
      case 'Support': return '🎧';
      case 'Inventory': return '📦';
      default: return '🧩';
    }
  };

  // Group modules by phase for organized display
  const groupedModules = useMemo(() => {
    const groups: { [key: number]: Module[] } = { 1: [], 2: [], 3: [] };
    selectedIndustry.modules.forEach(m => {
      if (groups[m.phase]) groups[m.phase].push(m);
    });
    return groups;
  }, [selectedIndustry]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-inter text-slate-900">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-slate-900 text-slate-300 flex-shrink-0 sticky top-0 md:h-screen overflow-y-auto z-50 shadow-2xl">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-500/20">B</div>
            <div>
              <h1 className="text-white font-bold text-xl leading-tight">Bharat ERP</h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Consultant Guide v6.0</p>
            </div>
          </div>

          <nav className="space-y-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-4">Select Sector</p>
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.id}
                onClick={() => handleIndustrySelect(industry.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group text-left ${
                  state.selectedIndustryId === industry.id 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/50 scale-[1.02]' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="text-2xl group-hover:scale-110 transition-transform flex-shrink-0">{industry.icon}</span>
                <span className="font-semibold text-[11px] leading-tight">{industry.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800 hidden md:block">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              "Building robust Bharat through Digital Process-driven MSMEs."
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24">
        <header className="bg-white border-b border-slate-200 p-8 md:p-12 sticky top-0 z-40 backdrop-blur-md bg-white/80">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{selectedIndustry.icon}</span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{selectedIndustry.name}</h2>
              </div>
              <p className="text-lg text-slate-500 leading-relaxed font-medium">{selectedIndustry.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {selectedIndustry.challenges.map((c, i) => (
                <span key={i} className="text-[9px] bg-red-50 text-red-600 px-2 py-1 rounded-full border border-red-100 font-bold uppercase tracking-wider shadow-sm">
                  ⚠️ {c}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-8 md:p-12 space-y-16">
          
          {/* NEW SECTION: Strategic Industry Challenges */}
          <section className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 border border-red-100">
                <span className="text-2xl font-bold">!</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Strategic Industry Challenges</h3>
                <p className="text-slate-500 text-sm font-medium">Core business hurdles that this ERP implementation aims to solve.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedIndustry.keyChallenges.map((challenge, index) => (
                <div key={index} className="group p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-red-200 hover:shadow-lg transition-all flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-red-700 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-sm font-bold text-slate-700 leading-relaxed group-hover:text-slate-900">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Operational Roadmap</h3>
              <p className="text-slate-500">Modules grouped by implementation priority for {selectedIndustry.name}.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Module List Grouped by Phase */}
              <div className="lg:col-span-1 space-y-8 max-h-[1000px] overflow-y-auto pr-2 custom-scrollbar">
                {[1, 2, 3].map(phase => (
                  <div key={phase} className="space-y-3">
                    <div className="flex items-center gap-2 mb-4">
                       <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black border ${getPhaseColor(phase)}`}>
                        {phase}
                       </span>
                       <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {phase === 1 ? 'Phase 1: Foundation' : phase === 2 ? 'Phase 2: Growth' : 'Phase 3: Expert'}
                       </h5>
                    </div>
                    <div className="space-y-2">
                      {groupedModules[phase].map((m) => (
                        <button
                          key={m.id}
                          onClick={() => handleModuleSelect(m.id)}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all relative overflow-hidden ${
                            state.selectedModuleId === m.id
                              ? 'bg-white border-indigo-600 shadow-xl shadow-indigo-100 translate-x-1'
                              : 'bg-white border-transparent hover:border-slate-300 shadow-sm'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{getCategoryIcon(m.category)}</span>
                            <h4 className={`font-bold text-[11px] leading-tight ${state.selectedModuleId === m.id ? 'text-indigo-700' : 'text-slate-800'}`}>
                              {m.name}
                            </h4>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Module Detail */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-indigo-950 text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden min-h-[450px] border border-white/10">
                  <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <span className="text-[12rem] font-black">{selectedModule.category[0]}</span>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="px-4 py-1.5 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-[10px] font-bold tracking-widest uppercase">
                        Strategic Module
                      </div>
                      <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold tracking-widest uppercase ${getPhaseColor(selectedModule.phase)}`}>
                        Phase {selectedModule.phase}: {selectedModule.category}
                      </div>
                    </div>
                    
                    <h3 className="text-4xl font-black mb-6 leading-tight text-white">{selectedModule.name}</h3>
                    
                    <div className="space-y-8">
                      <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10 shadow-inner">
                        <p className="text-lg text-indigo-50 font-medium leading-relaxed">
                          <span className="text-indigo-400 font-bold block mb-1 uppercase text-xs tracking-widest">Why it matters</span> 
                          {selectedModule.importance}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                        <div className="flex gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/10 shadow-lg">
                            <span className="text-2xl">📋</span>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Functional Description</p>
                            <p className="text-sm text-indigo-100 leading-relaxed font-medium">{selectedModule.description}</p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20">
                            <span className="text-2xl">💡</span>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-white uppercase tracking-widest mb-1">Bharat Business Tip</p>
                            <p className="text-sm text-indigo-50 leading-relaxed font-medium">
                              {selectedModule.category === 'LossPrevention' 
                                ? "Stopping theft is as good as a 10% increase in sales. Digital logs create the fear of surveillance." 
                                : selectedModule.category === 'Procurement'
                                ? "Quotations (RFQ) ensure you never overpay. Always compare three vendors before the Purchase Order."
                                : selectedModule.category === 'Support'
                                ? "Service is your silent salesman. Resolving tickets fast ensures the next order."
                                : "Integrate this with your Finance core for a real-time profitability view."}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <DependencyVisualizer 
                  modules={selectedIndustry.modules} 
                  selectedModuleId={state.selectedModuleId} 
                  onSelectModule={handleModuleSelect}
                />
              </div>
            </div>
          </section>

          {/* Success Metrics */}
          <section className="bg-slate-900 rounded-[3rem] p-12 text-white overflow-hidden relative shadow-2xl border border-white/5">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-12 bg-indigo-500 rounded-full"></div>
                <div>
                  <h3 className="text-3xl font-black tracking-tight">Key Performance Indicators (KPIs)</h3>
                  <p className="text-slate-400 font-medium">Measuring the actual Return On Investment (ROI) of ERP implementation for {selectedIndustry.name}.</p>
                </div>
              </div>
              <KPICard kpis={selectedIndustry.kpis} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
