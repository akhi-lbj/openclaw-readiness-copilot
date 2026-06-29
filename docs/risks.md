# OpenClaw Readiness Copilot - Safety & Risk Policy

Automating operations with AI agents introduces specific failure modes. The OpenClaw framework implements guardrails and guidelines to minimize exposure.

## Key Risk Dimensions

### 1. Hallucination Risk
- **Description**: LLMs (including Qwen) may create factual errors, hallucinate data, or misinterpret nuances.
- **Guardrail**: Suggests a **Validation Agent** inside the agent loop and mandates **Human Approval Gates** prior to any transactional action.

### 2. Privacy & Data Exposure (PII)
- **Description**: Sending customer records, credentials, or contracts to public LLM API endpoints violates GDPR, HIPAA, and custom NDAs.
- **Guardrail**: Recommends keeping sensitive datasets local, or configuring localized open-source deployments of models like **Qwen** in local/private virtual clouds.

### 3. Execution & Logic Loops (Rogue Agents)
- **Description**: Autonomous agents configured with write permissions on CRMs or emails might execute infinitely or spam stakeholders if trapped in a logical error loop.
- **Guardrail**: Mandates strict rate limits on agent runs and blocks automated updates through approval gates.

### 4. Vendor Lock-In & Cost Scalability
- **Description**: External proprietary APIs can undergo price adjustments, deprecate models, or impose strict rate limit ceilings.
- **Guardrail**: Promoting Qwen as an open-weight model family permits self-hosting on local hardware, mitigating vendor risk.

## Safety Levels Reference

| Sensitivity Level | Suitable Action | Required Guardrail |
|:---|:---|:---|
| **Low Risk** | Full Internal automation | Passive telemetry logging |
| **Medium Risk** | Assisted drafting / classification | Human check before writing databases |
| **High Risk** | No direct execution by LLM | Strict human sign-off; manual execution |
