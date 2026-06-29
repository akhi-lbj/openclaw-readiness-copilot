import React from "react";
import Link from "next/link";
import { 
  ShieldAlert, 
  Layers, 
  Zap, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Cpu,
  Lock,
  GitPullRequest
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 blur-3xl rounded-full -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 1. Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-xs text-cyan-400 font-mono mb-6 uppercase tracking-wider">
            <Cpu className="h-3 w-3 animate-spin" /> OpenClaw Framework
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            OpenClaw <span className="text-gradient">Readiness Copilot</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed font-normal">
            Assess whether a business workflow is ready for safe AI-agent automation before deployment.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/assess"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 p-[1px] group shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/25 transition-all duration-300"
            >
              <span className="flex items-center gap-2 rounded-[10px] bg-[#030712] px-6 py-3.5 text-base font-semibold text-white group-hover:bg-[#030712]/90 transition-colors">
                Run Workflow Assessment
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>

        {/* 2. Problem & Solution Split Section */}
        <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-stretch">
          {/* Problem */}
          <div className="p-8 rounded-2xl glass-panel border-red-500/10 bg-red-500/[0.02] flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 mb-6">
                <ShieldAlert className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">The Automation Problem</h3>
              <p className="mt-4 text-gray-400 leading-relaxed text-sm">
                Companies want to use AI agents, but not every workflow is safe to automate directly. Workflows involving customer PII, payments, compliance, client communication, or critical internal databases need human oversight and risk controls. Blind automation can lead to security breaches, operational failures, and hallucinated errors.
              </p>
            </div>
            <div className="mt-6 border-t border-white/5 pt-4 text-xs font-mono text-red-400">
              CRITICAL RISKS: Hallucinations, data leakage, compliance penalties.
            </div>
          </div>

          {/* Solution */}
          <div className="p-8 rounded-2xl glass-panel border-cyan-500/10 bg-cyan-500/[0.02] flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 mb-6">
                <Layers className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">The Copilot Solution</h3>
              <p className="mt-4 text-gray-400 leading-relaxed text-sm">
                OpenClaw Readiness Copilot analyzes a workflow, scores AI readiness, identifies risks, suggests agent roles, and defines human approval gates before automation is deployed. Built around the <strong>Qwen</strong> reasoning model, it matches processes against safe deployment criteria.
              </p>
            </div>
            <div className="mt-6 border-t border-white/5 pt-4 text-xs font-mono text-cyan-400">
              FRAMEWORK: Human-in-the-loop validation checkpoints.
            </div>
          </div>
        </div>

        {/* 3. Benefits Section */}
        <div className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Why Assess Before Deploying?
            </h2>
            <p className="mt-2 text-gray-400 text-sm">
              Implement AI automation with structural confidence rather than trial and error.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl glass-panel glass-panel-hover">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Identify High-Value Workflows</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Quickly discover which internal tasks have the highest automation ROI based on complexity, repetitiveness, and tool accessibility.
              </p>
            </div>
            
            <div className="p-6 rounded-xl glass-panel glass-panel-hover">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
                <Lock className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Keep Humans in Control</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Establish logical approval gates for risky decisions (like external email drafts or payments) to prevent rogue agent behavior.
              </p>
            </div>

            <div className="p-6 rounded-xl glass-panel glass-panel-hover">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-4">
                <GitPullRequest className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Create Structured Pilot Plans</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Receive an actionable breakdown of suggested AI agent teams and n8n webhook blueprints to construct your proof of concept.
              </p>
            </div>
          </div>
        </div>

        {/* 4. How It Works Timeline */}
        <div className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              How the Assessment Works
            </h2>
            <p className="mt-2 text-gray-400 text-sm">
              Our 4-step pipeline evaluates and constructs your customized AI-agent configuration.
            </p>
          </div>

          <div className="relative border-l border-white/5 ml-4 md:ml-0 md:grid md:grid-cols-4 md:border-l-0 md:border-t md:pt-8 md:gap-8">
            {/* Step 1 */}
            <div className="relative pl-6 md:pl-0 pt-1 md:pt-0 mb-8 md:mb-0">
              <div className="absolute -left-[9px] top-1.5 md:relative md:left-0 md:top-0 h-4 w-4 md:h-6 md:w-6 rounded-full bg-blue-500 border-4 border-[#030712] mb-4" />
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">01. Define Workflow</h4>
              <p className="text-xs text-gray-400 mt-2">
                Input your process context, target manual steps, tools, expected data sensitivity, and required outputs.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative pl-6 md:pl-0 pt-1 md:pt-0 mb-8 md:mb-0">
              <div className="absolute -left-[9px] top-1.5 md:relative md:left-0 md:top-0 h-4 w-4 md:h-6 md:w-6 rounded-full bg-cyan-500 border-4 border-[#030712] mb-4" />
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">02. Analytical Assessment</h4>
              <p className="text-xs text-gray-400 mt-2">
                Serverless endpoint processes details using Qwen model templates to calculate suitability scores.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative pl-6 md:pl-0 pt-1 md:pt-0 mb-8 md:mb-0">
              <div className="absolute -left-[9px] top-1.5 md:relative md:left-0 md:top-0 h-4 w-4 md:h-6 md:w-6 rounded-full bg-purple-500 border-4 border-[#030712] mb-4" />
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">03. Blueprint Generation</h4>
              <p className="text-xs text-gray-400 mt-2">
                Get custom suggested AI agent teams, human-in-the-loop approval gates, risks, and a consulting summary.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative pl-6 md:pl-0 pt-1 md:pt-0">
              <div className="absolute -left-[9px] top-1.5 md:relative md:left-0 md:top-0 h-4 w-4 md:h-6 md:w-6 rounded-full bg-emerald-500 border-4 border-[#030712] mb-4" />
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">04. n8n Automation Plan</h4>
              <p className="text-xs text-gray-400 mt-2">
                Connect webhooks to trigger automation sequences, notifying Telegram, Gmail, and Google Sheets.
              </p>
            </div>
          </div>
        </div>

        {/* 5. Departments Impacted */}
        <div className="mt-24 p-8 rounded-2xl glass-panel bg-gradient-to-r from-blue-900/5 to-purple-900/5">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Cross-Department Impact
            </h2>
            <p className="mt-1 text-gray-400 text-xs">
              Every workflow automation affects multiple core business units.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {["Strategy", "Operations", "Product", "IT/Infrastructure", "Engineering", "Finance"].map((dept) => (
              <div key={dept} className="p-4 rounded-xl border border-white/5 bg-[#030712]/50 hover:bg-[#030712] hover:border-cyan-500/20 transition-all duration-300 flex flex-col items-center">
                <Users className="h-4 w-4 text-cyan-400 mb-2" />
                <span className="text-xs font-semibold text-gray-300">{dept}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 6. CTA Section */}
        <div className="mt-24 text-center py-12 border-t border-white/5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ready to Analyze a Business Process?
          </h2>
          <p className="mt-3 text-gray-400 max-w-md mx-auto text-sm">
            Evaluate your lead follow-ups, invoice audits, customer support, reporting, or CRM workflows today.
          </p>
          <div className="mt-8">
            <Link
              href="/assess"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-base font-medium text-white shadow-lg hover:opacity-95 transition-all"
            >
              Start Free Assessment
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
