import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Shield, Network, BrainCircuit, Microscope, Stethoscope,
  ArrowRight, Lock, Zap, CheckCircle2, AlertTriangle, Database, 
  Server, TerminalSquare, PlayCircle, GitCommit, ShieldAlert
} from 'lucide-react';

// --- NEXUS AGENT DEFINITIONS ---
const AGENTS = {
  SENTINEL: { name: 'Sentinel', icon: ShieldAlert, color: 'text-blue-400', bgColor: 'bg-blue-400/10', role: 'L1 Perception' },
  DETECTIVE: { name: 'Detective', icon: Microscope, color: 'text-purple-400', bgColor: 'bg-purple-400/10', role: 'L3 Causal Inference (DoWhy)' },
  SURGEON: { name: 'Surgeon', icon: Stethoscope, color: 'text-emerald-400', bgColor: 'bg-emerald-400/10', role: 'L5 Execution (Temporal)' },
  ORACLE: { name: 'Oracle', icon: BrainCircuit, color: 'text-amber-400', bgColor: 'bg-amber-400/10', role: 'L3 Predictive (Gemini)' },
  TWIN: { name: 'Digital Twin Gate', icon: Lock, color: 'text-cyan-400', bgColor: 'bg-cyan-400/10', role: 'L4 Safety Sandbox' }
};

// --- TOPOLOGY DATA (SIMULATED NEO4J) ---
const initialTopology = [
  { id: 'ingress-nginx', status: 'healthy', type: 'lb', x: 10, y: 50 },
  { id: 'checkout-service', status: 'healthy', type: 'svc', x: 40, y: 20 },
  { id: 'payment-service', status: 'healthy', type: 'svc', x: 40, y: 80 },
  { id: 'inventory-service', status: 'healthy', type: 'svc', x: 70, y: 20 },
  { id: 'redis-cache', status: 'healthy', type: 'db', x: 70, y: 65 },
  { id: 'postgres-primary', status: 'healthy', type: 'db', x: 70, y: 95 },
];

// --- SIMULATION NARRATIVE ---
const SIMULATION_SEQUENCE = [
  { time: 500, agent: 'SENTINEL', msg: '[eBPF] Anomaly detected: Latency p99 > 2.4s on egress traffic from payment-service.' },
  { time: 1500, agent: 'SENTINEL', msg: '[Loki] Correlating logs... elevated TCP timeout errors connecting to redis-cache.' },
  { time: 2000, targetId: 'payment-service', status: 'warning' },
  { time: 2000, targetId: 'redis-cache', status: 'warning' },
  { time: 3500, agent: 'DETECTIVE', msg: 'Activated. Querying Neo4j topology and Qdrant vector memory for architectural context.' },
  { time: 5000, agent: 'DETECTIVE', msg: 'Running DoWhy causal inference model to isolate root node...' },
  { time: 6500, agent: 'DETECTIVE', msg: 'Root Cause Isolated: Deployment v2.1.4 (PR #4092) introduced inefficient connection pooling causing Redis thread starvation. Confidence: 98.5%.' },
  { time: 7000, targetId: 'payment-service', status: 'critical' },
  { time: 8000, agent: 'ORACLE', msg: 'Predictive Model (Gemini): At current degradation rate, cascading failure to checkout-service imminent in 120s.' },
  { time: 9500, agent: 'SURGEON', msg: 'Formulating Action Plan: 1) Rollback payment-service to v2.1.3 stable. 2) Flush Redis connection pool.' },
  { time: 11000, agent: 'TWIN', msg: 'Initializing sandboxed Digital Twin environment. Simulating proposed patch...' },
  { time: 13500, agent: 'TWIN', msg: 'Simulation Results: Latency normalizes to baseline (45ms). Zero impact on active transactions. Safety Gate: PASSED.' },
  { time: 15000, agent: 'SURGEON', msg: 'Executing durable workflow via Temporal.io. Initiating zero-downtime rollback...' },
  { time: 16500, targetId: 'payment-service', status: 'healthy' },
  { time: 17000, targetId: 'redis-cache', status: 'healthy' },
  { time: 18000, agent: 'SENTINEL', msg: '[Prometheus] Metrics confirm service recovery. System normalized.' },
  { time: 19500, agent: 'SURGEON', msg: 'Incident resolved. Causal chain and resolution path synced to Qdrant memory for future pattern recognition.' },
];

export default function App() {
  const [status, setStatus] = useState('WATCHING'); 
  const [logs, setLogs] = useState([]);
  const [topology, setTopology] = useState(initialTopology);
  const logsEndRef = useRef(null);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const runSimulation = () => {
    if (status !== 'WATCHING' && status !== 'RESOLVED') return;
    
    setStatus('ANALYZING');
    setLogs([]);
    setTopology(initialTopology);

    SIMULATION_SEQUENCE.forEach(event => {
      setTimeout(() => {
        if (event.msg) {
          setLogs(prev => [...prev, event]);
        }
        if (event.targetId) {
          setTopology(prev => prev.map(node => 
            node.id === event.targetId ? { ...node, status: event.status } : node
          ));
        }
        
        // Update high-level state
        if (event.agent === 'DETECTIVE') setStatus('ANALYZING');
        if (event.agent === 'TWIN') setStatus('SIMULATING');
        if (event.agent === 'SURGEON' && event.msg.includes('Executing')) setStatus('EXECUTING');
        if (event.agent === 'SURGEON' && event.msg.includes('resolved')) setStatus('RESOLVED');

      }, event.time);
    });
  };

  const getStatusUI = () => {
    switch(status) {
      case 'WATCHING': return { text: 'System Nominal: Sentinel Monitoring', color: 'text-blue-400', icon: Shield, bg: 'bg-blue-500/10', border: 'border-blue-500/30' };
      case 'ANALYZING': return { text: 'Anomaly Detected: Detective Causal Analysis', color: 'text-purple-400', icon: Microscope, bg: 'bg-purple-500/10', border: 'border-purple-500/50' };
      case 'SIMULATING': return { text: 'Safety Gate: Digital Twin Simulation', color: 'text-cyan-400', icon: Lock, bg: 'bg-cyan-500/10', border: 'border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]' };
      case 'EXECUTING': return { text: 'Executing: Temporal.io Durable Workflow', color: 'text-emerald-400', icon: Stethoscope, bg: 'bg-emerald-500/10', border: 'border-emerald-500/50' };
      case 'RESOLVED': return { text: 'Incident Resolved autonomously', color: 'text-emerald-400', icon: CheckCircle2, bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
      default: return { text: 'Standby', color: 'text-slate-400', icon: Activity };
    }
  };

  const statusUI = getStatusUI();
  const StatusIcon = statusUI.icon;

  return (
    <div className="min-h-screen bg-[#06090e] text-slate-200 p-4 md:p-6 font-sans overflow-hidden selection:bg-purple-500/30">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 border-b border-slate-800/80 pb-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-emerald-500/5 pointer-events-none"></div>
        <div className="z-10 flex items-center gap-4">
          <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-lg border border-slate-700/50">
            <BrainCircuit className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              NEXUS
            </h1>
            <p className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">Neural Execution & Understanding System</p>
          </div>
        </div>

        <div className="flex items-center gap-4 z-10">
          <div className={`px-4 py-2 rounded-md border flex items-center gap-3 text-sm font-bold tracking-wide transition-all duration-500 ${statusUI.color} ${statusUI.bg} ${statusUI.border}`}>
            <StatusIcon className={`w-4 h-4 ${status !== 'WATCHING' && status !== 'RESOLVED' ? 'animate-pulse' : ''}`} />
            {statusUI.text}
          </div>
          
          <button 
            onClick={runSimulation}
            disabled={status !== 'WATCHING' && status !== 'RESOLVED'}
            className="group relative overflow-hidden bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 px-6 py-2 rounded-md font-bold text-sm flex items-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-red-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></span>
            <PlayCircle className="w-4 h-4 relative z-10 group-hover:text-red-400 transition-colors" />
            <span className="relative z-10">Inject Incident</span>
          </button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[calc(100vh-140px)] min-h-[600px]">
        
        {/* LEFT COLUMN: VISUALIZATION */}
        <div className="md:col-span-3 flex flex-col gap-6 h-full">
          
          {/* L3 GRAPH TOPOLOGY (Neo4j) */}
          <div className="bg-[#0b101a] border border-slate-800 rounded-xl p-4 flex-1 relative overflow-hidden flex flex-col shadow-xl">
             <div className="absolute inset-0 bg-grid-slate-800/20 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.2))] pointer-events-none"></div>
             <h2 className="text-xs font-bold text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-widest relative z-10">
              <Network className="w-4 h-4 text-blue-400" /> Graph Context (Neo4j)
            </h2>
            <div className="relative z-10 flex-1 flex flex-col justify-center items-center gap-4 mt-2">
               
               <Node node={topology[0]} /> {/* Ingress */}
               <ArrowRight className="text-slate-700 rotate-90 w-4 h-4" />
               
               <div className="flex gap-4 w-full justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <Node node={topology[1]} /> {/* Checkout */}
                    <ArrowRight className="text-slate-700 rotate-90 w-4 h-4" />
                    <Node node={topology[3]} /> {/* Inventory */}
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Node node={topology[2]} /> {/* Payment */}
                    <ArrowRight className="text-slate-700 rotate-90 w-4 h-4" />
                    <Node node={topology[4]} /> {/* Redis */}
                    <ArrowRight className="text-slate-700 rotate-90 w-4 h-4" />
                    <Node node={topology[5]} /> {/* Postgres */}
                  </div>
               </div>
            </div>
          </div>

          {/* L3 CAUSAL INFERENCE (DoWhy) */}
          <div className="bg-[#0b101a] border border-slate-800 rounded-xl p-4 h-[30%] relative overflow-hidden shadow-xl">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500/50 to-transparent"></div>
             <h2 className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-2 uppercase tracking-widest">
              <GitCommit className="w-4 h-4 text-purple-400" /> Causal Chain (DoWhy)
            </h2>
            
            {(status === 'ANALYZING' || status === 'SIMULATING' || status === 'EXECUTING' || status === 'RESOLVED') && logs.length > 4 ? (
              <div className="flex flex-col items-start gap-2 h-full animate-fade-in text-[10px] font-mono mt-4">
                  <div className="flex items-center gap-2 w-full">
                    <div className="px-2 py-1 rounded bg-red-500/10 text-red-400 border border-red-500/20 shrink-0">Egress Latency</div>
                    <div className="h-[1px] bg-slate-700 flex-1"></div>
                    <span className="text-slate-500 italic">Symptom</span>
                  </div>
                  <div className="flex items-center gap-2 w-full">
                    <div className="px-2 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">Redis Timeout</div>
                    <div className="h-[1px] bg-slate-700 flex-1"></div>
                    <span className="text-slate-500 italic">Correlated</span>
                  </div>
                  <div className="flex items-center gap-2 w-full mt-1">
                    <div className="px-2 py-1.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.2)] font-bold shrink-0">
                      ROOT: PR #4092 (Config)
                    </div>
                    <div className="h-[1px] bg-purple-500/50 flex-1"></div>
                    <span className="text-purple-400 font-bold">Causation</span>
                  </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-600 text-xs italic opacity-70">
                Awaiting causality mapping...
              </div>
            )}
          </div>
        </div>

        {/* MIDDLE COLUMN: LANGGRAPH AGENT ORCHESTRATION */}
        <div className="md:col-span-6 bg-[#0b101a] border border-slate-800 rounded-xl flex flex-col overflow-hidden relative shadow-2xl">
           <div className="absolute top-0 w-full h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-80 z-20"></div>
           
           <div className="p-4 border-b border-slate-800/80 bg-[#06090e]/80 backdrop-blur-md z-10 flex justify-between items-center">
            <h2 className="text-xs font-bold text-slate-300 flex items-center gap-2 uppercase tracking-widest">
              <BrainCircuit className="w-4 h-4 text-blue-400" /> LangGraph Orchestrator (Gemini)
            </h2>
            <div className="flex gap-1.5 bg-slate-900/50 p-1.5 rounded-md border border-slate-800">
               {Object.values(AGENTS).map(a => (
                 <div key={a.name} className={`w-2 h-2 rounded-full ${a.color.replace('text', 'bg')} ${status === 'WATCHING' && a.name !== 'Sentinel' ? 'opacity-20' : 'opacity-100'} transition-opacity duration-300`} title={a.name}></div>
               ))}
            </div>
          </div>
          
          <div className="flex-1 p-4 md:p-6 font-mono text-xs overflow-y-auto custom-scrollbar flex flex-col gap-5 relative">
            <div className="absolute inset-0 bg-grid-slate-800/10 pointer-events-none"></div>
            
            {logs.length === 0 && (
              <div className="text-slate-500 italic mt-8 flex flex-col items-center justify-center h-full gap-3 opacity-60">
                <Activity className="w-8 h-8 animate-pulse text-blue-500" />
                <span>Sentinel agent active. Ingesting eBPF and OTel streams...</span>
              </div>
            )}
            
            {logs.map((log, i) => {
              const agentData = AGENTS[log.agent];
              const AgentIcon = agentData.icon;
              return (
              <div key={i} className="animate-fade-in-up relative z-10 pl-4 border-l-2" style={{ borderLeftColor: agentData.color.replace('text-', 'var(--tw-colors-').replace('-400', '-500)') }}>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                     <div className={`p-1 rounded bg-slate-900 border border-slate-800 ${agentData.color}`}>
                       <AgentIcon className="w-3.5 h-3.5" />
                     </div>
                    <span className={`font-bold tracking-wider ${agentData.color}`}>
                      {agentData.name.toUpperCase()}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">{agentData.role}</span>
                  </div>
                  
                  <span className={`leading-relaxed pl-8 ${log.agent === 'TWIN' ? 'text-cyan-300 font-medium' : log.agent === 'ORACLE' ? 'text-amber-300' : 'text-slate-300'}`}>
                    {log.msg}
                  </span>
                  
                   {/* Special sub-UI for Detective fetching memory */}
                   {log.agent === 'DETECTIVE' && log.msg.includes('Querying') && (
                      <div className="ml-8 mt-2 flex gap-2">
                         <div className="text-[9px] px-2 py-0.5 bg-blue-900/20 text-blue-400 rounded border border-blue-900/50 flex items-center gap-1"><Database className="w-3 h-3"/> Neo4j Topology</div>
                         <div className="text-[9px] px-2 py-0.5 bg-purple-900/20 text-purple-400 rounded border border-purple-900/50 flex items-center gap-1"><Database className="w-3 h-3"/> Qdrant Vector Memory</div>
                      </div>
                   )}
                </div>
              </div>
            )})}
            <div ref={logsEndRef} className="h-4" />
          </div>
        </div>

        {/* RIGHT COLUMN: SAFETY & EXECUTION */}
        <div className="md:col-span-3 flex flex-col gap-6 h-full">
          
          {/* L4 SAFETY GATE (Digital Twin) */}
           <div className={`bg-[#0b101a] border rounded-xl p-4 h-[40%] flex flex-col relative overflow-hidden transition-all duration-500 ${status === 'SIMULATING' ? 'border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.15)] bg-cyan-950/10' : 'border-slate-800'}`}>
             {status === 'SIMULATING' && (
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-50 animate-pulse pointer-events-none"></div>
             )}
             
             <h2 className="text-xs font-bold text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-widest relative z-10">
              <Lock className={`w-4 h-4 ${status === 'SIMULATING' ? 'text-cyan-400' : 'text-slate-500'}`} /> 
              Digital Twin Sandbox
            </h2>
            
             {status === 'SIMULATING' || status === 'EXECUTING' || status === 'RESOLVED' ? (
                <div className="flex flex-col gap-4 animate-fade-in relative z-10 flex-1 justify-center">
                  <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700/50">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-slate-400 font-mono">Sim. Result</span>
                      <span className="text-cyan-400 font-bold text-xs flex items-center gap-1 bg-cyan-500/10 px-2 py-0.5 rounded">
                          <CheckCircle2 className="w-3 h-3" /> PASS
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 px-1">
                     <div>
                        <div className="flex justify-between text-[10px] font-mono mb-1.5 uppercase tracking-wider">
                          <span className="text-slate-500">Predicted Blast Radius</span>
                          <span className="text-emerald-400 font-bold">0 Active Users</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-0 bg-emerald-500 shadow-[0_0_10px_#10b981]"></div>
                        </div>
                     </div>
                     <div>
                        <div className="flex justify-between text-[10px] font-mono mb-1.5 uppercase tracking-wider">
                          <span className="text-slate-500">Recovery Confidence</span>
                          <span className="text-cyan-400 font-bold">99.2%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-[99.2%] bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
                        </div>
                     </div>
                  </div>
                </div>
             ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-600 text-xs italic opacity-50 gap-2">
                  <Lock className="w-6 h-6" />
                  <span>Awaiting execution plan...</span>
                </div>
             )}
          </div>

          {/* L5 DURABLE EXECUTION (Temporal) */}
          <div className={`bg-[#0b101a] border rounded-xl p-4 flex-1 flex flex-col relative transition-all duration-500 ${status === 'EXECUTING' || status === 'RESOLVED' ? 'border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'border-slate-800'}`}>
            <h2 className="text-xs font-bold text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
              <Server className={`w-4 h-4 ${status === 'EXECUTING' || status === 'RESOLVED' ? 'text-emerald-400' : 'text-slate-500'}`} /> 
              Temporal.io Worker
            </h2>
            
             {(status === 'EXECUTING' || status === 'RESOLVED') ? (
               <div className="flex-1 bg-[#06090e] border border-slate-800 rounded p-3 font-mono text-[10px] text-slate-400 flex flex-col gap-2 animate-fade-in overflow-hidden">
                  <div className="flex items-center gap-2 text-slate-300 border-b border-slate-800 pb-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div> 
                    WF_ID: nex-7b91c8
                  </div>
                  
                  <div className="flex flex-col gap-1.5 mt-1">
                     <div className="flex gap-2">
                       <span className="text-slate-600">[00ms]</span>
                       <span className="text-slate-300">StartActivity: K8sPatch</span>
                     </div>
                     <div className="flex gap-2">
                       <span className="text-slate-600">[450ms]</span>
                       <span className="text-emerald-400">Result: Success (payment-service)</span>
                     </div>
                     
                     {logs.length > 13 && (
                       <>
                         <div className="flex gap-2 mt-1">
                           <span className="text-slate-600">[500ms]</span>
                           <span className="text-slate-300">StartActivity: RedisFlush</span>
                         </div>
                         <div className="flex gap-2">
                           <span className="text-slate-600">[820ms]</span>
                           <span className="text-emerald-400">Result: Success (db-cache)</span>
                         </div>
                       </>
                     )}
                  </div>

                  {status === 'RESOLVED' && (
                    <div className="mt-auto pt-2 border-t border-slate-800 text-emerald-400 font-bold flex items-center gap-1.5 bg-emerald-500/10 p-1.5 rounded">
                      <CheckCircle2 className="w-3.5 h-3.5"/> Workflow Complete
                    </div>
                  )}
               </div>
             ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-slate-600 opacity-40 gap-2">
                 <TerminalSquare className="w-8 h-8" />
                 <span className="text-xs">Workflow Idle</span>
               </div>
             )}
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #334155; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeInUp 0.6s ease-out forwards; }
        .bg-grid-slate-800\\/20 { background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(30 41 59 / 0.2)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e"); }
        .bg-grid-slate-800\\/10 { background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(30 41 59 / 0.1)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e"); }
      `}} />
    </div>
  );
}

// --- SMALL COMPONENTS ---
const Node = ({ node }) => {
  const getColors = () => {
    if (node.status === 'healthy') return { bg: 'bg-emerald-500', border: 'border-emerald-500/30', text: 'text-slate-300' };
    if (node.status === 'warning') return { bg: 'bg-amber-500', border: 'border-amber-500', text: 'text-amber-300', pulse: true };
    return { bg: 'bg-red-500', border: 'border-red-500', text: 'text-red-300', pulse: true };
  };
  
  const colors = getColors();
  const iconProps = { className: `w-3 h-3 ${node.status !== 'healthy' ? colors.text : 'text-slate-400'}` };
  const icon = node.type === 'lb' ? <Network {...iconProps} /> : node.type === 'db' ? <Database {...iconProps} /> : <Server {...iconProps} />;
  
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md border bg-[#06090e] transition-all duration-300 ${colors.border} ${colors.pulse ? 'shadow-[0_0_10px_currentColor] ' + colors.text.replace('text', 'shadow') : ''}`}>
      <div className={`w-2 h-2 rounded-full ${colors.bg} ${colors.pulse ? 'animate-pulse' : ''}`}></div>
      <span className={`text-[10px] font-mono tracking-wide flex items-center gap-1.5 ${colors.text}`}>
        {icon} {node.id}
      </span>
    </div>
  );
}