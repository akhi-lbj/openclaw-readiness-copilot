import React from "react";
import AssessmentForm from "@/components/AssessmentForm";

export default function AssessPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Workflow Assessment Engine
          </h1>
          <p className="mt-3 text-base text-gray-400">
            Submit your corporate operational parameters to calculate your AI readiness score and generate your n8n workflow blueprint.
          </p>
        </div>
        <AssessmentForm />
      </div>
    </div>
  );
}
