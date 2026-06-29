-- =============================================================
-- OpenClaw Readiness Copilot — Supabase Schema
-- Run this in: Supabase Dashboard > SQL Editor > New Query
-- =============================================================

-- workflow_assessments table (stores form input)
CREATE TABLE IF NOT EXISTS public.workflow_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  company_name TEXT,
  department TEXT,
  industry TEXT,
  workflow_to_automate TEXT NOT NULL,
  current_manual_process TEXT NOT NULL,
  data_involved TEXT NOT NULL,
  tools_used TEXT,
  risk_sensitivity TEXT DEFAULT 'Medium',
  expected_output TEXT
);

-- assessment_results table (stores AI output)
CREATE TABLE IF NOT EXISTS public.assessment_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  assessment_id UUID REFERENCES public.workflow_assessments(id) ON DELETE CASCADE,
  ai_fit_score INTEGER,
  risk_level TEXT,
  recommendation TEXT,
  suggested_agents TEXT[],
  human_approval_gates TEXT[],
  departments_impacted TEXT[],
  risks TEXT[],
  client_summary TEXT,
  mermaid_diagram TEXT
);

-- automation_logs table (stores n8n webhook events)
CREATE TABLE IF NOT EXISTS public.automation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  assessment_id UUID REFERENCES public.workflow_assessments(id) ON DELETE CASCADE,
  event_type TEXT,
  status TEXT,
  payload JSONB
);

-- Enable Row Level Security
ALTER TABLE public.workflow_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_logs ENABLE ROW LEVEL SECURITY;

-- Allow full public access (anon key) — adjust for production
DROP POLICY IF EXISTS "allow_all_workflow_assessments" ON public.workflow_assessments;
CREATE POLICY "allow_all_workflow_assessments"
  ON public.workflow_assessments FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow_all_assessment_results" ON public.assessment_results;
CREATE POLICY "allow_all_assessment_results"
  ON public.assessment_results FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow_all_automation_logs" ON public.automation_logs;
CREATE POLICY "allow_all_automation_logs"
  ON public.automation_logs FOR ALL USING (true) WITH CHECK (true);
