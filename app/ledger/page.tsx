'use client';

import React from 'react';
import { Database, Search, ShieldCheck, Clock, FileText, Fingerprint, Lock, ArrowRight, ExternalLink, HardDrive } from 'lucide-react';
import { DATA_MODE } from '@/lib/demoData';

const TRANSACTIONS = [
  {
    id: 'tx-88f219b',
    type: 'ANCHOR_EVIDENCE_HASH',
    agency: 'POLICE_ORG_MSP',
    timestamp: '2026-08-26 14:12:09 IST',
    status: 'VERIFIED',
    hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    reference: 'FIR/MH/2026/001847',
  },
  {
    id: 'tx-91a78cc',
    type: 'GRANT_WARRANT_ACCESS',
    agency: 'JUDICIARY_ORG_MSP',
    timestamp: '2026-08-26 11:45:22 IST',
    status: 'VERIFIED',
    hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
    reference: 'WARRANT_ESC_77A',
  },
  {
    id: 'tx-33d01ab',
    type: 'ANCHOR_EVIDENCE_HASH',
    agency: 'TELECOM_ORG_MSP',
    timestamp: '2026-08-26 09:30:15 IST',
    status: 'VERIFIED',
    hash: '315f5bdb76d078c43b8ac0064e4a0164612b1fce77c869345bfc94c75894edd3',
    reference: 'CDR_MH_2026_T047',
  },
  {
    id: 'tx-44e12cd',
    type: 'LOG_AUDIT_ANCHOR',
    agency: 'POLICE_ORG_MSP',
    timestamp: '2026-08-25 23:59:59 IST',
    status: 'VERIFIED',
    hash: 'b521c7205139a04a581de943da0c2a559e35ce98845eab0b334237f37c3558c7',
    reference: 'DAILY_AUDIT_BATCH_0825',
  },
  {
    id: 'tx-55f23de',
    type: 'ANCHOR_EVIDENCE_HASH',
    agency: 'BANK_ORG_MSP',
    timestamp: '2026-08-25 16:22:10 IST',
    status: 'VERIFIED',
    hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    reference: 'BANK_TXN_MH_2026_0472',
  },
];

export default function LedgerExplorer() {
  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header */}
      <div className="flex-none h-16 border-b border-border bg-card/50 flex items-center justify-between px-6">
        <div>
          <h1 className="text-lg font-bold text-foreground">Permissioned Ledger Explorer</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Hyperledger Fabric Network • Chaincode: EvidenceLedgerContract</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-emerald-500">NETWORK CONSENSUS REACHED</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <HardDrive size={14} />
            <span>PEERS: 4/4</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg border border-border bg-card flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <Database size={18} className="text-primary" />
              <span className="text-xs font-mono text-muted-foreground">TOTAL BLOCKS</span>
            </div>
            <div className="text-3xl font-light">14,292</div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <FileText size={18} className="text-blue-500" />
              <span className="text-xs font-mono text-muted-foreground">EVIDENCE HASHES</span>
            </div>
            <div className="text-3xl font-light">8,104</div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <ShieldCheck size={18} className="text-purple-500" />
              <span className="text-xs font-mono text-muted-foreground">WARRANTS RECORDED</span>
            </div>
            <div className="text-3xl font-light">142</div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <Lock size={18} className="text-warning" />
              <span className="text-xs font-mono text-muted-foreground">DAILY AUDIT ANCHORS</span>
            </div>
            <div className="text-3xl font-light">89</div>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-border bg-muted/20 flex items-center justify-between">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Fingerprint size={16} className="text-muted-foreground" />
              Recent Immutable Transactions
            </h2>
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search tx hash or reference..." 
                className="pl-8 pr-3 py-1.5 bg-background border border-border rounded text-xs focus:outline-none focus:border-primary w-64 transition-colors"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground bg-muted/10">
                  <th className="px-4 py-3 font-medium">TX ID</th>
                  <th className="px-4 py-3 font-medium">TYPE</th>
                  <th className="px-4 py-3 font-medium">AGENCY MSP</th>
                  <th className="px-4 py-3 font-medium">TIMESTAMP</th>
                  <th className="px-4 py-3 font-medium">REFERENCE</th>
                  <th className="px-4 py-3 font-medium text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {TRANSACTIONS.map((tx) => (
                  <React.Fragment key={tx.id}>
                    <tr className="border-b border-border/50 hover:bg-muted/10 transition-colors group">
                      <td className="px-4 py-3 font-mono text-primary text-xs flex items-center gap-1.5">
                        {tx.id}
                        <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xxs font-mono px-2 py-1 rounded ${
                          tx.type === 'ANCHOR_EVIDENCE_HASH' ? 'bg-blue-500/10 text-blue-500' :
                          tx.type === 'GRANT_WARRANT_ACCESS' ? 'bg-purple-500/10 text-purple-500' :
                          'bg-warning/10 text-warning'
                        }`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{tx.agency}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{tx.timestamp}</td>
                      <td className="px-4 py-3 font-mono text-xs">{tx.reference}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 text-xxs font-mono">
                          <ShieldCheck size={10} />
                          {tx.status}
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-border bg-card">
                      <td colSpan={6} className="px-4 py-2 bg-muted/5">
                        <div className="flex items-center gap-2">
                          <span className="text-xxs text-muted-foreground font-mono w-16">SHA-256</span>
                          <code className="text-xs text-muted-foreground bg-background px-2 py-1 rounded border border-border select-all flex-1">
                            {tx.hash}
                          </code>
                        </div>
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-4 py-3 border-t border-border flex justify-center bg-muted/10">
            <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
              Load More Transactions <ArrowRight size={14} />
            </button>
          </div>
        </div>
        
        {/* Why this matters panel (Explainability for the demo) */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4 flex gap-4">
          <div className="shrink-0 mt-0.5">
            <Lock size={20} className="text-blue-500" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">Module I: Trust & Cybersecurity Architecture</h3>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-[85ch]">
              This ledger ensures that digital evidence (FIRs, CDRs, Bank Records) cannot be tampered with after ingestion. 
              By hashing evidence files and anchoring them on a permissioned <strong>Hyperledger Fabric</strong> network across multiple agency nodes (Police, Telecom, Banks), 
              we guarantee a verifiable chain of custody. No single database administrator can silently alter records or the audit trail.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
