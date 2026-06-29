import React from "react";
import { 
  Inbox, 
  Search, 
  FileSpreadsheet, 
  PenTool, 
  ShieldCheck, 
  UserCheck, 
  HelpCircle 
} from "lucide-react";

interface AgentCardProps {
  name: string;
}

export default function AgentCard({ name }: AgentCardProps) {
  const getAgentDetails = (agentName: string) => {
    const formatted = agentName.toLowerCase();
    
    if (formatted.includes("intake")) {
      return {
        title: "Intake Agent",
        desc: "Ingests incoming documents, raw files, emails, or API triggers and normalizes them for the team.",
        icon: <Inbox className="h-5 w-5 text-blue-400" />,
        color: "border-blue-500/20 bg-blue-500/5 hover:border-blue-500/40"
      };
    }
    if (formatted.includes("research")) {
      return {
        title: "Research Agent",
        desc: "Conducts lookup queries, searches internal databases, and aggregates contextual reference material.",
        icon: <Search className="h-5 w-5 text-cyan-400" />,
        color: "border-cyan-500/20 bg-cyan-500/5 hover:border-cyan-500/40"
      };
    }
    if (formatted.includes("extract") || formatted.includes("data")) {
      return {
        title: "Data Extraction Agent",
        desc: "Extracts key value pairs, tables, and nested structures from unstructured data with schema validation.",
        icon: <FileSpreadsheet className="h-5 w-5 text-emerald-400" />,
        color: "border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40"
      };
    }
    if (formatted.includes("draft")) {
      return {
        title: "Drafting Agent",
        desc: "Generates templates, replies, summary reports, and draft logs using domain-specific instructions.",
        icon: <PenTool className="h-5 w-5 text-purple-400" />,
        color: "border-purple-500/20 bg-purple-500/5 hover:border-purple-500/40"
      };
    }
    if (formatted.includes("validation") || formatted.includes("verify") || formatted.includes("checker")) {
      return {
        title: "Validation Agent",
        desc: "Checks generated outputs for compliance errors, correctness, formatting, and hallucination flags.",
        icon: <ShieldCheck className="h-5 w-5 text-indigo-400" />,
        color: "border-indigo-500/20 bg-indigo-500/5 hover:border-indigo-500/40"
      };
    }
    if (formatted.includes("human") || formatted.includes("approval")) {
      return {
        title: "Human Approval Agent",
        desc: "Halts critical steps (payments, external emails, updates) and requests manual authorization.",
        icon: <UserCheck className="h-5 w-5 text-rose-400" />,
        color: "border-rose-500/20 bg-rose-500/5 hover:border-rose-500/40"
      };
    }
    
    return {
      title: agentName,
      desc: "Specialist AI helper agent configured to run specific subtasks within the OpenClaw execution loop.",
      icon: <HelpCircle className="h-5 w-5 text-gray-400" />,
      color: "border-gray-500/20 bg-gray-500/5 hover:border-gray-500/40"
    };
  };

  const details = getAgentDetails(name);

  return (
    <div className={`p-4 rounded-xl border transition-all duration-300 ${details.color} flex gap-4 h-full`}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-950/60 border border-white/5 shadow-inner">
        {details.icon}
      </div>
      <div>
        <h5 className="text-sm font-semibold text-white tracking-wide">{details.title}</h5>
        <p className="text-xs text-gray-400 mt-1 leading-relaxed">{details.desc}</p>
      </div>
    </div>
  );
}
