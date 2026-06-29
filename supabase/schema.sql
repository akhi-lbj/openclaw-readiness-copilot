-- Supabase schema for OpenClaw Readiness Copilot

create extension if not exists "pgcrypto";

create table if not exists workflow_assessments (
  id uuid primary key default gen_random_uuid(),
  company_name text,
  department text,
  industry text,
  workflow_to_automate text not null,
  current_manual_process text,
  data_involved text,
  tools_used text,
  risk_sensitivity text,
  expected_output text,
  created_at timestamp with time zone default now()
);

create table if not exists assessment_results (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid references workflow_assessments(id) on delete cascade,
  ai_fit_score int,
  risk_level text,
  recommendation text,
  suggested_agents jsonb,
  human_approval_gates jsonb,
  departments_impacted jsonb,
  risks jsonb,
  client_summary text,
  n8n_plan jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists automation_logs (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid references workflow_assessments(id) on delete cascade,
  event_type text,
  status text,
  payload jsonb,
  created_at timestamp with time zone default now()
);
