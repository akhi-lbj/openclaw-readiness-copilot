"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Cpu, AlertCircle, HelpCircle } from "lucide-react";

export default function AssessmentForm() {
  const router = useRouter();
  
  // Form fields
  const [formData, setFormData] = useState({
    company_name: "",
    department: "",
    industry: "",
    workflow_to_automate: "",
    current_manual_process: "",
    data_involved: "",
    tools_used: "",
    risk_sensitivity: "Medium",
    expected_output: "",
  });

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (validationErrors[name]) {
      setValidationErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.workflow_to_automate.trim()) {
      errors.workflow_to_automate = "Workflow to automate is required";
    }
    if (!formData.current_manual_process.trim()) {
      errors.current_manual_process = "Current manual process description is required";
    }
    if (!formData.data_involved.trim()) {
      errors.data_involved = "Data involved details are required";
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const payloadBody = {
        ...formData,
        expected_output: formData.expected_output.trim() || "Standard automated pipeline outputs"
      };
      
      // Call local Next.js route — it proxies to Lambda server-side (no CORS issues).
      // Real Qwen LLM is used when NEXT_PUBLIC_API_URL is configured in .env
      const endpoint = `/api/assess`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payloadBody),
      });

      if (!response.ok) {
        let errMsg = "Failed to process assessment request.";
        try {
          const errData = await response.json();
          errMsg = errData.message || errData.detail || errMsg;
        } catch {
          try {
            errMsg = await response.text();
          } catch {}
        }
        throw new Error(errMsg);
      }

      const payload = await response.json();
      const assessmentId = payload.assessment_id;
      const resultData = payload.result;

      // Safe Fallback: Store result in localStorage under ID to make result retrieval work without DB
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(`assessment_result_${assessmentId}`, JSON.stringify(resultData));
          localStorage.setItem(`assessment_input_${assessmentId}`, JSON.stringify(formData));
        } catch (storageErr) {
          console.error("Local storage caching failed:", storageErr);
        }
      }

      // Redirect to results dashboard
      router.push(`/results/${assessmentId}`);
      
    } catch (err) {
      console.error("Inference fetch error:", err);
      let friendlyMessage = "An unexpected server error occurred.";
      if (err instanceof Error) {
        if (err.message === "Failed to fetch") {
          friendlyMessage = `Failed to connect to the AWS Lambda inference engine at "${process.env.NEXT_PUBLIC_API_URL}". Please verify that the Lambda function is active, the Auth Type is set to NONE (not AWS_IAM), and CORS is enabled in the AWS Lambda console.`;
        } else {
          friendlyMessage = err.message;
        }
      }
      setErrorMsg(friendlyMessage);
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl glass-panel relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 text-xs font-mono text-gray-600 uppercase">
        Step 1 of 2
      </div>
      
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Workflow Assessment Parameters
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Provide technical details about your target process for Elchai AI analysis.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex gap-2 items-center">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Company / Department / Industry */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Company Name
            </label>
            <input
              type="text"
              name="company_name"
              placeholder="e.g. Elchai Logistics"
              value={formData.company_name}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-[#050814]/70 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Department
            </label>
            <input
              type="text"
              name="department"
              placeholder="e.g. Customer Relations"
              value={formData.department}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-[#050814]/70 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Industry
            </label>
            <input
              type="text"
              name="industry"
              placeholder="e.g. Supply Chain"
              value={formData.industry}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-[#050814]/70 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Row 2: Workflow to Automate (Required) */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">
            Workflow to Automate <span className="text-cyan-400">*</span>
          </label>
          <input
            type="text"
            name="workflow_to_automate"
            placeholder="e.g. Ingesting incoming cargo declarations and drafting customer follow-ups"
            value={formData.workflow_to_automate}
            onChange={handleInputChange}
            disabled={isLoading}
            className={`w-full bg-[#050814]/70 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors ${
              validationErrors.workflow_to_automate ? "border-red-500" : "border-white/10"
            }`}
          />
          {validationErrors.workflow_to_automate && (
            <p className="text-red-400 text-[10px] mt-1">{validationErrors.workflow_to_automate}</p>
          )}
        </div>

        {/* Row 3: Current Manual Process (Required) */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">
            Current Manual Process <span className="text-cyan-400">*</span>
          </label>
          <textarea
            name="current_manual_process"
            rows={3}
            placeholder="Describe the steps currently taken by humans to perform this task..."
            value={formData.current_manual_process}
            onChange={handleInputChange}
            disabled={isLoading}
            className={`w-full bg-[#050814]/70 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none ${
              validationErrors.current_manual_process ? "border-red-500" : "border-white/10"
            }`}
          />
          {validationErrors.current_manual_process && (
            <p className="text-red-400 text-[10px] mt-1">{validationErrors.current_manual_process}</p>
          )}
        </div>

        {/* Row 4: Data Involved (Required) & Tools Used */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Data Involved <span className="text-cyan-400">*</span>
            </label>
            <input
              type="text"
              name="data_involved"
              placeholder="e.g. PDF invoices, client names, email addresses"
              value={formData.data_involved}
              onChange={handleInputChange}
              disabled={isLoading}
              className={`w-full bg-[#050814]/70 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors ${
                validationErrors.data_involved ? "border-red-500" : "border-white/10"
              }`}
            />
            {validationErrors.data_involved && (
              <p className="text-red-400 text-[10px] mt-1">{validationErrors.data_involved}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Tools & Software Used
            </label>
            <input
              type="text"
              name="tools_used"
              placeholder="e.g. Gmail, Salesforce CRM, Excel Sheets"
              value={formData.tools_used}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-[#050814]/70 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Row 5: Risk Sensitivity & Expected Output */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Risk Sensitivity
            </label>
            <select
              name="risk_sensitivity"
              value={formData.risk_sensitivity}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-[#050814]/70 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="Low" className="bg-[#030712]">Low Risk (Internal reference data)</option>
              <option value="Medium" className="bg-[#030712]">Medium Risk (Standard database reads/writes)</option>
              <option value="High" className="bg-[#030712]">High Risk (Financial actions/External emails)</option>
            </select>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Expected AI Output <span className="text-gray-500 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              name="expected_output"
              placeholder="e.g. Clean draft response emails and updated cargo shipment tables"
              value={formData.expected_output}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-[#050814]/70 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Submit button */}
        <div className="pt-4 border-t border-white/5 flex items-center justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:opacity-95 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Cpu className="h-4 w-4 animate-spin" />
                Analyzing Process with Qwen...
              </>
            ) : (
              "Generate AI Readiness Blueprint"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
