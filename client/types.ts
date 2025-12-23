
export interface Module {
  id: string;
  name: string;
  description: string;
  importance: string;
  dependencies: string[]; // IDs of other modules it integrates with
  phase: 1 | 2 | 3; // 1: Foundation, 2: Growth, 3: Optimization
  category: 'Sales' | 'Marketing' | 'Finance' | 'Operations' | 'HR' | 'Compliance' | 'Maintenance' | 'Workforce' | 'Logistics' | 'HRMS' | 'Procurement' | 'Inventory' | 'DMS' | 'FMS' | 'LossPrevention' | 'Support';
}

export interface KPI {
  name: string;
  value: string;
  explanation: string;
}

export interface Industry {
  id: string;
  name: string;
  icon: string;
  description: string;
  challenges: string[];
  keyChallenges: string[]; // Detailed strategic challenges
  modules: Module[];
  kpis: KPI[];
}

export interface AppState {
  selectedIndustryId: string | null;
  selectedModuleId: string | null;
}
