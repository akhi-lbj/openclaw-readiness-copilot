"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Printer, 
  ArrowLeft, 
  ShieldAlert, 
  HelpCircle, 
  ChevronRight, 
  ListTodo,
  Layers,
  Wrench,
  Activity,
  CheckSquare,
  GitFork
} from "lucide-react";
import { WorkflowAssessmentInput, AssessmentResult } from "@/lib/types";
import ScoreCard from "./ScoreCard";
import RiskBadge from "./RiskBadge";
import AgentCard from "./AgentCard";

interface ResultDashboardProps {
  input: WorkflowAssessmentInput;
  result: AssessmentResult;
}

export default function ResultDashboard({ input, result }: ResultDashboardProps) {
  
  // Format dates / helper fields
  const formattedDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const getRecommendationStyle = (recommendation: string) => {
    switch (recommendation) {
      case "Test internally":
        return "border-emerald-500/30 bg-emerald-500/5 text-emerald-400";
      case "Limited internal pilot":
        return "border-amber-500/30 bg-amber-500/5 text-amber-400";
      case "Avoid for now":
      default:
        return "border-rose-500/30 bg-rose-500/5 text-rose-400";
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest mb-1.5">
            <span>Workflow Assessment</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-cyan-400">Analysis complete</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Readiness Report & Blueprint
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-mono">
            Generated on {formattedDate} | Powered by Qwen Reasoning Engine
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link
            href="/assess"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            New Assessment
          </Link>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/15 transition-all"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Report
          </button>
        </div>
      </div>

      {/* 2. Meta Info Card */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-xl border border-white/5 bg-[#080d1a]/60">
        <div>
          <span className="block text-[10px] text-gray-500 uppercase font-mono tracking-wider">Company</span>
          <span className="text-sm font-semibold text-white mt-0.5 block">{input.company_name || "N/A"}</span>
        </div>
        <div>
          <span className="block text-[10px] text-gray-500 uppercase font-mono tracking-wider">Department / Unit</span>
          <span className="text-sm font-semibold text-white mt-0.5 block">{input.department || "N/A"}</span>
        </div>
        <div>
          <span className="block text-[10px] text-gray-500 uppercase font-mono tracking-wider">Industry Sector</span>
          <span className="text-sm font-semibold text-white mt-0.5 block">{input.industry || "N/A"}</span>
        </div>
        <div>
          <span className="block text-[10px] text-gray-500 uppercase font-mono tracking-wider">Input Risk Profile</span>
          <span className="text-sm font-semibold text-white mt-0.5 block">{input.risk_sensitivity || "Medium"}</span>
        </div>
      </div>

      {/* 3. Top Row Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metric 1: AI Fit Score */}
        <ScoreCard score={result.ai_fit_score} />

        {/* Metric 2: Risk Level & Recommendation Card */}
        <div className="lg:col-span-2 flex flex-col justify-between p-6 rounded-xl glass-panel relative overflow-hidden">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              Operational Recommendation
            </h3>
            <RiskBadge level={result.risk_level} />
          </div>

          <div className="space-y-4">
            <div className={`p-4 rounded-lg border text-sm font-bold tracking-tight text-center uppercase ${getRecommendationStyle(result.recommendation)}`}>
              Decision: {result.recommendation}
            </div>

            <div>
              <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Client-Facing Executive Summary
              </h4>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed bg-[#030712]/50 p-3.5 rounded-lg border border-white/5 font-normal">
                {result.client_summary}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Suggested Agent Team Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Layers className="h-4 w-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
            Suggested AI Agent Team (OpenClaw Blueprint)
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {result.suggested_agents.map((agentName: string, idx: number) => (
            <AgentCard key={`${agentName}-${idx}`} name={agentName} />
          ))}
        </div>
      </div>

      {/* 5. Human Approval Gates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl glass-panel bg-rose-500/[0.01] border-rose-500/10">
          <div className="flex items-center gap-2 text-rose-400 mb-4 border-b border-rose-500/10 pb-3">
            <CheckSquare className="h-4.5 w-4.5" />
            <h4 className="text-sm font-bold uppercase tracking-wider">Required Human Approval Gates</h4>
          </div>
          
          <ul className="space-y-3.5">
            {result.human_approval_gates.map((gate: string, idx: number) => (
              <li key={`gate-${idx}`} className="flex gap-2.5 items-start text-xs text-gray-300 leading-relaxed font-normal">
                <span className="h-4 w-4 shrink-0 rounded bg-rose-950 border border-rose-500/30 flex items-center justify-center text-[10px] text-rose-400 font-bold font-mono">
                  {idx + 1}
                </span>
                <span>{gate}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 6. Risks & Limitations */}
        <div className="p-6 rounded-xl glass-panel bg-amber-500/[0.01] border-amber-500/10">
          <div className="flex items-center gap-2 text-amber-400 mb-4 border-b border-amber-500/10 pb-3">
            <ShieldAlert className="h-4.5 w-4.5" />
            <h4 className="text-sm font-bold uppercase tracking-wider">Risks & Safety Limitations</h4>
          </div>
          
          <ul className="space-y-3.5">
            {result.risks.map((risk: string, idx: number) => (
              <li key={`risk-${idx}`} className="flex gap-2.5 items-start text-xs text-gray-300 leading-relaxed font-normal">
                <span className="h-4 w-4 shrink-0 rounded bg-amber-950 border border-amber-500/30 flex items-center justify-center text-[10px] text-amber-400 font-bold font-mono">
                  !
                </span>
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 7. Departments Impacted & Process Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Process Details */}
        <div className="lg:col-span-2 p-5 rounded-xl glass-panel space-y-4">
          <h4 className="text-xs font-semibold text-white tracking-wide uppercase border-b border-white/5 pb-2">
            Target Process Audit Details
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-normal">
            <div>
              <span className="text-gray-500 font-medium">Manual Workflow Details:</span>
              <p className="text-gray-300 mt-1 bg-black/30 p-2.5 rounded border border-white/5">{input.workflow_to_automate}</p>
            </div>
            <div>
              <span className="text-gray-500 font-medium">Current Manual Action:</span>
              <p className="text-gray-300 mt-1 bg-black/30 p-2.5 rounded border border-white/5">{input.current_manual_process}</p>
            </div>
            <div>
              <span className="text-gray-500 font-medium">Core Data Fields:</span>
              <p className="text-gray-300 mt-1 bg-black/30 p-2.5 rounded border border-white/5">{input.data_involved}</p>
            </div>
            <div>
              <span className="text-gray-500 font-medium">Expected Agent Outputs:</span>
              <p className="text-gray-300 mt-1 bg-black/30 p-2.5 rounded border border-white/5">{input.expected_output}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Departments Impacted */}
        <div className="p-5 rounded-xl glass-panel flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-semibold text-white tracking-wide uppercase border-b border-white/5 pb-2 mb-4">
              Impacted Corporate Units
            </h4>
            
            <div className="flex flex-wrap gap-2">
              {result.departments_impacted.map((dept: string, idx: number) => (
                <span 
                  key={`dept-${idx}`}
                  className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold"
                >
                  {dept}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/5 text-[10px] text-gray-500 font-mono leading-relaxed">
            Deployment will require operational sign-off and technical API permissions from the listed units.
          </div>
        </div>
      </div>

      {/* 8. Mermaid Agent Pipeline Diagram */}
      <MermaidDiagram chart={result.mermaid_diagram} />
    </div>
  );
}

function MermaidDiagram({ chart }: { chart: string }) {
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!chart) return;

    let cancelled = false;

    async function render() {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          securityLevel: "loose",
          fontFamily: "'Inter', 'ui-monospace', monospace",
          themeVariables: {
            background: "#030712",
            primaryColor: "#0e7490",
            primaryTextColor: "#e2e8f0",
            primaryBorderColor: "#164e63",
            lineColor: "#475569",
            secondaryColor: "#1e293b",
            tertiaryColor: "#0f172a",
            edgeLabelBackground: "#0f172a",
            clusterBkg: "#1e293b",
          },
        });

        const id = `mermaid-${Date.now()}`;
        const { svg: rendered } = await mermaid.render(id, chart);
        if (!cancelled) setSvg(rendered);
      } catch (err) {
        console.error("Mermaid render error:", err);
        if (!cancelled) setError(String(err));
      }
    }

    render();
    return () => { cancelled = true; };
  }, [chart]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <GitFork className="h-4.5 w-4.5 text-cyan-400" />
        <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
          AI Agent Pipeline (Mermaid Diagram)
        </h3>
      </div>
      <div className="p-6 rounded-xl glass-panel overflow-x-auto">
        {svg ? (
          <div
            className="flex justify-center [&_svg]:max-w-full [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : error ? (
          <div className="space-y-2">
            <p className="text-xs text-rose-400 font-mono">⚠ Diagram render failed — showing source</p>
            <pre className="text-[10px] text-cyan-300 font-mono bg-black/40 p-4 rounded border border-white/5 overflow-x-auto whitespace-pre">{chart}</pre>
          </div>
        ) : (
          <div className="flex justify-center min-h-[200px] items-center">
            <span className="text-xs text-gray-500 font-mono animate-pulse">Rendering diagram...</span>
          </div>
        )}
        {chart && (
          <details className="mt-4">
            <summary className="text-[10px] text-gray-600 font-mono cursor-pointer hover:text-gray-400 select-none">
              View Mermaid source
            </summary>
            <pre className="mt-2 text-[10px] text-gray-500 font-mono bg-black/40 p-3 rounded border border-white/5 overflow-x-auto whitespace-pre">{chart}</pre>
          </details>
        )}
      </div>
    </div>
  );
}
