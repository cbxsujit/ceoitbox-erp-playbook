
import { Industry } from './types';

// Helper to generate the new standard modules for any industry
const getExtraModules = (id: string): any[] => [
  { 
    id: `proc_${id}`, 
    name: 'Procurement & Supplier Management', 
    category: 'Procurement', 
    phase: 1, 
    description: 'Managing Request For Quotation (RFQ), Purchase Order (PO) generation, and Vendor performance ratings.', 
    importance: 'Phase 1: Essential for transparent sourcing and cost control with external suppliers.', 
    dependencies: [`fin_${id}`] 
  },
  { 
    id: `theft_${id}`, 
    name: 'Loss Prevention & Security (LPS)', 
    category: 'LossPrevention', 
    phase: 2, 
    description: 'Specific tracking of "Missing and Theft" items, inventory shrinkage, and unauthorized asset movement.', 
    importance: 'Phase 2: Directly impacts bottom-line profitability by stopping internal and external leakage.', 
    dependencies: [`inv_${id}`] 
  },
  { 
    id: `help_${id}`, 
    name: 'Customer Helpdesk & Support (CHS)', 
    category: 'Support', 
    phase: 2, 
    description: 'Ticketing system for post-sale support, warranty claims, and Service Level Agreement (SLA) tracking.', 
    importance: 'Phase 2: Ensures long-term customer retention and handles multi-channel support queries.', 
    dependencies: [`sls_${id}`] 
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'mfg',
    name: 'Manufacturing (General Factories)',
    icon: '🏭',
    description: 'Turning raw materials into finished goods via labor, machinery, and organized processing (Enterprise Resource Planning - ERP).',
    challenges: ['Production bottlenecks', 'Inventory shrinkage', 'Machine downtime', 'Material wastage'],
    keyChallenges: [
      'Rising cost of raw material procurement and lack of alternate sourcing',
      'Maintaining consistent product quality across multiple shifts',
      'Compliance with evolving GST norms and E-way bill complexities',
      'High energy consumption and lack of machine-level monitoring'
    ],
    kpis: [
      { name: 'OEE (Overall Equipment Effectiveness)', value: '85%+', explanation: 'Measures machine health and speed. ERP data identifies exactly which shift or operator is causing downtime.' },
      { name: 'OTIF (On-Time In-Full)', value: '98%', explanation: 'Measures delivery accuracy. Integrating production with dispatch ensures orders are never missed.' },
      { name: 'Scrap Recovery Rate', value: '95%+', explanation: 'Tracks the effectiveness of Waste Material Management by measuring recycled versus discarded material.' }
    ],
    modules: [
      { id: 'fin_mfg', name: 'Finance & GST Compliance', category: 'Finance', phase: 1, description: 'General Ledger, Accounts Payable, and Goods and Services Tax (GST) automation.', importance: 'Phase 1: Foundation for financial transparency and legal compliance.', dependencies: [] },
      { id: 'inv_mfg', name: 'Inventory Management System', category: 'Inventory', phase: 1, description: 'Raw material and Finished Goods tracking with Stock Keeping Units (SKU).', importance: 'Phase 1: Prevents production halts and material leakage.', dependencies: [] },
      { id: 'pms_mfg', name: 'Production Management System (PMS)', category: 'Operations', phase: 1, description: 'The digital command center of your factory. It creates "Work Orders"—simple digital instructions—that tell your team exactly what to make. It directly links to your Inventory, automatically checking if you have enough raw materials before a job starts, so production never grinds to a halt.', importance: 'Phase 1: Tracks what is actually produced versus planned.', dependencies: ['inv_mfg'] },
      { id: 'sls_mfg', name: 'Sales & Dealer CRM', category: 'Sales', phase: 2, description: 'Customer Relationship Management (CRM) for managing B2B dealer sales pipelines.', importance: 'Phase 2: Drives revenue growth through systematic lead follow-ups.', dependencies: ['fin_mfg'] },
      { id: 'mkt_mfg', name: 'Marketing & Brand Awareness', category: 'Marketing', phase: 2, description: 'Managing industrial brand campaigns and digital outreach to distributors.', importance: 'Phase 2: Expands the factory reach beyond local geographies.', dependencies: [] },
      { id: 'log_mfg', name: 'Logistics & Dispatch System', category: 'Logistics', phase: 2, description: 'Fleet management and delivery route optimization for finished goods.', importance: 'Phase 2: Ensures on-time delivery and reduces freight overhead costs.', dependencies: ['pms_mfg'] },
      { id: 'task_mfg', name: 'Task Delegation Module', category: 'Workforce', phase: 2, description: 'Digital assignment of tasks and maintenance duties to specific supervisors.', importance: 'Phase 2: Increases shop-floor accountability and reduces manual oversight.', dependencies: ['pms_mfg'] },
      { id: 'dms_mfg', name: 'Document Management System (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for technical drawings and quality certificates.', importance: 'Phase 2: Ensures staff always use the latest approved technical versions.', dependencies: [] },
      { id: 'waste_mfg', name: 'Waste Material Management', category: 'Compliance', phase: 3, description: 'Tracking scrap metal, chemical waste, and recycling cycles.', importance: 'Phase 3: Turns waste into secondary revenue and ensures environmental compliance.', dependencies: ['pms_mfg'] },
      { id: 'fms_mfg', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Workflow automation for internal approvals and Quality Control passes.', importance: 'Phase 3: Eliminates administrative bottlenecks and paper-based delays.', dependencies: ['fin_mfg', 'pms_mfg'] },
      ...getExtraModules('mfg')
    ]
  },
  {
    id: 'ret',
    name: 'Retail & E-commerce',
    icon: '🛒',
    description: 'B2C and B2B retail operations across physical stores and digital marketplaces.',
    challenges: ['Stock inaccuracy', 'Last-mile delays', 'Customer churn', 'Payment reconciliation'],
    keyChallenges: [
      'Intense pricing competition from global e-commerce giants',
      'Inventory fragmentation across multiple store locations and warehouses',
      'High labor turnover and lack of consistent retail floor training',
      'Complexity in reconciling diverse payment modes (UPI, Cards, EMI, Cash)'
    ],
    kpis: [
      { name: 'Sales Per Square Foot', value: '₹5,000+', explanation: 'Measures store productivity. ERP data helps optimize shelf-space based on sales velocity.' },
      { name: 'Inventory Accuracy', value: '99%', explanation: 'Ensures system stock matches physical shelf stock via barcode/RFID integration.' },
      { name: 'Customer Lifetime Value (CLV)', value: 'High', explanation: 'Measures long-term profitability per customer via integrated CRM data.' }
    ],
    modules: [
      { id: 'fin_ret', name: 'Finance & POS Reconciliation', category: 'Finance', phase: 1, description: 'Point of Sale (POS) integration with financial ledger for daily cash balancing.', importance: 'Phase 1: Foundation for stopping counter-level financial leakage.', dependencies: [] },
      { id: 'inv_ret', name: 'Omnichannel Inventory System', category: 'Inventory', phase: 1, description: 'Real-time stock sync across physical stores and online websites.', importance: 'Phase 1: Prevents "Out-of-Stock" scenarios that drive customers away.', dependencies: [] },
      { id: 'pms_ret', name: 'Store Operations Management', category: 'Operations', phase: 1, description: 'Managing store opening/closing, billing queues, and shelf restocking.', importance: 'Phase 1: Core engine for daily retail discipline.', dependencies: ['inv_ret'] },
      { id: 'sls_ret', name: 'Retail Sales CRM', category: 'Sales', phase: 2, description: 'Managing walk-in customer data and personalized sales offers.', importance: 'Phase 2: Increases sales conversion through personalized customer service.', dependencies: ['fin_ret'] },
      { id: 'mkt_ret', name: 'Loyalty & Digital Marketing', category: 'Marketing', phase: 2, description: 'Managing SMS/Email campaigns and membership reward points.', importance: 'Phase 2: Drives repeat visits and increases customer brand loyalty.', dependencies: [] },
      { id: 'log_ret', name: 'Last-Mile Dispatch System', category: 'Logistics', phase: 2, description: 'Tracking home delivery partners and optimizing delivery routes.', importance: 'Phase 2: Crucial for meeting E-commerce delivery speed expectations.', dependencies: ['inv_ret'] },
      { id: 'task_ret', name: 'Store Staff Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning cleaning, refilling, and billing tasks to store staff.', importance: 'Phase 2: Ensures the store is always ready for walk-in customers.', dependencies: [] },
      { id: 'dms_ret', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing purchase invoices, rent leases, and HR records.', importance: 'Phase 2: Centralized repository for all store-level audits.', dependencies: [] },
      { id: 'waste_ret', name: 'Packaging Waste Management', category: 'Compliance', phase: 3, description: 'Tracking and recycling plastic and cardboard packaging waste.', importance: 'Phase 3: Vital for modern sustainability and regulatory compliance.', dependencies: [] },
      { id: 'fms_ret', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of "Return-to-Refund" customer sequences.', importance: 'Phase 3: Drastically improves customer trust by speeding up refunds.', dependencies: ['sls_ret'] },
      ...getExtraModules('ret')
    ]
  },
  {
    id: 're',
    name: 'Real Estate & Construction',
    icon: '🏢',
    description: 'Residential and commercial land development and project construction.',
    challenges: ['Project overruns', 'Material theft', 'RERA compliance', 'Contractor delays'],
    keyChallenges: [
      'Fluctuating cement and steel prices leading to budget instability',
      'Managing diverse sub-contractor pools with inconsistent progress reporting',
      'Strict RERA timelines and the risk of massive penalties for delays',
      'Inventory loss and material pilferage at remote construction sites'
    ],
    kpis: [
      { name: 'Cost Per Square Foot', value: 'Budgeted', explanation: 'ERP tracks actual labor and material spend versus the initial project budget.' },
      { name: 'Material Shrinkage %', value: '<2%', explanation: 'Detects theft of cement, steel, or tiles at remote construction sites.' },
      { name: 'RERA On-Time Delivery', value: '100%', explanation: 'Tracks construction milestones to ensure compliance with Real Estate Regulatory Authority dates.' }
    ],
    modules: [
      { id: 'fin_re', name: 'Project Finance & RERA', category: 'Finance', phase: 1, description: 'Escrow account management and statutory regulatory reporting.', importance: 'Phase 1: Essential for legal and financial health of the developer.', dependencies: [] },
      { id: 'inv_re', name: 'Construction Site Inventory', category: 'Inventory', phase: 1, description: 'Tracking steel, cement, and electrical stocks across multiple sites.', importance: 'Phase 1: Prevents material theft and project halts due to stock-outs.', dependencies: [] },
      { id: 'pms_re', name: 'Construction Management (PMS)', category: 'Operations', phase: 1, description: 'Work Breakdown Structure (WBS) and site logs for building milestones.', importance: 'Phase 1: Heart of on-time project delivery for developers.', dependencies: ['inv_re'] },
      { id: 'sls_re', name: 'Property Booking CRM', category: 'Sales', phase: 2, description: 'Managing unit bookings, payment plans, and agent commissions.', importance: 'Phase 2: Drives cash flow from customer installment payments.', dependencies: ['fin_re'] },
      { id: 'mkt_re', name: 'Real Estate Marketing', category: 'Marketing', phase: 2, description: 'Managing site visit inquiries and digital lead generation for units.', importance: 'Phase 2: populates the sales funnel with high-intent buyers.', dependencies: [] },
      { id: 'log_re', name: 'Site Material Logistics', category: 'Logistics', phase: 2, description: 'Tracking Ready-Mix Concrete (RMC) trucks and heavy cranes.', importance: 'Phase 2: Optimizes the movement of heavy materials to the site.', dependencies: ['pms_re'] },
      { id: 'task_re', name: 'Contractor Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning specific construction tasks to sub-contractors with logs.', importance: 'Phase 2: Controls labor costs and contractor billing accuracy.', dependencies: ['pms_re'] },
      { id: 'dms_re', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing blueprints, CAD files, and buyer title deeds.', importance: 'Phase 2: Critical for legal audit and customer handover.', dependencies: [] },
      { id: 'waste_re', name: 'Construction Waste Management', category: 'Compliance', phase: 3, description: 'Tracking debris disposal and steel/wood scrap recycling.', importance: 'Phase 3: expert level profitability through scrap recovery.', dependencies: ['pms_re'] },
      { id: 'fms_re', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of "Booking-to-Handover" approval sequence.', importance: 'Phase 3: Professionalizes the high-value customer journey.', dependencies: ['sls_re'] },
      ...getExtraModules('re')
    ]
  },
  {
    id: 'trd',
    name: 'Trading & Distributorship',
    icon: '📦',
    description: 'Bulk procurement and market distribution for industrial or consumer brands.',
    challenges: ['Thin margins', 'Credit risk', 'Stock aging', 'Route inefficiency'],
    keyChallenges: [
      'Managing retailer credit cycles and high risk of bad debts',
      'Inventory aging for perishable or technology-dependent products',
      'Inefficient route planning for delivery fleets leading to high fuel costs',
      'Complexity in managing multiple brand schemes and trade discounts'
    ],
    kpis: [
      { name: 'Credit Cycle Days', value: '<30 Days', explanation: 'Measures how fast retailers pay. ERP alerts reduce the collection time.' },
      { name: 'Inventory Turnover', value: 'High', explanation: 'Measures how fast trading capital moves from purchase to sale.' },
      { name: 'Order Fill Rate', value: '98%', explanation: 'Ability to deliver exactly what the retailer asked for on time.' }
    ],
    modules: [
      { id: 'fin_trd', name: 'Trade Finance & Credit Control', category: 'Finance', phase: 1, description: 'Managing retailer credit limits and Goods and Services Tax (GST) compliance.', importance: 'Phase 1: Foundation to prevent bad debts and capital blockage.', dependencies: [] },
      { id: 'inv_trd', name: 'Bulk Trading Inventory', category: 'Inventory', phase: 1, description: 'Aging analysis and batch tracking for bulk stock holdings.', importance: 'Phase 1: Critical for managing capital risk in trading.', dependencies: [] },
      { id: 'pms_trd', name: 'Warehouse Ops Management', category: 'Operations', phase: 1, description: 'Managing inward shipments and daily picking operations.', importance: 'Phase 1: Core operational engine for high-volume trading.', dependencies: ['inv_trd'] },
      { id: 'sls_trd', name: 'Dealer Sales CRM', category: 'Sales', phase: 2, description: 'Managing secondary sales orders from the retail market.', importance: 'Phase 2: Drives market visibility and retailer relationship growth.', dependencies: ['fin_trd'] },
      { id: 'mkt_trd', name: 'Channel Marketing & Schemes', category: 'Marketing', phase: 2, description: 'Managing retail schemes, discounts, and shop branding.', importance: 'Phase 2: Increases retailer loyalty and market shelf-space.', dependencies: [] },
      { id: 'log_trd', name: 'Logistics & Van Dispatch', category: 'Logistics', phase: 2, description: 'Route optimization for daily city-wide retail delivery vans.', importance: 'Phase 2: Reduces fuel costs and increases market delivery reach.', dependencies: ['inv_trd'] },
      { id: 'task_trd', name: 'Salesman Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning shop-visit targets to field order-bookers.', importance: 'Phase 2: Keeps the field sales team disciplined and productive.', dependencies: [] },
      { id: 'dms_trd', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing dealer certificates and bulk purchase invoices.', importance: 'Phase 2: centralized repository for all trading legalities.', dependencies: [] },
      { id: 'waste_trd', name: 'Damaged Stock Management', category: 'Compliance', phase: 3, description: 'Tracking damaged stock returns and managing disposal.', importance: 'Phase 3: Reduces capital loss from damaged products and claims.', dependencies: ['inv_trd'] },
      { id: 'fms_trd', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of "Credit-Check-to-Dispatch" sequences.', importance: 'Phase 3: Speeds up trading cycles and cash-flow velocity.', dependencies: ['fin_trd'] },
      ...getExtraModules('trd')
    ]
  },
  {
    id: 'proj',
    name: 'Project Based (EPC/Turnkey)',
    icon: '🏗️',
    description: 'Engineering, Procurement, and Construction (EPC) for turnkey industrial projects.',
    challenges: ['Site cost leaks', 'Contractor delays', 'Milestone billing', 'Design changes'],
    keyChallenges: [
      'Managing project cash flows over extended multi-year timelines',
      'Integration between technical engineering designs and shop-floor execution',
      'Delayed milestone approvals from clients leading to billing gaps',
      'Difficulty in tracking labor productivity at remote, multi-geography sites'
    ],
    kpis: [
      { name: 'Project Overrun %', value: 'Zero', explanation: 'ERP tracks actual versus budgeted spend daily to prevent profit loss.' },
      { name: 'Site Labor Productivity', value: '90%', explanation: 'Measures engineer site-time versus task completion via a mobile app.' },
      { name: 'Billing Realization Rate', value: '95%', explanation: 'Tracks speed of milestone approval to invoice collection.' }
    ],
    modules: [
      { id: 'fin_proj', name: 'Project Finance & Costing', category: 'Finance', phase: 1, description: 'Job-wise costing and Running Account (RA) billing.', importance: 'Phase 1: Foundation for tracking profit on long-term projects.', dependencies: [] },
      { id: 'inv_proj', name: 'Remote Site Inventory', category: 'Inventory', phase: 1, description: 'Tracking material issued to sites and contractor stocks.', importance: 'Phase 1: Prevents expensive material vanishing from remote sites.', dependencies: [] },
      { id: 'pms_proj', name: 'Engineering Project (PMS)', category: 'Operations', phase: 1, description: 'Gantt charts and milestone tracking for turnkey builds.', importance: 'Phase 1: Core operational engine for industrial projects.', dependencies: ['inv_proj'] },
      { id: 'sls_proj', name: 'Tender & Bid CRM', category: 'Sales', phase: 2, description: 'Managing government and private tender inquiries and bids.', importance: 'Phase 2: Professionalizes high-value corporate selling.', dependencies: ['fin_proj'] },
      { id: 'mkt_proj', name: 'Corporate Brand Marketing', category: 'Marketing', phase: 2, description: 'Managing case studies and project portfolio brochures.', importance: 'Phase 2: Establishes market authority for winning new tenders.', dependencies: [] },
      { id: 'log_proj', name: 'ODC Logistics & Dispatch', category: 'Logistics', phase: 2, description: 'Tracking Over Dimensional Cargo (ODC) to remote sites.', importance: 'Phase 2: complex transit management for heavy machines.', dependencies: ['pms_proj'] },
      { id: 'task_proj', name: 'Site Engineer Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning specific erection tasks with GPS photo logs.', iimportance: 'Phase 2: Essential for remote project accountability.', dependencies: ['pms_proj'] },
      { id: 'dms_proj', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing blueprints, site logs, and safety certificates.', importance: 'Phase 2: Single Source of Truth for remote site teams.', dependencies: [] },
      { id: 'waste_proj', name: 'Site Scrap Management', category: 'Compliance', phase: 3, description: 'Tracking metal chips and electronic scrap for recycling.', importance: 'Phase 3: Expert level compliance for industrial engineering.', dependencies: ['pms_proj'] },
      { id: 'fms_proj', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Engineering Change Orders (ECO) flow.', importance: 'Phase 3: Prevents site rework due to design delays.', dependencies: ['dms_proj'] },
      ...getExtraModules('proj')
    ]
  },
  {
    id: 'hlth',
    name: 'Healthcare (Hospitals)',
    icon: '🏥',
    description: 'Hospitals, multi-specialty clinics, and diagnostic centers.',
    challenges: ['Patient wait times', 'Pharmacy stockouts', 'Insurance delays', 'Data privacy'],
    keyChallenges: [
      'Maintaining patient data privacy and EMR security compliance',
      'High dependency on manual clinical records leading to diagnostic errors',
      'Inefficient patient flow management in OPD and Emergency units',
      'Delayed insurance claim settlements from TPAs and government schemes'
    ],
    kpis: [
      { name: 'OPD Wait Time', value: '<20 Mins', explanation: 'ERP scheduling reduces Outpatient Department (OPD) bottlenecks.' },
      { name: 'Pharmacy Fill Rate', value: '98%', explanation: 'Measures availability of meds to prevent patients leaving.' },
      { name: 'Insurance Claim Approval %', value: '95%+', explanation: 'Measures billing accuracy to Third Party Administrators (TPA).' }
    ],
    modules: [
      { id: 'fin_hlth', name: 'Hospital Finance & TPA Ledger', category: 'Finance', phase: 1, description: 'Insurance billing and daily hospital cash management.', importance: 'Phase 1: Foundation for hospital revenue cycle management.', dependencies: [] },
      { id: 'inv_hlth', name: 'Pharmacy Inventory System', category: 'Inventory', phase: 1, description: 'FEFO tracking for medicines and surgical implants.', importance: 'Phase 1: Saves lives and money by preventing expired stock use.', dependencies: [] },
      { id: 'pms_hlth', name: 'Patient HIS System (PMS)', category: 'Operations', phase: 1, description: 'Hospital Information System (HIS) for OPD/IPD registration.', importance: 'Phase 1: Core operational system for patient bed and flow.', dependencies: ['inv_hlth'] },
      { id: 'sls_hlth', name: 'Corporate Sales CRM', category: 'Sales', phase: 2, description: 'Managing relationships with Corporate and Insurance TPAs.', importance: 'Phase 2: Increases the inflow of insured corporate patients.', dependencies: ['fin_hlth'] },
      { id: 'mkt_hlth', name: 'Wellness Marketing CRM', category: 'Marketing', phase: 2, description: 'Managing preventive health checkup ads and patient feedback.', importance: 'Phase 2: Drives repeat visits for healthy patients.', dependencies: [] },
      { id: 'log_hlth', name: 'Diagnostic Report Dispatch', category: 'Logistics', phase: 2, description: 'Auto-sending reports to patient WhatsApp or Email.', importance: 'Phase 2: Speeds up the clinical journey for patients.', dependencies: ['pms_hlth'] },
      { id: 'task_hlth', name: 'Nurse Duty Tasking', category: 'Workforce', phase: 2, description: 'Digital tasking for patient medication and ward duty.', importance: 'Phase 2: Prevents dosage and clinical handover errors.', dependencies: ['pms_hlth'] },
      { id: 'dms_hlth', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Electronic Medical Records (EMR) and digital X-ray storage.', importance: 'Phase 2: Instant access to patient history for doctors.', dependencies: [] },
      { id: 'waste_hlth', name: 'Bio-Medical Waste Management', category: 'Compliance', phase: 3, description: 'Tracking bio-hazardous waste disposal and safety norms.', importance: 'Phase 3: Vital for environmental safety and legal license.', dependencies: [] },
      { id: 'fms_hlth', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of "Admission-to-Discharge" sequences.', importance: 'Phase 3: Reduces patient bed-turnaround time and waits.', dependencies: ['pms_hlth'] },
      ...getExtraModules('hlth')
    ]
  },
  {
    id: 'edu',
    name: 'Education & Universities',
    icon: '🏫',
    description: 'Schools, colleges, and professional skill development institutes.',
    challenges: ['Fee leakage', 'Student results', 'Admission speed', 'Faculty attendance'],
    keyChallenges: [
      'Difficulty in tracking student results and performance across multiple years',
      'High administrative burden in managing manual fee collection and receipts',
      'Managing vast alumni networks and student certifications digitally',
      'Synchronizing syllabus completion across diverse faculty pools'
    ],
    kpis: [
      { name: 'Fee Collection %', value: '98%', explanation: 'ERP auto-receipts and SMS alerts prevent tuition payment arrears.' },
      { name: 'Result Accuracy', value: '100%', explanation: 'Automated grading and report generation reduces manual errors.' },
      { name: 'Admission Conversion Rate', value: 'High', explanation: 'Tracks enrollment inquiries via counselor follow-ups.' }
    ],
    modules: [
      { id: 'fin_edu', name: 'Fee Finance & Receipts', category: 'Finance', phase: 1, description: 'Automated fee management, installments, and receipts.', importance: 'Phase 1: Foundation of institutional cash flow transparency.', dependencies: [] },
      { id: 'inv_edu', name: 'Library & Asset Inventory', category: 'Inventory', phase: 1, description: 'Tracking library books and lab equipment stocks.', importance: 'Phase 1: Prevents loss or damage of school/college property.', dependencies: [] },
      { id: 'pms_edu', name: 'Student SIS System (PMS)', category: 'Operations', phase: 1, description: 'Student Information System (SIS) for enrollment and batching.', importance: 'Phase 1: Core academic engine for student lifecycle management.', dependencies: [] },
      { id: 'sls_edu', name: 'Admission & Inquiry Sales', category: 'Sales', phase: 2, description: 'Managing enrollment inquiries and counselor follow-ups.', importance: 'Phase 2: Directly drives enrollment numbers via persistent follow-up.', dependencies: ['fin_edu'] },
      { id: 'mkt_edu', name: 'Institutional Marketing', category: 'Marketing', phase: 2, description: 'Managing brand campaigns for courses and admissions.', importance: 'Phase 2: Increases the visibility of the institution to parents.', dependencies: [] },
      { id: 'log_edu', name: 'Bus Fleet Dispatch System', category: 'Logistics', phase: 2, description: 'Tracking school bus routes via GPS for student transport safety.', importance: 'Phase 2: Modernizes student safety and optimizes transport.', dependencies: [] },
      { id: 'task_edu', name: 'Faculty Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning syllabus targets and exam tasks to faculty.', importance: 'Phase 2: Ensures academic accountability and syllabus speed.', dependencies: ['pms_edu'] },
      { id: 'dms_edu', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for student certificates and teacher records.', importance: 'Phase 2: Centralized record-keeping for alumni history.', dependencies: [] },
      { id: 'waste_edu', name: 'E-Waste & Paper Management', category: 'Compliance', phase: 3, description: 'Managing electronic waste and paper recycling programs.', importance: 'Phase 3: Teaches sustainability while reducing disposal costs.', dependencies: [] },
      { id: 'fms_edu', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Degree/Certificate Issuance sequences.', importance: 'Phase 3: Reduces institutional red-tape and delays.', dependencies: ['pms_edu'] },
      ...getExtraModules('edu')
    ]
  },
  {
    id: 'hosp',
    name: 'Hospitality & Hotels',
    icon: '🏨',
    description: 'Hotels, resorts, and property management for guest services.',
    challenges: ['Dynamic pricing', 'Guest satisfaction', 'Staff turnover', 'Occupancy loss'],
    keyChallenges: [
      'Managing dynamic room pricing across multiple OTA platforms simultaneously',
      'High operational costs due to F&B wastage and housekeeping inefficiencies',
      'Maintaining guest loyalty in a market with high brand-switching behavior',
      'Security and ID verification compliance for large guest volumes'
    ],
    kpis: [
      { name: 'RevPAR (Revenue per Room)', value: 'High', explanation: 'Measures income per room. ERP helps set rates dynamically.' },
      { name: 'Guest Satisfaction (NPS)', value: '70+', explanation: 'Tracks guest loyalty via integrated feedback modules.' },
      { name: 'Housekeeping Speed', value: '<20 Mins', explanation: 'Time from checkout to room-ready via ERP task modules.' }
    ],
    modules: [
      { id: 'fin_hosp', name: 'Hospitality Finance & Tax', category: 'Finance', phase: 1, description: 'Daily audits and GST for various hospitality services.', importance: 'Phase 1: Foundation for financial health and audit compliance.', dependencies: [] },
      { id: 'inv_hosp', name: 'F&B & Linen Inventory', category: 'Inventory', phase: 1, description: 'Tracking Food, Beverage (F&B), and laundry SKU levels.', importance: 'Phase 1: Prevents F&B wastage and expensive linen theft.', dependencies: [] },
      { id: 'pms_hosp', name: 'Property Management (PMS)', category: 'Operations', phase: 1, description: 'Room bookings, front-desk ops, and daily housekeeping logs.', importance: 'Phase 1: Core operational engine for hotel properties.', dependencies: ['inv_hosp'] },
      { id: 'sls_hosp', name: 'Corporate Booking CRM', category: 'Sales', phase: 2, description: 'Managing corporate travel tie-ups and event bookings.', importance: 'Phase 2: Ensures stable B2B revenue and group events.', dependencies: ['fin_hosp'] },
      { id: 'mkt_hosp', name: 'Loyalty & Marketing CRM', category: 'Marketing', phase: 2, description: 'Managing guest preferences and repeat offer campaigns.', importance: 'Phase 2: Grows the property revenue through guest loyalty.', dependencies: [] },
      { id: 'log_hosp', name: 'Guest Pickup Dispatch', category: 'Logistics', phase: 2, description: 'Tracking hotel cars and managing guest tour vouchers.', importance: 'Phase 2: Professionalizes the guest arrival experience.', dependencies: ['pms_hosp'] },
      { id: 'task_hosp', name: 'Housekeeping Task Delegation', category: 'Workforce', phase: 2, description: 'Digital assignments for room cleaning and repairs.', importance: 'Phase 2: Directly impacts guest room readiness and speed.', dependencies: ['pms_hosp'] },
      { id: 'dms_hosp', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for guest IDs, contracts, and permits.', importance: 'Phase 2: Crucial for police verification and legal norms.', dependencies: [] },
      { id: 'waste_hosp', name: 'Food & Plastic Management', category: 'Compliance', phase: 3, description: 'Tracking food wastage and plastic recycling in hotels.', importance: 'Phase 3: Essential for "Green Hotel" certifications.', dependencies: [] },
      { id: 'fms_hosp', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Guest-Request-to-Fulfillment sequences.', importance: 'Phase 3: Ensures 100% guest request completion under 10 mins.', dependencies: ['pms_hosp'] },
      ...getExtraModules('hosp')
    ]
  },
  {
    id: 'svc',
    name: 'Service Industry (General)',
    icon: '🛠️',
    description: 'Maintenance, cleaning, security, and facility management services.',
    challenges: ['Labor idle time', 'Billing leakage', 'Service SLA gaps', 'Client churn'],
    keyChallenges: [
      'Managing a highly mobile and geographically dispersed field force',
      'Difficulty in accurate time-sheet tracking for billing accuracy',
      'High client churn due to lack of transparent service reporting',
      'Tracking small-value spares and consumables across multiple client sites'
    ],
    kpis: [
      { name: 'SLA Fulfillment Rate', value: '98%', explanation: 'Measures how many Service Level Agreement (SLA) tasks were met on time.' },
      { name: 'Billable Utilization %', value: '85%', explanation: 'Ensures staff are working on client-paid tasks via ERP time-sheets.' },
      { name: 'Client Retention Rate', value: '90%', explanation: 'Tracks contract renewals via integrated CRM logs.' }
    ],
    modules: [
      { id: 'fin_svc', name: 'Service Billing & Finance', category: 'Finance', phase: 1, description: 'Automated billing from staff time-sheets and GST.', importance: 'Phase 1: Foundation for recurring revenue collection.', dependencies: [] },
      { id: 'inv_svc', name: 'Consumable Inventory System', category: 'Inventory', phase: 1, description: 'Tracking cleaning agents, spare parts, and uniforms.', importance: 'Phase 1: Prevents material loss in mobile service units.', dependencies: [] },
      { id: 'pms_svc', name: 'Service Delivery (PMS)', category: 'Operations', phase: 1, description: 'Managing service tickets, contracts, and schedules.', importance: 'Phase 1: Core operational engine for service firms.', dependencies: ['inv_svc'] },
      { id: 'sls_svc', name: 'Contract Sales CRM', category: 'Sales', phase: 2, description: 'Managing new lead inquiries and AMC (Annual Maintenance) sales.', importance: 'Phase 2: Directly drives new client acquisition and revenue.', dependencies: ['fin_svc'] },
      { id: 'mkt_svc', name: 'Lead Marketing CRM', category: 'Marketing', phase: 2, description: 'Managing digital ads and newsletters for service quality.', importance: 'Phase 2: Establishes market reputation and attracts new leads.', dependencies: [] },
      { id: 'log_svc', name: 'Field Force Dispatch System', category: 'Logistics', phase: 2, description: 'Tracking field staff and managing spare parts delivery.', importance: 'Phase 2: Optimizes the movement of technicians to client sites.', dependencies: ['pms_svc'] },
      { id: 'task_svc', name: 'Field Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning service tickets to specific staff via GPS app.', importance: 'Phase 2: Increases field accountability and reduces idle time.', dependencies: ['pms_svc'] },
      { id: 'dms_svc', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing service reports and client contracts digitally.', importance: 'Phase 2: centralized repository for proof-of-service audits.', dependencies: [] },
      { id: 'waste_svc', name: 'Service Waste Management', category: 'Compliance', phase: 3, description: 'Tracking chemical disposal and discarded spare parts.', importance: 'Phase 3: Vital for meeting environmental service safety norms.', dependencies: [] },
      { id: 'fms_svc', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of "Inquiry-to-Invoice" service flow.', importance: 'Phase 3: Eliminates delays in professional service delivery.', dependencies: ['pms_svc'] },
      ...getExtraModules('svc')
    ]
  },
  {
    id: 'law',
    name: 'Professional (Law & Audit)',
    icon: '⚖️',
    description: 'Law firms, audit agencies, and professional services automation (PSA).',
    challenges: ['Data security', 'Missed deadlines', 'Billable leakage', 'Expert churn'],
    keyChallenges: [
      'Maintaining strict client confidentiality in a digital ecosystem',
      'The risk of missing critical legal or regulatory filing deadlines',
      'Inefficient tracking of associate billable hours leading to revenue loss',
      'High reliance on senior partners for file review leading to bottlenecks'
    ],
    kpis: [
      { name: 'Billable Utilization %', value: '85%', explanation: 'Ensures experts are working for clients via ERP digital time-sheets.' },
      { name: 'Draft Delivery Speed', value: '<24 Hrs', explanation: 'ERP workflow ensures legal drafts reach clients faster than competition.' },
      { name: 'Deadline Compliance', value: '100%', explanation: 'Ensures zero missed court dates or tax filing deadlines.' }
    ],
    modules: [
      { id: 'fin_law', name: 'PSA Finance & Billing', category: 'Finance', phase: 1, description: 'Automated billing from associate time-sheets and tax.', importance: 'Phase 1: Heart of the service firm revenue cycle.', dependencies: [] },
      { id: 'inv_law', name: 'Expert Library Inventory', category: 'Inventory', phase: 1, description: 'Managing physical/digital law books and research assets.', importance: 'Phase 1: Prevents loss of expensive expertise research assets.', dependencies: [] },
      { id: 'pms_law', name: 'Case & Audit (PMS)', category: 'Operations', phase: 1, description: 'Tracking hearing dates and audit file milestones digitally.', importance: 'Phase 1: Core for professional service work delivery.', dependencies: ['inv_law'] },
      { id: 'sls_law', name: 'Client Acquisition CRM', category: 'Sales', phase: 2, description: 'Managing legal lead tracking and relationship vaults.', importance: 'Phase 2: Grows the firm through repeat B2B engagement.', dependencies: ['fin_law'] },
      { id: 'mkt_law', name: 'Firm Branding & Marketing', category: 'Marketing', phase: 2, description: 'Managing newsletters, webinars, and professional ads.', importance: 'Phase 2: Establishes the firm as a Subject Matter Expert (SME).', dependencies: [] },
      { id: 'log_law', name: 'Secure Document Dispatch', category: 'Logistics', phase: 2, description: 'Secure digital/physical delivery of legal files via GPS.', importance: 'Phase 2: Maintains strict client confidentiality in transit.', dependencies: ['pms_law'] },
      { id: 'task_law', name: 'Associate Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning files to junior staff with deadline alerts.', importance: 'Phase 2: Ensures zero missed court or tax filing dates.', dependencies: ['pms_law'] },
      { id: 'dms_law', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for case files, evidence, and drafts.', importance: 'Phase 2: Centralized secure file access for the entire firm.', dependencies: [] },
      { id: 'waste_law', name: 'Document Shredding Management', category: 'Compliance', phase: 3, description: 'Secure document shredding and digital data cleaning.', importance: 'Phase 3: Essential for absolute data privacy and compliance.', dependencies: [] },
      { id: 'fms_law', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of "Brief-to-Filing" approval sequences.', importance: 'Phase 3: Eliminates senior partner review bottlenecks.', dependencies: ['pms_law'] },
      ...getExtraModules('law')
    ]
  },
  {
    id: 'agri',
    name: 'Agriculture & Allied',
    icon: '🌾',
    description: 'Dairy, Poultry, Farming, and Farmer Producer Organizations (FPO).',
    challenges: ['Perishability', 'Farmer payout speed', 'Yield variations', 'Market volatility'],
    keyChallenges: [
      'High perishability of produce leading to massive post-harvest losses',
      'Farmer distrust due to delayed payments and opaque weighing systems',
      'Inconsistent product quality due to lack of farm-level monitoring',
      'Highly volatile market prices and lack of direct institutional sales'
    ],
    kpis: [
      { name: 'Cold Chain Integrity', value: '99%', explanation: 'Ensures temperature-sensitive produce never spoils via IoT tracking.' },
      { name: 'Farmer Payout Cycle', value: '3 Days', explanation: 'Fast payments build trust; ERP-driven auto-banking reduces manual work.' },
      { name: 'Yield Accuracy', value: 'High', explanation: 'Measures success of input management versus final output.' }
    ],
    modules: [
      { id: 'fin_agri', name: 'Agri-Finance & DBT', category: 'Finance', phase: 1, description: 'Direct Benefit Transfer (DBT) and auto-payouts to farmers.', importance: 'Phase 1: Foundation of procurement trust through immediate settlement.', dependencies: [] },
      { id: 'inv_agri', name: 'Input Inventory System', category: 'Inventory', phase: 1, description: 'Tracking Seed, Fertilizer, and Pesticide stocks for farmers.', importance: 'Phase 1: Prevents loss of critical agri-inputs for farmers.', dependencies: [] },
      { id: 'pms_agri', name: 'Farmer Procurement (PMS)', category: 'Operations', phase: 1, description: 'Managing collection from local markets via digital scales.', importance: 'Phase 1: Core for sourcing raw agricultural produce from the field.', dependencies: ['inv_agri'] },
      { id: 'sls_agri', name: 'Institutional Sales CRM', category: 'Sales', phase: 2, description: 'Managing bulk contracts with food processing companies.', importance: 'Phase 2: Secures long-term revenue via corporate off-take contracts.', dependencies: ['fin_agri'] },
      { id: 'mkt_agri', name: 'FPO Brand Marketing', category: 'Marketing', phase: 2, description: 'Digital retail campaigns for organic farm products.', importance: 'Phase 2: Helps move from bulk commodity to premium retail branding.', dependencies: [] },
      { id: 'log_agri', name: 'Logistics & Reefer Dispatch', category: 'Logistics', phase: 2, description: 'Refrigerated truck tracking and fresh produce delivery.', importance: 'Phase 2: Essential for maintaining produce freshness in transit.', dependencies: ['pms_agri'] },
      { id: 'task_agri', name: 'Field Force Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning soil testing tasks to rural field officers.', importance: 'Phase 2: Ensures quality standards are met at the farm level.', dependencies: ['pms_agri'] },
      { id: 'dms_agri', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing organic certifications and land records digitally.', importance: 'Phase 2: Critical for export and organic quality verification.', dependencies: [] },
      { id: 'waste_agri', name: 'Crop Waste Management', category: 'Compliance', phase: 3, description: 'Processing crop residue and organic waste into compost.', importance: 'Phase 3: Turns farm waste into a profitable fertilizer asset.', dependencies: [] },
      { id: 'fms_agri', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Sequence control for perishable produce movement.', importance: 'Phase 3: Drastically reduces spoilage via optimized speed.', dependencies: ['log_agri'] },
      ...getExtraModules('agri')
    ]
  },
  {
    id: 'min',
    name: 'Mining & Metals',
    icon: '⛏️',
    description: 'Extraction and primary processing of Coal, Iron Ore, and minerals.',
    challenges: ['Environmental safety', 'Transit theft', 'Machine uptime', 'Rake planning'],
    keyChallenges: [
      'Managing massive legal royalty liabilities across multiple mining pits',
      'Theft and pilferage during bulk rail or road transit to plants',
      'Maintaining 99% uptime for expensive heavy machinery in harsh conditions',
      'Strict adherence to safety drills and environmental pollution limits'
    ],
    kpis: [
      { name: 'Machine Uptime (MTBF)', value: '98%', explanation: 'ERP preventive maintenance reduces expensive mining downtime.' },
      { name: 'Rake Loading Efficiency', value: '<4 Hrs', explanation: 'Efficiency of loading Railway trains to avoid demurrage fees.' },
      { name: 'Safety Drill Compliance', value: '100%', explanation: 'Tracks compliance with safety drills via ERP logs.' }
    ],
    modules: [
      { id: 'fin_min', name: 'Mining Finance & Royalty', category: 'Finance', phase: 1, description: 'Government royalty management and Capital Expenditure (CAPEX) tracking.', importance: 'Phase 1: Essential for large-scale mining legality and tax.', dependencies: [] },
      { id: 'inv_min', name: 'Explosive & Spare Inventory', category: 'Inventory', phase: 1, description: 'Managing high-risk explosives and heavy machine spares.', importance: 'Phase 1: Strict legal requirement for tracking hazardous stock.', dependencies: [] },
      { id: 'pms_min', name: 'Extraction Management (PMS)', category: 'Operations', phase: 1, description: 'Pit-wise extraction tracking and mineral grading.', importance: 'Phase 1: Core operational module to track yield per mining pit.', dependencies: ['inv_min'] },
      { id: 'sls_min', name: 'Bulk Commodity Sales CRM', category: 'Sales', phase: 2, description: 'Managing bulk contracts and auctions for minerals.', importance: 'Phase 2: Professionalizes the selling of bulk metals to plants.', dependencies: ['fin_min'] },
      { id: 'mkt_min', name: 'Industrial B2B Marketing', category: 'Marketing', phase: 2, description: 'Building brand reputation for mineral quality and supply.', importance: 'Phase 2: Attracts high-value industrial buyers and investors.', dependencies: [] },
      { id: 'log_min', name: 'Logistics & Rake Dispatch', category: 'Logistics', phase: 2, description: 'Coordinating with Indian Railways for bulk movement.', importance: 'Phase 2: Manages high-volume movement efficiently by rail.', dependencies: ['pms_min'] },
      { id: 'task_min', name: 'Drilling Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning drilling targets and safety tasks to supervisors.', importance: 'Phase 2: Ensures mining targets are met safely on time.', dependencies: [] },
      { id: 'dms_min', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing mining leases and environmental clearances.', importance: 'Phase 2: centralized repository for all legal mine records.', dependencies: [] },
      { id: 'waste_min', name: 'Tailings Waste Management', category: 'Compliance', phase: 3, description: 'Management of tailings and overburden mineral waste.', importance: 'Phase 3: Vital for maintaining the environmental social license.', dependencies: [] },
      { id: 'fms_min', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Pit-to-Port approval workflows.', importance: 'Phase 3: Reduces administrative delays for commodity exports.', dependencies: ['log_min'] },
      ...getExtraModules('min')
    ]
  },
  {
    id: 'oil',
    name: 'Oil & Gas',
    icon: '🛢️',
    description: 'Upstream extraction, midstream pipelines, and downstream refining.',
    challenges: ['Explosive safety', 'Leakage loss', 'Regulatory compliance', 'Fleet security'],
    keyChallenges: [
      'Detecting and preventing fuel pilferage in long-distance pipelines',
      'Managing highly hazardous operations with zero room for error',
      'Complex terminal management and vehicle turnaround synchronization',
      'Strict regulatory compliance for HSE and environmental safety norms'
    ],
    kpis: [
      { name: 'Leakage Loss %', value: '<0.1%', explanation: 'ERP sensors detect leaks or theft in pipelines instantly.' },
      { name: 'Terminal Turnaround', value: '<6 Hrs', explanation: 'Speed of loading fuel tankers at the refinery gate.' },
      { name: 'HSE Incident Rate', value: 'Zero', explanation: 'Health, Safety, and Environment (HSE) incidents tracked via ERP permits to work.' }
    ],
    modules: [
      { id: 'fin_oil', name: 'Oil & Gas Finance', category: 'Finance', phase: 1, description: 'Excise duties and project-based financial accounting.', importance: 'Phase 1: Foundation of high-value energy business integrity.', dependencies: [] },
      { id: 'inv_oil', name: 'Fuel & Spares Inventory', category: 'Inventory', phase: 1, description: 'Real-time monitoring of crude and finished fuel stocks.', importance: 'Phase 1: Essential for managing millions of liters of fuel.', dependencies: [] },
      { id: 'pms_oil', name: 'Refining Operations (PMS)', category: 'Operations', phase: 1, description: 'Continuous process management for batch refining.', importance: 'Phase 1: Core refinery production control and yield.', dependencies: ['inv_oil'] },
      { id: 'sls_oil', name: 'Fuel Dealer Sales CRM', category: 'Sales', phase: 2, description: 'Managing commercial fuel contracts and station dealers.', importance: 'Phase 2: Ensures stable off-take and manages B2B accounts.', dependencies: ['fin_oil'] },
      { id: 'mkt_oil', name: 'Retail Pump Marketing', category: 'Marketing', phase: 2, description: 'Managing loyalty programs for retail fuel stations.', importance: 'Phase 2: Drives consumer brand loyalty in a competitive market.', dependencies: [] },
      { id: 'log_oil', name: 'Fleet & Pipeline Dispatch', category: 'Logistics', phase: 2, description: 'Tracking fuel tankers via specialized GPS and sensors.', importance: 'Phase 2: Ensures fuel security and prevents adulteration.', dependencies: ['inv_oil'] },
      { id: 'task_oil', name: 'Maintenance Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning critical valve checks with photo verification.', importance: 'Phase 2: Prevents mechanical failures through accountability.', dependencies: ['pms_oil'] },
      { id: 'dms_oil', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for safety manuals and refinery blueprints.', importance: 'Phase 2: Ensures zero-error during maintenance shutdowns.', dependencies: [] },
      { id: 'waste_oil', name: 'Refinery Sludge Management', category: 'Compliance', phase: 3, description: 'Safe disposal of sludge and chemical byproducts.', importance: 'Phase 3: Expert environmental safety and regulatory compliance.', dependencies: ['pms_oil'] },
      { id: 'fms_oil', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Permit-to-Work approval sequences.', importance: 'Phase 3: Life-saving module that prevents unauthorized work.', dependencies: ['pms_oil'] },
      ...getExtraModules('oil')
    ]
  },
  {
    id: 'auto',
    name: 'Auto & Components',
    icon: '🚗',
    description: 'Vehicle Manufacturing and Auto component Original Equipment Manufacturers (OEM).',
    challenges: ['Supply chain sync', 'Warranty claims', 'Service efficiency', 'Part churn'],
    keyChallenges: [
      'Synchronizing thousands of tier-2 and tier-3 suppliers for JIT manufacturing',
      'High liability from warranty claims due to lack of component traceability',
      'Inefficient dealer inventory management leading to "dead stock"',
      'Complexity in managing service bay schedules for diverse vehicle models'
    ],
    kpis: [
      { name: 'Service Bay Utilization', value: '85%', explanation: 'ERP scheduling ensures mechanics spend more time fixing than waiting.' },
      { name: 'Warranty Claim Ratio', value: '<1%', explanation: 'ERP tracks quality at factory to reduce field failures.' },
      { name: 'Part Turnover Rate', value: '15x', explanation: 'Tracks how fast spare parts move off the regional shelves.' }
    ],
    modules: [
      { id: 'fin_auto', name: 'Auto Finance & Warranty', category: 'Finance', phase: 1, description: 'Managing dealer finance and warranty reserve ledgers.', importance: 'Phase 1: Financial foundation for long-term vehicle support.', dependencies: [] },
      { id: 'inv_auto', name: 'Spare Parts Inventory System', category: 'Inventory', phase: 1, description: 'Managing thousands of SKUs across dealer nodes.', importance: 'Phase 1: Prevents service delays at the retail level.', dependencies: [] },
      { id: 'pms_auto', name: 'Auto Production (MES)', category: 'Operations', phase: 1, description: 'Manufacturing Execution System (MES) for line sequencing.', importance: 'Phase 1: Heart of vehicle and component factory efficiency.', dependencies: ['inv_auto'] },
      { id: 'sls_auto', name: 'Dealership Sales CRM', category: 'Sales', phase: 2, description: 'Managing unit bookings and referral programs for dealers.', importance: 'Phase 2: Core for retail dealership sales and profit.', dependencies: ['fin_auto'] },
      { id: 'mkt_auto', name: 'Digital Launch Marketing', category: 'Marketing', phase: 2, description: 'Social media campaigns for new vehicle launches.', importance: 'Phase 2: Populates the sales funnel with car buyers.', dependencies: [] },
      { id: 'log_auto', name: 'Logistics & Vehicle Dispatch', category: 'Logistics', phase: 2, description: 'Shipping vehicles via road/rail with asset tracking.', importance: 'Phase 2: Ensures professional high-value vehicle transit.', dependencies: ['pms_auto'] },
      { id: 'task_auto', name: 'Service Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning specific service tasks via mobile app.', importance: 'Phase 2: Maximizes workshop efficiency and vehicle turnaround.', dependencies: ['inv_auto'] },
      { id: 'dms_auto', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing vehicle history and owner manuals digitally.', importance: 'Phase 2: centralized repository for every chassis number.', dependencies: [] },
      { id: 'waste_auto', name: 'Paint & Metal Scrap Management', category: 'Compliance', phase: 3, description: 'Tracking metal scrap and paint shop sludge recycling.', importance: 'Phase 3: Factory profitability and green norm compliance.', dependencies: ['pms_auto'] },
      { id: 'fms_auto', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Approval sequence for warranty claim processing.', importance: 'Phase 3: Speeds up dealer payments and part replacement.', dependencies: ['fin_auto'] },
      ...getExtraModules('auto')
    ]
  },
  {
    id: 'pharma',
    name: 'Pharma & Biotech',
    icon: '🧪',
    description: 'Drug formulation and Active Pharmaceutical Ingredient (API) manufacturing with GMP compliance.',
    challenges: ['FDA/GMP compliance', 'Expiry management', 'Batch recall speed', 'Data integrity'],
    keyChallenges: [
      'Maintaining absolute data integrity (ALCOA+) for international FDA audits',
      'The risk of "drug diversion" or theft of high-value active ingredients',
      'Inefficient batch monitoring leading to expensive drug batch failures',
      'Managing a massive network of Medical Reps with inconsistent reporting'
    ],
    kpis: [
      { name: 'Batch Recall Speed', value: '<2 Hrs', explanation: 'ERP traceability identifies all customers of a batch instantly.' },
      { name: 'Expiry Loss %', value: '<0.5%', explanation: 'ERP alerts on FEFO (First Expiry First Out) save drug waste.' },
      { name: 'Audit Readiness', value: '100%', explanation: 'Measures readiness for Food and Drug Administration (FDA) audits via digital logs.' }
    ],
    modules: [
      { id: 'fin_pharma', name: 'Pharma Finance & Audit', category: 'Finance', phase: 1, description: 'Precise costing per drug unit and regulatory audits.', importance: 'Phase 1: Foundation for pharmaceutical financial transparency.', dependencies: [] },
      { id: 'inv_pharma', name: 'FEFO Inventory Management', category: 'Inventory', phase: 1, description: 'Expiry-linked warehouse control for raw drugs.', importance: 'Phase 1: Prevents financial loss from storing expired stock.', dependencies: [] },
      { id: 'pms_pharma', name: 'GMP Production (PMS)', category: 'Operations', phase: 1, description: 'Digital batch records following Good Manufacturing Practice (GMP) standards.', importance: 'Phase 1: Legal requirement for drug safety and quality.', dependencies: ['inv_pharma'] },
      { id: 'sls_pharma', name: 'Medical Rep Sales CRM', category: 'Sales', phase: 2, description: 'Managing Medical Representative (MR) visits and doctor engagement/samples.', importance: 'Phase 2: Drives market share through medical professional relations.', dependencies: ['fin_pharma'] },
      { id: 'mkt_pharma', name: 'Scientific Brand Marketing', category: 'Marketing', phase: 2, description: 'Managing pharmaceutical webinars and doctor outreach.', importance: 'Phase 2: Establishes drug efficacy authority among doctors.', dependencies: [] },
      { id: 'log_pharma', name: 'Cold Chain Dispatch System', category: 'Logistics', phase: 2, description: 'Temperature-monitored logistics for vaccines.', importance: 'Phase 2: Vital for maintaining drug efficacy in transit.', dependencies: ['inv_pharma'] },
      { id: 'task_pharma', name: 'Lab Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning lab tests with digital signatures (ALCOA+).', importance: 'Phase 2: Ensures absolute Data Integrity in the pharma lab.', dependencies: ['pms_pharma'] },
      { id: 'dms_pharma', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing Drug Master Files (DMF) and Standard Operating Procedure (SOP) documents.', importance: 'Phase 2: Ensures every batch has verified digital documentation.', dependencies: [] },
      { id: 'waste_pharma', name: 'Hazardous Waste Management', category: 'Compliance', phase: 3, description: 'Secure disposal of bio-hazardous chemical batches.', importance: 'Phase 3: Prevents environmental damage and drug counterfeiting.', dependencies: ['pms_pharma'] },
      { id: 'fms_pharma', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Workflow for Quality Control (QC) release and final batch approval.', importance: 'Phase 3: Ensures zero human-error in medication release.', dependencies: ['pms_pharma'] },
      ...getExtraModules('pharma')
    ]
  },
  {
    id: 'tex',
    name: 'Textile & Apparel',
    icon: '👕',
    description: 'Spinning, weaving, and garment manufacturing for export.',
    challenges: ['Cutting wastage', 'Piece-rate payroll', 'Export deadlines', 'Sampling speed'],
    keyChallenges: [
      'Rising fabric scrap levels due to inefficient cutting patterns',
      'Difficulty in precise piece-rate salary calculations for large labor pools',
      'Lengthy design-to-sample lead times driven by manual approval cycles',
      'The risk of order cancellation due to missed global export shipment dates'
    ],
    kpis: [
      { name: 'Fabric Utilization %', value: '92%+', explanation: 'ERP-driven cutting plans reduce cloth waste during production.' },
      { name: 'Garment DHU Rate', value: '<5', explanation: 'Defects per Hundred Units. ERP tracks errors per stitch line.' },
      { name: 'Export On-Time Rate', value: '98%', explanation: 'ERP milestone tracking prevents air-freight shipping costs.' }
    ],
    modules: [
      { id: 'fin_tex', name: 'Piece-Rate Finance & Payroll', category: 'Finance', phase: 1, description: 'Calculating salary per garment piece accurately.', importance: 'Phase 1: Vital for export-focused labor and cash flow.', dependencies: [] },
      { id: 'inv_tex', name: 'Fabric & Trims Inventory', category: 'Inventory', phase: 1, description: 'Managing SKUs for buttons, zips, and cloth rolls.', importance: 'Phase 1: Prevents line stops due to missing small items.', dependencies: [] },
      { id: 'pms_tex', name: 'Garment PMS System', category: 'Operations', phase: 1, description: 'Line management and design sampling workflows.', importance: 'Phase 1: Core for high-volume export garment factories.', dependencies: ['inv_tex'] },
      { id: 'sls_tex', name: 'Export Sales & CRM', category: 'Sales', phase: 2, description: 'Managing global buyer orders and shipment tracking.', importance: 'Phase 2: Professionalizes interaction with global retail brands.', dependencies: ['fin_tex'] },
      { id: 'mkt_tex', name: 'Fashion Visual Marketing', category: 'Marketing', phase: 2, description: 'Managing lookbooks and digital apparel catalogs.', importance: 'Phase 2: Increases buyer engagement through visual portfolios.', dependencies: [] },
      { id: 'log_tex', name: 'Container Dispatch System', category: 'Logistics', phase: 2, description: 'Tracking containers from factory to port via GPS.', importance: 'Phase 2: Essential for meeting international shipping dates.', dependencies: ['pms_tex'] },
      { id: 'task_tex', name: 'Cutting Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning specific fabric cutting tasks to workers.', importance: 'Phase 2: Ensures complex fashion details are executed accurately.', dependencies: ['pms_tex'] },
      { id: 'dms_tex', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing tech-packs and buyer design contracts.', importance: 'Phase 2: Critical for design consistency across seasons.', dependencies: [] },
      { id: 'waste_tex', name: 'Fabric Scrap Management', category: 'Compliance', phase: 3, description: 'Tracking fabric scrap sales and dye treatment.', importance: 'Phase 3: Sustainability and Zero Liquid Discharge (ZLD) compliance.', dependencies: ['pms_tex'] },
      { id: 'fms_tex', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Design-to-Sample approval flow.', importance: 'Phase 3: Reduces fashion design-to-market lead-times.', dependencies: ['pms_tex'] },
      ...getExtraModules('tex')
    ]
  },
  {
    id: 'chem',
    name: 'Chemicals & Petro',
    icon: '⚗️',
    description: 'Specialty chemicals and hazardous petrochemical manufacturing.',
    challenges: ['Recipe management', 'Hazmat safety', 'Pollution norms', 'Tanker turnaround'],
    keyChallenges: [
      'Inconsistent product batches due to manual recipe mixing errors',
      'The risk of major safety incidents involving hazardous chemical inventory',
      'Lengthy tanker loading wait times leading to port demurrage costs',
      'Maintaining compliance with strict local Pollution Control Board limits'
    ],
    kpis: [
      { name: 'Formulation Accuracy %', value: '100%', explanation: 'ERP controlled mixing prevents dangerous reactions.' },
      { name: 'Tanker Turnaround', value: '<6 Hrs', explanation: 'Speed of loading chemical tankers at the plant gate.' },
      { name: 'Safety Permit Rate', value: '100%', explanation: 'Zero unauthorized hazardous work via digital permits.' }
    ],
    modules: [
      { id: 'fin_chem', name: 'Chemical Finance & Tax', category: 'Finance', phase: 1, description: 'Costing per kilo and hazardous goods tax ledger.', importance: 'Phase 1: Foundation of chemical profit margin tracking.', dependencies: [] },
      { id: 'inv_chem', name: 'Hazmat Inventory System', category: 'Inventory', phase: 1, description: 'Tracking reactive SKUs with temperature sensors.', importance: 'Phase 1: Critical for plant and community safety.', dependencies: [] },
      { id: 'pms_chem', name: 'Process Production (PMS)', category: 'Operations', phase: 1, description: 'Continuous flow tracking and recipe-based mixing.', importance: 'Phase 1: Heart of chemical production control and safety.', dependencies: ['inv_chem'] },
      { id: 'sls_chem', name: 'Industrial Bulk Sales CRM', category: 'Sales', phase: 2, description: 'Managing bulk contracts and tanker delivery plans.', importance: 'Phase 2: Professionalizes high-volume industrial selling.', dependencies: ['fin_chem'] },
      { id: 'mkt_chem', name: 'Technical Product Marketing', category: 'Marketing', phase: 2, description: 'Managing Material Safety Data Sheet (MSDS) newsletters and industry ads.', importance: 'Phase 2: Attracts high-value corporate R&D buyers.', dependencies: [] },
      { id: 'log_chem', name: 'Tanker Logistics & Dispatch', category: 'Logistics', phase: 2, description: 'Tracking liquid tankers via specialized GPS sensors.', importance: 'Phase 2: Ensures chemical security and prevents leak theft.', dependencies: ['inv_chem'] },
      { id: 'task_chem', name: 'Reactor Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning reactor cleaning with digital checklists.', importance: 'Phase 2: Prevents accidents through digital accountability.', dependencies: ['pms_chem'] },
      { id: 'dms_chem', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing Safety Data Sheets (SDS) and Certificate of Analysis (COA) documents.', importance: 'Phase 2: centralized repository for all hazardous permits.', dependencies: [] },
      { id: 'waste_chem', name: 'Effluent Waste Management', category: 'Compliance', phase: 3, description: 'Tracking toxic waste disposal and Effluent Treatment Plant (ETP) treatment.', importance: 'Phase 3: Essential for Pollution Control Board (PCB) compliance.', dependencies: ['pms_chem'] },
      { id: 'fms_chem', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Safety-Permit-to-Work approvals.', importance: 'Phase 3: Life-saving module for dangerous chemical plants.', dependencies: ['pms_chem'] },
      ...getExtraModules('chem')
    ]
  },
  {
    id: 'fmcg',
    name: 'FMCG (Consumer Goods)',
    icon: '🧴',
    description: 'Fast Moving Consumer Goods (FMCG): Food, Beverages, and high-volume consumer products.',
    challenges: ['Secondary sales visibility', 'Dealer claims', 'Promotion ROI', 'Warehouse speed'],
    keyChallenges: [
      'Lack of visibility into "secondary sales" from distributor to retailers',
      'High administrative lag in processing thousands of monthly dealer claims',
      'Difficulty in measuring the true ROI of trade promotion and schemes',
      'Supply chain bottlenecks leading to "Out-of-Stock" scenarios at the shelf level'
    ],
    kpis: [
      { name: 'Out-of-Stock (OOS) %', value: '<2%', explanation: 'ERP visibility ensures regional hubs refill before shelves empty.' },
      { name: 'Secondary Sales Growth', value: '20%+', explanation: 'Measures sales from distributor to retail via ERP data.' },
      { name: 'Promotion Effectiveness', value: 'High', explanation: 'Tracks sales lift during schemes via integrated data.' }
    ],
    modules: [
      { id: 'fin_fmcg', name: 'Finance & Dealer Claims', category: 'Finance', phase: 1, description: 'Distributor claims and trade promotion scheme ledgers.', importance: 'Phase 1: Foundation of large dealer network relationship.', dependencies: [] },
      { id: 'inv_fmcg', name: 'Regional Warehouse Inventory', category: 'Inventory', phase: 1, description: 'Warehouse Management System (WMS) tracking across national distribution hubs.', importance: 'Phase 1: Essential for Pan-India supply chain flow.', dependencies: [] },
      { id: 'pms_fmcg', name: 'High-Speed PMS System', category: 'Operations', phase: 1, description: 'Production for daily massive output of SKUs.', importance: 'Phase 1: Core for high-volume consumer goods factories.', dependencies: ['inv_fmcg'] },
      { id: 'sls_fmcg', name: 'Sales Force Automation (SFA)', category: 'Sales', phase: 2, description: 'Mobile app for taking retail orders from shops.', importance: 'Phase 2: Drives market visibility from the ground up.', dependencies: ['fin_fmcg'] },
      { id: 'mkt_fmcg', name: 'Consumer Brand Marketing', category: 'Marketing', phase: 2, description: 'Managing retail schemes and digital consumer ads.', importance: 'Phase 2: Drives mass consumer demand and brand recall.', dependencies: [] },
      { id: 'log_fmcg', name: 'Logistics & Van Dispatch', category: 'Logistics', phase: 2, description: 'Route optimization for city-wide retail delivery vans.', importance: 'Phase 2: Professionalizes the last-mile retail distribution.', dependencies: ['inv_fmcg'] },
      { id: 'task_fmcg', name: 'Warehouse Task Delegation', category: 'Workforce', phase: 2, description: 'Digital tasking for pickers and packers in hubs.', importance: 'Phase 2: Speeds up the daily order fulfillment cycle.', dependencies: ['pms_fmcg'] },
      { id: 'dms_fmcg', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing quality reports and dealer agreements.', importance: 'Phase 2: Centralized repository for vast dealer networks.', dependencies: [] },
      { id: 'waste_fmcg', name: 'Plastic Waste (EPR) Management', category: 'Compliance', phase: 3, description: 'Tracking plastic recycling for Extended Producer Responsibility (EPR).', importance: 'Phase 3: Vital for modern environmental norm compliance.', dependencies: ['inv_fmcg'] },
      { id: 'fms_fmcg', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Order-to-Replenishment sequence.', importance: 'Phase 3: Reduces capital blockage in slow-moving stock.', dependencies: ['sls_fmcg'] },
      ...getExtraModules('fmcg')
    ]
  },
  {
    id: 'eng',
    name: 'Engineering & Capital',
    icon: '⚙️',
    description: 'Heavy machinery, electrical gear, and custom engineering manufacturing.',
    challenges: ['Project cost leaks', 'Design changes', 'Warranty costs', 'Site safety'],
    keyChallenges: [
      'Managing massive margin leaks due to unrecorded engineering changes',
      'The high cost of post-sale field service and warranty repairs',
      'Difficulty in synchronizing complex bill-of-materials (BOM) with procurement',
      'Lack of real-time site safety reporting at remote installation locations'
    ],
    kpis: [
      { name: 'Project Margin Growth', value: '15%+', explanation: 'ERP tracks actual versus budgeted spend per machine build.' },
      { name: 'Warranty Cost %', value: '<2%', explanation: 'Tracks post-sale maintenance spend on delivered machines.' },
      { name: 'Design Change Speed', value: 'Fast', explanation: 'Time to implement new Computer-Aided Design (CAD) specs across the shop floor.' }
    ],
    modules: [
      { id: 'fin_eng', name: 'Job Costing & RA Billing', category: 'Finance', phase: 1, description: 'Job-wise costing and Running Account (RA) billing.', importance: 'Phase 1: Vital for financial health of multi-month builds.', dependencies: [] },
      { id: 'inv_eng', name: 'Site Asset Inventory', category: 'Inventory', phase: 1, description: 'Tracking expensive machine tools at remote sites.', importance: 'Phase 1: Prevents site theft and improves asset life.', dependencies: [] },
      { id: 'pms_eng', name: 'Engineering Project (PMS)', category: 'Operations', phase: 1, description: 'Work Breakdown Structure (WBS) for machine assembly milestones.', importance: 'Phase 1: Core engine for turnkey machine delivery.', dependencies: ['inv_eng'] },
      { id: 'sls_eng', name: 'B2B Technical Sales CRM', category: 'Sales', phase: 2, description: 'Managing technical bids and pre-qualification documents.', importance: 'Phase 2: Increases the win-rate of large capital contracts.', dependencies: ['fin_eng'] },
      { id: 'mkt_eng', name: 'Industrial Brand Marketing', category: 'Marketing', phase: 2, description: 'Managing case studies and technical expo participation.', importance: 'Phase 2: Establishes the firm as a high-quality machine OEM.', dependencies: [] },
      { id: 'log_eng', name: 'ODC Dispatch Logistics', category: 'Logistics', phase: 2, description: 'Shipping Over Dimensional Cargo (ODC) to customer sites.', importance: 'Phase 2: complex transit management for heavy items.', dependencies: ['pms_eng'] },
      { id: 'task_eng', name: 'Site Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning erection tasks to site engineers via app.', importance: 'Phase 2: Essential for remote project accountability.', dependencies: ['pms_eng'] },
      { id: 'dms_eng', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for CAD files and site blueprints.', importance: 'Phase 2: Single Source of Truth for remote site teams.', dependencies: [] },
      { id: 'waste_eng', name: 'Machining Scrap Management', category: 'Compliance', phase: 3, description: 'Tracking metal chips and scrap recycling profit.', importance: 'Phase 3: Expert level project profitability through scrap recovery.', dependencies: ['pms_eng'] },
      { id: 'fms_eng', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Engineering Change Order (ECO) flow.', importance: 'Phase 3: Prevents site rework due to design delays.', dependencies: ['dms_eng'] },
      ...getExtraModules('eng')
    ]
  },
  {
    id: 'tel',
    name: 'Telecommunications',
    icon: '📡',
    description: 'Fiber networks, telecom towers, and internet service providers (ISP).',
    challenges: ['Churn rate', 'Network uptime', 'Billing accuracy', 'Repair speed'],
    keyChallenges: [
      'Maintaining high network uptime in remote or high-density areas',
      'The risk of hardware asset theft (Routers/Fiber) during household installs',
      'Complexity in managing recurring monthly billing for thousands of subscribers',
      'High customer churn rate driven by delayed fault resolution'
    ],
    kpis: [
      { name: 'Mean Time To Repair (MTTR)', value: '<4 Hrs', explanation: 'ERP ticketing ensures faults fixed faster by field teams.' },
      { name: 'Subscription Churn Rate', value: '<1%', explanation: 'CRM engagement and service tracking keep users loyal.' },
      { name: 'Billing Collection %', value: '98%', explanation: 'Automated recurring billing ensures stable cash flow.' }
    ],
    modules: [
      { id: 'fin_tel', name: 'Recurring Billing Finance', category: 'Finance', phase: 1, description: 'Auto-monthly billing and Goods and Services Tax (GST) payouts.', importance: 'Phase 1: Foundation for recurring revenue stability.', dependencies: [] },
      { id: 'inv_tel', name: 'Hardware Inventory System', category: 'Inventory', phase: 1, description: 'Tracking routers and fiber rolls across city homes.', importance: 'Phase 1: Prevents hardware asset vanishing or theft.', dependencies: [] },
      { id: 'pms_tel', name: 'Subscriber PMS System', category: 'Operations', phase: 1, description: 'Lead, billing, and technical provisioning ERP.', importance: 'Phase 1: Core operational engine for internet providers.', dependencies: ['inv_tel'] },
      { id: 'sls_tel', name: 'Direct Sales & Retail CRM', category: 'Sales', phase: 2, description: 'Managing corporate and residential sales leads.', importance: 'Phase 2: Drives acquisition in high-density areas.', dependencies: ['fin_tel'] },
      { id: 'mkt_tel', name: 'Digital Service Marketing', category: 'Marketing', phase: 2, description: 'Managing bundle offer ads and neighborhood marketing.', importance: 'Phase 2: Drives high-intent subscription lead flow.', dependencies: [] },
      { id: 'log_tel', name: 'Fiber Dispatch Logistics', category: 'Logistics', phase: 2, description: 'Managing cable rolls and router delivery to field techs.', importance: 'Phase 2: Optimizes expensive infrastructure transit.', dependencies: ['inv_tel'] },
      { id: 'task_tel', name: 'Fault Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning repairs via mobile app with Global Positioning System (GPS) tagging.', importance: 'Phase 2: Critical for meeting customer service Service Level Agreements (SLA).', dependencies: ['pms_tel'] },
      { id: 'dms_tel', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing Know Your Customer (KYC) files and tower leases digitally.', importance: 'Phase 2: Regulatory compliance for TRAI/DOT norms.', dependencies: [] },
      { id: 'waste_tel', name: 'Fiber & E-Waste Management', category: 'Compliance', phase: 3, description: 'Tracking disposal of fiber cable scrap and obsolete routers.', importance: 'Phase 3: Sustainability and scrap profit management.', dependencies: ['inv_tel'] },
      { id: 'fms_tel', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Lead-to-Live connection flow.', iimportance: 'Phase 3: Reduces activation time from days to hours.', dependencies: ['pms_tel'] },
      ...getExtraModules('tel')
    ]
  },
  {
    id: 'med',
    name: 'Media & Digital',
    icon: '🎬',
    description: 'Film production, Over-The-Top (OTT) agencies, and digital content houses.',
    challenges: ['Asset security', 'Freelance payroll', 'Project budgets', 'Deadlines'],
    keyChallenges: [
      'The risk of multi-crore intellectual property loss due to data leaks',
      'Difficulty in managing manual freelance payroll and daily artist contracts',
      'Lack of daily visibility into production "burn rates" leading to budget overruns',
      'Complexity in tracking high-value sets and equipment across remote shoots'
    ],
    kpis: [
      { name: 'Daily Burn Rate', value: 'On-Budget', explanation: 'ERP tracks daily shoot expenses against total project limit.' },
      { name: 'Deadline Fulfillment', value: '100%', explanation: 'Ensures content ready for release dates, avoiding penalties.' },
      { name: 'Asset Reuse Rate', value: 'High', explanation: 'Tracks how many digital assets are reused across projects.' }
    ],
    modules: [
      { id: 'fin_med', name: 'Media Finance & Royalties', category: 'Finance', phase: 1, description: 'Shoot budgeting and artist royalty ledgers.', importance: 'Phase 1: Essential for creative project profit management.', dependencies: [] },
      { id: 'inv_med', name: 'Digital Asset Inventory', category: 'Inventory', phase: 1, description: 'Secure storage and versioning of high-value footage.', importance: 'Phase 1: Critical for preventing piracy and data loss.', dependencies: [] },
      { id: 'pms_med', name: 'Production Project (PMS)', category: 'Operations', phase: 1, description: 'Script, shoot, and post-production tracking.', importance: 'Phase 1: Core operational engine for Media houses.', dependencies: ['inv_med'] },
      { id: 'sls_med', name: 'OTT & Distro Sales CRM', category: 'Sales', phase: 2, description: 'Managing content licensing leads and contracts.', importance: 'Phase 2: Grows the firm revenue through licensing deals.', dependencies: ['fin_med'] },
      { id: 'mkt_med', name: 'Release Marketing CRM', category: 'Marketing', phase: 2, description: 'Managing social media ads and trailer releases.', importance: 'Phase 2: Drives viewership and "Buzz" for new releases.', dependencies: [] },
      { id: 'log_med', name: 'Shoot Unit Dispatch', category: 'Logistics', phase: 2, description: 'Tracking production vans and equipment units via GPS.', importance: 'Phase 2: Reduces overhead in multi-site location shoots.', dependencies: ['pms_med'] },
      { id: 'task_med', name: 'Crew Task Delegation', category: 'Workforce', phase: 2, description: 'Delegation of daily schedules to crew via mobile.', importance: 'Phase 2: Ensures expensive shoot days are never wasted.', dependencies: ['pms_med'] },
      { id: 'dms_med', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Digital vault for artist contracts and scripts.', importance: 'Phase 2: Protects multi-crore Intellectual Property (IP).', dependencies: [] },
      { id: 'waste_med', name: 'Digital Data & Prop Waste', category: 'Compliance', phase: 3, description: 'Managing set prop disposal and digital storage cleaning.', importance: 'Phase 3: Reduces physical overhead and cloud storage costs.', dependencies: [] },
      { id: 'fms_med', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Edit-to-Master approval flow.', importance: 'Phase 3: Speeds up post-production release workflows.', dependencies: ['pms_med'] },
      ...getExtraModules('med')
    ]
  },
  {
    id: 'tou',
    name: 'Tourism & Travel',
    icon: '✈️',
    description: 'Travel agencies, tour operators, and holiday consultants.',
    challenges: ['Price volatility', 'Vendor payment lag', 'Itinerary complexity', 'Guest service'],
    keyChallenges: [
      'Managing extreme price volatility in flight and hotel room inventories',
      'The manual lag in reconciling vendor payments against customer bookings',
      'Lack of consistent guest feedback tracking leading to service decline',
      'Difficulty in managing multi-country visa and ID documentation securely'
    ],
    kpis: [
      { name: 'Booking Speed', value: '<30 Mins', explanation: 'Time to send vouchers after payment via ERP automation.' },
      { name: 'Vendor Reconciliation', value: '99%', explanation: 'ERP matches hotel/flight payments against client bookings.' },
      { name: 'Guest Referral Rate', value: '30%+', explanation: 'Tracks loyalty via integrated feedback loops.' }
    ],
    modules: [
      { id: 'fin_tou', name: 'Travel Finance & Vendor Rec', category: 'Finance', phase: 1, description: 'Managing vendor payments and specialized travel Goods and Services Tax (GST).', importance: 'Phase 1: Vital for liquidity in travel markets.', dependencies: [] },
      { id: 'inv_tou', name: 'Room & Voucher Inventory', category: 'Inventory', phase: 1, description: 'Managing bulk room blocks and voucher stocks.', importance: 'Phase 1: Prevents double-booking and out-of-stock loss.', dependencies: [] },
      { id: 'pms_tou', name: 'Itinerary Booking (PMS)', category: 'Operations', phase: 1, description: 'Building custom tours and managing bookings.', importance: 'Phase 1: Core operational engine for tourism firms.', dependencies: ['inv_tou'] },
      { id: 'sls_tou', name: 'Travel Sales & Inquiry CRM', category: 'Sales', phase: 2, description: 'Managing inquiry follow-ups and custom quote logs.', importance: 'Phase 2: Drastically increases the conversion speed.', dependencies: ['fin_tou'] },
      { id: 'mkt_tou', name: 'Destination Marketing CRM', category: 'Marketing', phase: 2, description: 'Managing seasonal offers and destination ads.', importance: 'Phase 2: Increases seasonal occupancy and tour sales.', dependencies: [] },
      { id: 'log_tou', name: 'Guest Transport Dispatch', category: 'Logistics', phase: 2, description: 'Auto-sending vouchers and tracking tour vans via GPS.', importance: 'Phase 2: Professionalizes the guest travel experience.', dependencies: ['pms_tou'] },
      { id: 'task_tou', name: 'Guide Task Delegation', category: 'Workforce', phase: 2, description: 'Assigning guests to specific guides via mobile app.', importance: 'Phase 2: Ensures guests are guided on time efficiently.', dependencies: ['pms_tou'] },
      { id: 'dms_tou', name: 'Document Management (DMS)', category: 'DMS', phase: 2, description: 'Storing guest passports and visa copies digitally.', importance: 'Phase 2: Critical for rapid support during guest travel.', dependencies: [] },
      { id: 'waste_tou', name: 'Food & Plastic Waste Mgmt', category: 'Compliance', phase: 3, description: 'Tracking waste in hotels and tours for eco-certifications.', importance: 'Phase 3: Expert module for "Green Tourism" certifications.', dependencies: [] },
      { id: 'fms_tou', name: 'Flow Management System (FMS)', category: 'FMS', phase: 3, description: 'Automation of Inquiry-to-Itinerary sequences.', importance: 'Phase 3: Increases booking speed and reduces manual errors.', dependencies: ['pms_tou'] },
      ...getExtraModules('tou')
    ]
  }
];
