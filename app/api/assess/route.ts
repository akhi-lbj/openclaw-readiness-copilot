import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServer } from "@/lib/supabase";
import { runAssessment } from "@/lib/llm";
import crypto from "crypto";

const assessmentSchema = z.object({
  company_name: z.string().optional(),
  department: z.string().optional(),
  industry: z.string().optional(),
  workflow_to_automate: z.string().min(1, "Workflow to automate is required"),
  current_manual_process: z.string().min(1, "Current manual process description is required"),
  data_involved: z.string().min(1, "Data involved description is required"),
  tools_used: z.string().optional(),
  risk_sensitivity: z.enum(["Low", "Medium", "High"]).optional().default("Medium"),
  expected_output: z.string().optional().default("Standard automated pipeline outputs"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Validate required fields
    const validationResult = assessmentSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error.format() },
        { status: 400 }
      );
    }

    const inputData = validationResult.data;

    // 2. If Lambda URL is configured, proxy the request server-side (no CORS issues)
    const lambdaUrl = process.env.NEXT_PUBLIC_API_URL;
    if (lambdaUrl) {
      console.log("Proxying assessment request to Lambda:", lambdaUrl);
      try {
        const lambdaResponse = await fetch(`${lambdaUrl}/api/assess`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(inputData),
        });

        if (!lambdaResponse.ok) {
          const errText = await lambdaResponse.text();
          console.error("Lambda proxy error:", lambdaResponse.status, errText);
          throw new Error(`Lambda returned ${lambdaResponse.status}: ${errText}`);
        }

        const lambdaData = await lambdaResponse.json();
        console.log("Lambda proxy success, assessment_id:", lambdaData.assessment_id);
        // Return Lambda response directly to browser
        return NextResponse.json(lambdaData);
      } catch (proxyErr) {
        console.error("Lambda proxy failed, falling back to local LLM:", proxyErr);
        // Fall through to local LLM path below
      }
    }

    // 3. Local fallback: run assessment directly (mock LLM or configured provider)
    const supabase = getSupabaseServer();
    let assessmentId = crypto.randomUUID();

    // Save input to Supabase if available
    if (supabase) {
      const { data, error } = await supabase
        .from("workflow_assessments")
        .insert({
          company_name: inputData.company_name || null,
          department: inputData.department || null,
          industry: inputData.industry || null,
          workflow_to_automate: inputData.workflow_to_automate,
          current_manual_process: inputData.current_manual_process,
          data_involved: inputData.data_involved,
          tools_used: inputData.tools_used || null,
          risk_sensitivity: inputData.risk_sensitivity,
          expected_output: inputData.expected_output,
        })
        .select("id")
        .single();

      if (error) {
        console.error("Supabase insert workflow_assessments error:", error);
      } else if (data) {
        assessmentId = data.id;
      }
    }

    // 4. Run assessment via local LLM / mock
    const assessmentResult = await runAssessment(inputData);

    // 5. Save result to Supabase if available
    if (supabase) {
      const { error } = await supabase
        .from("assessment_results")
        .insert({
          assessment_id: assessmentId,
          ai_fit_score: assessmentResult.ai_fit_score,
          risk_level: assessmentResult.risk_level,
          recommendation: assessmentResult.recommendation,
          suggested_agents: assessmentResult.suggested_agents,
          human_approval_gates: assessmentResult.human_approval_gates,
          departments_impacted: assessmentResult.departments_impacted,
          risks: assessmentResult.risks,
          client_summary: assessmentResult.client_summary,
          mermaid_diagram: assessmentResult.mermaid_diagram,
        });

      if (error) {
        console.error("Supabase insert assessment_results error:", error);
      }
    }

    // 6. Return result
    return NextResponse.json({
      assessment_id: assessmentId,
      result: assessmentResult,
    });

  } catch (error) {
    console.error("Serverless API error in assess route:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
