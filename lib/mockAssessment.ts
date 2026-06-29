import { WorkflowAssessmentInput, AssessmentResult } from "./types";

export function generateMockAssessment(input: WorkflowAssessmentInput): AssessmentResult {
  const workflowLower = (input.workflow_to_automate || "").toLowerCase();
  const dataLower = (input.data_involved || "").toLowerCase();
  
  // Custom logic to make mock assessment look realistic and tailored to the input
  let baseScore = 75;
  let riskLevel: "Low" | "Medium" | "High" = "Medium";
  
  // Risk evaluation based on sensitivity input or keywords
  if (input.risk_sensitivity === "High" || 
      workflowLower.includes("payment") || 
      workflowLower.includes("invoice") || 
      workflowLower.includes("compliance") || 
      workflowLower.includes("financial") ||
      dataLower.includes("pii") || 
      dataLower.includes("personal") || 
      dataLower.includes("credentials")) {
    riskLevel = "High";
    baseScore -= 15;
  } else if (input.risk_sensitivity === "Low" && 
             (workflowLower.includes("reporting") || 
              workflowLower.includes("research") || 
              workflowLower.includes("review"))) {
    riskLevel = "Low";
    baseScore += 10;
  }

  // Cap score between 0 and 100
  const ai_fit_score = Math.max(30, Math.min(95, baseScore));

  // Determine recommendation
  let recommendation: "Test internally" | "Limited internal pilot" | "Avoid for now";
  if (ai_fit_score >= 80 && riskLevel !== "High") {
    recommendation = "Test internally";
  } else if (ai_fit_score >= 50) {
    recommendation = "Limited internal pilot";
  } else {
    recommendation = "Avoid for now";
  }

  // Tailored suggested agents
  const suggested_agents: string[] = ["Intake Agent"];
  if (workflowLower.includes("research") || workflowLower.includes("report")) {
    suggested_agents.push("Research Agent");
  }
  suggested_agents.push("Data Extraction Agent");
  if (workflowLower.includes("email") || workflowLower.includes("reply") || workflowLower.includes("draft")) {
    suggested_agents.push("Drafting Agent");
  }
  suggested_agents.push("Validation Agent");
  suggested_agents.push("Human Approval Agent");

  // Approval gates based on risks
  const human_approval_gates: string[] = [];
  if (workflowLower.includes("email") || workflowLower.includes("support") || workflowLower.includes("customer")) {
    human_approval_gates.push("Before sending external emails");
  }
  if (workflowLower.includes("crm") || workflowLower.includes("database") || workflowLower.includes("update")) {
    human_approval_gates.push("Before updating CRM records");
  }
  if (riskLevel === "High") {
    human_approval_gates.push("Before making finance, payment, or compliance-related decisions");
  }
  human_approval_gates.push("Before handling customer-sensitive data");
  human_approval_gates.push("Before deleting or modifying important data assets");

  // Departments impacted
  const departments_impacted: string[] = ["Operations"];
  if (workflowLower.includes("report") || workflowLower.includes("strategy")) {
    departments_impacted.push("Strategy");
  }
  if (workflowLower.includes("code") || workflowLower.includes("api") || workflowLower.includes("database")) {
    departments_impacted.push("Engineering");
    departments_impacted.push("IT/Infrastructure");
  } else {
    departments_impacted.push("Product");
    departments_impacted.push("IT/Infrastructure");
  }
  if (workflowLower.includes("invoice") || workflowLower.includes("payment") || workflowLower.includes("finance")) {
    departments_impacted.push("Finance");
  }

  // Risks and Limitations
  const risks: string[] = [];
  if (riskLevel === "High") {
    risks.push("Workflow deals with sensitive or regulated data that could trigger compliance alerts");
  } else {
    risks.push("Customer data may contain private or sensitive information");
  }
  risks.push("The Qwen AI reasoning model family could potentially hallucinate details under high complexity");
  risks.push("Local hosting or API rate-limits may affect latency and uptime");
  risks.push("Third-party API key management and permissions could present security endpoints");
  risks.push("Reliability depends on robust retry logic, error queues, and fallback scripts");

  // Client facing summary
  let client_summary = "";
  if (recommendation === "Test internally") {
    client_summary = `This workflow "${input.workflow_to_automate}" is highly suitable for safe AI-agent automation. Elchai Group recommends building a full internal prototype using Qwen to automate standard tasks, keeping human review as a final validation step.`;
  } else if (recommendation === "Limited internal pilot") {
    client_summary = `This workflow "${input.workflow_to_automate}" has good automation potential, but contains moderate risk or complexity. Elchai Group recommends initiating a limited pilot using Qwen to automate intake, data extraction, and drafting, while keeping human approval gates for critical actions.`;
  } else {
    client_summary = `Automation of "${input.workflow_to_automate}" is not recommended in its current form due to high risk sensitivity, critical compliance parameters, or data ingestion limits. Elchai Group suggests refactoring the process to isolate low-risk segments before implementing AI agents.`;
  }

  // Mermaid flowchart diagram
  const hasEmail = workflowLower.includes("email") || workflowLower.includes("draft");
  const hasCRM = workflowLower.includes("crm") || workflowLower.includes("database");
  const mermaid_diagram = `flowchart TD
    A([User Submits Workflow]) --> B[Intake Agent]
    B --> C[Data Extraction Agent]
    C --> D[Validation Agent]
    D --> E{Risk Level: ${riskLevel}}
    E -->|Low Risk| F[Automation Agent]
    E -->|Medium/High Risk| G[Human Approval Gate]
    G --> F
    F --> H${hasEmail ? "[Email Drafting Agent]\n    H --> I[Send Notification]" : hasCRM ? "[CRM Update Agent]\n    H --> I[Log to Audit Trail]" : "[Output Agent]\n    H --> I[Log to Audit Trail]"}
    I --> J([Process Complete])`;

  return {
    ai_fit_score,
    risk_level: riskLevel,
    recommendation,
    suggested_agents,
    human_approval_gates,
    departments_impacted,
    risks,
    client_summary,
    mermaid_diagram
  };
}
