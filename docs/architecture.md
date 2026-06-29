# OpenClaw Readiness Copilot - System Architecture

This document describes the technical architecture and data flow for the **OpenClaw Readiness Copilot**, an internal AI operations assessment tool.

```mermaid
graph TD
    User([User / Browser])
    UI[Next.js React Frontend]
    API[Next.js Serverless API Endpoint<br>/api/assess]
    Qwen[Qwen / Fallback LLM API]
    Supa[Supabase Postgres DB]
    n8n[n8n Automation Webhook]
    Outputs{Trigger Pipelines}
    Telegram[Telegram Alert Channel]
    Gmail[Gmail Drafts Drafted]
    Sheets[Google Sheets Audit Log]

    User -->|Enters Workflow Data| UI
    UI -->|POST Form Data| API
    API -->|Prompt & Evaluate| Qwen
    API -->|Insert Input & Results| Supa
    API -->|Trigger Alert JSON| n8n
    n8n --> Outputs
    Outputs --> Telegram
    Outputs --> Gmail
    Outputs --> Sheets
```

## System Topology & Layers

### 1. Frontend Client
- **Tech Stack**: Next.js App Router (React), Tailwind CSS, Lucide icons.
- **Routing**:
  - `/`: Strategic landing page introducing problem, solution, and workflow benefits.
  - `/assess`: Parameters form with field validations and loading feedback.
  - `/results/[id]`: Interactive dashboard showing fit score radial gauge, agent teams, and approval gates.
- **Key Resiliency Rule**: If Supabase or LLM keys are absent, the application caches submission data in the user's `localStorage` and falls back dynamically to the mock engine, enabling complete demo integrity without setup friction.

### 2. Serverless API Endpoint (`/api/assess`)
- **Route**: `app/api/assess/route.ts`
- **Behavior**:
  - Parses incoming JSON using Zod validation.
  - Generates UUID `assessment_id` and saves workflow metadata into Supabase.
  - Invokes `runAssessment()` targeting the **Qwen** reasoning family.
  - Writes structured results to Supabase `assessment_results` table.
  - Fires webhook trigger payloads asynchronously to the **n8n** webhook.
  - Returns `assessment_id` and formatted report payload to the client.

### 3. Database Layer (Supabase Postgres)
- Schema defines three principal tracking entities:
  - `workflow_assessments`: Tracks the raw parameters of submitted processes.
  - `assessment_results`: Tracks the computed fit scores, recommended agent pipelines, and compliance gates.
  - `automation_logs`: Audits when n8n triggers and webhooks are executed.

### 4. Integration Webhook Layer (n8n Workflow Engine)
- Triggers upon creation of successful assessments.
- Posts events to notify stakeholders and log metrics across Telegram, Gmail, and Google Sheets.
