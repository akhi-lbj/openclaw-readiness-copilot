# OpenClaw Readiness Copilot - n8n Integration Plan

This document explains the optional **n8n** backend workflow design that triggers when a new workflow assessment is generated.

## n8n Workflow Sequence

```
[Next.js Serverless API]
         │
         ▼ (POST Webhook Payload)
┌─────────────────────────────────┐
│           n8n Webhook           │
└────────────────┬────────────────┘
                 │
                 ├──────────────────────────────┐
                 ▼                              ▼
┌─────────────────────────────────┐    ┌─────────────────────────────────┐
│     Supabase DB Audit Log       │    │     Telegram Alert Node         │
└─────────────────────────────────┘    └─────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│       Gmail Draft Node          │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│    Google Sheets Tracker Log    │
└─────────────────────────────────┘
```

## Setup Instructions

To hook this up to your active n8n instance:

1. **Create Webhook Node**:
   - Add a **Webhook** trigger node in your n8n workspace.
   - Set HTTP Method to `POST`.
   - Set Path to `/new-assessment` or use the default generated path.

2. **Configure Environment Variable**:
   - Save the n8n production webhook URL in your `.env` or Vercel deployment variables:
     ```env
     N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-uuid-path
     ```

3. **Telegram Node Configuration**:
   - Create a Telegram bot using BotFather.
   - Configure a **Telegram Node** in n8n targeting your group/channel.
   - Set Text payload:
     ```text
     🚨 New OpenClaw Assessment Created:
     Company: {{ $json.company_name }}
     Workflow: {{ $json.workflow }}
     Fit Score: {{ $json.ai_fit_score }}/100
     Recommendation: {{ $json.recommendation }}
     ```

4. **Gmail Node Configuration**:
   - Authorize Google OAuth.
   - Add a **Gmail Node** to create a draft email with follow-up strategies for the client.

5. **Google Sheets Log Configuration**:
   - Authorize Google Sheets.
   - Configure node to append a row tracking: `assessment_id`, `company_name`, `workflow`, `ai_fit_score`, and `recommendation`.
