"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Cpu, AlertCircle, RefreshCw } from "lucide-react";
import { getSupabaseServer, isSupabaseConfigured, supabaseBrowser } from "@/lib/supabase";
import { WorkflowAssessmentInput, AssessmentResult } from "@/lib/types";
import { generateMockAssessment } from "@/lib/mockAssessment";
import ResultDashboard from "@/components/ResultDashboard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ResultPage({ params }: PageProps) {
  const router = useRouter();
  
  const [assessmentId, setAssessmentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [inputData, setInputData] = useState<WorkflowAssessmentInput | null>(null);
  const [resultData, setResultData] = useState<AssessmentResult | null>(null);

  // Unwrap params
  useEffect(() => {
    params.then((unwrapped) => {
      setAssessmentId(unwrapped.id);
    }).catch(err => {
      console.error("Failed to resolve route params:", err);
      setError("Invalid result ID in URL.");
      setLoading(false);
    });
  }, [params]);

  // Fetch assessment and results
  useEffect(() => {
    if (!assessmentId) return;

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        // 1. Check if Supabase client is configured and try to fetch from DB
        const isDbOk = isSupabaseConfigured();
        if (isDbOk && supabaseBrowser) {
          const { data: assessmentDb, error: assessErr } = await supabaseBrowser
            .from("workflow_assessments")
            .select("*")
            .eq("id", assessmentId)
            .single();

          const { data: resultDb, error: resultErr } = await supabaseBrowser
            .from("assessment_results")
            .select("*")
            .eq("assessment_id", assessmentId)
            .single();

          if (!assessErr && !resultErr && assessmentDb && resultDb) {
            setInputData({
              company_name: assessmentDb.company_name,
              department: assessmentDb.department,
              industry: assessmentDb.industry,
              workflow_to_automate: assessmentDb.workflow_to_automate,
              current_manual_process: assessmentDb.current_manual_process,
              data_involved: assessmentDb.data_involved,
              tools_used: assessmentDb.tools_used,
              risk_sensitivity: assessmentDb.risk_sensitivity,
              expected_output: assessmentDb.expected_output,
            });
            setResultData({
              ai_fit_score: resultDb.ai_fit_score,
              risk_level: resultDb.risk_level,
              recommendation: resultDb.recommendation,
              suggested_agents: resultDb.suggested_agents,
              human_approval_gates: resultDb.human_approval_gates,
              departments_impacted: resultDb.departments_impacted,
              risks: resultDb.risks,
              client_summary: resultDb.client_summary,
              mermaid_diagram: resultDb.mermaid_diagram,
            });
            setLoading(false);
            return;
          }
          console.log("Supabase records not found or query error, falling back to local storage cache.");
        }

        // 2. Fallback: Try loading from local storage cache
        if (typeof window !== "undefined") {
          const cachedResult = localStorage.getItem(`assessment_result_${assessmentId}`);
          const cachedInput = localStorage.getItem(`assessment_input_${assessmentId}`);

          if (cachedResult && cachedInput) {
            setInputData(JSON.parse(cachedInput));
            setResultData(JSON.parse(cachedResult));
            setLoading(false);
            return;
          }
        }

        // 3. Last fallback: Generate a generic mock result if page is refreshed in Mock mode
        console.log("No DB record or cache found. Generating dynamic mock fallback assessment.");
        const fallbackInput: WorkflowAssessmentInput = {
          company_name: "Demo Enterprise",
          department: "Operations",
          industry: "Professional Services",
          workflow_to_automate: "Client intake logging and onboarding ticket dispatch",
          current_manual_process: "Reading email requests, extracting client info, writing ticket in CRM",
          data_involved: "Client names, contact details, service contracts",
          tools_used: "Gmail, HubSpot, Jira",
          risk_sensitivity: "Medium",
          expected_output: "CRM contact created and confirmation onboarding email dispatched"
        };
        const fallbackResult = generateMockAssessment(fallbackInput);
        
        setInputData(fallbackInput);
        setResultData(fallbackResult);
        
      } catch (err) {
        console.error("Error loading assessment data:", err);
        setError("Failed to fetch assessment records. Please verify the URL ID.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [assessmentId]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24">
        <RefreshCw className="h-10 w-10 text-cyan-400 animate-spin mb-4" />
        <span className="text-sm text-gray-400 font-mono">
          Retrieving assessment reports...
        </span>
      </div>
    );
  }

  if (error || !inputData || !resultData) {
    return (
      <div className="mx-auto max-w-md text-center py-24 px-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 text-red-400 mb-4">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Report Retrieval Failed</h2>
        <p className="mt-2 text-sm text-gray-400">
          {error || "The assessment ID does not match any records in Supabase or local storage cache."}
        </p>
        <button
          onClick={() => router.push("/assess")}
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:opacity-95"
        >
          Return to Assessment Engine
        </button>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ResultDashboard input={inputData} result={resultData} />
      </div>
    </div>
  );
}
