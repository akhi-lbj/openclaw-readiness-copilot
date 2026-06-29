import React from "react";
import { 
  User, 
  Cpu, 
  Database, 
  GitBranch, 
  Mail, 
  Send, 
  FileText, 
  ArrowRight 
} from "lucide-react";

export default function ArchitectureDiagram() {
  return (
    <div className="p-6 rounded-xl glass-panel relative overflow-hidden">
      <div className="absolute top-0 right-0 p-2 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
        System Topology
      </div>
      
      <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-6">
        OpenClaw Copilot Architecture
      </h4>

      {/* Grid Flow */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center relative">
        
        {/* Node 1: User / Form */}
        <div className="flex flex-col items-center p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 text-center relative group hover:border-blue-500/40 transition-all duration-300">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-950 border border-blue-500/30 mb-2">
            <User className="h-5 w-5 text-blue-400" />
          </div>
          <span className="text-xs font-semibold text-white">Next.js Client</span>
          <span className="text-[10px] text-gray-400 mt-1 font-mono">React Form UI</span>
          {/* Connecting Arrow for MD screens */}
          <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-gray-600">
            <ArrowRight className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* Node 2: Serverless API */}
        <div className="flex flex-col items-center p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-center relative group hover:border-cyan-500/40 transition-all duration-300">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-950 border border-cyan-500/30 mb-2">
            <Cpu className="h-5 w-5 text-cyan-400" />
          </div>
          <span className="text-xs font-semibold text-white">Serverless API</span>
          <span className="text-[10px] text-gray-400 mt-1 font-mono">/api/assess</span>
          {/* Connecting Arrow for MD screens */}
          <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-gray-600">
            <ArrowRight className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* Node 3: LLM & DB Layer */}
        <div className="flex flex-col gap-3 items-center justify-center relative">
          
          {/* Sub-node A: LLM Qwen */}
          <div className="w-full flex flex-col items-center p-3 rounded-lg border border-purple-500/20 bg-purple-500/5 text-center hover:border-purple-500/40 transition-all duration-300">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-950 border border-purple-500/30 mb-1">
              <Cpu className="h-4 w-4 text-purple-400" />
            </div>
            <span className="text-xs font-semibold text-white">Qwen LLM</span>
            <span className="text-[9px] text-gray-400 font-mono">Structured JSON</span>
          </div>

          {/* Sub-node B: Supabase */}
          <div className="w-full flex flex-col items-center p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-center hover:border-emerald-500/40 transition-all duration-300">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-950 border border-emerald-500/30 mb-1">
              <Database className="h-4 w-4 text-emerald-400" />
            </div>
            <span className="text-xs font-semibold text-white">Supabase DB</span>
            <span className="text-[9px] text-gray-400 font-mono">PostgreSQL</span>
          </div>
          
          {/* Connecting Arrow for MD screens */}
          <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-gray-600">
            <ArrowRight className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* Node 4: n8n Webhook */}
        <div className="flex flex-col items-center p-4 rounded-xl border border-orange-500/20 bg-orange-500/5 text-center relative group hover:border-orange-500/40 transition-all duration-300">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-950 border border-orange-500/30 mb-2">
            <GitBranch className="h-5 w-5 text-orange-400" />
          </div>
          <span className="text-xs font-semibold text-white">n8n Engine</span>
          <span className="text-[10px] text-gray-400 mt-1 font-mono">Optional Webhook</span>
          {/* Connecting Arrow for MD screens */}
          <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-gray-600">
            <ArrowRight className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* Node 5: Automation Outputs */}
        <div className="flex flex-col gap-2 p-3 rounded-xl border border-gray-700 bg-gray-900/60 justify-center">
          <div className="flex items-center gap-2 text-[10px] text-gray-300 border-b border-gray-800 pb-1.5 font-mono mb-1">
            <span>Workflow Outputs</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Send className="h-3 w-3 text-cyan-400" />
            <span>Telegram Channel</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Mail className="h-3 w-3 text-purple-400" />
            <span>Gmail Draft Drafted</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <FileText className="h-3 w-3 text-emerald-400" />
            <span>Google Sheets Log</span>
          </div>
        </div>

      </div>
    </div>
  );
}
