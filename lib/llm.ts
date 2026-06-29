import { WorkflowAssessmentInput, AssessmentResult } from "./types";
import { generateMockAssessment } from "./mockAssessment";
import { SYSTEM_PROMPT, getAssessmentUserPrompt } from "./assessmentPrompt";

export async function runAssessment(input: WorkflowAssessmentInput): Promise<AssessmentResult> {
  const provider = (process.env.LLM_PROVIDER || "mock").toLowerCase();
  const apiKey = process.env.LLM_API_KEY || "";
  const model = process.env.LLM_MODEL || "qwen";
  const apiUrl = process.env.LLM_API_URL || "";

  // Graceful fallback to mock if mock provider is selected or key is missing
  if (provider === "mock" || !apiKey) {
    console.log("LLM_PROVIDER is mock or LLM_API_KEY is missing. Using mock assessment generator.");
    return generateMockAssessment(input);
  }

  const userPrompt = getAssessmentUserPrompt(input);

  try {
    let resultText = "";

    if (provider === "gemini") {
      // Gemini API Integration
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model || "gemini-1.5-flash"}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: userPrompt }],
            },
          ],
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.1,
          },
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Gemini API error: ${response.status} - ${errText}`);
      }

      const data = await response.json();
      resultText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else {
      // OpenAI, Qwen (DashScope / OpenRouter), DeepSeek, or other OpenAI-compatible API
      const defaultUrl = provider === "qwen" 
        ? "https://dashscope.aliyuncs.com/compatible-mode/v1" 
        : "https://api.openai.com/v1";
      
      const baseUrl = apiUrl || defaultUrl;
      const url = `${baseUrl}/chat/completions`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.1,
          response_format: { type: "json_object" }
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`LLM provider (${provider}) API error: ${response.status} - ${errText}`);
      }

      const data = await response.json();
      resultText = data.choices?.[0]?.message?.content || "";
    }

    // Clean JSON content if the model surrounded it with markdown codeblocks
    resultText = resultText.trim();
    if (resultText.startsWith("```json")) {
      resultText = resultText.substring(7);
    }
    if (resultText.endsWith("```")) {
      resultText = resultText.substring(0, resultText.length - 3);
    }
    resultText = resultText.trim();

    const parsedResult: AssessmentResult = JSON.parse(resultText);
    
    // Ensure shape and type compliance
    if (
      typeof parsedResult.ai_fit_score !== "number" ||
      !["Low", "Medium", "High"].includes(parsedResult.risk_level) ||
      !["Test internally", "Limited internal pilot", "Avoid for now"].includes(parsedResult.recommendation) ||
      !Array.isArray(parsedResult.suggested_agents)
    ) {
      throw new Error("Parsed JSON does not match the expected AssessmentResult interface.");
    }

    return parsedResult;

  } catch (error) {
    console.error("LLM assessment failed. Falling back to mock generator. Error detail:", error);
    // Graceful fallback to mock output
    return generateMockAssessment(input);
  }
}
