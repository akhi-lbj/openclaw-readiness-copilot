export interface WorkflowAssessmentInput {
  company_name?: string;
  department?: string;
  industry?: string;
  workflow_to_automate: string;
  current_manual_process: string;
  data_involved: string;
  tools_used?: string;
  risk_sensitivity?: "Low" | "Medium" | "High";
  expected_output?: string;
}

export interface AssessmentResult {
  ai_fit_score: number;
  risk_level: "Low" | "Medium" | "High";
  recommendation: "Test internally" | "Limited internal pilot" | "Avoid for now";
  suggested_agents: string[];
  human_approval_gates: string[];
  departments_impacted: string[];
  risks: string[];
  client_summary: string;
  mermaid_diagram: string;
}
