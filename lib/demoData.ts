// Backend integration point: Replace with API calls to /api/v1/* endpoints
// All data here is SYNTHETIC DEMO — SOURCE: DEMO_DATA_PHASE1

export const DATA_MODE = {
  mode: 'SYNTHETIC DEMO',
  source: 'DEMO_DATA_PHASE1',
  lastUpdated: '26/08/2026 17:19 IST',
  version: 'v0.8.1',
};

export type CaseStatus = 'ACTIVE' | 'SOLVED' | 'PENDING' | 'UNDER_INVESTIGATION';
export type EntityType = 'PERSON' | 'PHONE' | 'DEVICE' | 'BANK_ACCOUNT' | 'LOCATION';
export type EventType = 'CASE' | 'CCTV' | 'CDR' | 'SOCIAL' | 'FINANCIAL' | 'EVIDENCE';
export type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface GeoEvent {
  id: string;
  lat: number;
  lng: number;
  type: EventType;
  caseId: string;
  caseTitle: string;
  status: CaseStatus;
  entityId: string;
  entityName: string;
  entityType: EntityType;
  timestamp: string;
  description: string;
  evidenceSource: string;
  riskLevel: RiskLevel;
  sourceFile: string;
  district: string;
  state: string;
}

export interface CaseRecord {
  id: string;
  firNumber: string;
  title: string;
  status: CaseStatus;
  district: string;
  state: string;
  assignedOfficer: string;
  openedDate: string;
  lastActivity: string;
  riskLevel: RiskLevel;
  personsOfInterest: number;
  evidenceCount: number;
  lat: number;
  lng: number;
}

export interface PersonRecord {
  id: string;
  name: string;
  alias: string[];
  age: number;
  caseIds: string[];
  riskLevel: RiskLevel;
  degreeCentrality: number;
  betweennessCentrality: number;
  communityId: string;
  phones: string[];
  bankAccounts: string[];
  lastLocation: string;
  lastSeen: string;
}

export interface NetworkNode {
  id: string;
  label: string;
  type: EntityType;
  caseIds: string[];
  riskLevel: RiskLevel;
  degreeCentrality: number;
  betweennessCentrality: number;
  communityId: string;
  x?: number;
  y?: number;
}

export interface NetworkEdge {
  id: string;
  source: string;
  target: string;
  relationshipType: string;
  evidenceSource: string;
  timestamp: string;
  weight: number;
  isCorrelated?: boolean;
}

export interface EvidenceRecord {
  id: string;
  caseId: string;
  type: EventType;
  description: string;
  sourceFile: string;
  sourceRecordId: string;
  evidenceId: string;
  timestamp: string;
  entities: string[];
  isCorrelated: boolean;
  correlationNote?: string;
}

export interface TimelineEvent {
  id: string;
  caseId: string;
  timestamp: string;
  type: EventType;
  title: string;
  description: string;
  entities: string[];
  location?: string;
  evidenceId: string;
  isCorrelated: boolean;
}

// ─── CASES ───────────────────────────────────────────────────────────────────
export const CASES: CaseRecord[] = [
  {
    id: 'case-001',
    firNumber: 'FIR/MH/2026/001847',
    title: 'Hawala Network — Western Maharashtra',
    status: 'ACTIVE',
    district: 'Pune',
    state: 'Maharashtra',
    assignedOfficer: 'Insp. Suresh Patil',
    openedDate: '12/03/2026',
    lastActivity: '26/08/2026',
    riskLevel: 'CRITICAL',
    personsOfInterest: 7,
    evidenceCount: 34,
    lat: 18.5204,
    lng: 73.8567,
  },
  {
    id: 'case-002',
    firNumber: 'FIR/DL/2026/003291',
    title: 'Narcotics Distribution Network — NCR',
    status: 'ACTIVE',
    district: 'New Delhi',
    state: 'Delhi',
    assignedOfficer: 'ACP Meera Sharma',
    openedDate: '04/01/2026',
    lastActivity: '25/08/2026',
    riskLevel: 'CRITICAL',
    personsOfInterest: 11,
    evidenceCount: 67,
    lat: 28.6139,
    lng: 77.209,
  },
  {
    id: 'case-003',
    firNumber: 'FIR/MH/2026/002104',
    title: 'Cybercrime — Financial Fraud Syndicate',
    status: 'UNDER_INVESTIGATION',
    district: 'Mumbai',
    state: 'Maharashtra',
    assignedOfficer: 'DSP Rahul Desai',
    openedDate: '18/05/2026',
    lastActivity: '24/08/2026',
    riskLevel: 'HIGH',
    personsOfInterest: 5,
    evidenceCount: 28,
    lat: 19.076,
    lng: 72.8777,
  },
  {
    id: 'case-004',
    firNumber: 'FIR/KA/2026/000982',
    title: 'Arms Smuggling — Karnataka Border',
    status: 'PENDING',
    district: 'Belagavi',
    state: 'Karnataka',
    assignedOfficer: 'SI Anand Kumar',
    openedDate: '29/06/2026',
    lastActivity: '20/08/2026',
    riskLevel: 'HIGH',
    personsOfInterest: 4,
    evidenceCount: 19,
    lat: 15.8497,
    lng: 74.4977,
  },
  {
    id: 'case-005',
    firNumber: 'FIR/TN/2025/007634',
    title: 'Human Trafficking — Southern Corridor',
    status: 'SOLVED',
    district: 'Chennai',
    state: 'Tamil Nadu',
    assignedOfficer: 'Insp. Priya Nair',
    openedDate: '11/09/2025',
    lastActivity: '15/07/2026',
    riskLevel: 'MEDIUM',
    personsOfInterest: 6,
    evidenceCount: 41,
    lat: 13.0827,
    lng: 80.2707,
  },
  {
    id: 'case-006',
    firNumber: 'FIR/WB/2026/001123',
    title: 'Money Laundering — Kolkata Real Estate',
    status: 'UNDER_INVESTIGATION',
    district: 'Kolkata',
    state: 'West Bengal',
    assignedOfficer: 'DSP Sanjay Bose',
    openedDate: '02/04/2026',
    lastActivity: '23/08/2026',
    riskLevel: 'HIGH',
    personsOfInterest: 8,
    evidenceCount: 52,
    lat: 22.5726,
    lng: 88.3639,
  },
  {
    id: 'case-007',
    firNumber: 'FIR/RJ/2026/000567',
    title: 'Border Smuggling — Rajasthan',
    status: 'ACTIVE',
    district: 'Jaisalmer',
    state: 'Rajasthan',
    assignedOfficer: 'SI Vikram Singh',
    openedDate: '14/07/2026',
    lastActivity: '26/08/2026',
    riskLevel: 'CRITICAL',
    personsOfInterest: 3,
    evidenceCount: 14,
    lat: 26.9157,
    lng: 70.9083,
  },
  {
    id: 'case-008',
    firNumber: 'FIR/GJ/2025/009871',
    title: 'Extortion Ring — Ahmedabad',
    status: 'SOLVED',
    district: 'Ahmedabad',
    state: 'Gujarat',
    assignedOfficer: 'ACP Nikhil Shah',
    openedDate: '22/11/2025',
    lastActivity: '10/06/2026',
    riskLevel: 'LOW',
    personsOfInterest: 5,
    evidenceCount: 23,
    lat: 23.0225,
    lng: 72.5714,
  },
];

// ─── PERSONS ──────────────────────────────────────────────────────────────────
export const PERSONS: PersonRecord[] = [
  {
    id: 'person-001',
    name: 'Amit Verma',
    alias: ['AV', 'Lala'],
    age: 38,
    caseIds: ['case-001', 'case-003'],
    riskLevel: 'CRITICAL',
    degreeCentrality: 0.87,
    betweennessCentrality: 0.72,
    communityId: 'comm-A',
    phones: ['phone-001', 'phone-002'],
    bankAccounts: ['bank-001'],
    lastLocation: 'Pune, Maharashtra',
    lastSeen: '26/08/2026 09:14',
  },
  {
    id: 'person-002',
    name: 'Rakesh Tiwari',
    alias: ['RT', 'Bhai'],
    age: 44,
    caseIds: ['case-001', 'case-002'],
    riskLevel: 'CRITICAL',
    degreeCentrality: 0.79,
    betweennessCentrality: 0.68,
    communityId: 'comm-A',
    phones: ['phone-003'],
    bankAccounts: ['bank-002', 'bank-003'],
    lastLocation: 'New Delhi',
    lastSeen: '25/08/2026 22:47',
  },
  {
    id: 'person-003',
    name: 'Sunita Patel',
    alias: ['SP'],
    age: 31,
    caseIds: ['case-003'],
    riskLevel: 'HIGH',
    degreeCentrality: 0.54,
    betweennessCentrality: 0.41,
    communityId: 'comm-B',
    phones: ['phone-004'],
    bankAccounts: ['bank-004'],
    lastLocation: 'Mumbai, Maharashtra',
    lastSeen: '24/08/2026 16:30',
  },
  {
    id: 'person-004',
    name: 'Mohammed Idrisi',
    alias: ['Idris', 'M.I.'],
    age: 52,
    caseIds: ['case-002', 'case-007'],
    riskLevel: 'CRITICAL',
    degreeCentrality: 0.92,
    betweennessCentrality: 0.85,
    communityId: 'comm-C',
    phones: ['phone-005', 'phone-006'],
    bankAccounts: ['bank-005'],
    lastLocation: 'Jaisalmer, Rajasthan',
    lastSeen: '26/08/2026 11:02',
  },
  {
    id: 'person-005',
    name: 'Priya Krishnan',
    alias: ['PK'],
    age: 27,
    caseIds: ['case-005'],
    riskLevel: 'MEDIUM',
    degreeCentrality: 0.34,
    betweennessCentrality: 0.22,
    communityId: 'comm-D',
    phones: ['phone-007'],
    bankAccounts: [],
    lastLocation: 'Chennai, Tamil Nadu',
    lastSeen: '14/07/2026 08:55',
  },
  {
    id: 'person-006',
    name: 'Debashis Roy',
    alias: ['Deb'],
    age: 45,
    caseIds: ['case-006'],
    riskLevel: 'HIGH',
    degreeCentrality: 0.61,
    betweennessCentrality: 0.49,
    communityId: 'comm-B',
    phones: ['phone-008'],
    bankAccounts: ['bank-006', 'bank-007'],
    lastLocation: 'Kolkata, West Bengal',
    lastSeen: '23/08/2026 14:18',
  },
  {
    id: 'person-007',
    name: 'Kavita Nair',
    alias: ['KN'],
    age: 36,
    caseIds: ['case-004'],
    riskLevel: 'HIGH',
    degreeCentrality: 0.47,
    betweennessCentrality: 0.33,
    communityId: 'comm-C',
    phones: ['phone-009'],
    bankAccounts: ['bank-008'],
    lastLocation: 'Belagavi, Karnataka',
    lastSeen: '20/08/2026 19:22',
  },
  {
    id: 'person-008',
    name: 'Harish Gupta',
    alias: ['HG', 'Munna'],
    age: 41,
    caseIds: ['case-001', 'case-008'],
    riskLevel: 'MEDIUM',
    degreeCentrality: 0.43,
    betweennessCentrality: 0.28,
    communityId: 'comm-A',
    phones: ['phone-010'],
    bankAccounts: ['bank-009'],
    lastLocation: 'Ahmedabad, Gujarat',
    lastSeen: '10/06/2026 11:40',
  },
];

// ─── GEO EVENTS ──────────────────────────────────────────────────────────────
export const GEO_EVENTS: GeoEvent[] = [
  // Case locations
  {
    id: 'geo-001',
    lat: 18.5204, lng: 73.8567,
    type: 'CASE', caseId: 'case-001', caseTitle: 'Hawala Network — Western Maharashtra',
    status: 'ACTIVE', entityId: 'person-001', entityName: 'Amit Verma',
    entityType: 'PERSON', timestamp: '26/08/2026 09:14',
    description: 'Primary suspect last known location — Pune city centre',
    evidenceSource: 'CDR_ANALYSIS_MH_001', riskLevel: 'CRITICAL',
    sourceFile: 'DEMO_DATA_PHASE1/CDR/mh_cdr_001.csv', district: 'Pune', state: 'Maharashtra',
  },
  {
    id: 'geo-002',
    lat: 28.6139, lng: 77.209,
    type: 'CASE', caseId: 'case-002', caseTitle: 'Narcotics Distribution Network — NCR',
    status: 'ACTIVE', entityId: 'person-002', entityName: 'Rakesh Tiwari',
    entityType: 'PERSON', timestamp: '25/08/2026 22:47',
    description: 'Key associate sighted — Connaught Place area',
    evidenceSource: 'CCTV_DL_2026_0047', riskLevel: 'CRITICAL',
    sourceFile: 'DEMO_DATA_PHASE1/CCTV/dl_cctv_047.csv', district: 'New Delhi', state: 'Delhi',
  },
  // CCTV events
  {
    id: 'geo-003',
    lat: 19.076, lng: 72.8777,
    type: 'CCTV', caseId: 'case-003', caseTitle: 'Cybercrime — Financial Fraud Syndicate',
    status: 'UNDER_INVESTIGATION', entityId: 'person-003', entityName: 'Sunita Patel',
    entityType: 'PERSON', timestamp: '24/08/2026 16:30',
    description: 'CCTV capture — Bandra Kurla Complex, near HDFC branch',
    evidenceSource: 'CCTV_MH_2026_0312', riskLevel: 'HIGH',
    sourceFile: 'DEMO_DATA_PHASE1/CCTV/mh_cctv_312.csv', district: 'Mumbai', state: 'Maharashtra',
  },
  {
    id: 'geo-004',
    lat: 28.7041, lng: 77.1025,
    type: 'CCTV', caseId: 'case-002', caseTitle: 'Narcotics Distribution Network — NCR',
    status: 'ACTIVE', entityId: 'person-004', entityName: 'Mohammed Idrisi',
    entityType: 'PERSON', timestamp: '26/08/2026 11:02',
    description: 'CCTV — Rohini Metro Station Exit 4',
    evidenceSource: 'CCTV_DL_2026_0091', riskLevel: 'CRITICAL',
    sourceFile: 'DEMO_DATA_PHASE1/CCTV/dl_cctv_091.csv', district: 'North Delhi', state: 'Delhi',
  },
  // CDR / Tower events
  {
    id: 'geo-005',
    lat: 18.4655, lng: 73.8712,
    type: 'CDR', caseId: 'case-001', caseTitle: 'Hawala Network — Western Maharashtra',
    status: 'ACTIVE', entityId: 'phone-001', entityName: 'Phone +91-98XXX-00147',
    entityType: 'PHONE', timestamp: '26/08/2026 07:32',
    description: 'CDR tower ping — Hadapsar tower, 14 calls in 2h window',
    evidenceSource: 'CDR_MH_2026_T047', riskLevel: 'HIGH',
    sourceFile: 'DEMO_DATA_PHASE1/CDR/mh_cdr_tower047.csv', district: 'Pune', state: 'Maharashtra',
  },
  {
    id: 'geo-006',
    lat: 26.9157, lng: 70.9083,
    type: 'CDR', caseId: 'case-007', caseTitle: 'Border Smuggling — Rajasthan',
    status: 'ACTIVE', entityId: 'phone-005', entityName: 'Phone +91-97XXX-00391',
    entityType: 'PHONE', timestamp: '26/08/2026 04:17',
    description: 'CDR ping — Jaisalmer border tower, unusual 04:00 activity',
    evidenceSource: 'CDR_RJ_2026_T019', riskLevel: 'CRITICAL',
    sourceFile: 'DEMO_DATA_PHASE1/CDR/rj_cdr_tower019.csv', district: 'Jaisalmer', state: 'Rajasthan',
  },
  // Financial events
  {
    id: 'geo-007',
    lat: 22.5726, lng: 88.3639,
    type: 'FINANCIAL', caseId: 'case-006', caseTitle: 'Money Laundering — Kolkata Real Estate',
    status: 'UNDER_INVESTIGATION', entityId: 'bank-006', entityName: 'Account XXXX-4471',
    entityType: 'BANK_ACCOUNT', timestamp: '23/08/2026 14:18',
    description: 'Suspicious transaction ₹47,00,000 — Park Street branch',
    evidenceSource: 'BANK_TXN_WB_2026_0891', riskLevel: 'HIGH',
    sourceFile: 'DEMO_DATA_PHASE1/BANKING/wb_txn_0891.csv', district: 'Kolkata', state: 'West Bengal',
  },
  {
    id: 'geo-008',
    lat: 23.0225, lng: 72.5714,
    type: 'FINANCIAL', caseId: 'case-008', caseTitle: 'Extortion Ring — Ahmedabad',
    status: 'SOLVED', entityId: 'bank-009', entityName: 'Account XXXX-7823',
    entityType: 'BANK_ACCOUNT', timestamp: '10/06/2026 11:40',
    description: 'Multiple cash deposits ₹5,00,000 each — SBI Navrangpura',
    evidenceSource: 'BANK_TXN_GJ_2026_0224', riskLevel: 'MEDIUM',
    sourceFile: 'DEMO_DATA_PHASE1/BANKING/gj_txn_0224.csv', district: 'Ahmedabad', state: 'Gujarat',
  },
  // Social media events
  {
    id: 'geo-009',
    lat: 13.0827, lng: 80.2707,
    type: 'SOCIAL', caseId: 'case-005', caseTitle: 'Human Trafficking — Southern Corridor',
    status: 'SOLVED', entityId: 'person-005', entityName: 'Priya Krishnan',
    entityType: 'PERSON', timestamp: '14/07/2026 08:55',
    description: 'Social media post geo-tagged — Marina Beach area',
    evidenceSource: 'SOCIAL_TN_2026_0134', riskLevel: 'MEDIUM',
    sourceFile: 'DEMO_DATA_PHASE1/SOCIAL/tn_social_0134.csv', district: 'Chennai', state: 'Tamil Nadu',
  },
  {
    id: 'geo-010',
    lat: 15.8497, lng: 74.4977,
    type: 'CASE', caseId: 'case-004', caseTitle: 'Arms Smuggling — Karnataka Border',
    status: 'PENDING', entityId: 'person-007', entityName: 'Kavita Nair',
    entityType: 'PERSON', timestamp: '20/08/2026 19:22',
    description: 'Last known location — Belagavi outskirts, near border checkpoint',
    evidenceSource: 'FIR_KA_2026_000982', riskLevel: 'HIGH',
    sourceFile: 'DEMO_DATA_PHASE1/FIR/ka_fir_000982.csv', district: 'Belagavi', state: 'Karnataka',
  },
  // Additional CDR
  {
    id: 'geo-011',
    lat: 19.1136, lng: 72.8697,
    type: 'CDR', caseId: 'case-003', caseTitle: 'Cybercrime — Financial Fraud Syndicate',
    status: 'UNDER_INVESTIGATION', entityId: 'phone-004', entityName: 'Phone +91-99XXX-00782',
    entityType: 'PHONE', timestamp: '24/08/2026 15:11',
    description: 'CDR tower ping — Andheri East tower cluster',
    evidenceSource: 'CDR_MH_2026_T089', riskLevel: 'HIGH',
    sourceFile: 'DEMO_DATA_PHASE1/CDR/mh_cdr_tower089.csv', district: 'Mumbai', state: 'Maharashtra',
  },
  // Hotspot area — Mumbai cluster
  {
    id: 'geo-012',
    lat: 19.0596, lng: 72.8295,
    type: 'CCTV', caseId: 'case-003', caseTitle: 'Cybercrime — Financial Fraud Syndicate',
    status: 'UNDER_INVESTIGATION', entityId: 'person-003', entityName: 'Sunita Patel',
    entityType: 'PERSON', timestamp: '23/08/2026 10:05',
    description: 'CCTV — Dharavi crossing, possible handover observed',
    evidenceSource: 'CCTV_MH_2026_0298', riskLevel: 'HIGH',
    sourceFile: 'DEMO_DATA_PHASE1/CCTV/mh_cctv_298.csv', district: 'Mumbai', state: 'Maharashtra',
  },
];

// ─── HOTSPOTS ─────────────────────────────────────────────────────────────────
export const HOTSPOTS = [
  {
    id: 'hotspot-001',
    lat: 19.05, lng: 72.86,
    radius: 12000,
    eventCount: 8,
    label: 'INVESTIGATION HOTSPOT',
    density: 'HIGH',
    relatedCases: ['case-003'],
    dominantType: 'CCTV + CDR',
  },
  {
    id: 'hotspot-002',
    lat: 28.65, lng: 77.18,
    radius: 10000,
    eventCount: 6,
    label: 'HIGH EVENT DENSITY',
    density: 'HIGH',
    relatedCases: ['case-002'],
    dominantType: 'CASE + CCTV',
  },
  {
    id: 'hotspot-003',
    lat: 18.5, lng: 73.86,
    radius: 8000,
    eventCount: 5,
    label: 'INVESTIGATION HOTSPOT',
    density: 'MEDIUM',
    relatedCases: ['case-001'],
    dominantType: 'CDR + CASE',
  },
];

// ─── NETWORK NODES ────────────────────────────────────────────────────────────
export const NETWORK_NODES: NetworkNode[] = [
  { id: 'person-001', label: 'Amit Verma', type: 'PERSON', caseIds: ['case-001', 'case-003'], riskLevel: 'CRITICAL', degreeCentrality: 0.87, betweennessCentrality: 0.72, communityId: 'comm-A' },
  { id: 'person-002', label: 'Rakesh Tiwari', type: 'PERSON', caseIds: ['case-001', 'case-002'], riskLevel: 'CRITICAL', degreeCentrality: 0.79, betweennessCentrality: 0.68, communityId: 'comm-A' },
  { id: 'person-003', label: 'Sunita Patel', type: 'PERSON', caseIds: ['case-003'], riskLevel: 'HIGH', degreeCentrality: 0.54, betweennessCentrality: 0.41, communityId: 'comm-B' },
  { id: 'person-004', label: 'Mohammed Idrisi', type: 'PERSON', caseIds: ['case-002', 'case-007'], riskLevel: 'CRITICAL', degreeCentrality: 0.92, betweennessCentrality: 0.85, communityId: 'comm-C' },
  { id: 'person-005', label: 'Priya Krishnan', type: 'PERSON', caseIds: ['case-005'], riskLevel: 'MEDIUM', degreeCentrality: 0.34, betweennessCentrality: 0.22, communityId: 'comm-D' },
  { id: 'person-006', label: 'Debashis Roy', type: 'PERSON', caseIds: ['case-006'], riskLevel: 'HIGH', degreeCentrality: 0.61, betweennessCentrality: 0.49, communityId: 'comm-B' },
  { id: 'person-007', label: 'Kavita Nair', type: 'PERSON', caseIds: ['case-004'], riskLevel: 'HIGH', degreeCentrality: 0.47, betweennessCentrality: 0.33, communityId: 'comm-C' },
  { id: 'person-008', label: 'Harish Gupta', type: 'PERSON', caseIds: ['case-001', 'case-008'], riskLevel: 'MEDIUM', degreeCentrality: 0.43, betweennessCentrality: 0.28, communityId: 'comm-A' },
  { id: 'phone-001', label: '+91-98XXX-00147', type: 'PHONE', caseIds: ['case-001'], riskLevel: 'HIGH', degreeCentrality: 0.52, betweennessCentrality: 0.31, communityId: 'comm-A' },
  { id: 'phone-003', label: '+91-96XXX-00284', type: 'PHONE', caseIds: ['case-001', 'case-002'], riskLevel: 'HIGH', degreeCentrality: 0.48, betweennessCentrality: 0.27, communityId: 'comm-A' },
  { id: 'phone-005', label: '+91-97XXX-00391', type: 'PHONE', caseIds: ['case-007'], riskLevel: 'CRITICAL', degreeCentrality: 0.44, betweennessCentrality: 0.35, communityId: 'comm-C' },
  { id: 'bank-001', label: 'Acct XXXX-2847', type: 'BANK_ACCOUNT', caseIds: ['case-001'], riskLevel: 'CRITICAL', degreeCentrality: 0.38, betweennessCentrality: 0.29, communityId: 'comm-A' },
  { id: 'bank-002', label: 'Acct XXXX-5513', type: 'BANK_ACCOUNT', caseIds: ['case-001', 'case-002'], riskLevel: 'HIGH', degreeCentrality: 0.41, betweennessCentrality: 0.32, communityId: 'comm-A' },
  { id: 'bank-006', label: 'Acct XXXX-4471', type: 'BANK_ACCOUNT', caseIds: ['case-006'], riskLevel: 'HIGH', degreeCentrality: 0.35, betweennessCentrality: 0.24, communityId: 'comm-B' },
  { id: 'device-001', label: 'Device IMEI-003847', type: 'DEVICE', caseIds: ['case-003'], riskLevel: 'HIGH', degreeCentrality: 0.29, betweennessCentrality: 0.18, communityId: 'comm-B' },
];

export const NETWORK_EDGES: NetworkEdge[] = [
  { id: 'edge-001', source: 'person-001', target: 'person-002', relationshipType: 'BUSINESS_PARTNER', evidenceSource: 'FIR_MH_2026_001847', timestamp: '12/03/2026', weight: 5, isCorrelated: false },
  { id: 'edge-002', source: 'person-001', target: 'phone-001', relationshipType: 'USES_PHONE', evidenceSource: 'CDR_MH_2026_T047', timestamp: '26/08/2026', weight: 3, isCorrelated: false },
  { id: 'edge-003', source: 'person-002', target: 'phone-003', relationshipType: 'USES_PHONE', evidenceSource: 'CDR_DL_2026_T012', timestamp: '25/08/2026', weight: 3, isCorrelated: false },
  { id: 'edge-004', source: 'person-001', target: 'bank-001', relationshipType: 'CONTROLS_ACCOUNT', evidenceSource: 'BANK_TXN_MH_2026_0471', timestamp: '20/08/2026', weight: 4, isCorrelated: true },
  { id: 'edge-005', source: 'person-002', target: 'bank-002', relationshipType: 'CONTROLS_ACCOUNT', evidenceSource: 'BANK_TXN_DL_2026_0891', timestamp: '22/08/2026', weight: 4, isCorrelated: true },
  { id: 'edge-006', source: 'phone-001', target: 'phone-003', relationshipType: 'CALLED', evidenceSource: 'CDR_MH_2026_T047', timestamp: '26/08/2026 07:32', weight: 8, isCorrelated: false },
  { id: 'edge-007', source: 'bank-001', target: 'bank-002', relationshipType: 'TRANSFERRED_TO', evidenceSource: 'BANK_TXN_MH_2026_0472', timestamp: '21/08/2026', weight: 6, isCorrelated: true },
  { id: 'edge-008', source: 'person-004', target: 'phone-005', relationshipType: 'USES_PHONE', evidenceSource: 'CDR_RJ_2026_T019', timestamp: '26/08/2026', weight: 3, isCorrelated: false },
  { id: 'edge-009', source: 'person-002', target: 'person-004', relationshipType: 'ASSOCIATE', evidenceSource: 'FIR_DL_2026_003291', timestamp: '04/01/2026', weight: 4, isCorrelated: false },
  { id: 'edge-010', source: 'person-003', target: 'device-001', relationshipType: 'USES_DEVICE', evidenceSource: 'DEVICE_MH_2026_0038', timestamp: '24/08/2026', weight: 2, isCorrelated: false },
  { id: 'edge-011', source: 'person-006', target: 'bank-006', relationshipType: 'CONTROLS_ACCOUNT', evidenceSource: 'BANK_TXN_WB_2026_0891', timestamp: '23/08/2026', weight: 5, isCorrelated: true },
  { id: 'edge-012', source: 'person-001', target: 'person-008', relationshipType: 'KNOWN_ASSOCIATE', evidenceSource: 'FIR_MH_2026_001847', timestamp: '12/03/2026', weight: 3, isCorrelated: false },
];

// ─── EVIDENCE RECORDS ─────────────────────────────────────────────────────────
export const EVIDENCE_RECORDS: EvidenceRecord[] = [
  { id: 'ev-001', caseId: 'case-001', type: 'CDR', description: 'CDR analysis shows 47 calls between Amit Verma and Rakesh Tiwari over 30 days', sourceFile: 'DEMO_DATA_PHASE1/CDR/mh_cdr_001.csv', sourceRecordId: 'CDR-MH-001-R001', evidenceId: 'EV/MH/2026/001847/01', timestamp: '26/08/2026 07:32', entities: ['person-001', 'person-002', 'phone-001', 'phone-003'], isCorrelated: false },
  { id: 'ev-002', caseId: 'case-001', type: 'FINANCIAL', description: 'Transfer of ₹12,50,000 from XXXX-2847 to XXXX-5513 on 21/08/2026', sourceFile: 'DEMO_DATA_PHASE1/BANKING/mh_txn_0472.csv', sourceRecordId: 'TXN-MH-0472-R001', evidenceId: 'EV/MH/2026/001847/02', timestamp: '21/08/2026 14:22', entities: ['bank-001', 'bank-002', 'person-001', 'person-002'], isCorrelated: true, correlationNote: 'WhatsApp message on 21/08 references "sending 12.5L today" — amount matches bank transfer within 2h window. ANALYTICAL CORRELATION — not proof of criminal activity.' },
  { id: 'ev-003', caseId: 'case-002', type: 'CCTV', description: 'CCTV footage — Rohini Metro Exit 4, Mohammed Idrisi identified with unknown associate', sourceFile: 'DEMO_DATA_PHASE1/CCTV/dl_cctv_091.csv', sourceRecordId: 'CCTV-DL-091-R001', evidenceId: 'EV/DL/2026/003291/01', timestamp: '26/08/2026 11:02', entities: ['person-004'], isCorrelated: false },
  { id: 'ev-004', caseId: 'case-003', type: 'FINANCIAL', description: 'Multiple micro-transactions totalling ₹89,00,000 across 3 accounts in 10-day window', sourceFile: 'DEMO_DATA_PHASE1/BANKING/mh_txn_0891.csv', sourceRecordId: 'TXN-MH-0891-R001', evidenceId: 'EV/MH/2026/002104/01', timestamp: '24/08/2026 16:00', entities: ['bank-004', 'person-003'], isCorrelated: true, correlationNote: 'Social media post on 24/08 geo-tagged BKC — matches bank transaction location within 30 min. ANALYTICAL CORRELATION — not proof of criminal activity.' },
  { id: 'ev-005', caseId: 'case-001', type: 'EVIDENCE', description: 'FIR lodged by complainant — hawala operations through shell companies', sourceFile: 'DEMO_DATA_PHASE1/FIR/mh_fir_001847.csv', sourceRecordId: 'FIR-MH-001847', evidenceId: 'EV/MH/2026/001847/03', timestamp: '12/03/2026 10:00', entities: ['person-001', 'person-002'], isCorrelated: false },
  { id: 'ev-006', caseId: 'case-006', type: 'FINANCIAL', description: 'Real estate purchase ₹2.4 Cr — Park Street, Kolkata, Debashis Roy as buyer', sourceFile: 'DEMO_DATA_PHASE1/BANKING/wb_txn_0891.csv', sourceRecordId: 'TXN-WB-0891-R001', evidenceId: 'EV/WB/2026/001123/01', timestamp: '23/08/2026 14:18', entities: ['bank-006', 'person-006'], isCorrelated: false },
  { id: 'ev-007', caseId: 'case-007', type: 'CDR', description: 'CDR — 9 calls from Jaisalmer border tower between 03:00-05:00 IST', sourceFile: 'DEMO_DATA_PHASE1/CDR/rj_cdr_tower019.csv', sourceRecordId: 'CDR-RJ-019-R001', evidenceId: 'EV/RJ/2026/000567/01', timestamp: '26/08/2026 04:17', entities: ['phone-005', 'person-004'], isCorrelated: false },
  { id: 'ev-008', caseId: 'case-004', type: 'EVIDENCE', description: 'Seized documents — consignment route maps, Belagavi to Goa coastal route', sourceFile: 'DEMO_DATA_PHASE1/FIR/ka_fir_000982.csv', sourceRecordId: 'FIR-KA-000982', evidenceId: 'EV/KA/2026/000982/01', timestamp: '20/08/2026 19:22', entities: ['person-007'], isCorrelated: false },
];

// ─── TIMELINE EVENTS ─────────────────────────────────────────────────────────
export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 'tl-001', caseId: 'case-001', timestamp: '26/08/2026 09:14', type: 'CDR', title: 'CDR Tower Ping — Hadapsar, Pune', description: 'Phone +91-98XXX-00147 pinged Hadapsar tower. 14 calls recorded in 2-hour window.', entities: ['phone-001', 'person-001'], location: 'Hadapsar, Pune', evidenceId: 'EV/MH/2026/001847/01', isCorrelated: false },
  { id: 'tl-002', caseId: 'case-001', timestamp: '21/08/2026 14:22', type: 'FINANCIAL', title: 'Bank Transfer ₹12,50,000 — XXXX-2847 → XXXX-5513', description: 'Interbank transfer. Amount matches WhatsApp communication 2h prior.', entities: ['bank-001', 'bank-002'], location: 'Pune, Maharashtra', evidenceId: 'EV/MH/2026/001847/02', isCorrelated: true },
  { id: 'tl-003', caseId: 'case-001', timestamp: '21/08/2026 12:10', type: 'SOCIAL', title: 'WhatsApp Message — "sending 12.5L today"', description: 'Encrypted message intercepted. References financial transfer. Correlated with bank transaction.', entities: ['person-001', 'person-002'], location: 'Unknown', evidenceId: 'EV/MH/2026/001847/04', isCorrelated: true },
  { id: 'tl-004', caseId: 'case-001', timestamp: '12/03/2026 10:00', type: 'EVIDENCE', title: 'FIR Lodged — FIR/MH/2026/001847', description: 'First Information Report filed. Hawala operations through shell companies alleged.', entities: ['person-001', 'person-002'], location: 'Pune Police Station', evidenceId: 'EV/MH/2026/001847/03', isCorrelated: false },
  { id: 'tl-005', caseId: 'case-002', timestamp: '26/08/2026 11:02', type: 'CCTV', title: 'CCTV Capture — Rohini Metro Exit 4', description: 'Mohammed Idrisi identified. Unknown associate present. Duration: 4 minutes.', entities: ['person-004'], location: 'Rohini, Delhi', evidenceId: 'EV/DL/2026/003291/01', isCorrelated: false },
  { id: 'tl-006', caseId: 'case-002', timestamp: '26/08/2026 04:17', type: 'CDR', title: 'CDR — Jaisalmer Border Tower Activity', description: '9 calls from border tower. Unusual 03:00-05:00 activity pattern.', entities: ['phone-005', 'person-004'], location: 'Jaisalmer, Rajasthan', evidenceId: 'EV/RJ/2026/000567/01', isCorrelated: false },
  { id: 'tl-007', caseId: 'case-003', timestamp: '24/08/2026 16:30', type: 'CCTV', title: 'CCTV — BKC, Mumbai', description: 'Sunita Patel identified near HDFC branch, BKC. Matches bank transaction location.', entities: ['person-003'], location: 'BKC, Mumbai', evidenceId: 'EV/MH/2026/002104/02', isCorrelated: true },
  { id: 'tl-008', caseId: 'case-003', timestamp: '24/08/2026 16:00', type: 'FINANCIAL', title: 'Micro-transactions ₹89,00,000 — 3 Accounts', description: 'Structured transactions to avoid reporting threshold. 10-day pattern.', entities: ['bank-004', 'person-003'], location: 'Mumbai, Maharashtra', evidenceId: 'EV/MH/2026/002104/01', isCorrelated: true },
];

// ─── COMPUTED STATS ───────────────────────────────────────────────────────────
// Backend integration point: Replace with GET /api/v1/analytics/geospatial
export const getStats = () => {
  const totalCases = CASES.length;
  const activeCases = CASES.filter(c => c.status === 'ACTIVE').length;
  const solvedCases = CASES.filter(c => c.status === 'SOLVED').length;
  const pendingCases = CASES.filter(c => c.status === 'PENDING').length;
  const investigationCases = CASES.filter(c => c.status === 'UNDER_INVESTIGATION').length;
  const personsOfInterest = PERSONS.length;
  const totalRelationships = NETWORK_EDGES.length;
  const evidenceRecords = EVIDENCE_RECORDS.length;
  const geospatialEvents = GEO_EVENTS.length;
  return {
    totalCases, activeCases, solvedCases, pendingCases,
    investigationCases, personsOfInterest, totalRelationships,
    evidenceRecords, geospatialEvents,
  };
};