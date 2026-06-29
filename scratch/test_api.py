import httpx

url = "https://a3lu7eewc2rrkxjpt4vsnyl5yy0hlsfm.lambda-url.ap-south-1.on.aws/api/assess"
payload = {
    "company_name": "Elchai Support",
    "department": "Operations",
    "industry": "SaaS",
    "workflow_to_automate": "Categorize support tickets and draft email responses",
    "current_manual_process": "Review incoming customer query emails, categorize them by issue type, search our knowledge base, and draft responses.",
    "data_involved": "Customer emails, subscription status, ticket query text.",
    "tools_used": "Zendesk, Gmail",
    "risk_sensitivity": "Medium",
    "expected_output": ""
}

try:
    response = httpx.post(url, json=payload, timeout=20.0)
    print("STATUS CODE:", response.status_code)
    print("HEADERS:", response.headers)
    print("BODY:", response.text)
except Exception as e:
    print("ERROR:", e)
